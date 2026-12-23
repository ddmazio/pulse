"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CtaButton, MaskIcon, RoundButton, ScreenTitle, TextField } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { RISK_LABEL, duration, eur, type RiskLevel } from "@/lib/price"
import { sessionPrice, setSession, useClock, useStore } from "@/lib/session-store"
import { useFrom } from "@/lib/use-from"
import { href } from "../types"
import { BackButton } from "../trail"
import { UnusualHereSheet, usePlace } from "./_place"
import { KIND_PHRASE, byFit, fitAt, type Fit } from "@/lib/activity-places"
import { cn } from "cn"

/**
 * Sports people do in Portugal that aren't one of the main tiles, A to Z, each with the risk
 * level that prices it. Kitesurfing isn't covered yet (12.3), so it sits last. The list is grouped by
 * where the person is (lib/activity-places): what fits first, then what's less usual (asked about),
 * then water activities far from water (12.11 Not available here).
 */
const SPORTS: { name: string; risk?: RiskLevel; icon: string; notCovered?: boolean }[] = [
  { name: "Adapted canoeing", risk: "medium", icon: "wheelchair" },
  { name: "Basketball", risk: "medium", icon: "basket" },
  { name: "Beach volleyball", risk: "low", icon: "volley" },
  { name: "Bodyboarding", risk: "medium", icon: "bodyboard" },
  { name: "Climbing", risk: "high", icon: "mountain" },
  { name: "CrossFit", risk: "medium", icon: "kettlebell" },
  { name: "Golf", risk: "low", icon: "golf" },
  { name: "Gym and fitness", risk: "low", icon: "dumbbell" },
  { name: "Handbike", risk: "medium", icon: "wheelchair" },
  { name: "Kayaking", risk: "medium", icon: "kayak" },
  { name: "Mountain biking", risk: "high", icon: "bike" },
  { name: "Padel", risk: "medium", icon: "racket" },
  { name: "Rugby", risk: "high", icon: "rugby" },
  { name: "Skateboarding", risk: "high", icon: "skate" },
  { name: "Skiing and snowboarding", risk: "high", icon: "snow" },
  { name: "Stand up paddle", risk: "low", icon: "sup" },
  { name: "Surfing", risk: "high", icon: "wave" },
  { name: "Swimming", risk: "low", icon: "swim" },
  { name: "Tennis", risk: "low", icon: "tennis" },
  { name: "Trail running", risk: "medium", icon: "run" },
  { name: "Yoga and pilates", risk: "low", icon: "yoga" },
  { name: "Kitesurfing", icon: "wind", notCovered: true },
]

/**
 * 05.2 Other activity · Figma 254:2657 — search, then pick from the list. A sport that isn't listed
 * can be added by name. Its risk is never the person's call (picking "Low" to pay less is moral
 * hazard): it's priced as medium and reviewed by us. A close match on the list ("skate" →
 * Skateboarding) is offered first, as "Did you mean…?".
 * Opened from 01.2 (?from=01-2) it returns to the simulator; from 05.1 it goes on to the quote.
 */
