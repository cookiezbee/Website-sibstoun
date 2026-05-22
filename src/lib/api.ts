export type SubmitWebsiteLeadInput = {
  companyUuid: string
  contactName: string
  phone: string
  email?: string
  notes?: string
  sourcePage?: string
}

export async function submitWebsiteLead(
  data: SubmitWebsiteLeadInput,
): Promise<void> {
  const sourcePage = (data.sourcePage ?? '/contacts').trim() || 'website_contact'
  const body: Record<string, string> = {
    contact_name: data.contactName.trim(),
    phone: data.phone.trim(),
    source_page: sourcePage,
  }
  const email = data.email?.trim()
  if (email) body.email = email
  const notes = data.notes?.trim()
  if (notes) body.notes = notes

  const response = await fetch(
    `/api/v1/website/companies/${data.companyUuid}/leads/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to submit lead')
  }
}

export type PublicGalleryMaterial = {
  uuid: string
  name: string
  description?: string | null
  type?: string
  group_uuid?: string
  producer?: string | null
  color?: string | null
  collection?: string | null
  thickness?: string | null
  url?: string | null
}

export type PublicGalleryPhoto = {
  uuid: string
  url: string
  category?: string | null
  name?: string | null
  description?: string | null
  created_at?: string
  updated_at?: string
}

export type PublicGalleryOrder = {
  uuid: string | null
  number?: string | null
  name?: string | null
  description?: string | null
  materials: PublicGalleryMaterial[]
  photos: PublicGalleryPhoto[]
}

export type ListPublicGalleryResponse = {
  orders: PublicGalleryOrder[]
  total: number
  skip: number
  limit: number | null
}

export type WebsiteMaterial = PublicGalleryMaterial

export type ListWebsiteMaterialsResponse = {
  materials: WebsiteMaterial[]
  total: number
  skip: number
  limit: number | null
}

function parseUuid(v: unknown): string | null {
  if (v == null) return null
  const s = String(v).trim()
  return s || null
}

function parsePublicGalleryMaterial(raw: unknown): PublicGalleryMaterial | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const uuid = parseUuid(o.uuid)
  const name = o.name != null ? String(o.name) : ''
  if (!uuid || !name) return null
  return {
    uuid,
    name,
    description: o.description == null ? null : String(o.description),
    type: o.type == null ? undefined : String(o.type),
    group_uuid: o.group_uuid == null ? undefined : String(o.group_uuid),
    producer: o.producer == null ? null : String(o.producer),
    color: o.color == null ? null : String(o.color),
    collection: o.collection == null ? null : String(o.collection),
    thickness: o.thickness == null ? null : String(o.thickness),
    url: o.url == null ? null : String(o.url),
  }
}

function parsePublicGalleryPhoto(raw: unknown): PublicGalleryPhoto | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const uuid = parseUuid(o.uuid)
  const url = o.url != null ? String(o.url) : ''
  if (!uuid || !url) return null
  return {
    uuid,
    url,
    category: o.category == null ? null : String(o.category),
    name: o.name == null ? null : String(o.name),
    description: o.description == null ? null : String(o.description),
    created_at: o.created_at == null ? undefined : String(o.created_at),
    updated_at: o.updated_at == null ? undefined : String(o.updated_at),
  }
}

function parsePublicGalleryOrder(raw: unknown): PublicGalleryOrder | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const photosRaw = o.photos
  if (!Array.isArray(photosRaw)) return null
  const photos: PublicGalleryPhoto[] = []
  for (const p of photosRaw) {
    const photo = parsePublicGalleryPhoto(p)
    if (photo) photos.push(photo)
  }
  const materialsRaw = o.materials
  const materials: PublicGalleryMaterial[] = []
  if (Array.isArray(materialsRaw)) {
    for (const m of materialsRaw) {
      const mat = parsePublicGalleryMaterial(m)
      if (mat) materials.push(mat)
    }
  }
  return {
    uuid: parseUuid(o.uuid),
    number: o.number == null ? null : String(o.number),
    name: o.name == null ? null : String(o.name),
    description: o.description == null ? null : String(o.description),
    materials,
    photos,
  }
}

function normalizeListPublicGalleryResponse(body: unknown): ListPublicGalleryResponse {
  const empty: ListPublicGalleryResponse = { orders: [], total: 0, skip: 0, limit: 0 }
  if (!body || typeof body !== 'object') return empty
  const anyBody = body as Record<string, unknown>

  if (Array.isArray(anyBody.orders)) {
    const orders: PublicGalleryOrder[] = []
    for (const item of anyBody.orders) {
      const order = parsePublicGalleryOrder(item)
      if (order && order.photos.length > 0) orders.push(order)
    }
    return {
      orders,
      total: typeof anyBody.total === 'number' ? anyBody.total : orders.length,
      skip: typeof anyBody.skip === 'number' ? anyBody.skip : 0,
      limit: typeof anyBody.limit === 'number' ? anyBody.limit : null,
    }
  }

  if (Array.isArray(anyBody.images)) {
    const images = anyBody.images as Record<string, unknown>[]
    const orders: PublicGalleryOrder[] = images.map((img, i) => {
      const photo = parsePublicGalleryPhoto(img)
      return {
        uuid: `legacy-${i}`,
        number: null,
        name: img?.name != null ? String(img.name) : null,
        description: img?.description != null ? String(img.description) : null,
        materials: [],
        photos: photo
          ? [photo]
          : [],
      }
    }).filter((o) => o.photos.length > 0)
    return {
      orders,
      total: typeof anyBody.total === 'number' ? anyBody.total : orders.length,
      skip: typeof anyBody.skip === 'number' ? anyBody.skip : 0,
      limit: typeof anyBody.limit === 'number' ? anyBody.limit : orders.length,
    }
  }

  return empty
}

type ApiErrorBody = {
  status?: string
  code?: string
  detail?: unknown
}

const GALLERY_LIST_ERROR_BY_CODE: Record<string, string> = {
  company_not_found:
    'компания с таким UUID не найдена или в архиве',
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

export async function listPublicGallery(input: {
  companyUuid: string
  category?: string
  skip?: number
  limit?: number
}): Promise<ListPublicGalleryResponse> {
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
  const body = (await response.json()) as unknown
  return normalizeListPublicGalleryResponse(body)
}

export async function listWebsiteMaterials(input: {
  companyUuid: string
  skip?: number
  limit?: number
}): Promise<ListWebsiteMaterialsResponse> {
  const url = new URL(`/api/v1/website/companies/${input.companyUuid}/materials/`, window.location.origin)
  if (typeof input.skip === 'number') url.searchParams.set('skip', String(input.skip))
  if (typeof input.limit === 'number') url.searchParams.set('limit', String(input.limit))

  const response = await fetch(url.toString(), { method: 'GET' })
  if (!response.ok) {
    let detail = response.statusText || 'ошибка сервера'
    try {
      const body = (await response.json()) as ApiErrorBody
      if (typeof body.detail === 'string') detail = body.detail
      else if (body.code) detail = body.code.replaceAll('_', ' ')
    } catch {
      // ignore
    }
    throw new Error(`Не удалось загрузить материалы (${response.status}): ${detail}`)
  }

  const body = (await response.json()) as Record<string, unknown>
  const raw = body.materials
  const materials: WebsiteMaterial[] = []
  if (Array.isArray(raw)) {
    for (const item of raw) {
      const m = parsePublicGalleryMaterial(item)
      if (m) materials.push(m)
    }
  }
  return {
    materials,
    total: typeof body.total === 'number' ? body.total : materials.length,
    skip: typeof body.skip === 'number' ? body.skip : 0,
    limit: typeof body.limit === 'number' ? body.limit : (body.limit as number | null),
  }
}

export async function getWebsiteMaterial(input: {
  companyUuid: string
  materialUuid: string
}): Promise<WebsiteMaterial> {
  const response = await fetch(
    `/api/v1/website/companies/${input.companyUuid}/materials/${input.materialUuid}/`,
    { method: 'GET' },
  )
  if (!response.ok) {
    let detail = response.statusText || 'ошибка сервера'
    try {
      const body = (await response.json()) as ApiErrorBody
      if (typeof body.detail === 'string') detail = body.detail
      else if (body.code) detail = body.code.replaceAll('_', ' ')
    } catch {
      // ignore
    }
    throw new Error(`Не удалось загрузить материал (${response.status}): ${detail}`)
  }
  const json = (await response.json()) as unknown
  const parsed = parsePublicGalleryMaterial(json)
  if (!parsed) throw new Error('Некорректный ответ сервера')
  return parsed
}

export type WebsiteOrderPhoto = PublicGalleryPhoto & {
  is_published: boolean
}

export type ManagerGalleryOrder = {
  officeUuid: string
  order_uuid: string
  order_number: string | null
  order_name: string | null
  order_description: string | null
  materials: PublicGalleryMaterial[]
  photos: WebsiteOrderPhoto[]
}

export type ListManagerGalleryOrdersResponse = {
  orders: ManagerGalleryOrder[]
  total: number
  skip: number
  limit: number | null
}

function parseWebsiteOrderPhoto(raw: unknown): WebsiteOrderPhoto | null {
  const base = parsePublicGalleryPhoto(raw)
  if (!base) return null
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  return {
    ...base,
    is_published: Boolean(o.is_published),
  }
}

function parseManagerOrder(raw: unknown, officeUuid: string): ManagerGalleryOrder | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const orderUuid = parseUuid(o.order_uuid)
  if (!orderUuid) return null
  const photosRaw = o.photos
  const photos: WebsiteOrderPhoto[] = []
  if (Array.isArray(photosRaw)) {
    for (const p of photosRaw) {
      const photo = parseWebsiteOrderPhoto(p)
      if (photo) photos.push(photo)
    }
  }
  const materialsRaw = o.materials
  const materials: PublicGalleryMaterial[] = []
  if (Array.isArray(materialsRaw)) {
    for (const m of materialsRaw) {
      const mat = parsePublicGalleryMaterial(m)
      if (mat) materials.push(mat)
    }
  }
  return {
    officeUuid,
    order_uuid: orderUuid,
    order_number: o.order_number == null ? null : String(o.order_number),
    order_name: o.order_name == null ? null : String(o.order_name),
    order_description: o.order_description == null ? null : String(o.order_description),
    materials,
    photos,
  }
}

export async function listWebsiteOrdersWithPhotos(input: {
  companyUuid: string
  officeUuid: string
  accessToken: string
  skip?: number
  limit?: number | null
}): Promise<ListManagerGalleryOrdersResponse> {
  const url = new URL(
    `/api/v1/website/companies/${input.companyUuid}/offices/${input.officeUuid}/orders`,
    window.location.origin,
  )
  if (typeof input.skip === 'number') url.searchParams.set('skip', String(input.skip))
  if (input.limit != null) url.searchParams.set('limit', String(input.limit))

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: { Authorization: `Bearer ${input.accessToken}` },
  })
  if (!response.ok) {
    let detail = response.statusText || 'ошибка сервера'
    try {
      const body = (await response.json()) as ApiErrorBody
      if (typeof body.detail === 'string') detail = body.detail
      else if (body.code) detail = body.code.replaceAll('_', ' ')
    } catch {
      // ignore
    }
    throw new Error(`Не удалось загрузить заказы (${response.status}): ${detail}`)
  }
  const body = (await response.json()) as Record<string, unknown>
  const ordersRaw = body.orders
  const orders: ManagerGalleryOrder[] = []
  if (Array.isArray(ordersRaw)) {
    for (const row of ordersRaw) {
      const order = parseManagerOrder(row, input.officeUuid)
      if (order) orders.push(order)
    }
  }
  return {
    orders,
    total: typeof body.total === 'number' ? body.total : orders.length,
    skip: typeof body.skip === 'number' ? body.skip : 0,
    limit: typeof body.limit === 'number' ? body.limit : (body.limit as number | null),
  }
}

export type WebsiteOrder = {
  uuid: string
  number: string | null
  name: string | null
  description: string | null
}

export async function updateWebsiteOrder(input: {
  companyUuid: string
  officeUuid: string
  orderUuid: string
  accessToken: string
  patch: {
    name?: string | null
    description?: string | null
  }
}): Promise<WebsiteOrder> {
  const response = await fetch(
    `/api/v1/website/companies/${input.companyUuid}/offices/${input.officeUuid}/orders/${input.orderUuid}/`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${input.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input.patch),
    },
  )
  if (!response.ok) {
    let detail = response.statusText || 'ошибка сервера'
    try {
      const body = (await response.json()) as ApiErrorBody
      if (typeof body.detail === 'string') detail = body.detail
      else if (body.code) detail = body.code.replaceAll('_', ' ')
    } catch {
      // ignore
    }
    throw new Error(`Не удалось сохранить заказ (${response.status}): ${detail}`)
  }
  const json = (await response.json()) as Record<string, unknown>
  const uuid = parseUuid(json.uuid)
  if (!uuid) throw new Error('Некорректный ответ сервера')
  return {
    uuid,
    number: json.number == null ? null : String(json.number),
    name: json.name == null ? null : String(json.name),
    description: json.description == null ? null : String(json.description),
  }
}

export async function updateWebsiteOrderPhoto(input: {
  companyUuid: string
  officeUuid: string
  orderUuid: string
  attachmentUuid: string
  accessToken: string
  patch: {
    is_published?: boolean
    name?: string | null
    description?: string | null
    category?: string | null
  }
}): Promise<WebsiteOrderPhoto> {
  const response = await fetch(
    `/api/v1/website/companies/${input.companyUuid}/offices/${input.officeUuid}/orders/${input.orderUuid}/photos/${input.attachmentUuid}/`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${input.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input.patch),
    },
  )
  if (!response.ok) {
    let detail = response.statusText || 'ошибка сервера'
    try {
      const body = (await response.json()) as ApiErrorBody
      if (typeof body.detail === 'string') detail = body.detail
      else if (body.code) detail = body.code.replaceAll('_', ' ')
    } catch {
      // ignore
    }
    throw new Error(`Не удалось сохранить фото (${response.status}): ${detail}`)
  }
  const json = (await response.json()) as unknown
  const parsed = parseWebsiteOrderPhoto(json)
  if (!parsed) throw new Error('Некорректный ответ сервера')
  return parsed
}

export type WebsiteNews = {
  uuid: string
  url: string
  header: string
  description: string
  created_at: string
  updated_at: string
}

export type ListWebsiteNewsResponse = {
  news: WebsiteNews[]
  total: number
  skip: number
  limit: number | null
}

const NEWS_LIST_ERROR_BY_CODE: Record<string, string> = {
  company_not_found: 'компания с таким UUID не найдена или в архиве',
  not_found: 'ресурс не найден',
}

function newsListErrorDetail(response: Response, body: ApiErrorBody | null): string {
  if (body && typeof body.detail === 'string') return body.detail
  const code = body?.code
  if (code && NEWS_LIST_ERROR_BY_CODE[code]) return NEWS_LIST_ERROR_BY_CODE[code]
  if (code) return code.replaceAll('_', ' ')
  return response.statusText || 'ошибка сервера'
}

export async function listWebsiteNews(input: {
  companyUuid: string
  skip?: number
  limit?: number | null
}): Promise<ListWebsiteNewsResponse> {
  const url = new URL(`/api/v1/website/companies/${input.companyUuid}/news/`, window.location.origin)
  if (typeof input.skip === 'number') url.searchParams.set('skip', String(input.skip))
  if (input.limit != null) url.searchParams.set('limit', String(input.limit))

  const response = await fetch(url.toString(), { method: 'GET' })
  if (!response.ok) {
    let body: ApiErrorBody | null = null
    try {
      body = (await response.json()) as ApiErrorBody
    } catch {
      // ignore non-JSON error bodies
    }
    const detail = newsListErrorDetail(response, body)
    throw new Error(`Не удалось загрузить новости (${response.status}): ${detail}`)
  }
  return (await response.json()) as ListWebsiteNewsResponse
}

export async function createWebsiteNews(input: {
  companyUuid: string
  header: string
  description: string
  file: File
  accessToken: string
}): Promise<WebsiteNews> {
  const form = new FormData()
  form.set('file', input.file)
  form.set('header', input.header)
  form.set('description', input.description)

  const response = await fetch(`/api/v1/website/companies/${input.companyUuid}/news/`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${input.accessToken}`,
    },
    body: form,
  })

  if (!response.ok) {
    let detail = response.statusText || 'ошибка сервера'
    try {
      const body = (await response.json()) as ApiErrorBody
      if (typeof body.detail === 'string') detail = body.detail
      else if (body.code) detail = body.code.replaceAll('_', ' ')
    } catch {
      // ignore
    }
    throw new Error(`Не удалось опубликовать новость (${response.status}): ${detail}`)
  }

  return (await response.json()) as WebsiteNews
}

