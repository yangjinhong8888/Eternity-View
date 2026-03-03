"use client"

import { useRouter, usePathname } from "next/navigation"

interface PaginationProps {
  current: number
  total: number
  pageSize: number
}

export default function Pagination({
  current,
  total,
  pageSize,
}: PaginationProps) {
  const router = useRouter()
  const pathname = usePathname()
  const totalPages = Math.ceil(total / pageSize)

  if (totalPages <= 1) return null

  const goToPage = (page: number) => {
    router.push(`${pathname}?page=${page}`)
  }

  // 生成页码列表，超过 7 页则显示省略号
  const pages: (number | "...")[] = []
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i)
  } else {
    pages.push(1)
    if (current > 3) pages.push("...")
    for (
      let i = Math.max(2, current - 1);
      i <= Math.min(totalPages - 1, current + 1);
      i++
    ) {
      pages.push(i)
    }
    if (current < totalPages - 2) pages.push("...")
    pages.push(totalPages)
  }

  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <button
        onClick={() => goToPage(current - 1)}
        disabled={current === 1}
        className="rounded-lg border px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        上一页
      </button>

      {pages.map((p, i) =>
        p === "..." ? (
          <span key={`ellipsis-${i}`} className="px-2 text-gray-400">
            ...
          </span>
        ) : (
          <button
            key={p}
            onClick={() => goToPage(p as number)}
            className={`min-w-[36px] rounded-lg border px-3 py-1.5 text-sm transition ${
              p === current
                ? "border-blue-500 bg-blue-500 text-white"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            {p}
          </button>
        ),
      )}

      <button
        onClick={() => goToPage(current + 1)}
        disabled={current === totalPages}
        className="rounded-lg border px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        下一页
      </button>
    </div>
  )
}
