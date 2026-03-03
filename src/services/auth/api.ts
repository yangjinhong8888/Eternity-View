const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

interface ApiResult {
  ok: boolean
  message?: string
}

/**
 * 登录接口 - 成功后后端自动将 token 写入 HttpOnly Cookie
 */
export async function loginApi(
  username: string,
  password: string,
): Promise<ApiResult> {
  try {
    const res = await fetch(`${API_URL}/user/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      credentials: "include",
    })
    if (res.ok) return { ok: true }
    const json = await res.json().catch(() => ({}))
    return { ok: false, message: json.message || "用户名或密码错误" }
  } catch {
    return { ok: false, message: "网络错误，请重试" }
  }
}

/**
 * 注册接口 - identityType 固定为 username，identifier 为用户名，credential 为密码
 */
export async function registerApi(
  identifier: string,
  credential: string,
): Promise<ApiResult> {
  try {
    const res = await fetch(`${API_URL}/user/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        identityType: "username",
        identifier,
        credential,
      }),
      credentials: "include",
    })
    if (res.ok) return { ok: true }
    const json = await res.json().catch(() => ({}))
    return { ok: false, message: json.message || "注册失败" }
  } catch {
    return { ok: false, message: "网络错误，请重试" }
  }
}
