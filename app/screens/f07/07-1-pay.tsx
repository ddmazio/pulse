"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CheckRow, CtaButton, DataRow, RoundButton, ScreenTitle, Seal, TextField } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { duration, eur } from "@/lib/price"
import { activityLabel, sessionPrice, setSession, startSession, useClock, useStore, withStoreSeed, payWithCredit, setUser } from "@/lib/session-store"
import { maskPhone, phoneError } from "@/lib/validate"
import { href } from "../types"
import { BackButton } from "../trail"

/** Design note (was "[V]" on screen): Apple Pay / Google Pay availability depends on the insurer's PSP. */
const METHODS = ["MB WAY", "Card", "Apple Pay / Google Pay"] as const

/**
 * 07.1 Pay · Figma 254:2967 — the one payment step: choose the method, then one tap on "Pay".
 * (Was a slide: a drag with no single-tap alternative fails WCAG 2.5.1.) MB WAY's own approval is
 * the second step (07.2); the other methods turn the cover on at once.
 */
function PayForm() {
  const router = useRouter()
  const { session, user, credit } = useStore()
  const now = useClock()
  const q = sessionPrice(session, now)
  const pay = payWithCredit(q.total, credit)
  const [method, setMethod] = React.useState<(typeof METHODS)[number]>(
    (METHODS as readonly string[]).includes(session.paymentMethod) ? (session.paymentMethod as (typeof METHODS)[number]) : "MB WAY"
  )
  const [phone, setPhone] = React.useState(user.phone)
  const [touched, setTouched] = React.useState(false)
  // Credit covers the whole session: nothing to pay, no method to choose, no MB WAY approval.
  const creditOnly = pay.toPay <= 0
  const phoneErr = method === "MB WAY" && !creditOnly ? phoneError(phone) : undefined
  const ready = !phoneErr

  return (
    <PhoneScreen
      left={<BackButton fallback={href("06-1")} />}
      title="Payment"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
      footer={
        <>
          <Seal />
          <CtaButton
            price={creditOnly ? undefined : eur(pay.toPay)}
            onClick={() => {
              if (creditOnly) {
                startSession("Credit")
                router.push(href("07-3"))
                return
              }
              if (!ready) {
                setTouched(true)
                return
              }
              setSession({ paymentMethod: method })
              // keep the MB WAY number: 07.2 shows where the request went
              if (method === "MB WAY") setUser({ phone })
              if (method === "MB WAY") router.push(href("07-2"))
              else {
                startSession(method)
                router.push(href("07-3"))
              }
            }}
          >
            {creditOnly ? "Turn on" : "Pay"}
          </CtaButton>
          <p className="text-center text-[13px] leading-[1.32] font-medium text-text-secondary">
            {creditOnly ? "Nothing to approve. Cover starts now." : method === "MB WAY" ? "You'll approve it in the MB WAY app." : "Cover starts as soon as it's paid."}
          </p>
        </>
      }
    >
      <ScreenTitle>{creditOnly ? "Your credit covers it all" : "How do you want to pay?"}</ScreenTitle>
      {!creditOnly && (
      <div role="radiogroup" aria-label="Payment method" className="flex flex-col gap-2.5">
        {METHODS.map((m) => (
          <CheckRow key={m} type="radio" label={m} checked={method === m} onCheckedChange={() => setMethod(m)} />
        ))}
      </div>
      )}
      {method === "MB WAY" && !creditOnly && (
        <TextField
          label="MB WAY mobile"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+351 9XX XXX XXX"
          value={phone}
          onChange={(e) => setPhone(maskPhone(e.target.value))}
          onBlur={() => setTouched(true)}
          error={touched ? phoneErr : undefined}
        />
      )}
      <div className="rounded-[28px] bg-surface-card px-5 py-1.5">
        <DataRow label="Session" value={`${activityLabel(session)}, ${duration(session.durationMin)}`} />
        <DataRow label="Session total" value={eur(q.total)} />
        {pay.applied > 0 && <DataRow label="Your credit" value={`− ${eur(pay.applied)}`} />}
        {pay.applied > 0 && <DataRow label="To pay now" value={eur(pay.toPay)} className="border-b-0 text-[17px] [&>span:last-child]:text-[20px]" />}
      </div>
    </PhoneScreen>
  )
}

export default withStoreSeed(PayForm)
