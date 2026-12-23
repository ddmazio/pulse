/**
 * The one price function for every screen (simulator, Turn on, Quote, Payment, session, receipt).
 * Rule from lib/pricing (per-minute rate, risk ×1/×3/×9, dark hours, gear fee, first 30 minutes always charged).
 * Every amount is rounded to cents first, so the breakdown always adds up to the total exactly.
 */
import {
  GEAR,
  MAX_MINUTES,
  MIN_MINUTES,
  MIN_SESSION_PRICE,
  RISK_LEVEL_FACTOR,
  SLOT_MINUTES,
  SPORT,
  ZONE,
  gearFee,
  hourFactor,
  pricePerMinute,
  type GearId,
  type RiskLevel,
  type ZoneId,
} from "./pricing"

export type { RiskLevel, ZoneId }
export { SLOT_MINUTES, MAX_MINUTES, MIN_MINUTES, MIN_SESSION_PRICE, RISK_LEVEL_FACTOR, ZONE }

/** Activities offered in the app. "other" is named by the person, who also picks its risk. */
/**
 * Walking first and adapted sport in the main grid: a walk weighs the same as a surf session
 * (PULSE principle 1). Risk levels come from lib/pricing and never depend on the person.
 */
export const ACTIVITIES = ["walking", "running", "football", "cycling", "hiking"] as const
export type ActivityId = (typeof ACTIVITIES)[number] | "other"

export const RISK_LABEL: Record<RiskLevel, string> = { low: "Low risk", medium: "Medium risk", high: "High risk" }

/** Gear we can cover per activity (fee from lib/pricing). Only football has covered gear today. */
const GEAR_FOR: Partial<Record<ActivityId, GearId>> = { football: "football" }
const GEAR_NAME: Partial<Record<GearId, string>> = { football: "ball" }
export const gearFor = (activity: ActivityId) => GEAR_FOR[activity] ?? null
/** What the gear fee covers, in words: "ball" */
export const gearName = (activity: ActivityId) => {
  const id = gearFor(activity)
  return id ? (GEAR_NAME[id] ?? GEAR[id].label.toLowerCase()) : null
}
/** How much covered gear is worth (half the new price), for "Ball up to €6.00". */
export { gearCoveredValue } from "./pricing"

export function riskOf(activity: ActivityId, otherRisk?: RiskLevel | null): RiskLevel {
  if (activity === "other") return otherRisk ?? "medium"
  return SPORT[activity]?.risk ?? "medium"
}

/** Durations are sold in 30-minute slots, from 30 min to 4 h. */
export const clampDuration = (min: number) =>
  Math.min(MAX_MINUTES, Math.max(SLOT_MINUTES, Math.round(min / SLOT_MINUTES) * SLOT_MINUTES))

/** Start hours 18:00–22:00 and 6:00–8:00 are dusk/dawn (×1.25); 22:00–6:00 is night (×1.5). */
export const isDark = (startHour: number) => hourFactor(startHour) > 1

export type BreakdownRow = { key: "time" | "risk" | "dark" | "zone" | "gear" | "minimum"; label: string; amount: number }
export type Price = { total: number; breakdown: BreakdownRow[]; billedMinutes: number; risk: RiskLevel }

const cents = (n: number) => Math.round(n * 100) / 100

export function calculatePrice({
  activity,
  durationMin,
  gear,
  startHour,
  otherRisk,
  zone = "urban",
}: {
  activity: ActivityId
  /** minutes covered (or used, for the receipt) */
  durationMin: number
  gear: boolean
  /** local start hour, for dark hours */
  startHour: number
  otherRisk?: RiskLevel | null
  /** pricing zone from geolocation (urban ×1, park ×1.1, remote ×1.3) */
  zone?: ZoneId
}): Price {
  const risk = riskOf(activity, otherRisk)
  const billedMinutes = Math.max(Math.ceil(durationMin), MIN_MINUTES)
  const time = cents(pricePerMinute() * billedMinutes)
  const riskAmount = cents(time * (RISK_LEVEL_FACTOR[risk] - 1))
  const dark = cents((time + riskAmount) * (hourFactor(startHour) - 1))
  const zoneAmount = cents((time + riskAmount + dark) * (ZONE[zone].factor - 1))
  const gearId = gear ? gearFor(activity) : null
  const gearAmount = gearId ? cents(gearFee(gearId)) : 0
  const subtotal = cents(time + riskAmount + dark + zoneAmount + gearAmount)
  const minimum = subtotal < MIN_SESSION_PRICE ? cents(MIN_SESSION_PRICE - subtotal) : 0
  const breakdown: BreakdownRow[] = [
    { key: "time", label: "Time", amount: time },
    { key: "risk", label: "Activity risk", amount: riskAmount },
    { key: "dark", label: "Dark hours", amount: dark },
    { key: "zone", label: ZONE[zone].label, amount: zoneAmount },
    { key: "gear", label: "Gear", amount: gearAmount },
  ]
  if (minimum > 0) breakdown.push({ key: "minimum", label: "Minimum charge", amount: minimum })
  return { total: cents(subtotal + minimum), breakdown, billedMinutes, risk }
}

export const eur = (n: number) => `€${n.toFixed(2)}`

/** One format for every duration: "2h00", "1h30", "0h30". */
export function duration(min: number) {
  const h = Math.floor(min / 60)
  const m = Math.round(min % 60)
  return `${h}h${String(m).padStart(2, "0")}`
}

/**
 * Cover limits per session (fictional values for the prototype, same on every screen).
 * Gear is covered at half its new price (lib/pricing).
 */
export const COVER_LIMITS = { treatment: 5000, disability: 25000 } as const
export const eur0 = (n: number) => `€${n.toLocaleString("en-GB")}`

/** What a session costs at least (ending early never goes below it): the first 30 minutes. */
export function minimumPrice(args: Omit<Parameters<typeof calculatePrice>[0], "durationMin">) {
  return calculatePrice({ ...args, durationMin: 0 }).total
}

/**
 * The one pricing rule, said the same way on every screen. The slot price is paid up front and is the
 * most you pay; ending early charges the minutes used, but the first 30 are always charged; the rest
 * comes back as credit. A 30-minute session can't get cheaper, and we say so.
 */
export function priceRule(most: number, minimum: number) {
  const fixed = most <= minimum
  return {
    fixed,
    /** caption under a big price */
    label: fixed ? "fixed price" : "most you pay",
    /** short tag next to the price */
    tag: fixed ? "Same if you end early" : `First 30 min ${eur(minimum)}`,
    sentence: fixed
      ? `${eur(most)} covers 30 minutes, the shortest slot, so ending early doesn't lower it.`
      : `${eur(most)} is the most you pay. The first 30 minutes are always charged. Unused minutes after the first 30 come back as credit.`,
  }
}
