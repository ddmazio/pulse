"use client"

import { useRouter } from "next/navigation"
import { CtaButton, TextButton } from "@/components/pulse"
import { SportScope } from "@/components/screen/sport-scope"
import { endSession } from "@/lib/session-store"
import { eur } from "@/lib/price"
import { href } from "../types"
import { CoveredLayout, SmallTitle, useAutoEndRedirect, useSessionNumbers } from "./_parts"
import { StatCards } from "../stat-cards"

/**
 * 08.3 End · ending now closes the session; the receipt (09.1) shows the minutes used. Staying
 * covered is the main button, ending is the quieter one.
 */
export default function End() {
  const router = useRouter()
  const n = useSessionNumbers()
  useAutoEndRedirect()
  const back = Math.max(0, n.session.price - n.endNow)
  return (
    <SportScope>
      <CoveredLayout ringSize={200}>
        <SmallTitle>End now?</SmallTitle>
        <p className="w-full text-[15px] leading-[1.32] text-text-secondary">
          Cover ends now.{" "}
          {n.rule.fixed
            ? `${n.paidLabel} covers 30 minutes, the shortest slot, so ending early doesn't lower it.`
            : n.endNow <= n.minimum
              ? `The first 30 minutes are always charged, so you pay ${n.endNowLabel} and ${eur(back)} comes back as credit.`
              : `You pay ${n.endNowLabel} for the minutes used, and ${eur(back)} comes back as credit.`}
        </p>
        <StatCards items={[{ label: "You pay", value: n.endNowLabel, tone: "ground" }, { label: "Back as credit", value: eur(back), tone: "tint" }]} />
        <CtaButton href={href("08-1")} className="mt-2">
          Stay covered
        </CtaButton>
        <TextButton
          onClick={() => {
            endSession()
            router.push(href("09-1"))
          }}
        >
          Yes, end now
        </TextButton>
      </CoveredLayout>
    </SportScope>
  )
}
