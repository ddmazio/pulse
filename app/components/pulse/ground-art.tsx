/**
 * The ground each sport is played on, drawn in white lines over the sport colour (--ground-fill).
 * Drawn in Figma (Ground art, page NEW). Decorative only.
 */
import type { ActivityId } from "@/lib/price"
import { otherIcon } from "@/lib/other-activities"
import { MaskIcon } from "./icon"
import { SPORT_NAMES, SportIcon, type SportName } from "./sport-icons"
import { cn } from "@/lib/utils"

const ART: Record<string, React.ReactNode> = {
  // The court: the ground for any activity without its own. A court seen from above, cut by the edge.
  court: (
    <>
      <rect opacity="0.8" x="196" y="-30" width="170" height="312" rx="6" stroke="white" strokeWidth="2" />
      <path opacity="0.8" d="M196 126H366" stroke="white" strokeWidth="2" />
      <path opacity="0.8" d="M240 -30V282" stroke="white" strokeWidth="2" />
      <path opacity="0.8" d="M240 60H366M240 192H366" stroke="white" strokeWidth="2" />
    </>
  ),
  football: (
    <>
      <path opacity="0.8" d="M290 0V252" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M366 92C366 133.974 331.974 168 290 168C248.026 168 214 133.974 214 92C214 50.0264 248.026 16 290 16C331.974 16 366 50.0264 366 92Z" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M293 92C293 93.6569 291.657 95 290 95C288.343 95 287 93.6569 287 92C287 90.3431 288.343 89 290 89C291.657 89 293 90.3431 293 92Z" strokeWidth="2" stroke="white" />
    </>
  ),
  running: (
    <>
      <path opacity="0.8" d="M382 0C382 22.0914 364.091 40 342 40C319.909 40 302 22.0914 302 0C302 -22.0914 319.909 -40 342 -40C364.091 -40 382 -22.0914 382 0Z" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M410 0C410 37.5554 379.555 68 342 68C304.445 68 274 37.5554 274 0C274 -37.5554 304.445 -68 342 -68C379.555 -68 410 -37.5554 410 0Z" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M438 0C438 53.0193 395.019 96 342 96C288.981 96 246 53.0193 246 0C246 -53.0193 288.981 -96 342 -96C395.019 -96 438 -53.0193 438 0Z" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M466 0C466 68.4833 410.483 124 342 124C273.517 124 218 68.4833 218 0C218 -68.4833 273.517 -124 342 -124C410.483 -124 466 -68.4833 466 0Z" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M494 0C494 83.9473 425.947 152 342 152C258.053 152 190 83.9473 190 0C190 -83.9473 258.053 -152 342 -152C425.947 -152 494 -83.9473 494 0Z" strokeWidth="2" stroke="white" />
    </>
  ),
  cycling: (
    <>
      <path opacity="0.8" d="M214 -10C214 120 300 130 300 262M290 -10C290 110 376 120 376 262" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M252 -10C252 -6.89399 252.053 -3.85898 252.157 -0.891269M338 262C338 258.893 337.956 255.851 337.869 252.872M253.058 13.1401C253.653 19.4228 254.489 25.3877 255.532 31.0788M258.582 44.856C260.158 50.9047 261.975 56.6403 263.985 62.1293M269.29 75.1636C271.801 80.7758 274.497 86.1585 277.315 91.3988M284.235 103.665C287.295 108.881 290.434 114.02 293.582 119.177M300.878 131.225C303.933 136.351 306.947 141.564 309.858 146.954M316.245 159.5C318.775 164.81 321.173 170.331 323.389 176.135M327.974 189.461C329.681 195.024 331.215 200.853 332.54 206.997M335.067 220.81C335.936 226.547 336.629 232.548 337.123 238.845" strokeWidth="2" stroke="white" />
    </>
  ),
  hiking: (
    <>
      <path opacity="0.8" d="M302 62C302 69.1797 293.046 75 282 75C270.954 75 262 69.1797 262 62C262 54.8203 270.954 49 282 49C293.046 49 302 54.8203 302 62Z" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M323 64C323 80.5685 303.301 94 279 94C254.699 94 235 80.5685 235 64C235 47.4315 254.699 34 279 34C303.301 34 323 47.4315 323 64Z" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M345 66C345 93.062 313.66 115 275 115C236.34 115 205 93.062 205 66C205 38.938 236.34 17 275 17C313.66 17 345 38.938 345 66Z" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M369 68C369 106.66 325.124 138 271 138C216.876 138 173 106.66 173 68C173 29.3401 216.876 -2 271 -2C325.124 -2 369 29.3401 369 68Z" strokeWidth="2" stroke="white" />
    </>
  ),
  walking: (
    <>
      <path opacity="0.8" d="M240 -10C240 60 190 80 190 130C190 180 262 200 262 262M284 -10C284 70 234 90 234 135C234 180 306 200 306 262" strokeWidth="2" stroke="white" />
    </>
  ),
  surfing: (
    <>
      <path opacity="0.8" d="M-20 20C-6 5.33333 8 5.33333 22 20C36 34.6667 50 34.6667 64 20C78 5.33333 92 5.33333 106 20C120 34.6667 134 34.6667 148 20C162 5.33333 176 5.33333 190 20C204 34.6667 218 34.6667 232 20C246 5.33333 260 5.33333 274 20C288 34.6667 302 34.6667 316 20C330 5.33333 344 5.33333 358 20C372 34.6667 386 34.6667 400 20" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M-20 48C-6 33.3333 8 33.3333 22 48C36 62.6667 50 62.6667 64 48C78 33.3333 92 33.3333 106 48C120 62.6667 134 62.6667 148 48C162 33.3333 176 33.3333 190 48C204 62.6667 218 62.6667 232 48C246 33.3333 260 33.3333 274 48C288 62.6667 302 62.6667 316 48C330 33.3333 344 33.3333 358 48C372 62.6667 386 62.6667 400 48" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M-20 76C-6 61.3333 8 61.3333 22 76C36 90.6667 50 90.6667 64 76C78 61.3333 92 61.3333 106 76C120 90.6667 134 90.6667 148 76C162 61.3333 176 61.3333 190 76C204 90.6667 218 90.6667 232 76C246 61.3333 260 61.3333 274 76C288 90.6667 302 90.6667 316 76C330 61.3333 344 61.3333 358 76C372 90.6667 386 90.6667 400 76" strokeWidth="2" stroke="white" />
      <path opacity="0.8" d="M-20 104C-6 89.3333 8 89.3333 22 104C36 118.667 50 118.667 64 104C78 89.3333 92 89.3333 106 104C120 118.667 134 118.667 148 104C162 89.3333 176 89.3333 190 104C204 118.667 218 118.667 232 104C246 89.3333 260 89.3333 274 104C288 118.667 302 118.667 316 104C330 89.3333 344 89.3333 358 104C372 118.667 386 118.667 400 104" strokeWidth="2" stroke="white" />
    </>
  ),
  neutral: (
    <>
      <path opacity="0.8" d="M332 88C332 114.51 310.51 136 284 136C257.49 136 236 114.51 236 88C236 61.4903 257.49 40 284 40C310.51 40 332 61.4903 332 88Z" strokeWidth="2" stroke="white" />
    </>
  ),
}

