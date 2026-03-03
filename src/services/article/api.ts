export interface TagVO {
  id: number
  tagName: string
}

export interface ArticleListVO {
  id: number
  title: string
  summary: string
  coverImage: string
  status: number
  createTime: number
  tags: TagVO[]
}

export interface ArticleDetailVO {
  id: number
  title: string
  content: string
  summary: string
  coverImage: string
  viewCount: number
  status: number
  createTime: number
  updateTime: number
  tags: TagVO[]
}

export interface PageResult<T> {
  records: T[]
  total: number
  current: number
  size: number
}

interface Result<T> {
  code: number
  message: string
  data?: T
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

/**
 * 获取已发布文章列表（分页）
 */
export async function fetchArticleList(
  page: number = 1,
  size: number = 10,
): Promise<PageResult<ArticleListVO> | null> {
  try {
    const res = await fetch(`${API_URL}/article/list?page=${page}&size=${size}`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return null
    const json: Result<PageResult<ArticleListVO>> = await res.json()
    return json.data ?? null
  } catch {
    return null
  }
}

/**
 * 获取已发布文章详情
 */
export async function fetchArticleDetail(
  id: string | number,
): Promise<ArticleDetailVO | null> {
  try {
    const res = await fetch(`${API_URL}/article/detail?id=${id}`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return null
    const json: Result<ArticleDetailVO> = await res.json()
    return json.data ?? null
  } catch {
    return null
  }
}
