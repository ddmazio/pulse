"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { Icon } from "./icon"
import { historyId, useHomeId, useStore } from "@/lib/session-store"

/**
 * Nav · a white floating bar: Home · Turn on (or Covered) · History. Every item has a visible label.
 * The middle item is a pill: light blue "Turn on", or the sport's ground colour with "Covered"
 * during a session, which opens the session. On the first Home it is filled blue, the one action
 * there. Home goes to the covered home (04.3) during a session and to 04.1 otherwise.
 */
function BottomNav({
  tab = "home",
  covered: coveredProp,
  homeHref,
  actionHref: actionProp,
  historyHref,
  strong = false,
  className,
}: {
  tab?: "home" | "history" | "none"
  covered?: boolean
  homeHref?: string
  actionHref?: string
  historyHref?: string
  /** filled blue middle pill (first Home, where turning on is the one thing to do) */
  strong?: boolean
  className?: string
}) {
  const home = useHomeId()
  const store = useStore()
  const historyLink = historyHref ?? `/s/${historyId(store)}`
  const covered = coveredProp ?? home === "04-3"
  const actionHref = actionProp ?? (covered ? "/s/08-1" : "/s/05-1")
  const homeLink = homeHref ?? `/s/${home}`
  const side = (active: boolean) =>
    cn(
      "flex w-16 flex-col items-center gap-1 rounded-full py-1 text-[12px] leading-none transition-colors",
      active ? "font-semibold text-text-primary" : "font-medium text-text-secondary hover:text-text-primary"
    )
  return (
    <nav
      aria-label="Main"
      data-sport={covered ? store.session.activity : undefined}
      className={cn(
        "flex w-[342px] max-w-[calc(100vw-48px)] items-center justify-between rounded-full bg-surface-card p-2 shadow-[0_8px_24px_rgb(0_15_61/0.08)]",
        className
      )}
    >
      <Link href={homeLink} aria-current={tab === "home" ? "page" : undefined} className={side(tab === "home")}>
        <Icon name="home" />
        Home
      </Link>
      <Link
        href={actionHref}
        aria-label={covered ? "Covered, open your session" : "Turn on cover"}
        className={cn(
          "flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors",
          covered
            ? "bg-ground text-text-primary hover:brightness-95"
            : strong
              ? "bg-surface-accent text-text-on-accent hover:bg-indigo-600"
              : "bg-surface-info text-indigo-500 hover:bg-periwinkle-200/70"
        )}
      >
        <Icon name="shield" box={20} />
        {covered ? "Covered" : "Turn on"}
      </Link>
      <Link href={historyLink} aria-current={tab === "history" ? "page" : undefined} className={side(tab === "history")}>
        <Icon name="history" />
        History
      </Link>
    </nav>
  )
}

export { BottomNav }
