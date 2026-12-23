import * as React from "react"
import { cn } from "cn"
import { PulseLogo } from "./pulse-logo"

/**
 * Screen header from the frames: a 44px row with a round button on each side
 * (usually Back and Help) and, between them, the small PULSE wordmark with the
 * screen name under it, centred on the buttons. PhoneScreen renders it for every screen.
 */
function ScreenHeader({
  left,
  title,
  right,
  logo = true,
  tone = "default",
  className,
}: {
  /** usually <RoundButton icon="back" /> or icon="close" */
  left?: React.ReactNode
  /** short screen name, e.g. "Profile". Leave it out rather than repeating "PULSE" under the wordmark. */
  title?: React.ReactNode
  /** usually <RoundButton icon="help" /> */
  right?: React.ReactNode
  /** small PULSE wordmark at the top */
  logo?: boolean
  /** "inverse" for dark screens (navy, brand, accent backgrounds) */
  tone?: "default" | "inverse"
  className?: string
}) {
  const inverse = tone === "inverse"
  // The wordmark already says PULSE: never repeat it as the screen name.
  const name = logo && typeof title === "string" && title.trim().toUpperCase() === "PULSE" ? null : title
  return (
    <header className={cn("grid min-h-11 shrink-0 grid-cols-[minmax(44px,1fr)_auto_minmax(44px,1fr)] items-center gap-3", className)}>
      <div className="flex justify-start">{left}</div>
      {/* Wordmark and screen name stacked and centred on the buttons, so the row lines up */}
      <div className="flex min-w-0 flex-col items-center justify-center gap-1">
        {logo && <PulseLogo className={cn("h-3.5", inverse ? "text-text-inverse" : "text-indigo-500")} />}
        {name && (
          <div
            className={cn(
              "max-w-full truncate text-center text-[15px] leading-[1.2] font-medium",
              inverse ? "text-text-inverse" : "text-text-primary"
            )}
          >
            {name}
          </div>
        )}
      </div>
      <div className="flex justify-end">{right}</div>
    </header>
  )
}

export { ScreenHeader }
