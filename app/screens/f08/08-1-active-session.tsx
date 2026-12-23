"use client"

import * as React from "react"
import { cn } from "cn"
import { LinkOrButton } from "@/components/pulse"
import { SportScope } from "@/components/screen/sport-scope"
import { MAX_MINUTES } from "@/lib/price"
import { href } from "../types"
import { CoveredLayout, EXTEND_OPTIONS, useAutoEndRedirect, useSessionNumbers } from "./_parts"

/**
 * 08.1 Active session · blue screen with the time left, and a sheet with what ending now costs,
 * how much longer (+0h30, +1h00) and the two actions. All live from the store.
 */
export default function ActiveSession() {
  const [extend, setExtend] = React.useState<number>(EXTEND_OPTIONS[0].minutes)
  const n = useSessionNumbers()
  useAutoEndRedirect()
  const room = MAX_MINUTES - n.session.durationMin
  const options = EXTEND_OPTIONS.filter((o) => o.minutes <= room)
  return (
    <SportScope>
      <CoveredLayout>
        <div className="flex items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[14px] font-medium text-text-secondary">If you end now</span>
            <span className="font-title text-[36px] leading-none font-bold tracking-[-0.03em] tabular-nums" suppressHydrationWarning>
              {n.endNowLabel}
            </span>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-[14px] font-medium text-text-secondary">Paid</span>
            <span className="text-[22px] leading-none font-semibold tabular-nums">{n.paidLabel}</span>
          </div>
        </div>
        {options.length > 0 && (
          <div className="mt-2 grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Extend by">
            {options.map((o) => (
              <button
                key={o.label}
                type="button"
                role="radio"
                aria-checked={extend === o.minutes}
                onClick={() => setExtend(o.minutes)}
                className={cn(
                  "h-[52px] rounded-[20px] text-[16px] font-semibold transition-colors",
                  extend === o.minutes ? "bg-ground text-text-primary" : "bg-surface-info text-text-primary hover:bg-periwinkle-200/70"
                )}
              >
                + {o.label.slice(1)}
              </button>
            ))}
          </div>
        )}
        {options.length > 0 && (
          <LinkOrButton
            href={`${href("08-2")}?min=${extend}`}
            className="flex h-14 items-center justify-center rounded-full bg-surface-accent text-[16px] font-semibold text-text-on-accent transition-colors hover:bg-indigo-600"
          >
            Extend by {EXTEND_OPTIONS.find((o) => o.minutes === extend)?.label.slice(1)}
          </LinkOrButton>
        )}
        <LinkOrButton
          href={href("08-3")}
          className="flex h-12 items-center justify-center rounded-full text-[16px] font-semibold text-text-primary transition-colors hover:bg-surface-muted"
        >
          End session
        </LinkOrButton>
        <p className="text-center text-[13px] leading-[1.32] font-medium text-text-secondary">{n.rule.sentence}</p>
      </CoveredLayout>
    </SportScope>
  )
}
