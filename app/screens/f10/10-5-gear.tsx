import { CtaButton, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { HeaderTitle, StatCard } from "./_parts"
import { BackButton } from "../trail"

/** 10.5 Gear · Figma 254:3364 */
export default function Gear() {
  return (
    <PhoneScreen
      left={<BackButton fallback={href("10-4")} />}
      title={<HeaderTitle>Gear</HeaderTitle>}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <CtaButton href={href("10-6")} className="justify-center text-center">
          Add gear
        </CtaButton>
      }
    >
      <ScreenTitle>Your gear</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        Keep your gear details ready. For now, only a football can be covered during a session, up to half its new
        price. Bikes and boards aren&apos;t covered yet.
      </p>
      <div className="flex gap-2">
        <StatCard overline="Bike" value="€850" caption="Not covered yet, invoice saved" />
        <StatCard overline="Surfboard" value="€420" caption="Not covered yet, no invoice" />
      </div>
    </PhoneScreen>
  )
}
