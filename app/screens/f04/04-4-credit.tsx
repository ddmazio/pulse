"use client"

import * as React from "react"
import { ClockIcon } from "lucide-react"
import { CtaButton, RoundButton, ScreenTitle, SportIcon } from "@/components/pulse"
import { sportIconOf } from "@/components/pulse/ground-art"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { duration, eur } from "@/lib/price"
import { useStore } from "@/lib/session-store"
import { href } from "../types"

const day = (ms: number) => new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short" })

/**
 * 04.4 Credit · opened from the Credit card on Home. The balance, where each amount came from
 * (minutes not used), where it was spent, and the two rules: no expiry date, and it can't be paid
 * out. Credit from a session with an open claim waits for the decision.
 */
export default function Credit() {
  const { credit, history } = useStore()
  const rows = history
    .flatMap((h) => {
      const back = Math.max(0, Math.round(((h.paid ?? h.charged) - h.charged) * 100) / 100)
      const out = []
      if (h.creditUsed) out.push({ key: `${h.endedAt}-used`, sport: h.activity, title: h.activity, detail: `${day(h.endedAt)}, paid part of the session`, value: `− ${eur(h.creditUsed)}`, at: h.endedAt - 1 })
      if (back > 0)
        out.push({
          key: `${h.endedAt}-back`,
          sport: h.activity,
          title: `${h.activity} at ${h.place}`,
          detail: `${day(h.endedAt)}, used ${duration(Math.ceil(h.usedMin))} of ${duration(h.durationMin)}`,
          value: `+ ${eur(back)}`,
          at: h.endedAt,
        })
      return out
    })
    .sort((a, b) => b.at - a.at)
  return (
    <PhoneScreen
      title="Credit"
      left={<RoundButton icon="back" href={href("04-2")} aria-label="Back" />}
      right={<RoundButton icon="help" href={href("13-1")} aria-label="Help" />}
      footer={<CtaButton href={href("05-1")}>Turn on</CtaButton>}
    >
      <ScreenTitle>{`${eur(credit)} credit`}</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        {credit > 0 ? "Used first on your next session." : "When you end a session early, the minutes you didn't use come back here."}
      </p>
      {rows.length > 0 && (
        <ul className="flex flex-col rounded-[28px] bg-surface-card px-[18px] py-1.5">
          {rows.map((r) => (
            <li key={r.key} data-sport={sportIconOf(r.sport.toLowerCase())} className="flex items-center gap-3 py-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ground">
                <SportIcon name={sportIconOf(r.sport.toLowerCase())} size={20} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[15px] leading-[1.2] font-semibold">{r.title}</span>
                <span className="text-[13px] font-medium text-text-secondary">{r.detail}</span>
              </span>
              <span className="text-[15px] font-semibold tabular-nums">{r.value}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-start gap-3 rounded-[24px] bg-surface-card p-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-info">
          <ClockIcon className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="flex flex-col gap-0.5 pt-0.5">
          <span className="text-[15px] font-semibold">If you open a claim</span>
          <span className="text-[13px] leading-[1.32] font-medium text-text-secondary">
            The credit from that session is on hold until we decide. Then it&apos;s yours again.
          </span>
        </span>
      </div>
      <p className="text-[13px] leading-[1.32] font-medium text-text-secondary">Credit has no expiry date. It can&apos;t be paid out.</p>
    </PhoneScreen>
  )
}
