"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { ActivityIcon, SportIcon, type SportName, ActivityTile, CtaButton, RoundButton, ScreenTitle } from "@/components/pulse"
import { DurationCard, RiskCard, Toggle } from "../turn-on-parts"
import { EstimateCard } from "../estimate-card"
import { PhoneScreen } from "@/components/screen/phone-screen"
import {
  ACTIVITIES,
  RISK_LABEL,
  calculatePrice,
  duration,
  eur,
  gearFor,
  gearName,
  priceRule,
  type ActivityId,
} from "@/lib/price"
import { activityLabel, hhmm, sessionMinimum, sessionPrice, setOnboarding, setSession, startHourOf, useClock, useHomeId, useStore, payWithCredit } from "@/lib/session-store"
import { href } from "../types"
import { BackButton } from "../trail"
import { UnusualHereSheet, usePlace } from "./_place"
import { PlacesSheet } from "../f03/places-sheet"
import { KIND_PHRASE, byFit, fitAt } from "@/lib/activity-places"
import { groundFor } from "@/lib/other-activities"

/** What each activity risks, shown in the risk card. The level comes from lib/price. */
const RISK_NOTE: Record<ActivityId, string> = {
  walking: "trips and falls",
  running: "falls, ankle and knee",
  football: "contact, knee and ankle",
  cycling: "falls and collisions",
  hiking: "terrain, ankle and falls",
  other: "our rating, reviewed by us",
}
const TILE_LABEL: Record<Exclude<ActivityId, "other">, string> = {
  walking: "Walking",
  running: "Running",
  football: "Football",
  cycling: "Cycling",
  hiking: "Hiking",
}

/** 05.1 Turn on · Figma 254:2583 — the estimate follows every change, from lib/pricing. */
export default function TurnOn() {
  const { session, credit } = useStore()
  const now = useClock()
  const home = useHomeId()
  const { activity, durationMin: minutes } = session
  // what fits where the person is comes first; an unusual pick asks before it's set
  const place = usePlace()
  const [unusual, setUnusual] = React.useState<(typeof ACTIVITIES)[number] | null>(null)
  const [choosing, setChoosing] = React.useState(false)
  const gearOn = session.gear
  const gearId = gearFor(activity)
  const q = sessionPrice(session, now)
  const risk = q.risk
  const hour = startHourOf(session, now)
  const gearFee = calculatePrice({ activity, durationMin: minutes, gear: true, startHour: hour, otherRisk: session.otherRisk })
    .breakdown.find((r) => r.key === "gear")!.amount

  const rule = priceRule(q.total, sessionMinimum(session, now))

  const paid = payWithCredit(q.total, credit)
  return (
    <PhoneScreen
      left={<BackButton fallback={href(home)} />}
      title="Turn on"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <CtaButton href={href("05-4")} price={eur(paid.toPay)}>
          See quote
        </CtaButton>
      }
    >
      <ScreenTitle size={32} muted={`at ${session.place}`}>
        {activityLabel(session)}
      </ScreenTitle>
      <div className="flex justify-between">
        {byFit(ACTIVITIES, (a) => a, place).map((a) => (
          <ActivityTile
            key={a}
            sport={a as SportName}
            selected={activity === a}
            ghost={fitAt(a, place) !== "fits"}
            aria-description={fitAt(a, place) !== "fits" ? `Not usual ${KIND_PHRASE[place.kind]}` : undefined}
            onClick={() => (activity === a || fitAt(a, place) === "fits" ? setSession({ activity: a, gear: false }) : setUnusual(a))}
          >
            {TILE_LABEL[a]}
          </ActivityTile>
        ))}
        {/* selected only while the session is a custom activity, named as typed ("Skate") */}
        <Link
          href={href("05-2")}
          aria-current={activity === "other" ? "true" : undefined}
          className={cn(
            "group/act flex w-[54px] flex-col items-center gap-1.5 text-[12px] leading-none",
            activity === "other" ? "font-semibold text-text-primary" : "font-medium text-text-secondary"
          )}
        >
          <span className={cn("flex size-12 items-center justify-center rounded-full transition-colors", activity === "other" ? "bg-ground" : "bg-surface-card group-hover/act:bg-surface-subtle")}>
            <ActivityIcon activity="other" otherName={activity === "other" ? session.otherName : null} size={22} />
          </span>
          <span className="max-w-full truncate">{activity === "other" ? activityLabel(session) : "Other"}</span>
        </Link>
      </div>
      {ACTIVITIES.some((a) => fitAt(a, place) !== "fits") && (
        <p className="-mt-1 text-[13px] leading-[1.32] text-text-secondary">Dashed ones aren&apos;t usual at {place.name}.</p>
      )}
      <DurationCard
        activity={groundFor(activity, session.otherName)}
        place={session.place}
        onChangePlace={() => setChoosing(true)}
        minutes={minutes}
        until={`Until ${hhmm(now + minutes * 60000)}`}
        onChange={(m) => setSession({ durationMin: m })}
      />
      <div className={cn("grid gap-2.5", gearId ? "grid-cols-2" : "grid-cols-1")}>
        {gearId && (
          <div className="flex flex-col justify-between gap-5 rounded-[28px] bg-surface-card p-[18px]">
            <div className="flex items-center justify-between">
              <SportIcon name={activity as SportName} className="size-6" />
              <Toggle on={gearOn} label={`Cover my ${gearName(activity)}`} onToggle={() => setSession({ gear: !gearOn })} />
            </div>
            <span className="flex flex-col gap-0.5">
              <span className="text-[15px] font-semibold">Cover my {gearName(activity)}</span>
              <span className="text-[13px] font-medium text-text-secondary">+ {eur(gearFee)}</span>
            </span>
          </div>
        )}
        <RiskCard risk={risk} label={RISK_LABEL[risk]} note={RISK_NOTE[activity].replace(/^./, (c) => c.toUpperCase())} />
      </div>
      <EstimateCard
        title={activityLabel(session)}
        when={`${duration(minutes)}, until ${hhmm(now + minutes * 60000)}`}
        total={q.total}
        toPay={paid.applied > 0 ? paid.toPay : undefined}
        label={rule.label}
        tags={[...(paid.applied > 0 ? [`${eur(paid.applied)} credit applied`] : []), rule.tag]}
      />
      {choosing && (
        <PlacesSheet
          value={session.place}
          onClose={() => setChoosing(false)}
          onPick={(name) => {
            setSession({ place: name, coords: null, zone: "urban" })
            setOnboarding({ location: "manual" })
            setChoosing(false)
          }}
        />
      )}
      {unusual && (
        <UnusualHereSheet
          activity={TILE_LABEL[unusual]}
          place={place}
          onClose={() => setUnusual(null)}
          onContinue={() => {
            setSession({ activity: unusual, gear: false })
            setUnusual(null)
          }}
        />
      )}
    </PhoneScreen>
  )
}