export async function updateWebsiteNews(input: {
  companyUuid: string
  newsUuid: string
  header: string
  description: string
  file?: File | null
  accessToken: string
}): Promise<WebsiteNews> {
  const form = new FormData()
  if (input.file) form.set('file', input.file)
  form.set('header', input.header)
  form.set('description', input.description)

  const response = await fetch(
    `/api/v1/website/companies/${input.companyUuid}/news/${input.newsUuid}/`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${input.accessToken}`,
      },
      body: form,
    },
  )

  if (!response.ok) {
    let detail = response.statusText || 'ошибка сервера'
    try {
      const body = (await response.json()) as ApiErrorBody
      if (typeof body.detail === 'string') detail = body.detail
      else if (body.code) detail = body.code.replaceAll('_', ' ')
    } catch {
      // ignore
    }
    throw new Error(`Не удалось сохранить новость (${response.status}): ${detail}`)
  }

  return (await response.json()) as WebsiteNews
}

export async function deleteWebsiteNews(input: {
  companyUuid: string
  newsUuid: string
  accessToken: string
}): Promise<{ ok: true }> {
  const response = await fetch(
    `/api/v1/website/companies/${input.companyUuid}/news/${input.newsUuid}/`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${input.accessToken}`,
      },
    },
  )

  if (!response.ok) {
    let detail = response.statusText || 'ошибка сервера'
    try {
      const body = (await response.json()) as ApiErrorBody
      if (typeof body.detail === 'string') detail = body.detail
      else if (body.code) detail = body.code.replaceAll('_', ' ')
    } catch {
      // ignore
    }
    throw new Error(`Не удалось удалить новость (${response.status}): ${detail}`)
  }

  try {
    const body = (await response.json()) as unknown
    if (body && typeof body === 'object' && (body as { ok?: unknown }).ok === true) return { ok: true }
  } catch {
    // ignore
  }
  return { ok: true }
}
