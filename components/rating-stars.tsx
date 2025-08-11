"use client"

import { Star } from "lucide-react"

export default function RatingStars({ value = 0, count = 0 }: { value?: number; count?: number }) {
  const stars = Array.from({ length: 5 }).map((_, i) => i + 1)
  return (
    <div className="flex items-center gap-1">
      {stars.map((i) => {
        const filled = i <= Math.round(value)
        return (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${filled ? "text-amber-500" : "text-muted-foreground/40"}`}
            fill={filled ? "currentColor" : "none"}
            aria-hidden="true"
          />
        )
      })}
      <span className="ml-1 text-xs text-muted-foreground">({count})</span>
    </div>
  )
}
