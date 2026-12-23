"use client"

import * as React from "react"
import { cn } from "cn"
import { CtaButton, Icon, RoundButton, TextButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { useRef5 } from "@/lib/session-store"
import { href } from "../types"
import {Tag } from "./_parts"
import { BackButton } from "../trail"

type State = "done" | "now" | "next"

function TimelineStep({ state, label, meta }: { state: State; label: string; meta?: string }) {
  return (
    <div className="flex items-center gap-3 py-[11px]">
      <span
        className={cn(
          "flex size-[26px] shrink-0 items-center justify-center rounded-full",
          state === "done" && "bg-surface-inverse text-text-inverse",
          state === "now" && "border-2 border-surface-inverse",
          state === "next" && "bg-surface-muted"
        )}
      >
        {state === "done" && <Icon name="check" box={16} />}
        {state === "now" && <span className="size-2.5 rounded-full bg-surface-inverse" />}
      </span>
      <span
        className={cn(
          "flex-1 text-[15px] leading-[1.32]",
          state === "now" && "font-semibold",
          state === "next" && "text-text-secondary"
        )}
      >
        {label}
      </span>
      {meta && <span className="text-[13px] leading-[1.32] font-semibold whitespace-nowrap text-text-secondary">{meta}</span>}
    </div>
  )
}

/** 11.7 Claim tracking · Figma 254:3536 */
export default function ClaimTracking() {
  const claim = useRef5("CL", 1)
  const [sent, setSent] = React.useState(false)
  return (
    <PhoneScreen
      left={<BackButton fallback={href("11-6")} />}
      title={`Claim no. ${claim}`}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
      footer={
        <>
          <CtaButton disabled={sent} onClick={() => setSent(true)} className="text-center">
            {sent ? "Medical report sent ✓" : "Send medical report"}
          </CtaButton>
          <TextButton href={href("11-8")}>Chat with Ana</TextButton>
        </>
      }
    >
      <Tag variant="warning">Action needed</Tag>
      <ScreenTitle size={32} muted="football, 8 Nov">
        Knee
      </ScreenTitle>
      <div className="flex items-center gap-3 rounded-[28px] bg-surface-card px-4 py-[18px]">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-muted">
          <Icon name="user" />
        </span>
        <span className="flex flex-1 flex-col gap-0.5 leading-[1.32]">
          <span className="text-[15px] font-semibold">Ana from the PULSE team</span>
          <span className="text-[13px] text-text-secondary">Handling your claim</span>
        </span>
      </div>
      <div className="flex flex-col rounded-[28px] bg-surface-card px-5 py-2.5">
        <TimelineStep state="done" label="Claim received" />
        <TimelineStep state="done" label="Under review" />
        <TimelineStep state={sent ? "done" : "now"} label="Send medical report" meta={sent ? undefined : "Now"} />
        <TimelineStep state={sent ? "now" : "next"} label="Decision" meta="within 5 working days" />
        <TimelineStep state="next" label="Payment" meta="within 10 days" />
      </div>
      <p className="text-[13px] leading-[1.32] font-medium text-text-secondary">
        Your €0.96 credit from this session is on hold until we decide. Then it&apos;s yours again, whatever the decision.
      </p>
    </PhoneScreen>
  )
}
