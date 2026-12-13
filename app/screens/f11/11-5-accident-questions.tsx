"use client"

import { ChatBubble, RoundButton, TextButton } from "@/components/pulse"
import { href } from "../types"
import { BackButton } from "../trail"
import { ASSISTANT, ChatScreen, ChipChoice, Tag } from "./_parts"

/** 11.5 Accident questions · Figma 254:3496 */
export default function AccidentQuestions() {
  return (
    <ChatScreen
      left={<BackButton fallback={href("11-1")} />}
      title="Assistant"
      right={<RoundButton variant="sos" href={href("11-1")} aria-label="SOS">SOS</RoundButton>}
      gap="gap-2.5"
      above={<TextButton href={href("11-4")}>Skip and talk to a person now</TextButton>}
      composerLabel="Answer"
      placeholder="Type or dictate your answer"
      nextHref={href("11-6")}
    >
      {/* Safety first: 112 is never delayed by insurance questions (PULSE principle 5) */}
      <ChatBubble from="assistant" who={ASSISTANT}>
        First, are you safe? If you or someone else is badly hurt, call 112 now. The questions can wait.
      </ChatBubble>
      <a
        href="tel:112"
        className="inline-flex h-11 w-fit items-center rounded-full bg-surface-danger px-5 text-[15px] font-semibold text-text-inverse outline-none transition-colors hover:bg-red-700 focus-visible:ring-3 focus-visible:ring-ring/40"
      >
        Call 112 now
      </a>
      <ChatBubble from="assistant" who={ASSISTANT}>
        If you&apos;re safe, I&apos;ll ask you 4 quick questions. It takes about 2 minutes. You can skip any of them.
      </ChatBubble>
      <Tag variant="muted">1 of 4</Tag>
      <ChatBubble from="assistant" who={ASSISTANT}>
        You were playing football at Parque da Cidade today. Is that right?
      </ChatBubble>
      <ChipChoice options={["Yes", "No"]} defaultValue="Yes" />
      <ChatBubble from="you" who="You">
        I fell and hit my knee on the ground.
      </ChatBubble>
    </ChatScreen>
  )
}
