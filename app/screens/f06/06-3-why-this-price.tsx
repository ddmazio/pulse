"use client"

import { UserIcon } from "lucide-react"
import { RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { duration, priceRule, RISK_LABEL } from "@/lib/price"
import { activityLabel, sessionMinimum, sessionPrice, useClock, useStore } from "@/lib/session-store"
import { href } from "../types"
import { PriceSum, visibleRows } from "./_parts"
import { BackButton } from "../trail"

/**
 * 06.3 Why this price · Figma 254:2876 — the same breakdown as the quote; the rows add up to the total.
 * Design note (was "[V]" on screen): confirm with the insurer that age and fitness never affect the price.
 */
export default function WhyThisPrice() {
  const { session } = useStore()
  const now = useClock()
  const q = sessionPrice(session, now)
  return (
    <PhoneScreen
      left={<BackButton fallback={href("06-1")} />}
      title="Why this price"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
    >
      <ScreenTitle>Why this price?</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        {activityLabel(session)}, {duration(session.durationMin)}, {RISK_LABEL[q.risk].toLowerCase()}
      </p>
      <PriceSum bar title="How it adds up" total={q.total} rows={visibleRows(q.breakdown)} />
      <p className="text-[15px] leading-[1.32] text-text-secondary">{priceRule(q.total, sessionMinimum(session, now)).sentence}</p>
      <div className="flex items-start gap-3 rounded-[28px] bg-surface-info p-[18px]">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-card">
          <UserIcon className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="flex flex-col gap-1">
          <span className="text-[15px] font-semibold">What doesn&apos;t count</span>
          <span className="text-[14px] leading-[1.32] font-medium text-text-secondary-on-info">Your age and fitness don&apos;t change the price.</span>
        </span>
      </div>
      <p className="text-[13px] leading-[1.32] font-medium text-text-secondary">
        Explanation generated automatically from the insurer&apos;s rules.
      </p>
    </PhoneScreen>
  )
}
