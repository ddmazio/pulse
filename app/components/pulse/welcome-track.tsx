import * as React from "react"
import { cn } from "cn"

/**
 * 01.1 Welcome · a running track seen from above, five white lanes, and a runner in green
 * (the football ground colour) going round the bend and out again, its head a navy dot. It loops.
 * With reduced motion it stays still, as drawn in Figma (171:1892).
 */
const LANES = [170, 140, 110, 80, 50]
const lane = (r: number) => `M-20 ${420 + r}H170A${r} ${r} 0 0 0 170 ${420 - r}H-20`
/** the runner's lane, between the first and the second line */
const RUN = lane(155)
const SEGMENT = 420 // of 1000

function WelcomeTrack({ className }: { className?: string }) {
  return (
    <svg width={390} height={360} viewBox="0 240 390 360" fill="none" aria-hidden className={cn("shrink-0 overflow-visible", className)}>
      {LANES.map((r) => (
        <path key={r} d={lane(r)} stroke="white" strokeOpacity={0.3} strokeWidth={2} />
      ))}
      {/* moving runner */}
      <g className="motion-reduce:hidden">
        <path d={RUN} pathLength={1000} stroke="#C5EB8F" strokeWidth={26} strokeLinecap="round" strokeDasharray={`${SEGMENT} 2000`}>
          <animate attributeName="stroke-dashoffset" values={`${SEGMENT};-1000`} dur="4.8s" repeatCount="indefinite" calcMode="linear" />
        </path>
        <circle r={8} fill="#000F3D">
          <animateMotion
            dur="4.8s"
            repeatCount="indefinite"
            path={RUN}
            keyPoints="0;1;1"
            keyTimes={`0;${(1000 / (1000 + SEGMENT)).toFixed(3)};1`}
            calcMode="linear"
          />
          <animate attributeName="opacity" values="1;1;0;0" keyTimes={`0;${(990 / (1000 + SEGMENT)).toFixed(3)};${(1000 / (1000 + SEGMENT)).toFixed(3)};1`} dur="4.8s" repeatCount="indefinite" />
        </circle>
      </g>
      {/* still, as in Figma */}
      <g className="hidden motion-reduce:inline">
        <path
          d="M60 575H170C196.996 575.003 223.524 567.956 246.959 554.556C270.394 541.156 289.923 521.868 303.612 498.601C317.302 475.334 324.677 448.895 325.008 421.901C325.339 394.908 318.615 368.296 305.5 344.7"
          stroke="#C5EB8F"
          strokeWidth={26}
          strokeLinecap="round"
        />
        <circle cx={305.5} cy={344.7} r={8} fill="#000F3D" />
      </g>
    </svg>
  )
}

export { WelcomeTrack }
