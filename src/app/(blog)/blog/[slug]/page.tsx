import { notFound } from "next/navigation"
import ArticleContent from "@/components/article/ArticleContent"
import { fetchArticleDetail } from "@/services/article/api"

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await fetchArticleDetail(slug)

  if (!article) {
    notFound()
  }

  const publishDate = new Date(article.createTime).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      {/* 封面图 */}
      {article.coverImage && (
        <img
          src={article.coverImage}
          alt={article.title}
          className="mb-8 h-64 w-full rounded-xl object-cover shadow-md"
        />
      )}

      {/* 标题 */}
      <h1 className="mb-4 text-3xl font-bold leading-tight text-gray-900">
        {article.title}
      </h1>

      {/* 元信息 */}
      <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-gray-500">
        <span>{publishDate}</span>
        <span>·</span>
        <span>{article.viewCount ?? 0} 次阅读</span>
        {article.tags?.length > 0 && (
          <>
            <span>·</span>
            <div className="flex flex-wrap gap-1">
              {article.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-600"
                >
                  {tag.tagName}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      {/* 分割线 */}
      <hr className="mb-8 border-gray-100" />

      {/* 文章正文 */}
      <ArticleContent html={article.content} />
    </div>
  )
}
