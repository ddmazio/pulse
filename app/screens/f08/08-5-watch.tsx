"use client"

import * as React from "react"
import { ArrowLeftIcon, CheckIcon, SmartphoneIcon } from "lucide-react"
import { cn } from "cn"
import { SportIcon, type SportName } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { MAX_MINUTES, SLOT_MINUTES, calculatePrice, duration, eur } from "@/lib/price"
import { useStore } from "@/lib/session-store"

/**
 * 08.5 Watch · the whole session from the wrist, one idea per screen: choose the activity, set the
 * time in 30-minute steps, turn on (approved in MB WAY on the phone), the time left on the edge of
 * the screen, extend or end, and a summary with the time of that activity. Plus fall detection and
 * help. Neutral for every sport: dark when off, blue when covered.
 */
const SPORTS: { id: SportName; label: string }[] = [
  { id: "football", label: "Football" },
  { id: "running", label: "Running" },
  { id: "walking", label: "Walking" },
  { id: "cycling", label: "Cycling" },
  { id: "hiking", label: "Hiking" },
]
const USED = 18 // minutes used when the person ends early, in this prototype
const at = (min: number) => `${18 + Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`

type Step = "choose" | "time" | "turn-on" | "approve" | "on" | "active" | "extend" | "extended" | "end" | "summary" | "help" | "fall"

