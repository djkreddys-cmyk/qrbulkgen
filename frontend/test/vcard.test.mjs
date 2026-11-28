import assert from "node:assert/strict"
import test from "node:test"

import { buildVCard, getContactVCard } from "../lib/vcard.mjs"

test("serializes contact fields with vCard 3.0 separators and CRLF", () => {
  const card = buildVCard({
    firstName: "Ana Maria",
    lastName: "Doe",
    organization: "North, West",
    address: "10 Main; Apt 2\nBengaluru",
    vcardUrl: "https://example.com/?a=1;b=2",
  })
  assert.deepEqual(card.split("\r\n"), [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Doe;Ana Maria;;;",
    "FN:Ana Maria Doe",
    "ORG:North\\, West",
    "URL:https://example.com/?a=1;b=2",
    "ADR:;;10 Main\\; Apt 2\\nBengaluru;;;;",
    "END:VCARD",
    "",
  ])
  assert.equal(buildVCard({ vcardPhone: "1234" }), "")
})

test("repairs legacy cards even when bulk jobs have no saved contact fields", () => {
  const content = [
    "BEGIN:VCARD", "VERSION:3.0", "N:Doe;Ana Maria", "FN:Ana Maria Doe",
    "ORG:North, West", "TITLE:", "TEL:+15550100", "EMAIL:", "URL:",
    "ADR:;;10 Main", "Bengaluru", "END:VCARD",
  ].join("\n")
  const card = getContactVCard({ qrType: "vCard", content })
  assert.equal(card, buildVCard({
    firstName: "Ana Maria",
    lastName: "Doe",
    organization: "North, West",
    vcardPhone: "+15550100",
    address: "10 Main\nBengaluru",
  }))
})

test("keeps custom vCard properties and rejects expired or non-contact links", () => {
  const content = "BEGIN:VCARD\nVERSION:3.0\nN:Doe;Ana;;;\nFN:Ana Doe\nTEL;TYPE=CELL:+15550100\nEND:VCARD"
  const link = { qrType: "vCard", content }
  assert.equal(getContactVCard(link), content.replace(/\n/g, "\r\n") + "\r\n")
  assert.equal(getContactVCard({ ...link, isExpired: true }), "")
  assert.equal(getContactVCard({ ...link, qrType: "Text" }), "")
  assert.equal(getContactVCard({ ...link, content: "Not a contact" }), "")
})
