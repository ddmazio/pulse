"use client"

import * as React from "react"
import { Chip, LinkOrButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { EXTEND_OPTIONS, SessionTopBar, SmallTitle, TimerRing, useAutoEndRedirect, useSessionNumbers } from "./_parts"

/** 08.1 Active session · Figma 254:3027 — covered pill, timer ring and costs, all live from the store. */
export default function ActiveSession() {
  const [extend, setExtend] = React.useState<number>(EXTEND_OPTIONS[0].minutes)
  const n = useSessionNumbers()
  useAutoEndRedirect()
  return (
    <PhoneScreen
      header={false}
      logo={false}
      contentClassName="pt-0"
      footer={
        <>
          <div className="flex w-full gap-2">
            <LinkOrButton
              href={`${href("08-2")}?min=${extend}`}
              className="flex h-14 flex-1 items-center justify-center rounded-full bg-surface-accent text-[16px] font-semibold text-text-on-accent transition-colors hover:bg-indigo-600"
            >
              Extend
            </LinkOrButton>
            <LinkOrButton
              href={href("08-3")}
              className="flex h-14 flex-1 items-center justify-center rounded-full border-[1.5px] border-indigo-950 text-[16px] font-semibold text-text-primary transition-colors hover:bg-surface-muted"
            >
              End
            </LinkOrButton>
          </div>
          <p className="mt-3 text-center text-[13px] leading-[1.32] font-medium text-text-secondary">{n.rule.sentence}</p>
        </>
      }
    >
      <SessionTopBar />
      {/* three blocks with room between them: time left, what it costs, how much longer */}
      <div className="flex flex-col gap-9 pt-4">
        <TimerRing size={260} stroke={20} progress={n.progress} time={n.time} caption={`left, ends at ${n.end}`} timeSize={n.time.length > 5 ? 48 : 60} />
        {/* centred under the ring, on its axis */}
        <div className="text-center">
          <SmallTitle muted={`of ${n.paidLabel} paid`}>{n.endNowLabel} if you end now</SmallTitle>
        </div>
        <div className="flex flex-col items-center gap-3">
          <p className="text-[13px] leading-[1.32] font-semibold text-text-secondary">Extend by</p>
          <div className="flex flex-wrap justify-center gap-2">
            {EXTEND_OPTIONS.map((o) => (
              <Chip key={o.label} selected={extend === o.minutes} onClick={() => setExtend(o.minutes)}>
                {o.label}
              </Chip>
            ))}
          </div>
        </div>
      </div>
    </PhoneScreen>
  )
}
