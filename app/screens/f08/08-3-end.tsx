"use client"

import { useRouter } from "next/navigation"
import { CtaButton, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { endSession } from "@/lib/session-store"
import { eur } from "@/lib/price"
import { href } from "../types"
import { BottomSheet, SessionTopBar, SmallTitle, TimerRing, useAutoEndRedirect, useSessionNumbers } from "./_parts"

/** 08.3 End · Figma 254:3083 — ending now closes the session; the receipt (09.1) shows minutes used. */
export default function End() {
  const router = useRouter()
  const n = useSessionNumbers()
  useAutoEndRedirect()
  return (
    <PhoneScreen header={false} logo={false} contentClassName="pt-0">
      <SessionTopBar />
      <TimerRing size={200} stroke={16} progress={n.progress} time={n.time} caption="left" timeSize={44} />
      <BottomSheet>
        <SmallTitle>End now?</SmallTitle>
        <p className="w-full text-[15px] leading-[1.32] text-text-secondary">
          Cover ends now. {n.rule.fixed
            ? `${n.paidLabel} covers 30 minutes, the shortest slot, so ending early doesn't lower it.`
            : n.endNow <= n.minimum
              ? `The first 30 minutes are always charged, so you pay ${n.endNowLabel} and ${eur(Math.max(0, n.session.price - n.endNow))} comes back as credit.`
              : `You pay ${n.endNowLabel} for the minutes used, and ${eur(Math.max(0, n.session.price - n.endNow))} comes back as credit.`}
        </p>
        <CtaButton
          variant="end"
          onClick={() => {
            endSession()
            router.push(href("09-1"))
          }}
          className="justify-center text-center"
        >
          Yes, end now
        </CtaButton>
        <TextButton href={href("08-1")}>Stay covered</TextButton>
      </BottomSheet>
    </PhoneScreen>
  )
}
