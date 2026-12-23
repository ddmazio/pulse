"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CtaButton, DataRow, TextButton } from "@/components/pulse"
import { SportScope } from "@/components/screen/sport-scope"
import { MAX_MINUTES, eur } from "@/lib/price"
import { extendSession, extensionCost, hhmm } from "@/lib/session-store"
import { href } from "../types"
import { CoveredLayout, EXTEND_OPTIONS, SmallTitle, useAutoEndRedirect, useSessionNumbers } from "./_parts"

const noop = () => () => {}
/** The option picked on 08.1 (?min=30|60). */
function useInitialMinutes() {
  return React.useSyncExternalStore(
    noop,
    () => Number(new URLSearchParams(window.location.search).get("min")) || EXTEND_OPTIONS[0].minutes,
    () => EXTEND_OPTIONS[0].minutes
  )
}

/** 08.2 Extend · Figma 254:3054 — new end time and extra cost from the store and lib/price. */
export default function Extend() {
  const router = useRouter()
  const n = useSessionNumbers()
  useAutoEndRedirect()
  const initial = useInitialMinutes()
  const [picked, setPicked] = React.useState<number | null>(null)
  const minutes = picked ?? initial
  // Cover lasts at most 4h00 in total.
  const room = MAX_MINUTES - n.session.durationMin
  const options = EXTEND_OPTIONS.filter((o) => o.minutes <= room)
  const valid = options.some((o) => o.minutes === minutes)
  const extra = extensionCost(n.session, minutes)
  const newEnd = n.session.endTime ? hhmm(n.session.endTime + minutes * 60000) : "—"

  return (
    <SportScope>
      <CoveredLayout ringSize={200}>
        <SmallTitle>Extend your session</SmallTitle>
        <p className="w-full text-[15px] leading-[1.32] text-text-secondary">
          {room > 0 ? "No gap in cover." : "You've reached the 4h00 maximum for one session."}
        </p>
        <div className="flex w-full gap-2.5">
          {options.map((o) => (
            <button
              key={o.label}
              type="button"
              aria-pressed={minutes === o.minutes}
              onClick={() => setPicked(o.minutes)}
              className="h-[52px] flex-1 rounded-[20px] bg-surface-info text-[16px] font-semibold transition-colors aria-pressed:bg-ground"
            >
              + {o.label.slice(1)}
            </button>
          ))}
        </div>
        {valid && (
          <div className="flex w-full flex-col">
            <DataRow label="New end time" value={newEnd} />
            <DataRow label="Extra cost" value={extra > 0 ? `+ ${eur(extra)}` : "Free"} />
            <DataRow label="Most you pay" value={eur(n.session.price + extra)} />
          </div>
        )}
        {valid && (
          <p className="w-full text-[14px] leading-[1.32] text-text-secondary">
            {extra > 0
              ? "Same price per minute. Unused minutes after the first 30 still come back as credit."
              : `The longer session still costs the ${n.paidLabel} minimum, so the extra time is free.`}
          </p>
        )}
        <CtaButton
          variant="accent"
          disabled={!valid}
          price={valid ? (extra > 0 ? `+ ${eur(extra)}` : "Free") : undefined}
          onClick={() => {
            extendSession(minutes)
            router.push(href("08-1"))
          }}
        >
          Confirm
        </CtaButton>
        <TextButton href={href("08-1")}>Cancel</TextButton>
      </CoveredLayout>
    </SportScope>
  )
}