export default function Watch() {
  const { credit } = useStore()
  const [step, setStep] = React.useState<Step>("choose")
  const [sport, setSport] = React.useState<SportName>("football")
  const [minutes, setMinutes] = React.useState(90)
  const [extra, setExtra] = React.useState(0)
  const [ended, setEnded] = React.useState<"early" | "full">("early")
  const label = SPORTS.find((s) => s.id === sport)?.label ?? "Other"
  const price = (min: number) => calculatePrice({ activity: sport === "surfing" || sport === "other" ? "other" : (sport as "football"), durationMin: min, gear: false, startHour: 18 }).total
  const total = price(minutes + extra)
  const due = Math.max(0, total - Math.min(credit, price(minutes)))
  const charged = price(Math.max(SLOT_MINUTES, USED))

  // MB WAY approval and the confirmations move on by themselves
  React.useEffect(() => {
    const next: Partial<Record<Step, [Step, number]>> = { approve: ["on", 2500], on: ["active", 1800], extended: ["active", 1800] }
    const n = next[step]
    if (!n) return
    const t = setTimeout(() => setStep(n[0]), n[1])
    return () => clearTimeout(t)
  }, [step])

  const blue = ["on", "active", "extend", "extended", "end", "help"].includes(step)
  const left = minutes + extra - USED
  return (
    <PhoneScreen title="Watch" logo={false} contentClassName="items-center gap-6 pt-8">
      <div className="relative" style={{ width: 222, height: 266 }}>
        <span aria-hidden className="absolute top-[62px] -right-2 h-11 w-2 rounded-r-[4px] bg-gray-600" />
        <div className="absolute inset-0 rounded-[56px] bg-gray-600 p-3">
          <div
            className={cn(
              "relative h-full w-full overflow-hidden rounded-[44px] text-text-inverse",
              step === "fall" ? "bg-surface-pending text-text-primary" : blue ? "bg-surface-covered" : "bg-surface-inverse"
            )}
          >
            {step === "time" && <Edge parts={minutes / SLOT_MINUTES} />}
            {(step === "active" || step === "on") && <Edge left={step === "on" ? 1 : left / (minutes + extra)} />}
            <Screen step={step} />
          </div>
        </div>
      </div>
      <p className="max-w-[300px] text-center text-[13px] leading-[1.32] font-medium text-text-secondary">
        Tap the watch to use it. The first time, PULSE is set up on the phone; then the watch turns cover on by itself.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={() => setStep("fall")} className="rounded-full bg-surface-card px-4 py-2.5 text-[14px] font-medium">
          Show fall detection
        </button>
        <button type="button" onClick={() => { setStep("choose"); setExtra(0) }} className="rounded-full bg-surface-card px-4 py-2.5 text-[14px] font-medium">
          Start again
        </button>
      </div>
    </PhoneScreen>
  )

  function Screen({ step }: { step: Step }) {
    const top = (l: React.ReactNode, back?: Step, clock = "18:00") => (
      <div className="absolute inset-x-7 top-[18px] flex items-center justify-between text-[13px] font-semibold">
        {back ? (
          <button type="button" onClick={() => setStep(back)} aria-label="Back" className="flex items-center gap-1">
            <ArrowLeftIcon className="size-4" /> {l}
          </button>
        ) : (
          <span>{l}</span>
        )}
        <span>{clock}</span>
      </div>
    )
    const big = (a: React.ReactNode, b: React.ReactNode, y = 44) => (
      <div className="absolute inset-x-4 flex flex-col items-center text-center" style={{ top: y }}>
        <span className="font-title text-[44px] leading-none font-bold tracking-[-0.03em] tabular-nums">{a}</span>
        <span className="mt-1.5 text-[13px] font-medium opacity-80">{b}</span>
      </div>
    )
    const btn = (t: string, onClick: () => void, kind: "white" | "soft" | "red" = "white") => (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "h-11 min-h-11 flex-1 rounded-full text-[14px] font-semibold",
          kind === "white" ? "bg-surface-card text-text-primary" : kind === "red" ? "bg-surface-danger text-text-inverse" : "bg-white/15 text-text-inverse"
        )}
      >
        {t}
      </button>
    )
    const actions = (...b: React.ReactNode[]) => <div className="absolute inset-x-4 bottom-[22px] flex gap-2">{React.Children.toArray(b)}</div>
    const sos = (clock: string) => (
      <div className="absolute inset-x-7 top-[16px] flex items-center justify-between text-[13px] font-semibold">
        <button type="button" onClick={() => setStep("help")} className="rounded-full bg-surface-card px-3.5 py-1 text-text-danger">
          SOS
        </button>
        <span>{clock}</span>
      </div>
    )
    switch (step) {
      case "choose":
        return (
          <>
            {top("PULSE")}
            <div className="absolute inset-x-3 top-[50px] bottom-0 flex flex-col gap-2 overflow-y-auto pb-6 [scrollbar-width:none]">
              {SPORTS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSport(s.id)
                    setStep("time")
                  }}
                  className="flex h-14 shrink-0 items-center gap-3 rounded-[24px] bg-surface-inverse-raised px-5 text-[18px] font-medium"
                >
                  <SportIcon name={s.id} size={20} /> {s.label}
                </button>
              ))}
            </div>
          </>
        )
      case "time":
        return (
          <>
            {top("", "choose")}
            {big(duration(minutes), `Until ${at(minutes)}`, 50)}
            <div className="absolute inset-x-4 bottom-[22px] flex items-center justify-between gap-2">
              <Step label="30 minutes less" disabled={minutes <= SLOT_MINUTES} onClick={() => setMinutes(minutes - SLOT_MINUTES)}>
                −
              </Step>
              <button type="button" onClick={() => setStep("turn-on")} className="h-11 flex-1 rounded-full bg-surface-card text-[14px] font-semibold text-text-primary">
                Next
              </button>
              <Step label="30 minutes more" disabled={minutes >= MAX_MINUTES} onClick={() => setMinutes(minutes + SLOT_MINUTES)}>
                +
              </Step>
            </div>
          </>
        )
      case "turn-on":
        return (
          <>
            {top("", "time")}
            {big(eur(due), `${label}, ${duration(minutes)}`, 50)}
            {actions(btn("Turn on", () => setStep("approve")))}
          </>
        )
      case "approve":
        return (
          <>
            {top("", "turn-on")}
            <div className="absolute inset-x-4 top-[60px] flex flex-col items-center gap-2 text-center">
              <SmartphoneIcon className="size-9" strokeWidth={1.5} />
              <span className="text-[20px] leading-[1.15] font-medium">Approve on phone</span>
              <span className="text-[13px] font-medium opacity-80">{eur(due)} in MB WAY</span>
            </div>
          </>
        )
      case "on":
        return big(duration(minutes), "You're covered", 80)
      case "active":
        return (
          <>
            {sos("18:18")}
            {big(`${Math.floor((left - 1) / 60)}:${String((left - 1) % 60).padStart(2, "0")}:57`.replace(/^0:/, ""), `Until ${at(minutes + extra)}`, 64)}
            {actions(
              ...(extra === 0 && minutes < MAX_MINUTES ? [btn("Extend", () => setStep("extend"))] : []),
              btn("End", () => {
                setEnded("early")
                setStep("end")
              }, "soft"),
            )}
          </>
        )
      case "extend":
        return (
          <>
            {top("", "active", "18:18")}
            {big("+0h30", `Until ${at(minutes + 30)}, + ${eur(price(minutes + 30) - price(minutes))}`, 56)}
            {actions(btn("Extend", () => {
              setExtra(30)
              setStep("extended")
            }))}
          </>
        )
      case "extended":
        return (
          <div className="absolute inset-x-4 top-[78px] flex flex-col items-center gap-2 text-center">
            <CheckIcon className="size-9" />
            <span className="text-[20px] font-medium">Until {at(minutes + extra)}</span>
          </div>
        )
      case "end":
        return (
          <>
            {top("", "active", "18:18")}
            {big("0h18", `used, you pay ${eur(charged)}`, 56)}
            {actions(btn("End now", () => setStep("summary")))}
          </>
        )
      case "summary": {
        const time = ended === "early" ? USED : minutes + extra
        return (
          <>
            {top(label, undefined, at(time))}
            {big(duration(time), `18:00 to ${at(time)}`, 46)}
            <div className="absolute inset-x-5 top-[128px] flex flex-col gap-1 text-[13px]">
              <span className="flex justify-between">
                <span className="opacity-80">Cost</span>
                <span className="font-semibold">{eur(ended === "early" ? charged : total)}</span>
              </span>
              <span className="flex justify-between">
                <span className="opacity-80">Credit back</span>
                <span className="font-semibold">{eur(ended === "early" ? total - charged : 0)}</span>
              </span>
            </div>
            {actions(btn("Done", () => {
              setExtra(0)
              setStep("choose")
            }))}
          </>
        )
      }
      case "help":
        return (
          <>
            {top("Get help", "active", "18:18")}
            <div className="absolute inset-x-4 top-[62px] flex flex-col gap-2.5">
              <a href="tel:112" className="flex h-14 items-center justify-center rounded-full bg-surface-danger text-[15px] font-semibold">
                Call 112
              </a>
              <a href="tel:+351220247247" className="flex h-14 items-center justify-center rounded-full bg-surface-card text-[15px] font-semibold text-text-primary">
                24h line
              </a>
            </div>
          </>
        )
      case "fall":
        return (
          <>
            <div className="absolute inset-x-4 top-[36px] flex flex-col items-center text-center">
              <span className="text-[22px] font-medium">Are you OK?</span>
              <span className="text-[13px] font-medium">Alert in 30 s if you don&apos;t answer</span>
            </div>
            <div className="absolute inset-x-4 bottom-[22px] flex flex-col gap-2">
              {btn("I'm OK", () => setStep("active"))}
              {btn("Get help", () => setStep("help"), "red")}
            </div>
          </>
        )
    }
  }
}

