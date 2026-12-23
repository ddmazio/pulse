"use client"

import { CtaButton, Icon, InfoCard, RoundButton, ScreenTitle, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { eur } from "@/lib/price"
import { activityLabel, clearSession, sessionMinimum, usedPrice, useSessionView } from "@/lib/session-store"
import { href } from "../types"

/**
 * 09.1 Ended early · Figma 254:3148 — receipt from the store: minutes actually used, what they cost,
 * and the rest of what was paid kept as credit (unused minutes stay as credit, no expiry).
 */
export default function EndedEarly() {
  const { session, usedMin } = useSessionView()
  const used = Math.max(1, Math.round(usedMin))
  const charged = usedPrice(session, usedMin).total
  const credit = Math.max(0, Math.round((session.price - charged) * 100) / 100)
  const share = session.durationMin ? Math.min(1, usedMin / session.durationMin) : 0
  const minimum = Math.min(sessionMinimum(session, session.startTime ?? 0), session.price || Infinity)
  const atMinimum = charged <= minimum
  return (
    <PhoneScreen
      title={<span className="font-medium">Receipt</span>}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <>
          <CtaButton href={href("04-2")} onClick={() => clearSession()} className="justify-center text-center">
            Done
          </CtaButton>
          <TextButton href={href("11-2")}>I had a problem</TextButton>
        </>
      }
    >
      <div className="flex size-24 items-center justify-center rounded-full bg-surface-info text-surface-brand">
        <Icon name="check" box={44} />
      </div>
      <ScreenTitle size={44}>Cover ended</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        {activityLabel(session)} at {session.place}
      </p>
      <div className="flex gap-2">
        <InfoCard variant="brand" className="min-h-[120px] flex-1" overline="It cost">
          <span className="text-[40px] leading-[1.04] font-bold tracking-[-0.03em]">{eur(charged)}</span>
        </InfoCard>
        <InfoCard className="min-h-[120px] flex-1" overline="Back as credit">
          <span className="text-[40px] leading-[1.04] font-bold tracking-[-0.03em]">{eur(credit)}</span>
        </InfoCard>
      </div>
      {/* paid up front = cost + credit, so the two cards visibly add up */}
      <div className="flex flex-col rounded-[28px] bg-surface-card px-5 py-2 text-[15px] leading-[1.32]">
        <div className="flex items-baseline justify-between border-b border-border-subtle py-2.5">
          <span className="font-medium">Paid up front</span>
          <span className="font-semibold tabular-nums">{eur(session.price)}</span>
        </div>
        <div className="flex items-baseline justify-between border-b border-border-subtle py-2.5">
          <span className="font-medium">
            Time used, {used} of {session.durationMin} min
          </span>
          <span className="font-semibold tabular-nums">− {eur(charged)}</span>
        </div>
        <div className="flex items-baseline justify-between py-2.5 font-bold">
          <span>Back as credit</span>
          <span className="tabular-nums">{eur(credit)}</span>
        </div>
        <div className="mb-2 h-2 overflow-hidden rounded-[4px] bg-progress-track" aria-hidden>
          {/* never thinner than a sliver, so 1 of 90 min still shows */}
          <div className="h-2 rounded-[4px] bg-progress-fill" style={{ width: `${Math.max(share, 0.04) * 100}%` }} />
        </div>
      </div>
      <p className="text-[14px] leading-[1.32] font-medium text-text-secondary">
        {atMinimum
          ? credit > 0
            ? "The first 30 minutes are always charged. "
            : `${eur(charged)} covers 30 minutes, the shortest slot, so nothing comes back this time. `
          : ""}
        Credit has no expiry date and is used first next time. Your invoice is in History.
      </p>
    </PhoneScreen>
  )
}
