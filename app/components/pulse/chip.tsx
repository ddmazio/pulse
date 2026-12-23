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
 * Activity · a round icon with its name under it, in a row on Turn on and the Price simulator.
 * Selected: the circle takes the sport's ground colour. `ghost`: not usual where the person is,
 * shown as a dashed circle. Still tappable, so the screen can explain why or let them change place.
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
        "group/act flex w-[54px] flex-col items-center gap-1.5 text-[12px] leading-none font-medium text-text-secondary outline-none aria-pressed:font-semibold aria-pressed:text-text-primary",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "flex size-12 items-center justify-center rounded-full bg-surface-card text-text-primary transition-colors group-hover/act:bg-surface-subtle group-focus-visible/act:ring-3 group-focus-visible/act:ring-ring/40",
          "group-aria-pressed/act:bg-ground",
          ghost && !selected && "border-[1.5px] border-dashed border-border-strong/50 bg-transparent"
        )}
      >
        {sport ? <SportIcon name={sport} className={cn("size-[22px]", ghost && !selected && "opacity-50")} /> : null}
      </span>
      <span className="max-w-full truncate">{children}</span>
    </button>
  )
}

export { Chip, ActivityTile }
