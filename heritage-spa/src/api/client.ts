const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

export type Role = 'ADMIN' | 'USER'

export type LoginResponse = {
  token: string
  username: string
  role: Role
}

export type HeritageSection = {
  id: number
  sectionKey: string
  titleEn: string
  titleCn: string
  bodyEn: string
  bodyCn: string
  imageUrl?: string
  sortOrder: number
  published: boolean
}

export type GalleryItem = {
  id: number
  category: string
  src: string
  altEn: string
  altCn: string
  captionEn: string
  captionCn: string
  sortOrder: number
}

export type TimelineEvent = {
  id: number
  eventYear: string
  titleEn: string
  titleCn: string
  bodyEn: string
  bodyCn: string
  sortOrder: number
}

const TOKEN_KEY = 'heritage_token'

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers)
  headers.set('Content-Type', 'application/json')
  const token = getToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `Request failed (${res.status})`)
  }
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export const api = {
  login: (username: string, password: string) =>
    request<LoginResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  me: () => request<{ id: number; username: string; role: Role }>('/api/auth/me'),

  listHeritage: (all = true) =>
    request<HeritageSection[]>(`/api/heritage?all=${all}`),

  createHeritage: (body: Omit<HeritageSection, 'id'>) =>
    request<HeritageSection>('/api/heritage', { method: 'POST', body: JSON.stringify(body) }),

  updateHeritage: (id: number, body: Omit<HeritageSection, 'id'>) =>
    request<HeritageSection>(`/api/heritage/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  deleteHeritage: (id: number) =>
    request<void>(`/api/heritage/${id}`, { method: 'DELETE' }),

  listGallery: () => request<GalleryItem[]>('/api/gallery'),

  createGallery: (body: Omit<GalleryItem, 'id'>) =>
    request<GalleryItem>('/api/gallery', { method: 'POST', body: JSON.stringify(body) }),

  updateGallery: (id: number, body: Omit<GalleryItem, 'id'>) =>
    request<GalleryItem>(`/api/gallery/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  deleteGallery: (id: number) =>
    request<void>(`/api/gallery/${id}`, { method: 'DELETE' }),

  listTimeline: () => request<TimelineEvent[]>('/api/timeline'),

  createTimeline: (body: Omit<TimelineEvent, 'id'>) =>
    request<TimelineEvent>('/api/timeline', { method: 'POST', body: JSON.stringify(body) }),

  updateTimeline: (id: number, body: Omit<TimelineEvent, 'id'>) =>
    request<TimelineEvent>(`/api/timeline/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  deleteTimeline: (id: number) =>
    request<void>(`/api/timeline/${id}`, { method: 'DELETE' }),
}
