"use client"

import { calculatePrice, eur } from "@/lib/price"
import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"
import { DataRow, GroundArt, RoundButton, SecondaryButton, SportIcon, TextButton } from "@/components/pulse"
import { StatCards } from "../stat-cards"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { HeaderTitle } from "./_parts"
import { BackButton } from "../trail"

/** The past session shown in History (10.1): football, 48 of 90 min used, ball covered, from 18:00. */
const PAID = calculatePrice({ activity: "football", durationMin: 90, gear: true, startHour: 18 }).total
const USED = calculatePrice({ activity: "football", durationMin: 48, gear: true, startHour: 18 }).total

/** 10.3 Session details · Figma 254:3269 */
export default function SessionDetails() {
  return (
    <PhoneScreen
      left={<BackButton fallback={href("10-1")} />}
      title={<HeaderTitle>Session</HeaderTitle>}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
      footer={
        <>
          <SecondaryButton onClick={() => window.print()}>Print or save invoice (PDF)</SecondaryButton>
          <TextButton href={href("11-2")}>I had a problem in this session</TextButton>
        </>
      }
    >
      <div data-sport="football" className="relative flex min-h-[186px] flex-col justify-between overflow-hidden rounded-[28px] bg-ground p-[18px]">
        <GroundArt activity="football" />
        <span className="relative flex size-11 items-center justify-center rounded-full bg-surface-card">
          <SportIcon name="football" />
        </span>
        <span className="relative flex flex-col gap-1">
          <h1 className="font-title text-[32px] leading-[1.04] font-bold">Football</h1>
          <span className="max-w-[200px] text-[14px] leading-[1.32] font-medium">Parque da Cidade. Today, 18:00 to 18:48</span>
        </span>
      </div>
      <StatCards
        items={[
          { label: "Paid", value: eur(USED), tone: "white" },
          { label: "Kept as credit", value: eur(Math.round((PAID - USED) * 100) / 100), tone: "tint" },
        ]}
      />
      <div className="flex flex-col gap-1 rounded-[28px] bg-surface-card px-[18px] py-1.5">
        <DataRow label="Time covered" value="48 of 90 min" />
        <DataRow label="Gear" value="Ball" />
        <Link href={href("06-2")} className="flex items-center gap-3 py-3 transition-opacity hover:opacity-80">
          <span className="flex flex-1 flex-col gap-0.5">
            <span className="text-[15px] font-semibold">Cover</span>
            <span className="text-[13px] font-medium text-text-secondary">Medical treatment, disability, gear</span>
          </span>
          <ChevronRightIcon className="size-5 text-text-secondary" aria-hidden />
        </Link>
      </div>
    </PhoneScreen>
  )
}
