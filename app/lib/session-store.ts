/**
 * One state for the whole prototype: the user, the current session and the optional onboarding.
 * Every screen reads and writes it, so the activity, duration, price, times, name and email are the
 * same everywhere. Kept in sessionStorage (survives reloads, shared with the viewport-shell iframe).
 *
 * Clock: the prototype runs on a fictional clock that reads 18:00 when the tab first opens the app
 * and then advances in real time. Session start/end and the status-bar time all use it, so every
 * screen agrees ("until 20:00", "52:14 left") and the dark-hours factor is the same on every screen.
 */
import * as React from "react"
import { ACTIVITIES, calculatePrice, clampDuration, minimumPrice, type ActivityId, type Price, type RiskLevel, type ZoneId } from "./price"
import { SPORT } from "./pricing"

export type User = { name: string; email: string; dob: string; phone: string }
export type SessionStatus = "none" | "quoted" | "active" | "ended"
export type Session = {
  activity: ActivityId
  /** name typed for "Other" */
  otherName: string
  /** risk picked for "Other" */
  otherRisk: RiskLevel | null
  durationMin: number
  gear: boolean
  place: string
  /** pricing zone and position from geolocation (urban when unknown) */
  zone: ZoneId
  coords: { lat: number; lng: number } | null
  /** fictional-clock ms, set when paid */
  startTime: number | null
  endTime: number | null
  /** total paid (for the full duration) */
  price: number
  status: SessionStatus
  /** fictional-clock ms when it ended (early or automatically) */
  endedAt: number | null
  paymentMethod: string
  /** credit from earlier sessions used to pay for this one */
  creditUsed: number
  /** already added to history (early end records at once; an automatic end on Done) */
  recorded: boolean
}

/** A finished session, for History and the returning home (04.2). */
export type PastSession = {
  activity: string
  place: string
  durationMin: number
  usedMin: number
  /** what the minutes used cost */
  charged: number
  endedAt: number
  /** paid up front for the slot (what came back as credit is paid minus charged) */
  paid?: number
  /** credit from earlier sessions used to pay for this one */
  creditUsed?: number
}
export type Onboarding = {
  location: "allowed" | "manual" | null
  reminders: boolean | null
  emergencyContact: { name: string; phone: string; relation: string } | null
  existingInsurance: string[]
}
export type State = {
  /** real ms when the fictional clock started (18:00) */
  clockAnchor: number
  user: User
  session: Session
  onboarding: Onboarding
  /** credit balance in euros: unused minutes stay as credit, with no expiry */
  credit: number
  history: PastSession[]
}

/** Fictional clock: 18:00 on the day the tab opened the app. */
export const CLOCK_START_HOUR = 18

const DEFAULT_SESSION: Session = {
  activity: "football",
  otherName: "",
  otherRisk: null,
  durationMin: 90,
  // Gear is a paid extra: off until the person turns it on (PULSE principle 3)
  gear: false,
  place: "Parque da Cidade",
  zone: "urban",
  coords: null,
  startTime: null,
  endTime: null,
  price: 0,
  status: "none",
  endedAt: null,
  paymentMethod: "MB WAY",
  creditUsed: 0,
  recorded: false,
}

const defaults = (anchor: number): State => ({
  clockAnchor: anchor,
  // Starts blank: the participant types their own name at sign-up (02.3).
  user: { name: "", email: "", dob: "", phone: "" },
  session: DEFAULT_SESSION,
  credit: 0,
  history: [],
  onboarding: { location: null, reminders: null, emergencyContact: null, existingInsurance: [] },
})

const KEY = "pulse:state"
const SERVER_STATE = defaults(0)
let state: State | null = null
const listeners = new Set<() => void>()

/**
 * A saved activity that is no longer a main tile (Handbike and Surfing moved to Other) comes back as a custom
 * activity with the same name and risk, so an old session still reads right.
 */
function migrateActivity(sess: Session): Session {
  if (sess.activity === "other" || (ACTIVITIES as readonly string[]).includes(sess.activity)) return sess
  const known = SPORT[sess.activity as string]
  return { ...sess, activity: "other", otherName: known?.label ?? "Other activity", otherRisk: known?.risk ?? "medium" }
}

