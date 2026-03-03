import Link from "next/link"
import AppLayout from "@/components/app/layout/AppLayout"
import ArticleCard from "@/components/blog/ArticleCard"
import { fetchArticleList } from "@/services/article/api"

export default async function Home() {
  const result = await fetchArticleList(1, 6)

  return (
    <AppLayout>
      {/* Hero 区域：铺满 Header 以下的视口高度 */}
      <div className="relative flex min-h-[calc(100vh-64px)] items-center justify-center bg-random2">
        <div className="text-center">
          <h1 className="mb-4 text-5xl font-bold text-white drop-shadow-lg">
            Eternity
          </h1>
          <p className="mb-8 text-lg text-white/80 drop-shadow">
            记录技术与思考
          </p>
          <Link
            href="/blog"
            className="rounded-full bg-white px-8 py-3 text-sm font-medium text-gray-800 shadow-lg transition hover:bg-white/90"
          >
            浏览文章
          </Link>
        </div>
      </div>

      {/* 最近文章 */}
      {result && result.records.length > 0 && (
        <div className="mx-auto max-w-5xl px-4 py-16">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">最近文章</h2>
            <Link
              href="/blog"
              className="text-sm text-blue-600 hover:underline"
            >
              查看全部 →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {result.records.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      )}
    </AppLayout>
  )
}
