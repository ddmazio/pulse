"use client"

import * as React from "react"
import { useStore } from "@/lib/session-store"
import { groundFor } from "@/lib/other-activities"

/**
 * Sets the sport's ground colour (--ground-fill, --ground-strong) for everything inside, from the
 * activity of the current session or plan (an Other activity takes a matching ground, or the court).
 * A screen can force one with `sport`.
 */
export function SportScope({ sport, className, children }: { sport?: string; className?: string; children: React.ReactNode }) {
  const store = useStore()
  return (
    <div data-sport={sport ? groundFor(sport) : groundFor(store.session.activity, store.session.otherName)} className={className}>
      {children}
    </div>
  )
}
