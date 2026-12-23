import type { RiskLevel } from "./price"

/**
 * Activities under "Other" (05.2), with their icon (/icons/f05) and the ground they're drawn on.
 * The six grounds are the places the main sports are played; an activity on water uses the sea,
 * one on a trail uses the trail, and anything else uses the court, the generic ground.
 */
export const OTHER_SPORTS: { name: string; risk?: RiskLevel; icon: string; notCovered?: boolean; ground?: string }[] = [
  { name: "Adapted canoeing", risk: "medium", icon: "wheelchair", ground: "surfing" },
  { name: "Basketball", risk: "medium", icon: "basket" },
  { name: "Beach volleyball", risk: "low", icon: "volley" },
  { name: "Bodyboarding", risk: "medium", icon: "bodyboard", ground: "surfing" },
  { name: "Climbing", risk: "high", icon: "mountain", ground: "hiking" },
  { name: "CrossFit", risk: "medium", icon: "kettlebell" },
  { name: "Golf", risk: "low", icon: "golf" },
  { name: "Gym and fitness", risk: "low", icon: "dumbbell" },
  { name: "Handbike", risk: "medium", icon: "wheelchair", ground: "cycling" },
  { name: "Kayaking", risk: "medium", icon: "kayak", ground: "surfing" },
  { name: "Mountain biking", risk: "high", icon: "bike", ground: "cycling" },
  { name: "Padel", risk: "medium", icon: "racket" },
  { name: "Rugby", risk: "high", icon: "rugby" },
  { name: "Skateboarding", risk: "high", icon: "skate" },
  { name: "Skiing and snowboarding", risk: "high", icon: "snow" },
  { name: "Stand up paddle", risk: "low", icon: "sup", ground: "surfing" },
  { name: "Surfing", risk: "high", icon: "wave", ground: "surfing" },
  { name: "Swimming", risk: "low", icon: "swim", ground: "surfing" },
  { name: "Tennis", risk: "low", icon: "tennis" },
  { name: "Trail running", risk: "medium", icon: "run", ground: "running" },
  { name: "Yoga and pilates", risk: "low", icon: "yoga" },
  { name: "Kitesurfing", icon: "wind", notCovered: true, ground: "surfing" },
]

const byName = (name: string) => OTHER_SPORTS.find((s) => s.name.toLowerCase() === name.trim().toLowerCase())

/** Icon file for an activity typed under Other, or null when it's not on the list. */
export const otherIcon = (name: string) => byName(name)?.icon ?? null

/** The ground for any activity: its own for the main sports, a matching one or the court for Other. */
export function groundFor(activity: string | null | undefined, otherName?: string | null) {
  if (activity && activity !== "other" && ["football", "running", "cycling", "hiking", "walking", "surfing"].includes(activity)) return activity
  const match = otherName ? byName(otherName) : undefined
  return match?.ground ?? "court"
}
