"use client"

import * as React from "react"
import Link from "next/link"
import { CtaButton, Icon, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { setSession } from "@/lib/session-store"
import { cn } from "cn"
import { href } from "../types"
import { BackButton } from "../trail"

/** The document named in a consent opens in a new tab, so reading it never loses the form. */
function Doc({ children }: { children: React.ReactNode }) {
  return (
    <Link
      href={href("06-4")}
      target="_blank"
      rel="noopener"
      className="font-semibold text-indigo-500 underline underline-offset-2"
    >
      {children}
    </Link>
  )
}

const ITEMS: { id: string; label: React.ReactNode; required: boolean; description?: string }[] = [
  {
    id: "terms",
    label: (
      <>
        I have read and accept the <Doc>Terms and Conditions</Doc>
      </>
    ),
    required: true,
  },
  {
    id: "precontract",
    label: (
      <>
        I received the <Doc>pre-contract information</Doc>
      </>
    ),
    required: true,
  },
  { id: "news", label: "Tips and news (optional)", required: false },
]

/**
 * One consent: a real checkbox inside a label, so tapping anywhere on the card ticks it, while the
 * document link in the sentence opens the document instead.
 */
function Consent({
  item,
  checked,
  missing,
  onChange,
}: {
  item: (typeof ITEMS)[number]
  checked: boolean
  /** required, not ticked, after a tap on the button */
  missing?: boolean
  onChange: (v: boolean) => void
}) {
  const descId = `consent-${item.id}-desc`
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-[20px] bg-surface-card px-4 py-3.5 transition-colors hover:bg-surface-subtle has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40",
        missing && "ring-2 ring-surface-danger"
      )}
    >
      <input
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        required={item.required}
        aria-invalid={missing || undefined}
        aria-describedby={item.description ? descId : undefined}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        aria-hidden
        className={
          checked
            ? "flex size-[26px] shrink-0 items-center justify-center rounded-full bg-control-on text-white"
            : "flex size-[26px] shrink-0 rounded-full border-2 border-border-subtle"
        }
      >
        {checked && <Icon name="check" box={16} />}
      </span>
      <span className="flex flex-1 flex-col gap-0.5">
        <span className="text-[15px] leading-[1.32] text-text-primary">{item.label}</span>
        {item.description && (
          <span id={descId} className="text-[13px] leading-[1.32] text-text-secondary">
            {item.description}
          </span>
        )}
      </span>
    </label>
  )
}

const REQUIRED = ITEMS.filter((i) => i.required).length

/**
 * 02.4 Consents · Figma 254:2341 — nothing pre-ticked. The button is always active: tapped too early,
 * it says what's missing and rings the items left. Location isn't a consent here: it's asked when it's
 * needed (on the quote), with a manual place as the alternative.
 */
export default function Consents() {
  const [checked, setChecked] = React.useState(ITEMS.map(() => false))
  const [tried, setTried] = React.useState(false)
  const ready = ITEMS.every((item, i) => !item.required || checked[i])

  return (
    <PhoneScreen
      title="3 of 3"
      left={<BackButton fallback={href("02-3")} />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
      footer={
        <CtaButton
          href={ready ? href("03-1") : undefined}
          onClick={() => (ready ? setSession({ status: "quoted" }) : setTried(true))}
          className="text-center"
        >
          Continue
        </CtaButton>
      }
    >
      <ScreenTitle>Confirm a few things</ScreenTitle>
      {ITEMS.map((item, i) => (
        <Consent
          key={item.id}
          item={item}
          checked={checked[i]}
          missing={tried && item.required && !checked[i]}
          onChange={(v) => setChecked((c) => c.map((x, j) => (j === i ? v : x)))}
        />
      ))}
      <p aria-live="polite" className={cn("text-[14px] leading-[1.32] font-medium", tried && !ready ? "text-text-danger" : "text-text-secondary")}>
        {tried && !ready ? `Tick the ${REQUIRED} required items to continue.` : `The first ${REQUIRED} are required. Next, a few quick questions so we can help you if you get hurt, then your quote.`}
      </p>
    </PhoneScreen>
  )
}
