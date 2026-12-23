import { BottomNav, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { Greeting } from "../greeting"
import { FirstCoverCard, ForYou, HowItWorksCard, STARTER_STORIES } from "./_home-cards"

/**
 * 04.1 Home · first time · Figma 254:2434. Same cards as 04.2, read the same way, but for someone
 * with no history yet: the first cover to turn on, how it works, then generic stories to get started.
 */
export default function HomeFirstTime() {
  return (
    <PhoneScreen
      left={<Greeting />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      nav={<BottomNav tab="home" />}
    >
      <ScreenTitle className="mb-1 gap-3">
        Not covered yet
      </ScreenTitle>
      <FirstCoverCard />
      <HowItWorksCard />
      <div className="mt-3">
        <ForYou stories={STARTER_STORIES} />
      </div>
    </PhoneScreen>
  )
}
