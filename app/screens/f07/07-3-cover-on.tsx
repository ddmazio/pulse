"use client"

import { PhoneIcon } from "lucide-react"
import { CtaButton, DataRow, TextButton } from "@/components/pulse"
import { SportScope } from "@/components/screen/sport-scope"
import { duration, eur, gearFor } from "@/lib/price"
import { activityLabel, hhmm, mmss, profileComplete, useRef5, useSessionView } from "@/lib/session-store"
import { href } from "../types"
import { LinkRow } from "../f06/_parts"
import { CoveredLayout, SessionTopBar, TimerRing } from "../f08/_parts"

/**
 * 07.3 Cover on · the screen turns blue: cover is on. What to do if you get hurt and the session
 * details come first, because this is when the person heads out.
 */
export default function CoverOn() {
  const { session, state } = useSessionView()
  // The profile set-up is part of the experience: until it's done, it is the main way on.
  const setupDone = profileComplete(state.onboarding)
  const policy = useRef5("PL")
  // location was already answered on the quote, so the set-up starts at the next step
  const setupStart = state.onboarding.location ? "03-2" : "03-1"
  const start = session.startTime
  const end = session.endTime
  const byMethod = Math.round((session.price - session.creditUsed) * 100) / 100
  const paid =
    byMethod <= 0
      ? `${eur(session.creditUsed)} credit`
      : `${eur(byMethod)} with ${session.paymentMethod}${session.creditUsed > 0 ? `, ${eur(session.creditUsed)} credit` : ""}`
  return (
    <SportScope>
      <CoveredLayout
        top={<SessionTopBar title="Cover is on" detail={`Policy ${policy}`} />}
        ring={<TimerRing size={200} stroke={8} progress={1} time={mmss(session.durationMin * 60)} caption={end ? `left, ends at ${hhmm(end)}` : "left"} timeSize={44} />}
        below={
          <>
            <p className="font-title text-[32px] leading-[1.04] font-bold">
              You&apos;re covered
              <br />
              until {end ? hhmm(end) : "the end"}
            </p>
            <p className="mt-3 text-[14px] leading-[1.32] font-medium text-text-inverse-muted">
              We&apos;ll remind you 15 min before the end. It switches off by itself.
            </p>
          </>
        }
      >
        <LinkRow
          href={href("11-1")}
          icon={<PhoneIcon className="size-5" strokeWidth={1.75} aria-hidden />}
          title="If you get hurt"
          detail="Call 112 if it's serious, then tap SOS in the app."
          className="[&>span:first-child]:bg-surface-info"
        />
        <div className="flex flex-col">
          <DataRow label="Activity" value={`${activityLabel(session)}, ${duration(session.durationMin)}`} />
          <DataRow label="Place" value={session.place} />
          {gearFor(session.activity) && <DataRow label="Gear" value={session.gear ? "Covered" : "Not added"} />}
          <DataRow label="Started" value={start ? hhmm(start) : "—"} />
          <DataRow label="Paid" value={paid} className="border-b-0" />
        </div>
        <TextButton href={href("06-2")} className="text-indigo-500">
          See what&apos;s covered
        </TextButton>
        {setupDone ? (
          <CtaButton href={href("08-1")}>View session</CtaButton>
        ) : (
          <>
            <CtaButton href={href(setupStart)}>Set up your profile in 2 min</CtaButton>
            <TextButton href={href("08-1")}>Not now, view my session</TextButton>
          </>
        )}
      </CoveredLayout>
    </SportScope>
  )
}
