import * as React from "react"
import { cn } from "cn"
import { SportIcon, type SportName } from "./sport-icons"

/** Chip · 14 medium pill; selected = the ground colour (neutral blue outside a sport). */
function Chip({
  className,
  selected,
  ...props
}: React.ComponentProps<"button"> & { selected?: boolean }) {
  return (
    <button
      type="button"
      data-slot="chip"
      aria-pressed={selected}
      className={cn(
        "relative inline-flex shrink-0 items-center rounded-full after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] bg-surface-card px-[18px] py-[11px] text-[14px] leading-none font-medium text-text-primary outline-none transition-colors hover:bg-surface-subtle focus-visible:ring-3 focus-visible:ring-ring/40 disabled:bg-surface-subtle disabled:text-gray-500",
        "aria-pressed:bg-ground aria-pressed:text-text-primary aria-pressed:hover:brightness-95",
        className
      )}
      {...props}
    />
  )
}

/**
 * Activity tile · selectable card on Turn on / Price simulator (Running, Football...).
 * `ghost`: not available where the person is, shown as an outline with muted text. Still tappable,
 * so the screen can explain why or let them change place.
 */
function ActivityTile({
  className,
  selected,
  ghost,
  sport,
  children,
  ...props
}: React.ComponentProps<"button"> & { selected?: boolean; ghost?: boolean; sport?: SportName }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      data-sport={sport}
      className={cn(
        "flex h-20 flex-col justify-between rounded-[20px] bg-surface-card p-3.5 text-left text-[14px] font-semibold text-text-primary outline-none transition-colors hover:bg-surface-subtle focus-visible:ring-3 focus-visible:ring-ring/40",
        "aria-pressed:bg-ground aria-pressed:text-text-primary aria-pressed:hover:brightness-95",
        ghost && !selected && "border-[1.5px] border-dashed border-border-strong/40 bg-transparent text-text-secondary hover:bg-surface-card/50",
        className
      )}
      {...props}
    >
      {sport ? (
        <SportIcon name={sport} className={cn("size-6", ghost && !selected && "opacity-50")} />
      ) : (
        <span className={cn("size-6 rounded-full bg-surface-muted", selected && "bg-surface-card")} />
      )}
      {children}
    </button>
  )
}

export { Chip, ActivityTile }
