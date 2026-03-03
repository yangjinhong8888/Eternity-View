import { notFound } from "next/navigation"
import AppLayout from "@/components/app/layout/AppLayout"
import ArticleCard from "@/components/blog/ArticleCard"
import { fetchArticleListByTag, fetchTags } from "@/services/article/api"

export default async function TagPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const tagId = Number(id)

  const [result, allTags] = await Promise.all([
    fetchArticleListByTag(tagId, 1, 20),
    fetchTags(),
  ])

  if (!result) return notFound()

  const currentTag = allTags?.find(t => t.id === tagId)

  return (
    <AppLayout>
      <div className="mx-auto max-w-5xl px-4 py-16">
        <h1 className="mb-8 text-3xl font-bold">
          标签：{currentTag?.tagName || `#${tagId}`}
        </h1>
        {result.records.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {result.records.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">暂无文章</p>
        )}
      </div>
    </AppLayout>
  )
}
