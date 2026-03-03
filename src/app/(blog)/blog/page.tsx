import { fetchArticleList } from "@/services/article/api"
import ArticleCard from "@/components/blog/ArticleCard"
import Pagination from "@/components/blog/Pagination"

const PAGE_SIZE = 10

interface BlogPageProps {
  searchParams: Promise<{ page?: string }>
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { page: pageStr } = await searchParams
  const page = Math.max(1, parseInt(pageStr ?? "1", 10) || 1)

  const result = await fetchArticleList(page, PAGE_SIZE)

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-8 text-2xl font-bold text-gray-900">全部文章</h1>

      {!result || result.records.length === 0 ? (
        <div className="py-24 text-center text-gray-400">暂无文章</div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {result.records.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          <Pagination
            current={page}
            total={Number(result.total)}
            pageSize={PAGE_SIZE}
          />
        </>
      )}
    </div>
  )
}
