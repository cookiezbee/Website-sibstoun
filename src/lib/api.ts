type SubmitContactFormInput = {
  name: string
  phone: string
}

type SubmitContactFormResponse = {
  ok: true
}

export type GalleryImage = {
  uuid: string
  url: string
  name: string
  category: string
  created_at: string
  updated_at: string
}

export type ListGalleryImagesResponse = {
  images: GalleryImage[]
  total: number
  skip: number
  limit: number
}

/** Backend ErrorResponse uses `code` (ResultCode), not FastAPI's `detail`. */
type ApiErrorBody = {
  status?: string
  code?: string
  detail?: unknown
}

const GALLERY_LIST_ERROR_BY_CODE: Record<string, string> = {
  company_not_found:
    'компания с таким UUID не найдена или в архиве — проверьте VITE_WEBSITE_COMPANY_UUID и ту же БД, что у бэкенда',
  material_not_found: 'материал не найден',
  not_found: 'ресурс не найден',
}

function galleryListErrorDetail(response: Response, body: ApiErrorBody | null): string {
  if (body && typeof body.detail === 'string') return body.detail
  const code = body?.code
  if (code && GALLERY_LIST_ERROR_BY_CODE[code]) return GALLERY_LIST_ERROR_BY_CODE[code]
  if (code) return code.replaceAll('_', ' ')
  return response.statusText || 'ошибка сервера'
}

export async function submitContactForm(
  data: SubmitContactFormInput,
): Promise<SubmitContactFormResponse> {
  const response = await fetch('/api/v1/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Failed to submit contact form')
  }

  return (await response.json()) as SubmitContactFormResponse
}

export async function listGalleryImages(input: {
  companyUuid: string
  category?: string
  skip?: number
  limit?: number
}): Promise<ListGalleryImagesResponse> {
  const url = new URL(`/api/v1/website/companies/${input.companyUuid}/gallery/`, window.location.origin)
  if (input.category) url.searchParams.set('category', input.category)
  if (typeof input.skip === 'number') url.searchParams.set('skip', String(input.skip))
  if (typeof input.limit === 'number') url.searchParams.set('limit', String(input.limit))

  const response = await fetch(url.toString(), { method: 'GET' })
  if (!response.ok) {
    let body: ApiErrorBody | null = null
    try {
      body = (await response.json()) as ApiErrorBody
    } catch {
      // ignore non-JSON error bodies
    }
    const detail = galleryListErrorDetail(response, body)
    throw new Error(`Не удалось загрузить галерею (${response.status}): ${detail}`)
  }
  return (await response.json()) as ListGalleryImagesResponse
}

export async function uploadGalleryImage(input: {
  companyUuid: string
  category: string
  name: string
  file: File
  accessToken: string
}): Promise<GalleryImage> {
  const form = new FormData()
  form.set('file', input.file)
  form.set('category', input.category)
  form.set('name', input.name)

  const response = await fetch(`/api/v1/website/companies/${input.companyUuid}/gallery/`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${input.accessToken}`,
    },
    body: form,
  })

  if (!response.ok) {
    throw new Error('Failed to upload image')
  }

  return (await response.json()) as GalleryImage
}

