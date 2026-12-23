import { BottomNav, Icon, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { Greeting } from "../greeting"

/** 10.2 Empty history · Figma 254:3255 — neutral state art, same as the exceptions. */
export default function EmptyHistory() {
  return (
    <PhoneScreen
      left={<Greeting />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      nav={<BottomNav tab="history" />}
    >
      <ScreenTitle>No sessions yet</ScreenTitle>
      <div className="relative flex h-[168px] shrink-0 items-center justify-center overflow-hidden rounded-[28px] bg-surface-info" aria-hidden>
        <span className="absolute size-[132px] rounded-full border-2 border-white/80" />
        <span className="relative flex size-16 items-center justify-center rounded-full bg-surface-card">
          <Icon name="history" box={28} />
        </span>
      </div>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        Once you turn on cover, your sessions and invoices show up here.
      </p>
    </PhoneScreen>
  )
}
