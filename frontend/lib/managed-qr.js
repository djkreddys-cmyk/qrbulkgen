export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api"
export const MANAGED_QR_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export async function fetchManagedLink(linkId) {
  const response = await fetch(`${API_BASE_URL}/public/qr-links/${linkId}`, {
    cache: "no-store",
  })

  if (response.status === 404) return null

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(data?.error?.message || "Unable to load QR destination")
  }
  return data?.link || null
}
