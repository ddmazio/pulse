"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronRightIcon, ShieldCheckIcon } from "lucide-react"
import { BottomNav, SecondaryButton, TextButton } from "@/components/pulse"
import { SportScope } from "@/components/screen/sport-scope"
import { href } from "../types"
import { CoveredLayout, useAutoEndRedirect, useSessionNumbers } from "../f08/_parts"

/** 04.3 Home · covered. The whole screen turns blue while cover is on; the time left leads. */
export default function HomeCovered() {
  const n = useSessionNumbers()
  useAutoEndRedirect()
  return (
    <SportScope>
      <CoveredLayout nav={<BottomNav tab="home" covered actionHref={href("08-1")} />}>
        <p className="text-center text-[14px] font-medium text-text-secondary" suppressHydrationWarning>
          Until {n.end}, {n.endNowLabel} so far
        </p>
        <div className="flex gap-2">
          <Link
            href={href("08-2")}
            className="flex h-14 flex-1 items-center justify-center rounded-full bg-surface-accent text-[16px] font-semibold text-text-on-accent transition-colors hover:bg-indigo-600"
          >
            Extend
          </Link>
          <SecondaryButton href={href("08-1")} className="flex-1">
            View session
          </SecondaryButton>
        </div>
        <TextButton href={href("08-3")}>End session</TextButton>
        <Link href={href("06-2")} className="flex items-center gap-3 py-2 transition-opacity hover:opacity-80">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-info">
            <ShieldCheckIcon className="size-5" strokeWidth={1.75} aria-hidden />
          </span>
          <span className="flex flex-1 flex-col gap-0.5">
            <span className="text-[15px] font-semibold">What&apos;s covered now</span>
            <span className="text-[13px] font-medium text-text-secondary">Treatment and gear</span>
          </span>
          <ChevronRightIcon className="size-5 text-text-secondary" aria-hidden />
        </Link>
      </CoveredLayout>
    </SportScope>
  )
}
