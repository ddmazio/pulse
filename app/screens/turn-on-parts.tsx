"use client"

import * as React from "react"
import Link from "next/link"
import { MapPinIcon } from "lucide-react"
import { cn } from "cn"
import { GroundArt } from "@/components/pulse"
import { MAX_MINUTES, SLOT_MINUTES, duration, eur, type RiskLevel } from "@/lib/price"

/**
 * Duration card, on the sport's ground: where (with Change), the time in big numbers with − and +,
 * the end time, and a ruler from 0h to 4h with one tick every 5 minutes and a marker at the choice.
 * Shared by 01.2 Price simulator and 05.1 Turn on.
 */
export function DurationCard({
  activity,
  place,
  changeHref,
  onChangePlace,
  minutes,
  until,
  onChange,
}: {
  activity: string
  place?: string | null
  changeHref?: string
  onChangePlace?: () => void
  minutes: number
  until: string
  onChange: (min: number) => void
}) {
  const ticks = MAX_MINUTES / 5
  return (
    <div aria-live="polite" className="relative flex flex-col gap-3 overflow-hidden rounded-[28px] bg-ground px-[18px] pt-4 pb-4">
      <GroundArt activity={activity} className="opacity-70" />
      {place !== undefined && (
        <div className="relative flex items-center justify-between gap-3 text-[14px] font-semibold">
          <span className="flex min-w-0 items-center gap-1.5">
            <MapPinIcon className="size-[18px] shrink-0" strokeWidth={1.75} aria-hidden />
            <span className="truncate">{place ?? "Choose a place"}</span>
          </span>
          {changeHref ? (
            <Link href={changeHref} className="font-medium">
              Change
            </Link>
          ) : onChangePlace ? (
            <button type="button" onClick={onChangePlace} className="font-medium">
              Change
            </button>
          ) : null}
        </div>
      )}
      <div className="relative flex items-center gap-2">
        <div className="flex flex-1 flex-col gap-1">
          <p className="font-title text-[64px] leading-[1] font-bold tracking-[-0.03em] tabular-nums">{duration(minutes)}</p>
          <p className="text-[14px] font-medium" suppressHydrationWarning>
            {until}, max {duration(MAX_MINUTES)}
          </p>
        </div>
        <StepButton label={`${SLOT_MINUTES} minutes less`} disabled={minutes <= SLOT_MINUTES} onClick={() => onChange(minutes - SLOT_MINUTES)}>
          −
        </StepButton>
        <StepButton label={`${SLOT_MINUTES} minutes more`} disabled={minutes >= MAX_MINUTES} onClick={() => onChange(minutes + SLOT_MINUTES)}>
          +
        </StepButton>
      </div>
      <div className="relative mt-2" aria-hidden>
        <div className="relative flex h-[30px] items-end justify-between">
          {Array.from({ length: ticks + 1 }, (_, i) => (
            <span
              key={i}
              className={cn("w-[2px] rounded-full bg-indigo-950", i % 12 === 0 ? "h-[30px]" : "h-[18px]", i * 5 > minutes && "opacity-30")}
            />
          ))}
          <span
            className="absolute -top-3 h-[42px] w-1 rounded-full bg-indigo-500 transition-[left]"
            style={{ left: `calc(${(minutes / MAX_MINUTES) * 100}% - 2px)` }}
          />
        </div>
        <div className="mt-1.5 flex justify-between text-[12px] font-medium">
          {[0, 1, 2, 3, 4].map((h) => (
            <span key={h} className="w-6 text-center first:text-left last:text-right">
              {h}h
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function StepButton({ label, disabled, onClick, children }: { label: string; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-card text-[22px] font-medium text-text-primary outline-none transition-colors hover:bg-surface-subtle focus-visible:ring-3 focus-visible:ring-ring/40 disabled:opacity-40"
    >
      {children}
    </button>
  )
}

/** Risk card: three bars that fill with the level, the level and what it covers. */
export function RiskCard({ risk, label, note }: { risk: RiskLevel; label: string; note: string }) {
  const n = { low: 1, medium: 2, high: 3 }[risk]
  return (
    <div aria-live="polite" className="flex flex-col justify-between gap-5 rounded-[28px] bg-surface-card p-[18px]">
      <span className="flex h-[30px] items-end gap-[5px]" aria-hidden>
        {[14, 22, 30].map((h, i) => (
          <span key={h} className={cn("w-2 rounded-[2px]", i < n ? "bg-indigo-950" : "bg-surface-muted")} style={{ height: h }} />
        ))}
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-[15px] font-semibold">{label}</span>
        <span className="text-[13px] leading-[1.32] font-medium text-text-secondary">{note}</span>
      </span>
    </div>
  )
}

/** Navy on/off switch. */
export function Toggle({ on, label, onToggle }: { on: boolean; label: string; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className={cn(
        "relative h-[30px] w-[50px] shrink-0 rounded-full p-[3px] outline-none transition-colors after:absolute after:inset-x-0 after:-inset-y-2 after:content-[''] focus-visible:ring-3 focus-visible:ring-ring/40",
        on ? "bg-control-on" : "bg-control-off"
      )}
    >
      <span className={cn("block size-6 rounded-full bg-surface-card shadow-sm transition-transform", on ? "translate-x-5" : "translate-x-0")} />
    </button>
  )
}

/** Price bar at the bottom of Turn on and the simulator: what you pay now, a note, and the next step. */
export function PriceBar({
  price,
  note,
  under,
  action,
}: {
  price: number
  note?: React.ReactNode
  under?: React.ReactNode
  action: React.ReactNode
}) {
  return (
    <div className="-mx-[30px] -mb-[30px] flex flex-col gap-1.5 rounded-t-[32px] bg-surface-card px-[30px] pt-5 pb-[30px] md:mx-0 md:mb-0 md:rounded-[32px]">
      <div className="flex items-center gap-3">
        <div className="flex flex-1 flex-col gap-0.5" aria-live="polite" suppressHydrationWarning>
          <span className="font-title text-[36px] leading-none font-bold tracking-[-0.03em] tabular-nums">{eur(price)}</span>
          {note && <span className="text-[13px] font-medium text-text-secondary">{note}</span>}
        </div>
        <div className="w-[180px] shrink-0">{action}</div>
      </div>
      {under && <p className="text-[13px] font-medium text-text-secondary">{under}</p>}
    </div>
  )
}
