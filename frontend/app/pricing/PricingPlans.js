"use client"

import { useState } from "react"
import Link from "next/link"

import { formatPlanPrice, pricingTiers } from "../../lib/content"

const billingPeriods = [
  { months: 1, label: "Monthly", priceLabel: "per month" },
  { months: 3, label: "Quarterly", priceLabel: "per quarter" },
  { months: 6, label: "6 Months", priceLabel: "per 6 months" },
  { months: 12, label: "Yearly", priceLabel: "per year" },
]

export default function PricingPlans() {
  const [period, setPeriod] = useState(billingPeriods[0])

  return (
    <section aria-label="Pricing plans" className="space-y-7">
      <fieldset className="mx-auto w-full max-w-md">
        <legend className="mb-2 text-center text-sm font-semibold text-slate-700">Billing period</legend>
        <div className="grid grid-cols-2 gap-1 rounded-lg border border-slate-200 bg-white p-1 min-[420px]:grid-cols-4">
          {billingPeriods.map((option) => (
            <label key={option.months} className="min-w-0 cursor-pointer">
              <input
                className="peer sr-only"
                type="radio"
                name="billing-period"
                value={option.months}
                checked={period === option}
                onChange={() => setPeriod(option)}
              />
              <span className="flex min-h-11 items-center justify-center rounded-md px-2 py-2 text-center text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 peer-checked:bg-slate-950 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sky-600">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 lg:grid-cols-3">
        {pricingTiers.map((tier) => {
          const price = tier.termPrices?.[period.months] ?? tier.monthlyPrice
          const savings = price === null ? 0 : tier.monthlyPrice * period.months - price

          return (
            <article
              key={tier.name}
              className={`flex min-w-0 flex-col rounded-[2rem] border p-6 shadow-sm sm:p-8 lg:p-6 xl:p-8 ${
                tier.featured
                  ? "border-slate-950 bg-slate-950 text-white shadow-[0_18px_60px_rgba(15,23,42,0.16)]"
                  : "border-slate-200/80 bg-white/90 text-slate-950"
              }`}
            >
              <h2 className={`text-sm font-semibold uppercase ${tier.featured ? "text-slate-300" : "text-slate-500"}`}>
                {tier.name}
              </h2>
              <p aria-live={price > 0 ? "polite" : undefined} aria-atomic="true" className="mt-4 tabular-nums">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className={`font-black ${price === null ? "text-3xl" : "text-4xl"}`}>
                    {formatPlanPrice(price)}
                  </span>
                  {savings > 0 && (
                    <span className="rounded-md bg-emerald-100 px-2 py-1 text-sm font-semibold text-emerald-950">
                      Save {formatPlanPrice(savings)}
                    </span>
                  )}
                </span>
                {price > 0 && (
                  <span className={`mt-1 block text-sm font-medium ${tier.featured ? "text-slate-300" : "text-slate-600"}`}>
                    {period.priceLabel}
                  </span>
                )}
              </p>
              <p className={`mt-3 ${tier.featured ? "text-slate-300" : "text-slate-600"}`}>{tier.billing}</p>
              <p className={`mt-6 leading-7 ${tier.featured ? "text-slate-200" : "text-slate-600"}`}>{tier.summary}</p>
              <ul className={`mt-6 space-y-3 ${tier.featured ? "text-slate-100" : "text-slate-700"}`}>
                {tier.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  href={tier.ctaHref}
                  className={`inline-flex rounded-full px-5 py-3 text-sm font-semibold ${
                    tier.featured ? "bg-white text-slate-950" : "bg-slate-950 text-white"
                  }`}
                >
                  {tier.ctaLabel}
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
