"use client"

import { RoundButton, ScreenTitle, TextButton } from "@/components/pulse"
import { COVER_LIMITS, eur, eur0, gearCoveredValue, gearFor, gearName } from "@/lib/price"
import { hhmm, useClock, useStore } from "@/lib/session-store"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { CoverItem } from "./_parts"
import { BackButton } from "../trail"

/**
 * 06.2 What's covered and not · Figma 254:2844
 * Design note (was "[V]" on screen): third-party liability is to be confirmed with the insurer.
 */
export default function WhatsCovered() {
  const { session } = useStore()
  const now = useClock()
  const start = session.startTime ?? now
  const end = start + session.durationMin * 60000
  const gearId = session.gear ? gearFor(session.activity) : null
  return (
    <PhoneScreen
      left={<BackButton fallback={href("06-1")} />}
      title="What's covered"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
      footer={<TextButton href={href("06-4")}>Read the full terms</TextButton>}
    >
      <ScreenTitle size={32}>Covered this session</ScreenTitle>
      <div className="flex gap-2">
        <CoverItem covered title="Medical treatment" className="min-h-[120px] flex-1">
          appointments, tests, up to {eur0(COVER_LIMITS.treatment)}
        </CoverItem>
        <CoverItem covered title="Disability" className="min-h-[120px] flex-1">
          lump sum up to {eur0(COVER_LIMITS.disability)} if there are lasting effects
        </CoverItem>
      </div>
      {gearId && (
        <CoverItem covered title="Gear (you chose it)">
          Damage or theft of your {gearName(session.activity)} during the activity, up to {eur(gearCoveredValue(gearId))}.
        </CoverItem>
      )}
      <p className="text-[13px] leading-[1.32] font-semibold text-text-secondary">Not covered</p>
      <div className="flex gap-2">
        <CoverItem covered={false} title="Outside your slot" className="min-h-[120px] flex-1">
          <span suppressHydrationWarning>before {hhmm(start)} or after {hhmm(end)}</span>
        </CoverItem>
        <CoverItem covered={false} title="Federation" className="min-h-[120px] flex-1">
          federation events and training
        </CoverItem>
      </div>
    </PhoneScreen>
  )
}
