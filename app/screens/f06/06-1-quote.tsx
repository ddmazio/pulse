"use client"

import * as React from "react"
import { PhoneIcon } from "lucide-react"
import { ActivityIcon, CtaButton, RoundButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { COVER_LIMITS, duration, eur, eur0, gearCoveredValue, gearFor, gearName, priceRule } from "@/lib/price"
import { placeCoords } from "@/lib/places"
import { activityLabel, hhmm, payWithCredit, sessionMinimum, sessionPrice, setOnboarding, setSession, useClock, useStore } from "@/lib/session-store"
import { PlacesSheet } from "../f03/places-sheet"
import { useZone } from "@/lib/use-zone"
import { ZONE } from "@/lib/price"
import { BackButton } from "../trail"
import { href } from "../types"
import { CoverCards, LinkRow, LocationCard, NotCovered, PriceSum, visibleRows } from "./_parts"
import { groundFor } from "@/lib/other-activities"

/** 06.1 Quote · Figma 254:2803 — everything comes from the session store and lib/price. */
export default function Quote() {
  const { session, credit, onboarding } = useStore()
  const now = useClock()
  const [choosing, setChoosing] = React.useState(false)
  // Location is asked here, when it's needed to price the cover, and only after a tap.
  const loc = useZone(onboarding.location === "allowed")
  React.useEffect(() => {
    if (onboarding.location !== "allowed" || loc.status === "locating") return
    if (session.zone !== loc.zone || session.coords?.lat !== loc.coords?.lat) setSession({ zone: loc.zone, coords: loc.coords ?? null })
  }, [onboarding.location, loc.status, loc.zone, loc.coords, session.zone, session.coords])
  const located = onboarding.location === "allowed" && loc.status === "ready"
  const placeKnown = located || onboarding.location === "manual"
  const q = sessionPrice(session, now)
  const rule = priceRule(q.total, sessionMinimum(session, now))
  const pay = payWithCredit(q.total, credit)
  const start = session.startTime ?? now
  const end = start + session.durationMin * 60000
  const gearId = session.gear ? gearFor(session.activity) : null
  const coords = session.coords ?? placeCoords(session.place)

  return (
    <PhoneScreen
      left={<BackButton fallback={href("05-1")} />}
      title="Quote"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      pinFooter
      footer={
        <>
          <CtaButton href={href("07-1")} onClick={() => setSession({ status: "quoted" })} price={eur(pay.toPay)}>
            Continue to payment
          </CtaButton>
          <p className="text-center text-[13px] leading-[1.32] font-medium text-text-secondary">
            You&apos;re only charged when you confirm the payment.
          </p>
        </>
      }
    >
      <div className="flex flex-col gap-2 pb-1">
        <p className="font-title text-[64px] leading-[1] font-bold tracking-[-0.03em] tabular-nums">{eur(pay.toPay)}</p>
        <p className="text-[14px] leading-[1.32] font-medium text-text-secondary">
          {pay.applied > 0 ? `${eur(q.total)} minus ${eur(pay.applied)} credit. ` : ""}
          {rule.sentence}
        </p>
      </div>
      <LinkRow
        href={href("05-1")}
        icon={<ActivityIcon activity={session.activity} otherName={session.otherName} size={20} />}
        title={placeKnown ? `${activityLabel(session)} at ${session.place}` : `${activityLabel(session)}, place not confirmed`}
        detail={`Today, ${hhmm(start)} to ${hhmm(end)}, ${duration(session.durationMin)}`}
      />
      <CoverCards
        activity={groundFor(session.activity, session.otherName)}
        treatment={eur0(COVER_LIMITS.treatment)}
        disability={eur0(COVER_LIMITS.disability)}
        gear={gearId ? { value: eur(gearCoveredValue(gearId)), name: gearName(session.activity)! } : null}
      />
      <NotCovered
        href={href("06-2")}
        items={[
          { label: "Outside your slot", detail: `Before ${hhmm(start)}, after ${hhmm(end)}` },
          { label: "Federation athletes", detail: `Not covered for ${activityLabel(session).toLowerCase()}` },
          ...(gearId ? [{ label: "Clothing and shoes", detail: "Never covered" }] : []),
        ]}
      />
      <div className="flex items-start gap-3 rounded-[28px] bg-surface-info p-[18px]">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-card">
          <PhoneIcon className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="flex flex-col gap-1">
          <span className="text-[15px] font-semibold">If you get hurt</span>
          <span className="text-[14px] leading-[1.32] font-medium text-text-secondary-on-info">
            Call 112 if it&apos;s serious, then tap SOS. A person from our team helps you, day and night. You don&apos;t need your policy number.
          </span>
        </span>
      </div>
      <LocationCard
        lat={coords.lat}
        lng={coords.lng}
        note={
          located
            ? `${ZONE[session.zone].label}${session.zone === "urban" ? "" : ` ×${ZONE[session.zone].factor}`}. Your position sets the price.`
            : onboarding.location === "manual"
              ? `${session.place}. Priced at the urban rate.`
              : onboarding.location === "allowed" && loc.status === "locating"
                ? "Finding where you are…"
                : onboarding.location === "allowed"
                  ? "We couldn't find where you are, so it's the urban rate. Pick your place instead."
                  : "We price by where you go. Until we know, it's the urban rate. Used only while you're covered."
        }
        actions={
          located ? null : (
            <>
              {onboarding.location !== "allowed" && (
                <button type="button" onClick={() => setOnboarding({ location: "allowed" })} className="text-[14px] font-semibold text-indigo-500">
                  Use my location
                </button>
              )}
              <button type="button" onClick={() => setChoosing(true)} className="text-[14px] font-semibold text-indigo-500">
                {onboarding.location === "manual" ? "Change place" : "Choose place"}
              </button>
            </>
          )
        }
      />
      <PriceSum title="Why this price" href={href("06-3")} total={q.total} rows={visibleRows(q.breakdown).filter((r) => r.key !== "gear" || gearId)} />
      {choosing && (
        <PlacesSheet
          value={session.place}
          onClose={() => setChoosing(false)}
          onPick={(place) => {
            setSession({ place, coords: null, zone: "urban" })
            setOnboarding({ location: "manual" })
            setChoosing(false)
          }}
        />
      )}
    </PhoneScreen>
  )
}
