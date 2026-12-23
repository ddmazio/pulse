"use client"

import Link from "next/link"
import { ClockIcon } from "lucide-react"
import { GroundArt, PulseLogo } from "@/components/pulse"
import { hhmm } from "@/lib/session-store"
import { PlanSummary } from "../user-name"
import { useSessionNumbers } from "./_parts"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { groundFor } from "@/lib/other-activities"

/** 08.4 Lock screen · Figma 254:3105 — iOS lock screen with PULSE notifications and Live Activity. */
export default function LockScreen() {
  const n = useSessionNumbers()
  const overline =
    "text-[11px] leading-[1.32] font-semibold text-text-inverse-muted"
  return (
    <PhoneScreen
      tone="inverse"
      header={false}
      logo={false}
      contentClassName="pt-3 gap-2.5"
    >
      <p
        className="text-center text-[72px] leading-[1.04] font-semibold tracking-[-0.03em] tabular-nums"
        suppressHydrationWarning
      >
        {hhmm(n.now)}
      </p>
      <p
        className="order-first text-center text-[14px] leading-[1.32] font-medium text-text-inverse-muted"
        suppressHydrationWarning
      >
        {new Date(n.now).toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
        })}
      </p>
      <div aria-hidden className="h-1.5 shrink-0" />

      {!n.active && (
        <div className="flex flex-col gap-1.5 rounded-[28px] bg-surface-inverse-raised p-[18px]">
          <p className={overline}>PULSE at your spot</p>
          <div className="flex flex-col gap-1.5 rounded-[28px] bg-surface-info p-[18px] leading-[1.32] text-text-primary">
            <p className="text-[17px] font-semibold">
              <PlanSummary part="activity" />, as usual?
            </p>
            <p className="text-[14px] font-medium text-text-secondary-on-info">
              <PlanSummary part="footer" />
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href={href("04-2")}
              className="flex h-14 flex-1 items-center justify-center rounded-full bg-surface-brand text-[16px] font-semibold transition-opacity hover:opacity-90"
            >
              Open
            </Link>
            <Link
              href={href("06-1")}
              className="flex h-14 flex-1 items-center justify-center rounded-full bg-surface-card text-[16px] font-semibold text-text-primary transition-colors hover:bg-surface-subtle"
            >
              Turn on
            </Link>
          </div>
        </div>
      )}

      {n.active && (
        <div className="mt-auto flex flex-col gap-2.5 pb-2">
          <Link
            href={href("08-1")}
            className="relative flex flex-col gap-1 overflow-hidden rounded-[28px] bg-surface-covered p-[18px] transition-opacity hover:opacity-90"
          >
            <GroundArt activity={groundFor(n.session.activity, n.session.otherName)} className="opacity-40" />
            <PulseLogo className="relative h-4 w-fit self-start text-text-inverse" />
            <p className="relative mt-1 text-[40px] leading-[1.04] font-semibold tracking-[-0.03em] text-text-inverse tabular-nums">{n.time}</p>
            <p className="relative text-[14px] leading-[1.32] font-medium text-text-inverse-muted" suppressHydrationWarning>
              Covered, {n.endNowLabel} so far. SOS in 1 tap.
            </p>
          </Link>
          <Link
            href={href("08-2")}
            className="flex items-center gap-3 rounded-[24px] bg-surface-card p-4 leading-[1.32] text-text-primary transition-opacity hover:opacity-90"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ground">
              <ClockIcon className="size-5" strokeWidth={1.75} aria-hidden />
            </span>
            <span className="flex flex-col">
              <span className="text-[15px] font-semibold">Your cover ends in 15 min</span>
              <span className="text-[13px] font-medium text-text-secondary">It ends at {n.end}. Want to extend?</span>
            </span>
          </Link>
        </div>
      )}
    </PhoneScreen>
  )
}
