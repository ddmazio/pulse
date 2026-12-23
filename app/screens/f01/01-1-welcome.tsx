import {
  CtaButton,
  LinkOrButton,
  PulseLogo,
  WelcomeTrack,
  TextButton,
} from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"

/** 01.1 Welcome · Figma 171:1891. Blue screen, the PULSE logo, the promise in a light title, and a runner going round a track. */
export default function Welcome() {
  return (
    <PhoneScreen
      tone="accent"
      header={false}
      logo={false}
      contentClassName="pt-8"
      footer={
        <>
          <CtaButton variant="inverse" href={href("01-2")}>
            See how much it costs
          </CtaButton>
          <TextButton
            href={href("01-3")}
            className="text-text-inverse hover:bg-surface-inverse-raised"
          >
            I already have an account
          </TextButton>
          <LinkOrButton
            href={href("06-4")}
            className="mt-6 w-full text-center text-[13px] leading-[1.32] text-text-inverse-muted underline underline-offset-2"
          >
            This insurance is guaranteed by Allianz. Read all
          </LinkOrButton>
        </>
      }
    >
      <div className="flex flex-col items-start gap-5">
        <PulseLogo className="h-[26px] text-text-inverse" />
        <h1 className="font-title text-[36px] leading-[1.1] font-light tracking-[-0.01em] text-balance text-text-inverse">
          Insurance only while you&apos;re active
        </h1>
      </div>
      {/* the track starts at the screen's left edge, like in Figma, and ends 50px from the right */}
      <div className="-ml-[30px] flex min-h-0 flex-1 items-center py-6 md:ml-0">
        <WelcomeTrack />
      </div>
    </PhoneScreen>
  )
}
