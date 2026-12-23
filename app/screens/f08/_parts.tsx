"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { eur, priceRule } from "@/lib/price"
import { activityLabel, hhmm, mmss, sessionMinimum, usedPrice, useSessionView } from "@/lib/session-store"
import { cn } from "cn"
import { RoundButton } from "@/components/pulse"
import { withNumberFont } from "@/components/pulse/title-numbers"
import { href } from "../types"

/** "Covered" pill in the sport's ground colour. */
export function CoveredPill({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full bg-ground px-3.5 py-[9px] text-[14px] leading-[1.32] font-semibold text-text-primary", className)}>
      <span className="size-2.5 rounded-full bg-ground-strong" />
      Covered
    </span>
  )
}

/**
 * Top row while covered, on the blue screen: "You're covered" with the activity and place under
 * it, and SOS on the right.
 */
export function SessionTopBar({ title = "You're covered", detail }: { title?: React.ReactNode; detail?: React.ReactNode }) {
  const { session } = useSessionView()
  return (
    <div className="mt-[30px] flex shrink-0 items-center justify-between gap-3 text-text-inverse md:mt-8">
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="text-[15px] leading-[1.2] font-semibold">{title}</span>
        <span className="truncate text-[13px] font-medium text-text-inverse-muted">
          {detail ?? `${activityLabel(session)}, ${session.place}`}
        </span>
      </div>
      <RoundButton variant="sos" href={href("11-1")} aria-label="SOS">
        SOS
      </RoundButton>
    </div>
  )
}

/**
 * Time ring. On the blue screen (tone "inverse") the track is faint white and the time left is
 * solid white, with a dot where it ends; elsewhere indigo on a light track.
 */