/** Maps an activity (or a ground key) to the ground it is drawn on; anything else is the court. */
export function groundOf(activity: ActivityId | string | null | undefined) {
  return activity && activity in ART && activity !== "neutral" ? activity : "court"
}

export function GroundArt({ activity, className }: { activity: ActivityId | string; className?: string }) {
  const key = groundOf(activity)
  return (
    <svg
      viewBox="0 0 342 252"
      preserveAspectRatio="xMaxYMin slice"
      fill="none"
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    >
      {ART[key]}
    </svg>
  )
}

/** The sport icon for an activity, or the generic one. */
export function sportIconOf(activity: string | null | undefined): SportName {
  return (SPORT_NAMES as string[]).includes(activity ?? "") ? (activity as SportName) : "other"
}

/**
 * The icon of an activity: the main sports have their own; an activity chosen under Other uses its
 * icon from the list (racket for Padel); one typed by hand gets the generic one.
 */
export function ActivityIcon({ activity, otherName, size = 24, className }: { activity: string; otherName?: string | null; size?: number; className?: string }) {
  if (activity === "other" || !(SPORT_NAMES as string[]).includes(activity)) {
    const file = otherName ? otherIcon(otherName) : null
    if (file) return <MaskIcon src={`/icons/f05/${file}.svg`} width={size} height={size} box={size} className={className} />
    return <SportIcon name="other" size={size} className={className} />
  }
  return <SportIcon name={activity as SportName} size={size} className={className} />
}
