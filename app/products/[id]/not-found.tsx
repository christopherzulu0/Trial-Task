import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">Product not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">The item you’re looking for doesn’t exist.</p>
      <div className="mt-6">
        <Button asChild>
          <Link href="/">Back to products</Link>
        </Button>
      </div>
    </main>
  )
}
