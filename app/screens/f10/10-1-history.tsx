"use client"

import * as React from "react"
import Link from "next/link"
import { FileTextIcon } from "lucide-react"
import { cn } from "cn"
import { BottomNav, Chip, RoundButton, SportIcon } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { calculatePrice, duration, eur } from "@/lib/price"
import { href } from "../types"
import { Greeting } from "../greeting"

const FILTERS = ["All", "Sessions", "Claims"] as const

/** This month's sessions (prototype data). Today's matches 10.3; together they make the 3h40 on Home. */
const SESSIONS = [
  { sport: "football", title: "Football at Parque da Cidade", day: 26, when: "Today", min: 48, price: calculatePrice({ activity: "football", durationMin: 48, gear: true, startHour: 18 }).total },
  { sport: "surfing", title: "Surf at Ericeira", day: 23, when: "23 Nov", min: 60, price: calculatePrice({ activity: "other", otherRisk: "high", durationMin: 60, gear: false, startHour: 10 }).total },
  { sport: "cycling", title: "Cycling", day: 18, when: "18 Nov", min: 30, price: calculatePrice({ activity: "cycling", durationMin: 30, gear: false, startHour: 10 }).total },
  { sport: "football", title: "Football at Parque da Cidade", day: 8, when: "8 Nov", min: 82, price: calculatePrice({ activity: "football", durationMin: 82, gear: false, startHour: 10 }).total },
] as const

/**
 * 10.1 History · the month in one card (one bar per session, in its sport's colour, on the day it
 * happened), a claim that needs something, filters, then sessions and claims.
 */
export default function History() {
  const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("All")
  const showClaims = filter !== "Sessions"
  const showSessions = filter !== "Claims"
  const total = SESSIONS.reduce((s, x) => s + x.min, 0)
  const max = Math.max(...SESSIONS.map((s) => s.min))
  return (
    <PhoneScreen
      left={<Greeting />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      nav={<BottomNav tab="history" />}
    >
      <h1 className="sr-only">History</h1>
      <div className="flex flex-col gap-1 rounded-[28px] bg-surface-card p-[18px]">
        <p className="font-title text-[40px] leading-none font-bold tracking-[-0.03em]">{duration(total)}</p>
        <p className="text-[14px] font-medium text-text-secondary">covered in {SESSIONS.length} sessions in November</p>
        <div className="relative mt-4 flex h-[104px] items-end justify-between border-b-2 border-dotted border-violet-500 pb-0.5" aria-label="Minutes covered per day in November">
          {Array.from({ length: 30 }, (_, i) => {
            const s = SESSIONS.find((x) => x.day === i + 1)
            return (
              <span
                key={i}
                data-sport={s?.sport}
                title={s ? `${s.when}: ${duration(s.min)}` : undefined}
                className={cn("w-1.5 rounded-full", s ? "bg-ground-strong" : "bg-transparent")}
                style={{ height: s ? Math.max(14, (s.min / max) * 96) : 0 }}
              />
            )
          })}
        </div>
        <div className="mt-1.5 flex justify-between text-[12px] font-medium text-text-secondary" aria-hidden>
          {[1, 8, 15, 22, 30].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
      </div>
      {showClaims && (
        <Link href={href("11-7")} className="flex items-center gap-3 rounded-[24px] bg-surface-pending p-4 transition-opacity hover:opacity-90">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-card">
            <FileTextIcon className="size-5" strokeWidth={1.75} aria-hidden />
          </span>
          <span className="flex flex-1 flex-col gap-0.5">
            <span className="text-[15px] font-semibold">Knee claim</span>
            <span className="text-[13px] font-medium">Medical report still needed</span>
          </span>
          <span className="text-[14px] font-semibold">Send</span>
        </Link>
      )}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Chip key={f} selected={filter === f} onClick={() => setFilter(f)}>
            {f}
          </Chip>
        ))}
      </div>
      {showSessions && (
        <ul className="flex flex-col rounded-[28px] bg-surface-card px-[18px] py-1.5">
          {SESSIONS.map((s) => (
            <li key={s.when}>
              <Link href={href("10-3")} data-sport={s.sport} className="flex items-center gap-3 py-3 transition-opacity hover:opacity-80">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ground">
                  <SportIcon name={s.sport} size={20} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-[15px] leading-[1.2] font-semibold">{s.title}</span>
                  <span className="text-[13px] font-medium text-text-secondary">
                    {s.when}, {duration(s.min)}
                  </span>
                </span>
                <span className="text-[15px] font-semibold tabular-nums">{eur(s.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PhoneScreen>
  )
}
