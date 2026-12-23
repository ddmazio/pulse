"use client"

import * as React from "react"
import {
  CtaButton,
  RoundButton,
  ScreenTitle,
  SecondaryButton,
  TextField,
} from "@/components/pulse"
import { cn } from "cn"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { AppleIcon, GoogleIcon } from "@/components/pulse/brand-icons"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { duration, eur } from "@/lib/price"
import { activityLabel, sessionPrice, setUser, useClock, useStore, withStoreSeed } from "@/lib/session-store"
import { href } from "../types"
import { BackButton } from "../trail"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** 02.1 Sign-up at payment · Figma 254:2281 — quote behind a scrim, sign-up bottom sheet on top. */
function SignUpAtPaymentForm() {
  const router = useRouter()
  const { session, user } = useStore()
  const now = useClock()
  const q = sessionPrice(session, now)
  const [email, setEmail] = React.useState(user.email)
  const [touched, setTouched] = React.useState(false)
  const valid = EMAIL.test(email.trim())
  const error = touched && !valid ? (email.trim() ? "Enter a valid email, like name@email.com." : "Enter your email.") : undefined
  const [open, setOpen] = React.useState(true)
  const [dragY, setDragY] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const start = React.useRef<{ y: number; active: boolean } | null>(null)

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    start.current = { y: e.clientY, active: false }
  }
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const s = start.current
    if (!s) return
    const dy = e.clientY - s.y
    if (!s.active && Math.abs(dy) > 6) {
      s.active = true
      e.currentTarget.setPointerCapture(e.pointerId)
      setDragging(true)
    }
    if (s.active) setDragY(Math.max(0, dy))
  }
  function onPointerEnd(e: React.PointerEvent<HTMLDivElement>) {
    const s = start.current
    start.current = null
    if (!s?.active) return
    setDragging(false)
    if (e.clientY - s.y > 100) setOpen(false)
    setDragY(0)
  }

  return (
    <PhoneScreen
      title="Quote"
      left={<BackButton fallback={href("01-2")} />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        !open && (
          <CtaButton
            type="button"
            onClick={() => setOpen(true)}
            className="text-center"
          >
            Continue
          </CtaButton>
        )
      }
    >
      <p className="text-[13px] leading-[1.32] font-semibold text-text-secondary">
        {activityLabel(session).toUpperCase()}, {duration(session.durationMin).toUpperCase()}
        {session.gear && q.breakdown.find((r) => r.key === "gear")!.amount > 0 ? ", WITH GEAR" : ""}
      </p>
      <p className="text-[72px] leading-[1.04] font-bold tracking-[-0.03em]" suppressHydrationWarning>
        {eur(q.total)}
      </p>

      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={cn(
          "absolute inset-0 bg-surface-inverse/50 transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />
      <div
        role="dialog"
        aria-label="Almost there: who are we covering?"
        aria-hidden={!open}
        inert={!open}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        style={{
          transform: open
            ? `translateY(${dragY}px)`
            : "translateY(calc(100% + 3rem))",
        }}
        className={cn(
          "absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 rounded-t-[32px] bg-surface-page px-[30px] pt-3 pb-[30px] md:inset-x-auto md:bottom-8 md:left-1/2 md:w-[calc(100%-4rem)] md:max-w-[560px] md:-translate-x-1/2 md:rounded-[32px] md:px-8 md:pb-8 md:shadow-xl",
          !dragging && "transition-transform duration-300 ease-out"
        )}
      >
        <span className="h-[5px] w-10 rounded-[3px] bg-border-subtle" />
        <ScreenTitle size={28} className="w-full">
          Almost there: who are we covering?
        </ScreenTitle>
        <p className="w-full text-[15px] leading-[1.32] text-text-secondary">
          We ask this once, to issue the policy. It stays saved.
        </p>
        {/* Apple and Google already confirm the email, so they skip the code step. */}
        <SecondaryButton href={href("02-3")} className="gap-2.5">
          <AppleIcon />
          Continue with Apple
        </SecondaryButton>
        <SecondaryButton href={href("02-3")} className="gap-2.5">
          <GoogleIcon />
          Continue with Google
        </SecondaryButton>
        <form
          noValidate
          className="flex w-full flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault()
            setTouched(true)
            if (!valid) return
            setUser({ email: email.trim() })
            router.push(href("02-2"))
          }}
        >
          <TextField
            label="Email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="name@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
            error={error}
          />
          <CtaButton type="submit" className="text-center">
            Continue with email
          </CtaButton>
        </form>
        <p className="w-full text-center text-[13px] leading-[1.32] font-medium text-text-secondary">
          By continuing, you accept the{" "}
          <Link href={href("06-4")} className="underline underline-offset-2">
            Terms
          </Link>{" "}
          and{" "}
          <Link href={href("06-4")} className="underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </PhoneScreen>
  )
}

export default withStoreSeed(SignUpAtPaymentForm)
