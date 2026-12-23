import { cn } from "cn"

const TONE = { ground: "bg-ground", tint: "bg-surface-info", white: "bg-surface-card" } as const

/** Two amounts side by side ("It cost", "Back as credit"): label on top, the amount big at the bottom. */
export function StatCards({ items }: { items: { label: string; value: string; tone?: keyof typeof TONE }[] }) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {items.map((i) => (
        <div key={i.label} className={cn("flex min-h-[120px] flex-col justify-between rounded-[28px] p-[18px]", TONE[i.tone ?? "white"])}>
          <span className="text-[14px] font-medium">{i.label}</span>
          <span className="font-title text-[32px] leading-none font-bold tracking-[-0.03em] tabular-nums" suppressHydrationWarning>
            {i.value}
          </span>
        </div>
      ))}
    </div>
  )
}
