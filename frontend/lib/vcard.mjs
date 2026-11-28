function escapeVCardText(value) {
  return String(value ?? "").trim()
    .replace(/\\/g, "\\\\")
    .replace(/\r\n?|\n/g, "\\n")
    .replace(/[,;]/g, "\\$&")
}

export function buildVCard(fields = {}) {
  const first = escapeVCardText(fields.firstName)
  const last = escapeVCardText(fields.lastName)
  const name = [first, last].filter(Boolean).join(" ")
  if (!name) return ""

  const lines = ["BEGIN:VCARD", "VERSION:3.0", `N:${last};${first};;;`, `FN:${name}`]
  for (const [property, field] of [
    ["ORG", "organization"],
    ["TITLE", "jobTitle"],
    ["TEL", "vcardPhone"],
    ["EMAIL", "vcardEmail"],
    ["URL", "vcardUrl"],
  ]) {
    const value = property === "URL"
      ? String(fields[field] ?? "").trim().replace(/\r\n?|\n/g, "")
      : escapeVCardText(fields[field])
    if (value) lines.push(`${property}:${value}`)
  }
  const address = escapeVCardText(fields.address)
  if (address) lines.push(`ADR:;;${address};;;;`)

  return [...lines, "END:VCARD", ""].join("\r\n")
}

export function getContactVCard(link) {
  if (link?.qrType !== "vCard" || link.isExpired) return ""

  const content = String(link.resolvedTarget || link.content || "").trim().replace(/\r\n?|\n/g, "\n")
  if (!/^BEGIN:VCARD\n[^]*\nEND:VCARD$/i.test(content)) return ""

  // Older single and bulk jobs wrote the same fixed sequence of unescaped fields.
  const legacy = /^BEGIN:VCARD\nVERSION:3\.0\nN:([^;\n]*);([^;\n]*)\nFN:([^\n]*)\nORG:([^\n]*)\nTITLE:([^\n]*)\nTEL:([^\n]*)\nEMAIL:([^\n]*)\nURL:([^\n]*)\nADR:;;([^]*)\nEND:VCARD$/.exec(content)
  if (legacy) {
    const [, lastName, firstName, name, organization, jobTitle, vcardPhone, vcardEmail, vcardUrl, address] = legacy
    return buildVCard({
      lastName, firstName: firstName || (!lastName ? name : ""), organization, jobTitle,
      vcardPhone, vcardEmail, vcardUrl, address,
      ...link.targetPayload?.fields,
    })
  }

  return content.replace(/\n/g, "\r\n") + "\r\n"
}
