"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CtaButton, RoundButton, ScreenTitle, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { eur } from "@/lib/price"
import { mmss, sessionPrice, startSession, useClock, useStore, payWithCredit } from "@/lib/session-store"
import { href } from "../types"
import { TimerRing } from "../f08/_parts"

const EXPIRES_IN = 4 * 60

/**
 * 07.2 Waiting for MB WAY · Figma 254:2986 — the request lasts 4:00. The app picks up the approval
 * by itself (simulated: a few seconds after the request); "I approved it and nothing happened" is
 * only the fallback. At 0:00 the request expires.
 */
const APPROVED_AFTER = 8
export default function WaitingMbWay() {
  const router = useRouter()
  const { session, credit, user } = useStore()
  const now = useClock()
  const q = sessionPrice(session, now)
  const [left, setLeft] = React.useState(EXPIRES_IN)

  // The request expired: 12.7 explains it and offers to try again or use another method.
  React.useEffect(() => {
    if (left > 0) return
    const t = setTimeout(() => router.replace(href("12-7")), 1500)
    return () => clearTimeout(t)
  }, [left, router])

  React.useEffect(() => {
    if (left <= 0) return
    const t = setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [left])

  const approve = React.useCallback(() => {
    startSession("MB WAY")
    // replace: the waiting screen is done, so it never comes back with Back
    router.replace(href("07-3"))
  }, [router])

  // Simulated MB WAY callback: the approval arrives on its own.
  React.useEffect(() => {
    const t = setTimeout(approve, APPROVED_AFTER * 1000)
    return () => clearTimeout(t)
  }, [approve])

  const expired = left <= 0
  return (
    <PhoneScreen
      title="Payment"
      left={<span />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        expired ? (
          <>
            <CtaButton onClick={() => setLeft(EXPIRES_IN)} className="text-center">
              Try again
            </CtaButton>
            <TextButton href={href("07-1")}>Use another method</TextButton>
          </>
        ) : (
          <>
            <TextButton onClick={approve}>I approved it and nothing happened</TextButton>
            <TextButton href={href("07-1")} className="text-text-danger hover:bg-surface-danger-subtle/60">
              Cancel request
            </TextButton>
          </>
        )
      }
    >
      {expired ? (
        <ScreenTitle>Request expired</ScreenTitle>
      ) : (
        <ScreenTitle>Confirm in the MB WAY app</ScreenTitle>
      )}
      <p className="text-[15px] leading-[1.32] text-text-secondary" suppressHydrationWarning>
        {expired ? (
          <>The request wasn&apos;t approved in time. Nothing was charged.</>
        ) : (
          <>
            We sent a <span className="font-semibold text-text-primary">{eur(payWithCredit(q.total, credit).toPay)}</span> request to{" "}
            {user.phone || "your MB WAY number"}. Cover starts on its own once you approve it.
          </>
        )}
      </p>
      <div className="flex flex-1 items-center justify-center py-4">
        <TimerRing
          size={240}
          stroke={18}
          progress={left / EXPIRES_IN}
          time={mmss(left)}
          caption={expired ? "expired" : "left to approve"}
          timeSize={56}
          tone="default"
        />
      </div>
    </PhoneScreen>
  )
}
