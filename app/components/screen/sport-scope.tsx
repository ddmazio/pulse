"use client"

import * as React from "react"
import { useStore } from "@/lib/session-store"
import { groundOf } from "@/components/pulse/ground-art"

/**
 * Sets the sport's ground colour (--ground-fill, --ground-strong) for everything inside, from the
 * activity of the current session or plan. A screen can force one with `sport`.
 */
export function SportScope({ sport, className, children }: { sport?: string; className?: string; children: React.ReactNode }) {
  const store = useStore()
  return (
    <div data-sport={groundOf(sport ?? store.session.activity)} className={className}>
      {children}
    </div>
  )
}
