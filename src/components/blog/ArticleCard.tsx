"use client"

import Link from "next/link"
import type { ArticleListVO } from "@/services/article/api"

interface ArticleCardProps {
  article: ArticleListVO
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const publishDate = new Date(article.createTime).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <Link href={`/blog/${article.id}`} className="group block">
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md">
        {/* 封面图 */}
        {article.coverImage ? (
          <img
            src={article.coverImage}
            alt={article.title}
            className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-44 items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
            <span className="text-5xl opacity-30">📝</span>
          </div>
        )}

        <div className="p-4">
          {/* 标题 */}
          <h2 className="mb-2 line-clamp-2 text-base font-semibold text-gray-900 transition group-hover:text-blue-600">
            {article.title}
          </h2>

          {/* 摘要 */}
          {article.summary && (
            <p className="mb-3 line-clamp-2 text-sm text-gray-500">
              {article.summary}
            </p>
          )}

          {/* 日期 + 标签 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-400">{publishDate}</span>
            {article.tags?.map((tag) => (
              <span
                key={tag.id}
                className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-600 hover:bg-blue-100 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  window.location.href = `/tag/${tag.id}`
                }}
              >
                {tag.tagName}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