export function TimerRing({
  size,
  stroke,
  progress,
  time,
  caption,
  timeSize,
  tone = "inverse",
}: {
  size: number
  stroke: number
  progress: number
  time: string
  caption: string
  timeSize: number
  tone?: "inverse" | "default"
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const inv = tone === "inverse"
  const a = 2 * Math.PI * progress - Math.PI / 2
  return (
    <div className="relative mx-auto shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden className="overflow-visible">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={Math.max(2, stroke / 4)} className={inv ? "stroke-white/30" : "stroke-progress-track"} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${c * progress} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className={inv ? "stroke-white" : "stroke-progress-fill"}
        />
        {/* where the time left ends: a round knob a little wider than the arc, never cut by the edge */}
        {progress > 0 && (
          <circle
            cx={size / 2 + r * Math.cos(a)}
            cy={size / 2 + r * Math.sin(a)}
            r={stroke + 2}
            className={inv ? "fill-white" : "fill-indigo-500"}
          />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-center">
        <p className={cn("leading-[1.04] font-semibold tracking-[-0.03em] tabular-nums", inv && "text-text-inverse")} style={{ fontSize: timeSize }}>
          {time}
        </p>
        <p className={cn("text-[13px] leading-[1.32] font-medium", inv ? "text-text-inverse-muted" : "text-text-secondary")}>{caption}</p>
      </div>
    </div>
  )
}

/**
 * Layout of every screen while covered: blue screen with the top row and the time ring, and a white
 * sheet from the bottom with what the person can do. `nav` floats over the sheet (04.3).
 */
export function CoveredLayout({
  top,
  ring,
  children,
  nav,
  ringSize = 260,
  below,
}: {
  top?: React.ReactNode
  ring?: React.ReactNode
  /** on the blue, under the ring */
  below?: React.ReactNode
  children: React.ReactNode
  nav?: React.ReactNode
  ringSize?: number
}) {
  const n = useSessionNumbers()
  return (
    <div className="relative mx-auto flex min-h-svh w-full max-w-[1920px] flex-col bg-surface-covered">
      <div className={COLUMN}>{top ?? <SessionTopBar />}</div>
      <div className="flex flex-1 flex-col items-center justify-center gap-6 py-8">
        {ring ?? (
          <TimerRing size={ringSize} stroke={8} progress={n.progress} time={n.time} caption={`left, ends at ${n.end}`} timeSize={ringSize >= 240 ? (n.time.length > 5 ? 52 : 60) : n.time.length > 5 ? 38 : 44} />
        )}
        {below && <div className={cn(COLUMN, "text-center text-text-inverse")}>{below}</div>}
      </div>
      <div className={cn("rounded-t-[32px] bg-surface-page pt-7", nav ? "pb-36" : "pb-[30px]")}>
        <div className={cn(COLUMN, "flex flex-col gap-3")}>{children}</div>
      </div>
      {nav && <div className="pointer-events-none fixed inset-x-0 bottom-[30px] z-30 flex justify-center *:pointer-events-auto">{nav}</div>}
    </div>
  )
}

const COLUMN = "mx-auto w-full px-[24px] md:px-8 md:max-w-[640px] lg:max-w-[720px]"

/** Dimmed background + bottom sheet (radius 32 top, handle, 24px gutter, 34px bottom). */
export function BottomSheet({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="absolute inset-0 bg-indigo-950/50" />
      <div
        role="dialog"
        className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 rounded-t-[32px] bg-surface-page px-[30px] pt-3 pb-[30px] md:inset-x-auto md:bottom-8 md:left-1/2 md:w-[calc(100%-4rem)] md:max-w-[560px] md:-translate-x-1/2 md:rounded-[32px] md:px-8 md:pb-8 md:shadow-xl"
      >
        <span aria-hidden className="h-[5px] w-10 rounded-[3px] bg-border-subtle" />
        {children}
      </div>
    </>
  )
}

/**
 * 28px title for the sheets and the "so far" block, same type as the screen titles. A sentence is one
 * colour ("Extend your session"); `muted` is only for context data ("€1.20 so far / at most €6.40").
 */
export function SmallTitle({ children, muted }: { children: React.ReactNode; muted?: React.ReactNode }) {
  return (
    <h2 className="w-full font-title text-[28px] leading-[1.04] font-bold tracking-[-0.005em] text-balance">
      <span className="text-text-primary">{withNumberFont(children)}</span>
      {muted && (
        <>
          <br />
          <span className="text-text-secondary">{withNumberFont(muted)}</span>
        </>
      )}
    </h2>
  )
}

export const EXTEND_OPTIONS = [
  { label: "+0h30", minutes: 30 },
  { label: "+1h00", minutes: 60 },
] as const

/**
 * Live numbers of the current session, shared by 04.3, 08.x, 11.1 and 12.9 so they always agree:
 * time left (counting down every second), ring progress, end time, and what ending now costs.
 */
export function useSessionNumbers() {
  const v = useSessionView()
  // "So far": the share of the session total for the time elapsed (counts up with the clock).
  const spent = v.session.durationMin ? Math.round(((v.session.price * v.usedMin) / v.session.durationMin) * 100) / 100 : 0
  // Ending now: billed for the minutes used, the first 30 always (what the receipt charges).
  const endNow = usedPrice(v.session, v.usedMin).total
  const minimum = Math.min(sessionMinimum(v.session, v.session.startTime ?? v.now), v.session.price || Infinity)
  return {
    ...v,
    time: mmss(v.leftSec),
    // before it starts (a screen opened on its own), the end it would have if it started now
    end: hhmm(v.session.endTime ?? v.now + v.session.durationMin * 60000),
    spent,
    spentLabel: eur(spent),
    endNow,
    endNowLabel: eur(endNow),
    paidLabel: eur(v.session.price),
    /** the pricing rule for this session, same words as the quote */
    rule: priceRule(v.session.price, minimum),
    minimum,
  }
}

/** When the session reaches its end time while a session screen is open, show the receipt (09.2). */
export function useAutoEndRedirect() {
  const router = useRouter()
  const { autoEnded, status } = useSessionView()
  React.useEffect(() => {
    if (status === "ended" && autoEnded) router.replace("/s/09-2")
  }, [status, autoEnded, router])
}
