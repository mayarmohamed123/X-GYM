const API = import.meta.env.VITE_API_URL ?? 'http://localhost:4000'

const ACCESS = 'xgym_access'
const REFRESH = 'xgym_refresh'

export function getAccessToken() {
  return localStorage.getItem(ACCESS)
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH)
}

export function setTokens(access: string, refresh: string) {
  localStorage.setItem(ACCESS, access)
  localStorage.setItem(REFRESH, refresh)
}

export function clearTokens() {
  localStorage.removeItem(ACCESS)
  localStorage.removeItem(REFRESH)
}

async function tryRefresh(): Promise<boolean> {
  const rt = getRefreshToken()
  if (!rt || rt === 'undefined') return false
  try {
    const res = await fetch(`${API}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken: rt }),
    })
    if (!res.ok) return false
    const json = await res.json()
    
    if (json.status === 'success' && json.data) {
      setTokens(json.data.accessToken, json.data.refreshToken)
      return true
    }
    return false
  } catch {
    return false
  }
}


export class ApiError extends Error {
  status: number
  body: unknown
  constructor(status: number, message: string, body?: unknown) {
    super(message)
    this.status = status
    this.body = body
  }
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers)
  const access = getAccessToken()
  if (access) headers.set('Authorization', `Bearer ${access}`)
  const body = init?.body
  if (body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const doFetch = () =>
    fetch(`${API}${path}`, {
      ...init,
      headers,
    })

  let res = await doFetch()

  if (res.status === 401 && !path.startsWith('/auth/')) {
    const ok = await tryRefresh()
    if (ok) {
      headers.set('Authorization', `Bearer ${getAccessToken()}`)
      res = await fetch(`${API}${path}`, { ...init, headers })
    }
  }

  if (res.status === 204) return undefined as T

  const text = await res.text()
  const json = text ? (JSON.parse(text) as unknown) : null

  // Handle JSend Response format
  if (typeof json === 'object' && json && 'status' in json) {
    const jsend = json as { status: string; data?: unknown; message?: string; code?: number }
    
    if (jsend.status === 'success') {
      return jsend.data as T
    }
    
    if (jsend.status === 'fail') {
      // Fail status (client error) - data contains error payload
      const msg =
        typeof jsend.data === 'object' && jsend.data
          ? Object.values(jsend.data as Record<string, unknown>).join(', ')
          : 'Validation failed'
      throw new ApiError(res.status, msg, jsend.data)
    }
    
    if (jsend.status === 'error') {
      // Error status (server error) - message contains description
      throw new ApiError(res.status, jsend.message || 'Server error', jsend)
    }
  }


  if (!res.ok) {
    const msg =
      typeof json === 'object' && json && 'error' in json
        ? String((json as { error: string }).error)
        : res.statusText
    throw new ApiError(res.status, msg, json)
  }

  return json as T
}

