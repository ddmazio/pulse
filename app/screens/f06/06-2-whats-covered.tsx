"use client"

import { RoundButton, ScreenTitle, SecondaryButton } from "@/components/pulse"
import { COVER_LIMITS, eur, eur0, gearCoveredValue, gearFor, gearName } from "@/lib/price"
import { hhmm, useClock, useStore } from "@/lib/session-store"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { CoverCards, NotCovered } from "./_parts"
import { BackButton } from "../trail"
import { groundFor } from "@/lib/other-activities"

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
     
      footer={<SecondaryButton href={href("06-4")}>Read the full terms</SecondaryButton>}
    >
      <ScreenTitle size={32}>Covered this session</ScreenTitle>
      <CoverCards
        long
        activity={groundFor(session.activity, session.otherName)}
        treatment={eur0(COVER_LIMITS.treatment)}
        disability={eur0(COVER_LIMITS.disability)}
        gear={gearId ? { value: eur(gearCoveredValue(gearId)), name: gearName(session.activity)! } : null}
      />
      <h2 className="mt-2 text-[20px] leading-[1.2] font-semibold">Not covered</h2>
      <NotCovered
        card={false}
        items={[
          { label: "Outside your slot", detail: `Before ${hhmm(start)} or after ${hhmm(end)}` },
          { label: "Federation", detail: "Federation events and training" },
          { label: "Clothing and shoes", detail: "Never covered" },
        ]}
      />
    </PhoneScreen>
  )
}