function load(): State {
  if (state) return state
  try {
    const raw = sessionStorage.getItem(KEY)
    if (raw) {
      const saved = JSON.parse(raw) as Partial<State>
      const base = defaults(saved.clockAnchor ?? Date.now())
      state = {
        ...base,
        ...saved,
        user: { ...base.user, ...saved.user },
        session: migrateActivity({ ...base.session, ...saved.session }),
        onboarding: { ...base.onboarding, ...saved.onboarding },
      }
      return state
    }
  } catch {
    // storage blocked: run in memory
  }
  state = defaults(Date.now())
  save()
  return state
}

function save() {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // storage blocked: keep the in-memory state
  }
}

function set(next: (s: State) => State) {
  state = next(load())
  save()
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = null
      l()
    }
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(l)
    window.removeEventListener("storage", onStorage)
  }
}

/** The whole state. Server render (and the first client render) see the defaults. */
export function useStore(): State {
  return React.useSyncExternalStore(subscribe, load, () => SERVER_STATE)
}

// ── Fictional clock ────────────────────────────────────────────────────────────
function clockBase(anchor: number) {
  const d = new Date(anchor)
  d.setHours(CLOCK_START_HOUR, 0, 0, 0)
  return d.getTime()
}
/** Fictional "now" in ms (call from event handlers). */
export const clockNow = () => {
  const s = load()
  return clockBase(s.clockAnchor) + (Date.now() - s.clockAnchor)
}

let tick = 0
const tickListeners = new Set<() => void>()
let timer: ReturnType<typeof setInterval> | null = null
function subscribeTick(l: () => void) {
  tickListeners.add(l)
  if (!timer) {
    tick = Date.now()
    timer = setInterval(() => {
      tick = Date.now()
      tickListeners.forEach((f) => f())
    }, 1000)
  }
  return () => {
    tickListeners.delete(l)
    if (tickListeners.size === 0 && timer) {
      clearInterval(timer)
      timer = null
    }
  }
}
/** 18:00 on a fixed day: what the clock reads before the browser has a real time (server render). */
const FALLBACK_NOW = new Date(2026, 0, 1, CLOCK_START_HOUR, 0, 0, 0).getTime()

/** Fictional "now", re-rendering every second. */
export function useClock(): number {
  const real = React.useSyncExternalStore(subscribeTick, () => tick, () => 0)
  const s = useStore()
  if (!real || !s.clockAnchor) return s.clockAnchor ? clockBase(s.clockAnchor) : FALLBACK_NOW
  return clockBase(s.clockAnchor) + (real - s.clockAnchor)
}

export const hhmm = (ms: number) => {
  const d = new Date(ms)
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`
}
export const mmss = (sec: number) => {
  const s = Math.max(0, Math.floor(sec))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const r = String(s % 60).padStart(2, "0")
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`
}

// ── Derived values every screen uses ───────────────────────────────────────────
export const firstName = (u: User) => u.name.trim().split(/\s+/)[0] || "there"

const LABEL: Record<Exclude<ActivityId, "other">, string> = {
  walking: "Walking",
  running: "Running",
  football: "Football",
  cycling: "Cycling",
  hiking: "Hiking",
}
export const activityLabel = (s: Session) =>
  s.activity === "other" ? s.otherName.trim() || "Other activity" : LABEL[s.activity]

/** Start hour used for pricing: the session's start once paid, otherwise the clock now. */
export function startHourOf(s: Session, now: number) {
  return new Date(s.startTime ?? now).getHours()
}

/** Price of the session as planned (full duration). */
export function sessionPrice(s: Session, now: number): Price {
  return calculatePrice({
    activity: s.activity,
    durationMin: s.durationMin,
    gear: s.gear,
    startHour: startHourOf(s, now),
    otherRisk: s.otherRisk,
    zone: s.zone,
  })
}

/** The session's minimum (what ending early costs at least), same rule as sessionPrice. */
export function sessionMinimum(s: Session, now: number): number {
  return minimumPrice({ activity: s.activity, gear: s.gear, startHour: startHourOf(s, now), otherRisk: s.otherRisk, zone: s.zone })
}

/** Price for the minutes actually used (what an early end costs). Never more than what was paid. */
export function usedPrice(s: Session, usedMin: number): Price {
  const p = calculatePrice({
    activity: s.activity,
    durationMin: usedMin,
    gear: s.gear,
    startHour: startHourOf(s, s.startTime ?? 0),
    otherRisk: s.otherRisk,
    zone: s.zone,
  })
  return { ...p, total: Math.min(p.total, s.price || p.total) }
}

