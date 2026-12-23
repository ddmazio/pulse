"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CtaButton, RoundButton, ScreenTitle, SecondaryButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { setOnboarding, setSession, useStore } from "@/lib/session-store"
import { BackButton } from "../trail"
import { href } from "../types"
import { LocationMap } from "@/components/pulse/location-map"
import { placeCoords } from "@/lib/places"
import { PlacesSheet } from "./places-sheet"

/** 03.1 Location · Figma 254:2359 — first step of the profile set-up (required after the first purchase). */
export default function Location() {
  const router = useRouter()
  const { session } = useStore()
  const [choosing, setChoosing] = React.useState(false)
  return (
    <PhoneScreen
      title="Location"
      left={<BackButton fallback={href("02-4")} />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <>
          <CtaButton href={href("03-2")} onClick={() => setOnboarding({ location: "allowed" })} className="text-center">
            Allow location
          </CtaButton>
          <SecondaryButton onClick={() => setChoosing(true)}>Choose place manually</SecondaryButton>
        </>
      }
    >
      {/* a real map of where they go, not a placeholder that distracts in tests */}
      <div className="relative h-[180px] shrink-0 overflow-hidden rounded-[28px] bg-progress-track">
        <LocationMap lat={placeCoords(session.place).lat} lng={placeCoords(session.place).lng} zoom={13.5} className="absolute inset-0" />
        <span className="absolute top-1/2 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-surface-brand shadow-md" />
        <span className="absolute right-2 bottom-1 rounded bg-white/80 px-1 text-[11px] text-text-secondary">© OpenStreetMap</span>
      </div>
      <ScreenTitle>Where do you usually go?</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        We use your location to confirm where you train. Only while you&apos;re covered.
      </p>
      {choosing && (
        <PlacesSheet
          value={session.place}
          onClose={() => setChoosing(false)}
          onPick={(place) => {
            setSession({ place })
            setOnboarding({ location: "manual" })
            router.push(href("03-2"))
          }}
        />
      )}
    </PhoneScreen>
  )
}
