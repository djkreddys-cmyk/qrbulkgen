import Link from "next/link"

import { MarketingShell } from "../../components/MarketingLayout"
import StructuredData from "../../components/StructuredData"
import { pricingCurrency, pricingTiers, siteUrl } from "../../lib/content"
import PricingPlans from "./PricingPlans"

export const metadata = {
  title: "Pricing | QRBulkGen",
  description: "Choose the QRBulkGen tier that fits single generation, bulk campaigns, and team visibility needs.",
  alternates: {
    canonical: `${siteUrl}/pricing`,
  },
  openGraph: {
    title: "Pricing | QRBulkGen",
    description: "Choose the QRBulkGen tier that fits single generation, bulk campaigns, and team visibility needs.",
    url: `${siteUrl}/pricing`,
    type: "website",
  },
}

export default function PricingPage() {
  return (
    <MarketingShell>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: pricingTiers.map((tier, index) => ({
            "@type": "Offer",
            position: index + 1,
            name: tier.name,
            price: tier.monthlyPrice,
            priceCurrency: pricingCurrency,
          })),
        }}
      />

      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 sm:py-14">
        <section className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-black text-slate-950 sm:text-4xl">
            QRBulkGen Pricing
          </h1>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Plans for single QR codes, bulk campaigns, and team workflows.
          </p>
        </section>

        <PricingPlans />

        <section className="grid gap-8 rounded-[2rem] bg-slate-950 px-8 py-10 text-white lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-slate-300">What happens next</p>
            <h2 className="mt-3 text-3xl font-bold">Move from landing page to actual product usage without confusion.</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Every pricing CTA points into signup, login, or generator flows so the product funnel stays
              coherent from first visit to first generated asset.
            </p>
          </div>
          <div className="grid gap-4">
            <Link href="/generate" className="rounded-3xl bg-white/10 px-5 py-5 font-semibold hover:bg-white/20">
              Open generator
            </Link>
            <Link href="/#insights" className="rounded-3xl bg-white/10 px-5 py-5 font-semibold hover:bg-white/20">
              Read launch insights
            </Link>
            <Link href="/bulk-qr-codes" className="rounded-3xl bg-white/10 px-5 py-5 font-semibold hover:bg-white/20">
              Explore bulk QR landing page
            </Link>
          </div>
        </section>
      </main>
    </MarketingShell>
  )
}
