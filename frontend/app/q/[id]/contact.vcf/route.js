import { fetchManagedLink, MANAGED_QR_ID_PATTERN } from "../../../../lib/managed-qr"
import { getContactVCard } from "../../../../lib/vcard.mjs"

const noStore = { "Cache-Control": "no-store" }

export async function GET(_request, { params }) {
  const { id } = await params
  if (!MANAGED_QR_ID_PATTERN.test(id)) {
    return new Response(null, { status: 404, headers: noStore })
  }

  const link = await fetchManagedLink(id)
  if (link?.qrType === "vCard" && link.isExpired) {
    return new Response(null, { status: 410, headers: noStore })
  }

  const card = getContactVCard(link)
  if (!card) return new Response(null, { status: 404, headers: noStore })

  return new Response(card, {
    headers: {
      ...noStore,
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="contact.vcf"',
      "X-Content-Type-Options": "nosniff",
    },
  })
}