function Step({ label, disabled, onClick, children }: { label: string; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} disabled={disabled} onClick={onClick} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-inverse-raised text-[20px] disabled:opacity-35">
      {children}
    </button>
  )
}

/**
 * The time on the edge of the screen, leaving the middle free. With `parts`: 8 pieces, one per half
 * hour, lit up to the choice. With `left`: one line for the time remaining.
 */
function Edge({ parts, left }: { parts?: number; left?: number }) {
  const P = 2 * (182 + 226 - 4 * 36) + 2 * Math.PI * 36
  const path = "M 99 8 H 154 A 36 36 0 0 1 190 44 V 198 A 36 36 0 0 1 154 234 H 44 A 36 36 0 0 1 8 198 V 44 A 36 36 0 0 1 44 8 Z"
  return (
    <svg viewBox="0 0 198 242" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
      {parts !== undefined ? (
        Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d={path}
            fill="none"
            stroke="white"
            strokeWidth={6}
            strokeLinecap="round"
            opacity={i < parts ? 1 : 0.22}
            strokeDasharray={`${P / 8 - 14} ${P}`}
            strokeDashoffset={-(i * P) / 8 - 7}
          />
        ))
      ) : (
        <>
          <path d={path} fill="none" stroke="white" strokeWidth={6} opacity={0.22} />
          <path d={path} fill="none" stroke="white" strokeWidth={6} strokeLinecap="round" strokeDasharray={`${P * (left ?? 1)} ${P}`} />
        </>
      )}
    </svg>
  )
}
