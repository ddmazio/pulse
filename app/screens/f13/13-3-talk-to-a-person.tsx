import Link from "next/link"
import { CtaButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { BackButton } from "../trail"


/** 13.3 Talk to a person · Figma 254:3876 */
export default function TalkToAPerson() {
  return (
    <PhoneScreen
      left={<BackButton fallback={href("13-1")} />}
      title="Talk to a person"
     
      footer={
        <CtaButton href={href("13-4")} className="text-center">
          Continue in chat
        </CtaButton>
      }
    >
      <ScreenTitle>How would you like to talk?</ScreenTitle>
      <Link
        href={href("13-4")}
        className="flex flex-col gap-1.5 rounded-[28px] bg-surface-brand p-[18px] leading-[1.32] text-text-inverse transition-opacity hover:opacity-90"
      >
        <span className="text-[13px] font-semibold text-text-inverse-muted">Chat</span>
        <span className="text-[20px] font-semibold">Now</span>
        <span className="text-[14px] font-medium text-text-inverse-muted">
          Estimated wait: about 4 min. They&apos;ll see your chat.
        </span>
      </Link>
      <Link
        href={href("13-5")}
        className="flex flex-col gap-1.5 rounded-[28px] bg-surface-card p-[18px] leading-[1.32] transition-colors hover:bg-surface-subtle"
      >
        <span className="text-[13px] font-semibold text-text-secondary">Call</span>
        <span className="text-[20px] font-semibold">We&apos;ll call you</span>
        <span className="text-[14px] font-medium text-text-secondary">Pick a time that suits you.</span>
      </Link>
      <div className="flex flex-col gap-1.5 rounded-[28px] bg-surface-muted p-[18px] leading-[1.32]">
        <span className="text-[13px] font-semibold text-text-secondary">Email</span>
        <span className="text-[20px] font-semibold">Written reply</span>
        <span className="text-[14px] font-medium text-text-secondary">Within 24 h on weekdays.</span>
      </div>
    </PhoneScreen>
  )
}
