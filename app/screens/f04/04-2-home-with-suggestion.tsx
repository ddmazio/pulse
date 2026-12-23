import { BottomNav, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { Greeting } from "../greeting"
import { ForYou, MonthCard, SuggestionCard } from "./_home-cards"

/**
 * 04.2 Home · with suggestion · Figma 254:2480. Read top to bottom: what to do now (turn the last
 * plan on again), how the month went (one bar per week), then stories picked for the person.
 */
export default function HomeWithSuggestion() {
  return (
    <PhoneScreen
      left={<Greeting />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      nav={<BottomNav tab="home" />}
     
    >
      <ScreenTitle
        muted="this month"
        className="mb-1 gap-3"
      >
        3h40 covered
      </ScreenTitle>
      <SuggestionCard />
      <MonthCard />
      <div className="mt-3">
        <ForYou />
      </div>
    </PhoneScreen>
  )
}
