"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CheckRow, CtaButton, InfoCard, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { setOnboarding, useStore, withStoreSeed } from "@/lib/session-store"
import { href } from "../types"
import { BackButton } from "../trail"

const OPTIONS = ["Health insurance", "Personal accident or life", "Bank or card insurance", "None / not sure"]

/**
 * 03.4 Insurance you already have · Figma 254:2414 — last step of the profile set-up; ends at home
 * (04.3 during a session, 04.1 otherwise).
 * Design note (was "[V]" on screen): what PULSE adds on top of other insurance is to be confirmed with the insurer.
 */
function InsuranceYouAlreadyHaveForm() {
  const router = useRouter()
  const { onboarding } = useStore()
  const [picked, setPicked] = React.useState<string[]>(onboarding.existingInsurance)
  const NONE = "None / not sure"
  // "None / not sure" excludes the others, and picking another clears it.
  const toggle = (o: string, v: boolean) =>
    setPicked((p) => (!v ? p.filter((x) => x !== o) : o === NONE ? [NONE] : [...p.filter((x) => x !== o && x !== NONE), o]))
  return (
    <PhoneScreen
      title="Your insurance"
      left={<BackButton fallback={href("03-3")} />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
      footer={
        <>
          <CtaButton
            disabled={picked.length === 0}
            onClick={() => {
              setOnboarding({ existingInsurance: picked })
              router.push(href("06-1"))
            }}
            className="text-center"
          >
            See my quote
          </CtaButton>
        </>
      }
    >
      <ScreenTitle>Do you already have insurance?</ScreenTitle>
      {OPTIONS.map((o) => (
        <CheckRow key={o} label={o} checked={picked.includes(o)} onCheckedChange={(v) => toggle(o, v)} />
      ))}
      <InfoCard
        variant="brand"
        title="What PULSE adds"
        titleSize={17}
        description="Costs of an accident during the activity you cover, on top of what your other insurance pays."
      />
    </PhoneScreen>
  )
}

export default withStoreSeed(InsuranceYouAlreadyHaveForm)
