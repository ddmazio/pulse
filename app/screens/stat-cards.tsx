import { cn } from "cn"

const TONE = { ground: "bg-ground", tint: "bg-surface-info", white: "bg-surface-card" } as const

/**
 * Two amounts side by side ("You pay", "Back as credit"): a short label over the amount, no empty
 * space in between, so the pair reads as one line of numbers.
 */
export function StatCards({ items }: { items: { label: string; value: string; tone?: keyof typeof TONE }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-2">
      {items.map((i) => (
        <div key={i.label} className={cn("flex flex-col gap-1 rounded-[24px] px-[18px] py-4", TONE[i.tone ?? "white"])}>
          <dt className="text-[14px] leading-[1.2] font-medium">{i.label}</dt>
          <dd className="font-title text-[30px] leading-none font-bold tracking-[-0.03em] tabular-nums" suppressHydrationWarning>
            {i.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
