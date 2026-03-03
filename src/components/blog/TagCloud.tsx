import Link from "next/link"
import type { TagVO } from "@/services/article/api"

interface TagCloudProps {
  tags: TagVO[]
}

export default function TagCloud({ tags }: TagCloudProps) {
  if (!tags || tags.length === 0) return null

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">标签</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Link
            key={tag.id}
            href={`/tag/${tag.id}`}
            className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 transition hover:bg-blue-100 hover:text-blue-600"
          >
            {tag.tagName} {tag.articleCount ? `(${tag.articleCount})` : ""}
          </Link>
        ))}
      </div>
    </div>
  )
}
