"use client"

import { activityLabel, hhmm, useStore } from "@/lib/session-store"
import { CtaButton, DataRow, RoundButton, SecondaryButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { BackButton } from "../trail"


/** 11.6 Claim summary · Figma 254:3517 */
export default function ClaimSummary() {
  const { session } = useStore()
  const when = session.startTime ? `today ${hhmm(session.startTime)}` : "your last session"
  return (
    <PhoneScreen
      left={<BackButton fallback={href("11-5")} />}
      title="Assistant"
      right={<RoundButton variant="sos" href={href("11-1")} aria-label="SOS">SOS</RoundButton>}
      footer={
        <>
          <CtaButton href={href("11-7")} className="text-center">
            Confirm and send
          </CtaButton>
          <SecondaryButton href={href("11-5")}>Edit</SecondaryButton>
        </>
      }
    >
      <ScreenTitle size={32}>I&apos;ll pass this to the team. OK?</ScreenTitle>
      <div className="flex flex-col rounded-[28px] bg-surface-card px-5 py-1.5">
        <DataRow label="Session" value={`${activityLabel(session)}, ${when}`} />
        <DataRow label="What happened" value="Fall, knee" />
        <DataRow label="Emergency care" value="Not needed" />
        <DataRow label="Doctor" value="Not yet" />
      </div>
      <p className="text-[13px] leading-[1.32] font-medium text-text-secondary">
        You can send photos and documents later. Nothing is sent without your OK. Credit from this session is on hold until we decide.
      </p>
    </PhoneScreen>
  )
}
