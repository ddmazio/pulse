"use client"

import Link from "next/link"
import { BellIcon } from "lucide-react"
import { CtaButton, DataRow, Icon, RoundButton, ScreenTitle, SecondaryButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { duration, eur } from "@/lib/price"
import { activityLabel, clearSession, hhmm, useSessionView } from "@/lib/session-store"
import { href } from "../types"

/** 09.2 Ended automatically · Figma 254:3177 — the session reached its end time; full duration used. */
export default function EndedAutomatically() {
  const { session } = useSessionView()
  return (
    <PhoneScreen
      title={<span className="font-medium">Receipt</span>}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <>
          <CtaButton href={href("04-2")} onClick={() => clearSession()} className="justify-center text-center">
            Done
          </CtaButton>
          <SecondaryButton href={href("03-2")}>Set up reminders</SecondaryButton>
        </>
      }
    >
      <div className="relative flex h-[168px] items-center justify-center overflow-hidden rounded-[28px] bg-surface-info" aria-hidden>
        <span className="absolute size-[132px] rounded-full border-2 border-white/80" />
        <span className="flex size-16 items-center justify-center rounded-full bg-surface-card">
          <Icon name="check" box={28} />
        </span>
      </div>
      <ScreenTitle>Your cover ended on its own</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        It reached {session.endTime ? hhmm(session.endTime) : "the time you set"}, the time you set. You didn&apos;t need to do
        anything.
      </p>
      <div className="flex flex-col rounded-[28px] bg-surface-card px-5 py-1.5">
        <DataRow label="Activity" value={activityLabel(session)} />
        <DataRow label="Time covered" value={duration(session.durationMin)} />
        <DataRow label="Total paid" value={eur(session.price)} />
        <DataRow label="Credit" value={eur(0)} className="border-b-0" />
      </div>
      <Link href={href("03-2")} className="flex items-start gap-3 rounded-[28px] bg-surface-info p-[18px] transition-opacity hover:opacity-90">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-card">
          <BellIcon className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-[15px] font-semibold">Next time</span>
          <span className="text-[14px] leading-[1.32] font-medium text-text-secondary-on-info">Want a reminder when you reach your spot? Set it up in 1 minute.</span>
        </span>
      </Link>
    </PhoneScreen>
  )
}
