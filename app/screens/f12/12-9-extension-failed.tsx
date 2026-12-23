"use client"

import { SessionTopBar, TimerRing, useSessionNumbers } from "../f08/_parts"
import { CtaButton, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { StateTitle } from "./_parts"

/** 12.9 Extension failed · Figma 254:3762 */
export default function ExtensionFailed() {
  const n = useSessionNumbers()
  return (
    <PhoneScreen tone="brand" header={false} logo={false} contentClassName="pt-0">
      {/* active session behind the sheet (08.1) */}
      <SessionTopBar />
      <div className="pt-8">
        <TimerRing size={200} stroke={8} progress={n.progress} time={n.time} caption={`left, ends at ${n.end}`} timeSize={40} />
      </div>

      {/* fundo escurecido + bottom sheet */}
      <div aria-hidden className="absolute inset-0 bg-surface-inverse/50" />
      <div
        role="dialog"
        aria-modal
        aria-labelledby="ext-failed-title"
        className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 rounded-t-[32px] bg-surface-page px-[30px] pt-3 pb-[30px] md:inset-x-auto md:bottom-8 md:left-1/2 md:w-[calc(100%-4rem)] md:max-w-[560px] md:-translate-x-1/2 md:rounded-[32px] md:px-8 md:pb-8 md:shadow-xl"
      >
        <div className="h-[5px] w-10 rounded-[3px] bg-border-subtle" />
        <div id="ext-failed-title" className="w-full">
          <StateTitle size={28} muted="extend">
            We couldn&apos;t
          </StateTitle>
        </div>
        <p className="w-full text-[15px] leading-[1.32] text-text-secondary">
          The extra payment failed. Your cover continues until {n.end}.
        </p>
        <CtaButton href={href("08-1")} className="text-center">
          Try again
        </CtaButton>
        <TextButton href={href("08-1")}>Close</TextButton>
      </div>
    </PhoneScreen>
  )
}
