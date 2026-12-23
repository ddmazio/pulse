import { RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { FirstName, LastNames } from "../user-name"
import { hrefFrom } from "@/lib/use-from"
import { BackButton } from "../trail"
import { HeaderTitle, List, ListItem, StatCard } from "./_parts"

/** 10.4 Profile · Figma 254:3296 */
export default function Profile() {
  return (
    <PhoneScreen
      left={<BackButton fallback={href("04-1")} />}
      title={<HeaderTitle>Profile</HeaderTitle>}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
    >
      <ScreenTitle>
        <FirstName fallback="Your" /> <LastNames fallback="profile" />
      </ScreenTitle>
      <p className="text-[13px] leading-[1.32] font-medium text-text-secondary">Member since 2026, Porto</p>
      <div className="flex gap-2">
        <StatCard variant="brand" value="28h00" caption="covered this year" />
        <StatCard value="23" caption="sessions so far" />
      </div>
      <List>
        <ListItem icon="user20" title="Personal details" sub="Name, birth date, contact" />
        <ListItem icon="bike" title="Gear" sub="2 saved" href={href("10-5")} />
        <ListItem icon="heart" title="Emergency and insurance" sub="Marta, health insurance" href={hrefFrom("03-3", "10-4")} />
        <ListItem icon="bell" title="Reminders and devices" sub="Parque da Cidade, watch connected" href={hrefFrom("03-2", "10-4")} />
        <ListItem icon="file" title="Terms and documents" sub="Terms, privacy" href={hrefFrom("06-4", "10-4")} last />
      </List>
    </PhoneScreen>
  )
}
