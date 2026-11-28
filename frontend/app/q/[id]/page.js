import { headers } from "next/headers"
import { notFound, redirect } from "next/navigation"

import ManagedQrClient from "./ManagedQrClient"
import { API_BASE_URL, fetchManagedLink, MANAGED_QR_ID_PATTERN } from "../../../lib/managed-qr"
import { getContactVCard } from "../../../lib/vcard.mjs"

const HOSTED_TRACKED_TYPES = new Set(["Rating", "Feedback", "PDF", "Image Gallery"])

export const dynamic = "force-dynamic"

function buildLocationHref(content) {
  const raw = String(content || "").trim()
  if (!raw) return ""
  if (/^https?:\/\//i.test(raw)) return raw
  const normalized = raw.replace(/^geo:/i, "")
  const [lat, lng] = normalized.split(",")
  if (!lat || !lng) return ""
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lat},${lng}`)}`
}

function normalizeKind(qrType, content) {
  if (["URL", "Youtube", "App Store", "PDF", "Image Gallery", "Rating", "Feedback"].includes(qrType)) {
    return "url"
  }
  if (["Email", "Phone", "SMS", "WhatsApp", "Event"].includes(qrType)) {
    return "action"
  }
  if (qrType === "Location") {
    return "location"
  }
  if (["vCard", "WIFI", "Text"].includes(qrType)) {
    return "content"
  }
  return /^https?:\/\//i.test(String(content || "").trim()) ? "url" : "content"
}

function withManagedLinkId(href, linkId) {
  const raw = String(href || "").trim()
  const managedId = String(linkId || "").trim()
  if (!raw || !managedId || !/^https?:\/\//i.test(raw)) return raw

  try {
    const parsed = new URL(raw)
    const isTrackedPath = ["/rate", "/feedback"].includes(parsed.pathname) || /^\/(pdf|gallery)\//.test(parsed.pathname)
    if (!isTrackedPath) return raw
    if (!parsed.searchParams.get("lid")) {
      parsed.searchParams.set("lid", managedId)
    }
    return parsed.toString()
  } catch {
    return raw
  }
}

async function trackManagedView(requestHeaders, link) {
  try {
    const forwardedFor = requestHeaders.get("x-forwarded-for") || ""
    const userAgent = requestHeaders.get("user-agent") || ""
    const referer = requestHeaders.get("referer") || ""

    await fetch(`${API_BASE_URL}/public/track-view`, {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        ...(forwardedFor ? { "x-forwarded-for": forwardedFor } : {}),
        ...(userAgent ? { "user-agent": userAgent } : {}),
        ...(referer ? { referer } : {}),
      },
      body: JSON.stringify({
        sourceUrl: String(link.resolvedTarget || link.content || "").trim(),
        title: link.title || link.qrType || "",
        targetKind: link.qrType || "",
        expired: Boolean(link.isExpired),
        linkId: link.id,
      }),
    }).catch(() => {})
  } catch {
    // ignore tracking failures on redirect path
  }
}

export default async function ManagedQrPage({ params }) {
  const resolvedParams = await params
  const linkId = String(resolvedParams?.id || "").trim()

  if (!MANAGED_QR_ID_PATTERN.test(linkId)) {
    notFound()
  }

  const link = await fetchManagedLink(linkId)
  if (!link) {
    notFound()
  }

  const resolvedContent = String(link.resolvedTarget || link.content || "").trim()
  const kind = normalizeKind(link.qrType || "", resolvedContent)
  const openHref =
    kind === "location"
      ? buildLocationHref(resolvedContent)
      : kind === "url" || kind === "action"
        ? withManagedLinkId(resolvedContent, link.id)
        : ""

  const shouldDirectJump = Boolean(
    link &&
      !link.isExpired &&
      openHref &&
      ["url", "action", "location"].includes(kind) &&
      String(link.qrType || "").trim() !== "WhatsApp",
  )

  if (shouldDirectJump) {
    if (!HOSTED_TRACKED_TYPES.has(String(link.qrType || "").trim())) {
      await trackManagedView(await headers(), link)
    }
    redirect(openHref)
  }

  return (
    <ManagedQrClient
      link={link}
      kind={kind}
      resolvedContent={resolvedContent}
      openHref={openHref}
      contactCard={getContactVCard(link)}
    />
  )
}