/** Live view of the session: status (auto-ended at endTime), minutes used, seconds left. */
export function useSessionView() {
  const s = useStore()
  const now = useClock()
  const sess = s.session
  const autoEnded = sess.status === "active" && sess.endTime != null && now >= sess.endTime
  const status: SessionStatus = autoEnded ? "ended" : sess.status
  const endRef = sess.endedAt ?? (autoEnded ? sess.endTime : null) ?? now
  const usedMin =
    sess.startTime != null ? Math.max(0, Math.min(sess.durationMin, (Math.min(endRef, sess.endTime ?? endRef) - sess.startTime) / 60000)) : 0
  const leftSec = sess.endTime != null ? Math.max(0, (sess.endTime - now) / 1000) : sess.durationMin * 60
  const progress = sess.durationMin ? Math.min(1, leftSec / (sess.durationMin * 60)) : 0
  return {
    state: s,
    session: sess,
    now,
    status,
    active: status === "active",
    autoEnded: autoEnded || (sess.status === "ended" && sess.endedAt != null && sess.endTime != null && sess.endedAt >= sess.endTime),
    usedMin,
    leftSec,
    progress,
    price: sessionPrice(sess, now),
  }
}

/** Where "Home" goes: the covered home during a session, the plain home otherwise. */
export function homeId(s: State, now: number) {
  const active = s.session.status === "active" && (s.session.endTime == null || now < s.session.endTime)
  if (active) return "04-3"
  return s.history.length > 0 ? "04-2" : "04-1"
}

/** History: the list once there is a finished session, the empty state before (10.2). */
export const historyId = (s: State) => (s.history.length > 0 ? "10-1" : "10-2")
export function useHomeId() {
  const s = useStore()
  const now = useClock()
  return homeId(s, now)
}

// ── Actions ───────────────────────────────────────────────────────────────────
export const setUser = (u: Partial<User>) => set((s) => ({ ...s, user: { ...s.user, ...u } }))
export const setOnboarding = (o: Partial<Onboarding>) => set((s) => ({ ...s, onboarding: { ...s.onboarding, ...o } }))

/** What an existing account already set up the first time: place, reminders, contact, insurance. */
const SAVED_PROFILE: Onboarding = {
  location: "allowed",
  reminders: true,
  emergencyContact: { name: "Marta Silva", phone: "912 345 678", relation: "Family" },
  existingInsurance: ["Health insurance"],
}
const EMPTY_PROFILE: Onboarding = { location: null, reminders: null, emergencyContact: null, existingInsurance: [] }

/**
 * Log in (01.3/01.4): the account exists, so its profile set-up is done and turning cover on never
 * asks for location or notifications again. Sign-up (02.1) starts from an empty profile instead, so
 * the set-up (03.1–03.4) comes after the first payment.
 */
export function setAccount(kind: "existing" | "new") {
  const target = kind === "existing" ? SAVED_PROFILE : EMPTY_PROFILE
  if (kind === "new" && !profileComplete(load().onboarding)) return
  if (kind === "existing" && profileComplete(load().onboarding)) return
  setOnboarding(target)
}

/** Change the planned session (before paying). Durations snap to 30-min slots. */
export function setSession(p: Partial<Session>) {
  set((s) => {
    const live = s.session.status === "active"
    const next = { ...s.session, ...p }
    if (p.durationMin != null) next.durationMin = clampDuration(p.durationMin)
    // editing a plan after a finished session starts a new quote
    if (!live && s.session.status === "ended") Object.assign(next, { status: "quoted", startTime: null, endTime: null, endedAt: null, price: 0 })
    else if (!live && next.status === "none") next.status = "quoted"
    return { ...s, session: next }
  })
}

/** Payment approved: cover starts now and ends after the chosen duration. */
export function startSession(paymentMethod?: string) {
  set((s) => {
    const now = clockBase(s.clockAnchor) + (Date.now() - s.clockAnchor)
    const price = sessionPrice({ ...s.session, startTime: now }, now).total
    // Credit from earlier sessions pays first.
    const creditUsed = Math.min(s.credit, price)
    return {
      ...s,
      credit: Math.round((s.credit - creditUsed) * 100) / 100,
      session: {
        ...s.session,
        status: "active",
        startTime: now,
        endTime: now + s.session.durationMin * 60000,
        price,
        endedAt: null,
        paymentMethod: paymentMethod ?? s.session.paymentMethod,
        creditUsed,
        recorded: false,
      },
    }
  })
}

