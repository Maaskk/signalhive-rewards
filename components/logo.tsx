import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 2 27.3 8.5v13L16 28 4.7 21.5v-13L16 2Z"
          stroke="var(--color-primary)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M16 9 22 12.5v7L16 23l-6-3.5v-7L16 9Z"
          fill="var(--color-primary)"
          fillOpacity="0.18"
          stroke="var(--color-primary)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 19.5 16 16l6.5 3.5M16 16V9"
          stroke="var(--color-primary)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[15px] font-semibold tracking-tight">
        SignalHive
      </span>
    </span>
  )
}
