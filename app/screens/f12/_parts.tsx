import * as React from "react"
import { cn } from "cn"
import { CtaButton, MaskIcon, RoundButton, ScreenTitle, SecondaryButton, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { BackButton } from "../trail"

/** Severity of an exception state: blocking error (danger) or soft warning. */
export type ExceptionTone = "danger" | "warning"

const markTone: Record<ExceptionTone, string> = {
  danger: "bg-surface-info",
  warning: "bg-surface-pending",
}

/**
 * State art: a neutral card with a ring and the state's icon in a white circle. Light blue for
 * something that stopped, amber when the person has to act. Never the sport's colours.
 */
export function StateMark({ icon, tone }: { icon: string; tone: ExceptionTone }) {
  return (
    <div className={cn("relative flex h-[168px] w-full shrink-0 items-center justify-center overflow-hidden rounded-[28px]", markTone[tone])} aria-hidden>
      <span className="absolute size-[132px] rounded-full border-2 border-white/80" />
      <span className="relative flex size-16 items-center justify-center rounded-full bg-surface-card text-text-primary">
        <MaskIcon src={`/icons/f12/${icon}.svg`} width={30} height={30} />
      </span>
    </div>
  )
}

/**
 * 32px state title: one sentence, one colour ("We can't cover you yet"), same type as every other
 * screen title. `muted` is the end of the sentence, kept as a prop so the screens read as before.
 */
export function StateTitle({ children, muted, size = 32 }: { children: React.ReactNode; muted: React.ReactNode; size?: number }) {
  return (
    <ScreenTitle size={size}>
      {children} {muted}
    </ScreenTitle>
  )
}

/** Small grey tag (etiqueta) for open questions like "[V] To be confirmed". */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex self-start rounded-full bg-surface-muted px-3 py-[7px] text-[13px] leading-[1.32] font-semibold text-text-primary">
      {children}
    </span>
  )
}

type Action = { label: string; href?: string; onClick?: () => void }

/**
 * Shared layout for the 12.x exception screens: header (back · PULSE · help), state mark,
 * two-tone title, explanation, optional extra content, and a primary CTA plus a
 * secondary (outlined) or text action pinned to the footer.
 */
export function ExceptionScreen({
  back,
  icon,
  tone,
  title,
  muted,
  body,
  children,
  primary,
  secondary,
  secondaryKind = "text",
}: {
  back: string
  icon: string
  tone: ExceptionTone
  title: React.ReactNode
  muted: React.ReactNode
  body: React.ReactNode
  children?: React.ReactNode
  primary: Action
  secondary: Action
  secondaryKind?: "text" | "secondary"
}) {
  const Secondary = secondaryKind === "secondary" ? SecondaryButton : TextButton
  return (
    <PhoneScreen
      left={<BackButton fallback={back} />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <>
          <CtaButton href={primary.href} onClick={primary.onClick} className="text-center">
            {primary.label}
          </CtaButton>
          <Secondary href={secondary.href} onClick={secondary.onClick}>
            {secondary.label}
          </Secondary>
        </>
      }
    >
      <StateMark icon={icon} tone={tone} />
      <StateTitle muted={muted}>{title}</StateTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">{body}</p>
      {children}
    </PhoneScreen>
  )
}
