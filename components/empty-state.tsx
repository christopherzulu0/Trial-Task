import type React from "react"
import { ShoppingBag } from "lucide-react"

export function EmptyState({
  title = "Nothing here",
  description = "Try adjusting your filters.",
  action,
}: {
  title?: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-md border p-10 text-center">
      <div className="mb-3 rounded-full bg-muted p-3">
        <ShoppingBag className="h-6 w-6 text-muted-foreground" />
      </div>
      <h3 className="text-base font-medium">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  )
}
