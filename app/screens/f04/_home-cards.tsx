"use client"

import Link from "next/link"
import { BookOpenIcon, ChevronRightIcon, ClockIcon, HeadsetIcon, HeartIcon, PlayIcon, ShieldCheckIcon, TrophyIcon, WavesIcon, type LucideIcon } from "lucide-react"
import { cn } from "cn"
import { ActivityIcon, GroundArt } from "@/components/pulse"
import { duration, eur } from "@/lib/price"
import { activityLabel, sessionPrice, useClock, useStore } from "@/lib/session-store"
import { href } from "../types"
import { groundFor } from "@/lib/other-activities"

/**
 * 04.2 top: the one thing to do next. The last plan on its sport's ground, ready to turn on again,
 * with its price on the button, so the person can act without reading anything else.
 */
export function SuggestionCard() {
  const { session } = useStore()
  const now = useClock()
  const price = sessionPrice(session, now).total
  return (
    <div className="relative flex min-h-[252px] flex-col justify-between overflow-hidden rounded-[28px] bg-ground p-[18px]">
      <GroundArt activity={groundFor(session.activity, session.otherName)} />
      <span className="relative flex size-11 items-center justify-center rounded-full bg-surface-card">
        <ActivityIcon activity={session.activity} otherName={session.otherName} />
      </span>
      <div className="relative flex flex-col gap-4">
        <span className="max-w-[240px] text-[22px] leading-[1.15] font-semibold tracking-[-0.015em] text-balance">
          {activityLabel(session)} at {session.place}
        </span>
        <Link
          href={href("05-1")}
          className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-surface-brand text-[16px] font-semibold text-text-inverse transition-colors hover:bg-indigo-600"
          suppressHydrationWarning
        >
          Turn on for {duration(session.durationMin)}
          <span className="text-[14px] font-medium opacity-75">up to {eur(price)}</span>
        </Link>
      </div>
    </div>
  )
}

/** Minutes covered per week this month: adds up to the 3h40 in the title. Week 1 had no sessions. */
const WEEKS = [
  { label: "Week 1", min: 0 },
  { label: "Week 2", min: 70 },
  { label: "Week 3", min: 30 },
  { label: "Week 4", min: 120 },
]

/**
 * 04.2 middle: this month at a glance, one bar per week so "3 of 4 weeks" can be seen, not decoded,
 * next to the credit the person has to spend (opens 04.4).
 */
export function MonthCard() {
  const { credit } = useStore()
  const max = Math.max(...WEEKS.map((w) => w.min))
  const active = WEEKS.filter((w) => w.min > 0).length
  return (
    <div className="grid grid-cols-[1fr_136px] gap-2.5">
      <Link
        href={href("10-1")}
        className="flex flex-col justify-between gap-4 rounded-[28px] bg-surface-card p-[18px] transition-opacity hover:opacity-90"
      >
        <span className="text-[15px] leading-[1.2] font-semibold">
          {active} of {WEEKS.length} weeks
        </span>
        <div className="flex flex-col gap-1.5">
          <div className="flex h-[60px] items-end gap-5" aria-hidden>
            {WEEKS.map((w, i) => (
              <span
                key={w.label}
                className={cn("w-6 rounded-[8px]", w.min === 0 ? "bg-surface-muted" : i === WEEKS.length - 1 ? "bg-indigo-950" : "bg-violet-500")}
                style={{ height: w.min ? Math.max(14, (w.min / max) * 58) : 6 }}
              />
            ))}
          </div>
          <div className="flex gap-5 text-[13px] font-medium text-text-secondary" aria-hidden>
            {WEEKS.map((w, i) => (
              <span key={w.label} className="w-6 text-center">
                {i + 1}
              </span>
            ))}
          </div>
        </div>
        <p className="sr-only">{WEEKS.map((w) => `${w.label}: ${w.min ? duration(w.min) : "no sessions"}`).join(". ")}</p>
      </Link>
      <Link
        href={href("04-4")}
        className="flex flex-col justify-between rounded-[28px] bg-surface-info p-[18px] transition-opacity hover:opacity-90"
      >
        <span className="text-[15px] leading-[1.2] font-semibold">Credit</span>
        <span className="text-[28px] leading-none font-semibold tracking-[-0.03em] tabular-nums" suppressHydrationWarning>
          {eur(credit)}
        </span>
      </Link>
    </div>
  )
}

type Story = {
  /** the activity this story is about, by name ("football", "surfing"), shown first to who does it */
  sport: string | null
  kind: string
  title: string
  meta: string
  icon: LucideIcon
  to: string
}

/** Stories for the feed. Sport stories match the person's activity first. */
const STORIES: Story[] = [
  {
    sport: "football",
    kind: "Football tips",
    title: "Warm-ups that prevent ankle sprains",
    meta: "4 min read",
    icon: TrophyIcon,
    to: "06-2",
  },
  {
    sport: null,
    kind: "Cover guide",
    title: "What to do if you get hurt",
    meta: "Quick guide",
    icon: HeartIcon,
    to: "11-1",
  },
  {
    sport: null,
    kind: "Your streak",
    title: "3 weeks in a row. Going for 4?",
    meta: "Your progress",
    icon: TrophyIcon,
    to: "10-1",
  },
  {
    sport: "surfing",
    kind: "Surf conditions",
    title: "Swell coming to Ericeira this weekend",
    meta: "2 min read",
    icon: WavesIcon,
    to: "05-1",
  },
]