export default function OtherActivity() {
  const router = useRouter()
  const from = useFrom()
  const done = href(from ?? "05-4")
  const { session } = useStore()
  const now = useClock()
  const [q, setQ] = React.useState("")
  const [custom, setCustom] = React.useState<{ name: string; risk: RiskLevel; like?: string } | null>(null)
  const risk: RiskLevel = custom?.risk ?? "medium"

  const query = q.trim().toLowerCase()
  const list = SPORTS.filter((s) => !query || s.name.toLowerCase().includes(query))
  // what fits where the person is comes first; not-covered ones stay last
  const place = usePlace()
  const [unusual, setUnusual] = React.useState<(typeof SPORTS)[number] | null>(null)
  const fitOf = (s: (typeof SPORTS)[number]): Fit | "notCovered" => (s.notCovered ? "notCovered" : fitAt(s.name, place))
  const sorted = [...byFit(list.filter((s) => !s.notCovered), (s) => s.name, place), ...list.filter((s) => s.notCovered)]
  const GROUP: Record<Fit | "notCovered", string> = {
    fits: `Good ${KIND_PHRASE[place.kind]}`,
    unusual: `Less usual ${KIND_PHRASE[place.kind]}`,
    unavailable: `Not available at ${place.name}`,
    notCovered: "Not covered yet",
  }
  const exact = SPORTS.some((s) => s.name.toLowerCase() === query)
  const price = custom ? sessionPrice({ ...session, activity: "other", otherName: custom.name, otherRisk: risk, gear: false }, now) : null
  const RANK: Record<RiskLevel, number> = { low: 0, medium: 1, high: 2 }
  const near = list.find((s) => !s.notCovered && s.risk)
  const closeRisk: RiskLevel | null = query.length >= 2 && near?.risk ? (RANK[near.risk] > RANK.medium ? near.risk : "medium") : null
  const hourly = sessionPrice({ ...session, activity: "other", otherName: "x", otherRisk: risk, gear: false, durationMin: 60 }, now).total
  // "Skate", not "skate": a name typed in lowercase still reads as a name
  const typed = q.trim().replace(/^\p{L}/u, (c) => c.toUpperCase())

  const choose = (s: (typeof SPORTS)[number]) => {
    setSession({ activity: "other", otherName: s.name, otherRisk: s.risk!, gear: false })
    router.push(done)
  }
  const pick = (s: (typeof SPORTS)[number]) => {
    if (s.notCovered) return router.push(href("12-3"))
    const fit = fitAt(s.name, place)
    if (fit === "unavailable") return router.push(`${href("12-11")}?activity=${encodeURIComponent(s.name)}`)
    if (fit === "unusual") return setUnusual(s)
    choose(s)
  }

  return (
    <PhoneScreen
      left={<BackButton fallback={href(from ?? "05-1")} />}
      title="Other activity"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        custom ? (
          <CtaButton
            price={price ? eur(price.total) : undefined}
            onClick={() => {
              setSession({ activity: "other", otherName: custom.name, otherRisk: risk, gear: false })
              router.push(done)
            }}
          >
            {from ? "Use this activity" : "See quote"}
          </CtaButton>
        ) : undefined
      }
    >
      <ScreenTitle>What are you doing?</ScreenTitle>
      {custom ? (
        <>
          <div className="flex items-center justify-between gap-3 rounded-[20px] bg-surface-card px-[18px] py-3.5">
            <span className="flex flex-col leading-[1.32]">
              <span className="text-[13px] font-medium text-text-secondary">Your activity</span>
              <span className="text-[17px] leading-[1.2] font-semibold">{custom.name}</span>
            </span>
            <button
              type="button"
              onClick={() => setCustom(null)}
              className="min-h-11 px-2 text-[13px] font-semibold text-text-primary underline underline-offset-2"
            >
              Change
            </button>
          </div>
          <div className="flex flex-col gap-1.5 rounded-[20px] bg-surface-info px-[18px] py-3.5 leading-[1.32]">
            <p className="text-[15px] font-semibold">
              {RISK_LABEL[risk]}, about {eur(hourly)} an hour
            </p>
            <p className="text-[14px] font-medium text-text-secondary-on-info">
              {custom.like
                ? `Priced like ${custom.like}, the closest activity on our list.`
                : `We price activities we don't list as medium risk and review them. If ${custom.name} turns out riskier, we'll tell you before your next session.`}
            </p>
          </div>
          {price && (
            <p aria-live="polite" className="text-[14px] leading-[1.32] font-medium text-text-secondary">
              {custom.name}, {duration(session.durationMin)}. Estimate {eur(price.total)}
            </p>
          )}
        </>
      ) : (
        <>
          <TextField
            label="Search"
            type="search"
            autoComplete="off"
            placeholder="e.g. padel, climbing"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <div className="flex flex-col rounded-[28px] bg-surface-card px-4 py-1.5">
            {sorted.map((s, i) => {
              const fit = fitOf(s)
              // group headers only on the full list, not while searching
              const header = !query && (i === 0 || fitOf(sorted[i - 1]) !== fit)
              return (
                <React.Fragment key={s.name}>
                  {header && (
                    <p className="pt-3 pb-1 text-[13px] leading-[1.32] font-semibold text-text-secondary">{GROUP[fit]}</p>
                  )}
              <button
                type="button"
                onClick={() => pick(s)}
                className={cn(
                  "flex min-h-14 w-full items-center gap-3 border-b border-border-subtle py-3 text-left last:border-b-0",
                  fit === "unavailable" && "opacity-60"
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-muted text-text-primary",
                    fit !== "fits" && "border-[1.5px] border-dashed border-border-strong/40 bg-transparent text-text-secondary"
                  )}
                >
                  <MaskIcon src={`/icons/f05/${s.icon}.svg`} width={20} height={20} box={20} />
                </span>
                <span className="flex flex-1 flex-col gap-0.5 leading-[1.32]">
                  <span className={cn("text-[15px] font-semibold", fit === "fits" ? "text-text-primary" : "text-text-secondary")}>{s.name}</span>
                  <span className="text-[13px] text-text-secondary">
                    {s.notCovered ? "Not covered yet" : fit === "unavailable" ? "No water nearby" : RISK_LABEL[s.risk!]}
                  </span>
                </span>
                {s.notCovered || fit === "unavailable" ? (
                  <span className="text-[17px] leading-[1.32] font-medium text-text-secondary">×</span>
                ) : (
                  <MaskIcon src="/icons/f05/chevron.svg" width={18} height={18} box={18} className="text-text-primary" />
                )}
              </button>
                </React.Fragment>
              )
            })}
            {query.length >= 2 && list.length > 0 && !exact && (
              <p className="order-first border-b border-border-subtle py-3 text-[14px] font-semibold text-text-primary">
                Did you mean {list[0].name}?
              </p>
            )}
            {query.length >= 2 && !exact && (
              <button
                type="button"
                // a close match sets the floor: "Skate" is priced like Skateboarding, never lower than medium
                onClick={() => setCustom(closeRisk ? { name: typed, risk: closeRisk, like: near!.name } : { name: typed, risk: "medium" })}
                className="flex min-h-14 w-full items-center gap-3 border-t border-border-subtle py-3 text-left first:border-t-0"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-muted text-[20px] font-semibold text-text-primary">
                  +
                </span>
                <span className="flex flex-1 flex-col gap-0.5 leading-[1.32]">
                  <span className="text-[15px] font-semibold text-text-primary">{list.length > 0 ? `No, use “${typed}”` : `Use “${typed}”`}</span>
                  <span className="text-[13px] text-text-secondary">
                    {closeRisk ? `Priced like ${near!.name}.` : "Not on the list: priced as medium risk."}
                  </span>
                </span>
              </button>
            )}
          </div>
        </>
      )}
      {unusual && (
        <UnusualHereSheet
          activity={unusual.name}
          place={place}
          onClose={() => setUnusual(null)}
          onContinue={() => {
            setUnusual(null)
            choose(unusual)
          }}
        />
      )}
    </PhoneScreen>
  )
}
