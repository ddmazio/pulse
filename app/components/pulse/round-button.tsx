import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { PhoneIcon } from "lucide-react"
import { Icon, type IconName } from "./icon"
import { LinkOrButton, type LinkOrButtonProps } from "./link-or-button"

/** v2/Botão redondo · 44px circle (back, close, help, profile) and the 44px SOS pill. */
const roundButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "size-11 bg-surface-card text-text-primary hover:bg-surface-subtle",
        muted: "size-11 bg-surface-muted text-text-primary hover:bg-[color-mix(in_oklch,var(--surface-muted),black_5%)]",
        inverse: "size-11 bg-surface-inverse-raised text-text-inverse hover:bg-indigo-500",
        // SOS: a red-tinted pill the height of the other header buttons, mirroring the "Covered" pill:
        // easy to find, without shouting over the screen
        // SOS: a white pill with a red phone, the same on every screen, easy to find without shouting
        sos: "h-11 gap-2 px-4 bg-surface-card text-[15px] font-semibold text-text-danger hover:bg-surface-danger-subtle [&>svg]:size-[18px]",
        minus: "size-12 bg-surface-card text-[20px] text-text-primary hover:bg-[color-mix(in_oklch,var(--surface-muted),black_5%)]",
        plus: "size-12 bg-surface-card text-[20px] text-text-primary hover:bg-surface-subtle",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function RoundButton({
  className,
  variant,
  icon,
  children,
  ...props
}: LinkOrButtonProps & VariantProps<typeof roundButtonVariants> & { icon?: IconName }) {
  return (
    <LinkOrButton
      data-slot="round-button"
      className={cn(roundButtonVariants({ variant }), className)}
      {...props}
    >
      {variant === "sos" && <PhoneIcon aria-hidden strokeWidth={2} />}
      {icon ? <Icon name={icon} /> : children}
    </LinkOrButton>
  )
}

export { RoundButton, roundButtonVariants }