/**
 * Stories for someone who has never turned cover on: nothing to personalise yet, so they explain
 * the product and nudge the first session instead of following a sport.
 */
export const STARTER_STORIES: Story[] = [
  {
    sport: null,
    kind: "Getting started",
    title: "How PULSE works in 30 seconds",
    meta: "0:30 video",
    icon: PlayIcon,
    to: "13-1",
  },
  {
    sport: null,
    kind: "Cover guide",
    title: "What’s covered, in plain English",
    meta: "Quick guide",
    icon: ShieldCheckIcon,
    to: "06-2",
  },
  {
    sport: null,
    kind: "Cover guide",
    title: "What to do if you get hurt",
    meta: "Quick guide",
    icon: HeartIcon,
    to: "11-1",
  },
  {
    sport: null,
    kind: "Motivation",
    title: "First session? Start small, start today.",
    meta: "Tip",
    icon: BookOpenIcon,
    to: "05-1",
  },
]

/**
 * 04.1 top, for someone new: the same "one thing to do next" card as 04.2, but there is no last
 * plan yet, so it asks for the first one and says how cover is sold.
 */
export function FirstCoverCard() {
  return (
    <div className="relative flex flex-col gap-4 overflow-hidden rounded-[28px] bg-surface-info p-[18px]">
      <span aria-hidden className="absolute -top-6 -right-10 size-[120px] rounded-full border-2 border-white/80" />
      <div className="relative flex flex-col gap-2">
        <span className="max-w-[230px] text-[22px] leading-[1.15] font-semibold tracking-[-0.015em] text-balance">
          Pick an activity, see the price first
        </span>
        <span className="text-[14px] leading-[1.32] font-medium text-text-secondary-on-info">Buy 30-minute slots, up to 4 hours.</span>
      </div>
      <Link
        href={href("05-1")}
        className="relative inline-flex h-14 items-center justify-center rounded-full bg-surface-brand text-[16px] font-semibold text-text-inverse transition-colors hover:bg-indigo-600"
      >
        Turn on cover
      </Link>
    </div>
  )
}

const STEPS = [
  { icon: ClockIcon, title: "Pick", text: "Activity and time, see the price first" },
  { icon: ShieldCheckIcon, title: "Turn on", text: "Buy 30-minute slots, up to 4 hours. Unused minutes after the first 30 come back as credit." },
  { icon: HeadsetIcon, title: "If you need it, ask for help", text: "112 first, then a person from our team" },
]

/** 04.1 middle: where 04.2 shows the month, someone new sees how it works, in three steps. */
export function HowItWorksCard() {
  return (
    <Link
      href={href("13-1")}
      className="flex flex-col gap-4 rounded-[28px] bg-surface-card p-[18px] transition-opacity hover:opacity-90"
    >
      <span className="text-[17px] leading-[1.2] font-semibold">How it works</span>
      <ol className="flex flex-col gap-4">
        {STEPS.map((step) => (
          <li key={step.title} className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-info text-text-primary">
              <step.icon className="size-5" strokeWidth={1.75} aria-hidden />
            </span>
            <span className="flex flex-col gap-0.5 pt-0.5">
              <span className="text-[15px] leading-[1.2] font-semibold">{step.title}</span>
              <span className="text-[13px] leading-[1.32] font-medium text-text-secondary">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </Link>
  )
}

/**
 * "For you": a short list of guides and stories in one card, each with an icon, a line of detail
 * and a chevron. With no stories given (04.2) they follow the person's activity first; 04.1 passes
 * the starter set.
 */
export function ForYou({ stories: given, limit }: { stories?: Story[]; limit?: number } = {}) {
  const { session } = useStore()
  const mine = (s: Story) => !given && s.sport !== null && s.sport === activityLabel(session).toLowerCase()
  const stories = (given ?? [...STORIES.filter(mine), ...STORIES.filter((s) => !mine(s))]).slice(0, limit ?? 3)
  return (
    <section aria-labelledby="for-you" className="flex flex-col gap-3">
      <h2 id="for-you" className="text-[17px] leading-[1.2] font-semibold">
        For you
      </h2>
      <ul className="flex flex-col rounded-[28px] bg-surface-card px-[18px] py-1.5">
        {stories.map((s) => {
          const I = s.icon
          return (
            <li key={s.title}>
              <Link href={href(s.to)} className="flex items-center gap-3 py-3 transition-opacity hover:opacity-80">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-info">
                  <I className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-[15px] leading-[1.2] font-semibold text-balance">{s.title}</span>
                  <span className="text-[13px] font-medium text-text-secondary">{s.meta}</span>
                </span>
                <ChevronRightIcon className="size-5 shrink-0 text-text-secondary" aria-hidden />
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