/** Add minutes to an active session: new end time and the new total (same rule, longer duration). */
export function extendSession(minutes: number) {
  set((s) => {
    const sess = s.session
    if (sess.status !== "active" || sess.startTime == null || sess.endTime == null) return s
    const durationMin = sess.durationMin + minutes
    const price = sessionPrice({ ...sess, durationMin }, sess.startTime).total
    return { ...s, session: { ...sess, durationMin, endTime: sess.endTime + minutes * 60000, price } }
  })
}

/** End the session now (early). The receipt reads endedAt. */
export function endSession() {
  set((s) => {
    if (s.session.status !== "active") return s
    const now = clockBase(s.clockAnchor) + (Date.now() - s.clockAnchor)
    const endedAt = s.session.endTime != null ? Math.min(now, s.session.endTime) : now
    const sess = { ...s.session, status: "ended" as const, endedAt }
    const usedMin = sess.startTime != null ? Math.min(sess.durationMin, (endedAt - sess.startTime) / 60000) : 0
    const charged = usedPrice(sess, usedMin).total
    const back = Math.max(0, Math.round((sess.price - charged) * 100) / 100)
    return {
      ...s,
      credit: Math.round((s.credit + back) * 100) / 100,
      history: [...s.history, pastOf(sess, usedMin, charged, endedAt)],
      session: { ...sess, recorded: true },
    }
  })
}

/** Close a finished session (receipt "Done"): back to no session, keeping the last plan. */
export function clearSession() {
  set((s) => {
    const sess = s.session
    // An automatic end (it reached endTime) is recorded here, with the full duration used.
    const history =
      !sess.recorded && sess.startTime != null && sess.endTime != null
        ? [...s.history, pastOf(sess, sess.durationMin, sess.price, sess.endTime)]
        : s.history
    return {
      ...s,
      history,
      session: { ...sess, status: "none", startTime: null, endTime: null, endedAt: null, price: 0, creditUsed: 0, recorded: false },
    }
  })
}

function pastOf(sess: Session, usedMin: number, charged: number, endedAt: number): PastSession {
  return { activity: activityLabel(sess), place: sess.place, durationMin: sess.durationMin, usedMin, charged, endedAt, paid: sess.price, creditUsed: sess.creditUsed }
}

/** What the person pays now for a total: credit first, the rest by the payment method. */
export function payWithCredit(total: number, credit: number) {
  const applied = Math.min(credit, total)
  return { applied: Math.round(applied * 100) / 100, toPay: Math.round((total - applied) * 100) / 100 }
}

/** Extension price: new total minus what was paid. */
export function extensionCost(sess: Session, minutes: number) {
  if (sess.startTime == null) return 0
  const next = sessionPrice({ ...sess, durationMin: sess.durationMin + minutes }, sess.startTime).total
  return Math.max(0, Math.round((next - sess.price) * 100) / 100)
}

/** A stable reference for this tab, e.g. "PL-48213" (claims, requests). `salt` gives different refs. */
export function useRef5(prefix = "PL", salt = 0) {
  const s = useStore()
  const n = 10000 + ((Math.floor(s.clockAnchor / 1000) + salt * 7919) % 90000)
  return `${prefix}-${n}`
}

const noopSubscribe = () => () => {}
/** False during the server render and hydration, true once the saved state can be read. */
export function useHydrated() {
  return React.useSyncExternalStore(noopSubscribe, () => true, () => false)
}

/**
 * Forms keep what the person types in local state, seeded from the store. Wrap them with this so
 * they mount again once the saved state is available (otherwise a reload starts them empty).
 */
export function withStoreSeed<P extends object>(Inner: React.ComponentType<P>) {
  function Seeded(props: P) {
    const hydrated = useHydrated()
    return React.createElement(Inner, { ...props, key: hydrated ? "client" : "server" })
  }
  Seeded.displayName = `withStoreSeed(${Inner.displayName ?? Inner.name})`
  return Seeded
}

/** The profile set-up (03.1–03.4) is done: place, reminders answered, emergency contact, insurance. */
export const profileComplete = (o: Onboarding) =>
  o.location != null && o.reminders != null && o.emergencyContact != null && o.existingInsurance.length > 0
