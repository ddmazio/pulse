"use client"

import Link from "next/link"
import { UserIcon } from "lucide-react"
import { firstName, useStore } from "@/lib/session-store"
import { href } from "./types"

/** Home header, left: the person's initial in a navy circle and "Hi, Rafa" (a person icon and "Hi, there" before the profile has a name). Opens the profile. */
export function Greeting() {
  const { user } = useStore()
  const name = user.name.trim() ? firstName(user) : "there"
  return (
    <Link href={href("10-4")} aria-label="Profile" className="flex items-center gap-2.5 rounded-full pr-2 transition-opacity hover:opacity-80">
      <span className="flex size-11 items-center justify-center rounded-full bg-surface-inverse text-[15px] font-semibold text-text-inverse">
        {user.name.trim() ? name[0] : <UserIcon className="size-5" aria-hidden />}
      </span>
      <span className="text-[15px] font-semibold whitespace-nowrap">Hi, {name}</span>
    </Link>
  )
}
