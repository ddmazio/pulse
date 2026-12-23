"use client"

import * as React from "react"
import { type SportName, ActivityTile, CtaButton, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { ACTIVITIES, priceRule, type ActivityId } from "@/lib/price"
import { hhmm, sessionMinimum, sessionPrice, setSession, useClock, useStore } from "@/lib/session-store"
import { useRouter } from "next/navigation"
import { hrefFrom } from "@/lib/use-from"
import { otherReady } from "../f05/_other"
import { href } from "../types"
import { DurationCard, PriceBar } from "../turn-on-parts"
import { BackButton } from "../trail"
import { AccountMode } from "../account-mode"
import { groundFor } from "@/lib/other-activities"

const TILES: ActivityId[] = [...ACTIVITIES, "other"]
const TILE_LABEL: Record<ActivityId, string> = {
  walking: "Walking",
  running: "Running",
  football: "Football",
  cycling: "Cycling",
  hiking: "Hiking",
  other: "Other",
}

/** 01.2 Price simulator · Figma 254:2175 — writes the plan (activity, duration) to the session store. */
export default function PriceSimulator() {
  const router = useRouter()
  const { session } = useStore()
  const now = useClock()
  const { activity, durationMin: minutes } = session
  const isOther = activity === "other"
  const ready = !isOther || otherReady(session.otherName, session.otherRisk)

  // The simulator has no gear choice: it shows the activity and time only.
  const plan = { ...session, gear: false }
  const q = sessionPrice(plan, now)
  const rule = priceRule(q.total, sessionMinimum(plan, now))

  return (
    <PhoneScreen
      left={<BackButton fallback={href("01-1")} />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
      footer={
        <PriceBar
          price={q.total}
          note={ready ? rule.label : "Name your activity first"}
          under={rule.fixed ? rule.tag : rule.tag}
          action={
            <CtaButton href={ready ? href("02-1") : undefined} disabled={!ready} className="h-14">
              Continue
            </CtaButton>
          }
        />
      }
    >
      <AccountMode kind="new" />
      <ScreenTitle size={32}>How much does your activity cost?</ScreenTitle>

      <div className="flex justify-between">
        {TILES.map((a) => (
          <ActivityTile
            key={a}
            sport={a as SportName}
            selected={activity === a}
            onClick={() =>
              // "Other" opens the activity search (05.2), which comes back here with the choice
              a === "other" ? router.push(hrefFrom("05-2", "01-2")) : setSession({ activity: a, gear: false })
            }
          >
            {a === "other" && isOther && session.otherName ? session.otherName : TILE_LABEL[a]}
          </ActivityTile>
        ))}
      </div>

      <DurationCard
        activity={groundFor(activity, session.otherName)}
        minutes={minutes}
        until={`Until ${hhmm(now + minutes * 60000)}`}
        onChange={(m) => setSession({ durationMin: m })}
      />
      <p className="text-[13px] leading-[1.32] font-medium text-text-secondary">
        You&apos;ll create your account before you pay. Ages 18 to 50.
      </p>
    </PhoneScreen>
  )
}
