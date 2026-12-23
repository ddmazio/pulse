import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { ChevronRightIcon, StethoscopeIcon, XIcon } from "lucide-react"
import { GroundArt } from "@/components/pulse"
import { LocationMap } from "@/components/pulse/location-map"
import { eur } from "@/lib/price"

/**
 * "Why this price" card (06.1 and 06.3): the price as a plain sum, one line per part, so it reads
 * "Time €1.41 + Dark hours €0.35 + Minimum charge €0.74 = €2.50". A part that adds nothing reads
 * "Included" instead of €0.00, so it never looks like something free or missing.
 */
export function PriceSum({
  title,
  rows,
  total,
  href,
  bar = false,
}: {
  title: string
  rows: { key?: string; label: string; amount: number }[]
  total: number
  href?: string
  /** a bar split by the parts, each part with its colour dot (06.3) */
  bar?: boolean
}) {
  const body = (
    <>
      <div className="flex items-baseline justify-between">
        <p className="text-[17px] leading-[1.2] font-semibold">{title}</p>
        {href && <span className="text-[14px] font-semibold text-text-secondary">See why ›</span>}
      </div>
      {bar && (
        <div className="mt-2 flex h-9 gap-1" aria-hidden>
          {rows.filter((r) => r.amount > 0).map((r) => (
            <span key={r.label} className={cn("rounded-[8px]", PART_COLOUR[r.key ?? ""] ?? "bg-surface-muted")} style={{ flexGrow: r.amount, flexBasis: 0, minWidth: 18 }} />
          ))}
        </div>
      )}
      <ul className="mt-1 flex flex-col">
        {rows.map((r, i) => (
          <li key={r.label} className="flex items-baseline gap-2 border-b border-border-subtle py-2.5 text-[15px] leading-[1.32]">
            {bar ? (
              <span aria-hidden className={cn("size-2.5 shrink-0 self-center rounded-[3px]", PART_COLOUR[r.key ?? ""] ?? "bg-surface-muted")} />
            ) : (
              <span aria-hidden className="w-3 shrink-0 font-semibold text-text-secondary">
                {i === 0 ? "" : "+"}
              </span>
            )}
            <span className="flex-1 font-medium">{r.label}</span>
            <span className={cn("font-semibold tabular-nums", r.amount ? "text-text-primary" : "text-text-secondary")}>
              {r.amount ? eur(r.amount) : "Included"}
            </span>
          </li>
        ))}
        <li className="flex items-baseline gap-2 pt-2.5 text-[17px] leading-[1.32] font-bold">
          <span aria-hidden className="w-3 shrink-0 text-text-secondary">=</span>
          <span className="flex-1">Total</span>
          <span className="tabular-nums">{eur(total)}</span>
        </li>
      </ul>
    </>
  )
  const cls = cn("flex w-full flex-col gap-1 rounded-[28px] bg-surface-card px-5 py-[18px] text-left text-text-primary", href && "transition-opacity hover:opacity-90")
  return href ? (
    <Link href={href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}

/** Colour of each part of the price, in the bar and its legend. */
const PART_COLOUR: Record<string, string> = {
  time: "bg-violet-500",
  risk: "bg-ground-strong",
  dark: "bg-indigo-950",
  zone: "bg-periwinkle-200",
  gear: "bg-surface-info border border-border-subtle",
}

/** Which breakdown rows a price shows: risk always ("Included" when it adds nothing), the rest only when they add something. */
export const visibleRows = (rows: { key: string; label: string; amount: number }[]) => rows.filter((r) => r.key === "time" || r.key === "risk" || r.amount > 0)

/** Map card showing the position used for pricing (vector map). */
export function LocationCard({
  lat,
  lng,
  note,
  actions,
}: {
  lat: number
  lng: number
  note: string
  /** "Use my location" / "Choose place" when the place isn't confirmed */
  actions?: React.ReactNode
}) {
  return (
    <div className="flex w-full shrink-0 flex-col gap-3 rounded-[28px] bg-surface-card p-3 text-text-primary">
      <div className="relative h-[132px] shrink-0 overflow-hidden rounded-[20px] bg-progress-track">
        <LocationMap lat={lat} lng={lng} className="absolute inset-0" />
        <span className="absolute top-1/2 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-surface-brand shadow-md" />
        <span className="absolute right-2 bottom-1 rounded bg-white/80 px-1 text-[11px] text-text-secondary">© OpenStreetMap</span>
      </div>
      <div className="flex flex-col gap-2 px-2 pb-1">
        <p className="text-[14px] leading-[1.32] text-text-secondary">{note}</p>
        {actions && <div className="flex flex-wrap gap-x-5 gap-y-2">{actions}</div>}
      </div>
    </div>
  )
}

/** Covered (periwinkle) / not covered (sand) bento card used on 06.1 and 06.2. */
export function CoverItem({
  covered,
  title,
  className,
  children,
  footer,
  href,
}: {
  covered: boolean
  title: React.ReactNode
  className?: string
  children?: React.ReactNode
  footer?: React.ReactNode
  href?: string
}) {
  const sub = covered ? "text-text-secondary-on-info" : "text-text-secondary"
  const body = (
    <>
      <p className="text-[17px] leading-[1.32] font-semibold">
        {covered ? "✓" : "✕"} {title}
      </p>
      {children && <div className={cn("text-[14px] leading-[1.32] font-medium", sub)}>{children}</div>}
      {footer && <p className={cn("mt-auto text-[13px] leading-[1.32] font-medium", sub)}>{footer}</p>}
    </>
  )
  const cls = cn(
    "flex flex-col gap-1.5 overflow-hidden rounded-[28px] p-[18px] text-left text-text-primary",
    covered ? "bg-surface-info" : "bg-surface-muted",
    href && "transition-opacity hover:opacity-90",
    className
  )
  return href ? (
    <Link href={href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}

/**
 * What a session covers and doesn't, in one card: ticks first, crosses after, each with its limit or
 * reason. Replaces the two half-empty tiles on the quote.
 */
export function CoverList({
  covered,
  notCovered,
  href,
}: {
  covered: { label: string; detail: string }[]
  notCovered: { label: string; detail: string }[]
  href: string
}) {
  const row = (ok: boolean) =>
    function Row(r: { label: string; detail: string }) {
      return (
        <li key={r.label} className="flex items-center gap-3 border-b border-border-subtle py-3 last:border-b-0">
          <span
            aria-hidden
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-full text-[14px] font-bold",
              ok ? "bg-surface-info text-indigo-500" : "bg-surface-muted text-text-secondary"
            )}
          >
            {ok ? "✓" : "✕"}
          </span>
          <span className="flex-1 text-[15px] leading-[1.32] font-semibold">
            <span className="sr-only">{ok ? "Covered: " : "Not covered: "}</span>
            {r.label}
          </span>
          <span className="text-right text-[13px] leading-[1.32] font-medium text-text-secondary">{r.detail}</span>
        </li>
      )
    }
  return (
    <div className="flex flex-col rounded-[28px] bg-surface-card px-5 pt-[18px] pb-2">
      <div className="flex items-baseline justify-between">
        <p className="text-[17px] leading-[1.2] font-semibold">What&apos;s covered</p>
        <Link href={href} className="text-[13px] font-semibold text-text-secondary">
          See all ›
        </Link>
      </div>
      <ul className="mt-1">
        {covered.map(row(true))}
        {notCovered.map(row(false))}
      </ul>
    </div>
  )
}

/**
 * What a session covers, as three amounts: medical treatment on the sport's ground (the main one),
 * disability, and gear when the person chose it. Used on 06.1 and 06.2.
 */
export function CoverCards({
  activity,
  treatment,
  disability,
  gear,
  long = false,
}: {
  activity: string
  treatment: string
  disability: string
  /** "€6.00" and the gear name, when gear is covered */
  gear?: { value: string; name: string } | null
  /** longer descriptions (06.2) */
  long?: boolean
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-[28px] bg-ground p-[18px]">
        <GroundArt activity={activity} />
        <span className="relative flex size-10 items-center justify-center rounded-full bg-surface-card">
          <StethoscopeIcon className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="relative flex flex-col gap-1">
          <span className="font-title text-[40px] leading-none font-bold tracking-[-0.03em] tabular-nums">{treatment}</span>
          <span className="text-[14px] leading-[1.32] font-medium">
            {long ? "Medical treatment, up to. Appointments and tests." : "Medical treatment, up to"}
          </span>
        </span>
      </div>
      <div className={cn("grid gap-2.5", gear ? "grid-cols-2" : "grid-cols-1")}>
        <div className="flex min-h-[120px] flex-col justify-between gap-3 rounded-[28px] bg-surface-info p-[18px]">
          {!long && <span className="text-[14px] font-medium">Disability, up to</span>}
          <span className="font-title text-[28px] leading-none font-bold tracking-[-0.03em] tabular-nums">{disability}</span>
          {long && <span className="text-[13px] leading-[1.32] font-medium">Disability. A lump sum if there are lasting effects.</span>}
        </div>
        {gear && (
          <div className="flex min-h-[120px] flex-col justify-between gap-3 rounded-[28px] bg-surface-card p-[18px]">
            {!long && <span className="text-[14px] font-medium">{gear.name[0].toUpperCase() + gear.name.slice(1)}, up to</span>}
            <span className="font-title text-[28px] leading-none font-bold tracking-[-0.03em] tabular-nums">{gear.value}</span>
            {long && <span className="text-[13px] leading-[1.32] font-medium">Your {gear.name}, damage or theft during the activity.</span>}
          </div>
        )}
      </div>
    </div>
  )
}

/** What a session doesn't cover: crosses, each with its reason. `card` puts it in a white card with "See all". */
export function NotCovered({ items, href, card = true }: { items: { label: string; detail: string }[]; href?: string; card?: boolean }) {
  const list = (
    <ul className="flex flex-col">
      {items.map((r) => (
        <li key={r.label} className="flex items-start gap-3 py-2.5">
          <XIcon className="mt-0.5 size-5 shrink-0 text-text-secondary" strokeWidth={1.75} aria-hidden />
          <span className="flex flex-col gap-0.5">
            <span className="text-[15px] leading-[1.2] font-semibold">
              <span className="sr-only">Not covered: </span>
              {r.label}
            </span>
            <span className="text-[13px] font-medium text-text-secondary" suppressHydrationWarning>
              {r.detail}
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
  if (!card) return list
  return (
    <div className="flex flex-col rounded-[28px] bg-surface-card px-[18px] pt-4 pb-2">
      <div className="flex items-baseline justify-between">
        <p className="text-[17px] leading-[1.2] font-semibold">Not covered</p>
        {href && (
          <Link href={href} className="text-[14px] font-semibold text-indigo-500">
            See all
          </Link>
        )}
      </div>
      {list}
    </div>
  )
}

/** A row that opens something: round icon, title, detail, chevron. */
export function LinkRow({ href, icon, title, detail, className }: { href: string; icon: React.ReactNode; title: React.ReactNode; detail?: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("flex items-center gap-3 transition-opacity hover:opacity-80", className)}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ground">{icon}</span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[15px] leading-[1.2] font-semibold">{title}</span>
        {detail && (
          <span className="text-[13px] font-medium text-text-secondary" suppressHydrationWarning>
            {detail}
          </span>
        )}
      </span>
      <ChevronRightIcon className="size-5 shrink-0 text-text-secondary" aria-hidden />
    </Link>
  )
}
