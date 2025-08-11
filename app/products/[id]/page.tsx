import { notFound } from "next/navigation"
import type { Product } from "@/types/product"
import RatingStars from "@/components/rating-stars"
import { Badge } from "@/components/ui/badge"
import { formatCurrency } from "@/lib/format"
import Link from "next/link"
import { Button } from "@/components/ui/button"

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/products`, { cache: "no-store" })
    // In Next.js, relative fetch also works when rendering. Fallback:
    const data: Product[] = res.ok
      ? await res.json()
      : await (await fetch("/api/products", { cache: "no-store" })).json()
    return data.find((p) => p.id === id) ?? null
  } catch {
    // Fallback relative fetch
    try {
      const res2 = await fetch("/api/products", { cache: "no-store" })
      const data2: Product[] = await res2.json()
      return data2.find((p) => p.id === id) ?? null
    } catch {
      return null
    }
  }
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id)
  if (!product) return notFound()

  const isSale = (product.discountPercent ?? 0) > 0
  const discounted = isSale ? product.price * (1 - (product.discountPercent ?? 0) / 100) : product.price

  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm text-muted-foreground">
          <Link href="/" className="underline underline-offset-4 hover:text-foreground">
            Products
          </Link>{" "}
          / <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <img
              src={product.imageSrc || "/placeholder.svg?height=1000&width=1000&query=product-image"}
              alt={product.imageAlt || product.name}
              className="aspect-square w-full rounded-md object-cover"
            />
          </div>
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold">{product.name}</h1>
              <Badge variant="secondary">{product.category}</Badge>
              {product.isNew ? <Badge variant="secondary">New</Badge> : null}
            </div>
            <RatingStars value={product.rating ?? 0} count={product.reviewsCount ?? 0} />

            <div>
              <div className="text-3xl font-semibold">{formatCurrency(discounted)}</div>
              {isSale ? (
                <div className="text-sm text-muted-foreground line-through">{formatCurrency(product.price)}</div>
              ) : null}
            </div>

            {typeof product.stock === "number" ? (
              <p className="text-sm">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</p>
            ) : null}

            <p className="text-sm text-muted-foreground">{product.description}</p>

            <div className="flex gap-2">
              <Button>Add to cart</Button>
              <Button variant="outline" asChild>
                <Link href="/">Back to products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
