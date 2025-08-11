"use client"
import Link from "next/link"
import type { Product } from "@/types/product"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { formatCurrency } from "@/lib/format"
import RatingStars from "./rating-stars"

type Props = {
  product?: Product
  onClick?: () => void
  className?: string
}

const fallback: Product = {
  id: "0",
  name: "Sample Product",
  category: "misc",
  price: 0,
  imageSrc: "/placeholder.svg?height=640&width=640",
  imageAlt: "Sample product",
  description: "No description.",
  rating: 4.2,
  reviewsCount: 18,
  isNew: true,
  discountPercent: 0,
  stock: 10,
}

export default function ProductCard({ product = fallback, onClick = () => {}, className }: Props) {
  const isSale = (product.discountPercent ?? 0) > 0
  const discounted = isSale ? product.price * (1 - (product.discountPercent ?? 0) / 100) : product.price

  return (
    <div className={cn("group relative", className)}>
      {/* Clickable area */}
      <button
        type="button"
        onClick={onClick}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Quick view for ${product.name}`}
      >
        <Card className="overflow-hidden transition-all duration-300 hover:shadow-md">
          <div className="relative">
            <img
              src={product.imageSrc || "/placeholder.svg?height=640&width=640&query=product-image"}
              alt={product.imageAlt || product.name}
              className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute left-2 top-2 flex gap-2">
              {product.isNew ? <Badge variant="secondary">New</Badge> : null}
              {isSale ? (
                <Badge className="bg-emerald-600 text-white hover:bg-emerald-600/90">-{product.discountPercent}%</Badge>
              ) : null}
            </div>
          </div>
          <CardContent className="space-y-2 p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="line-clamp-1 text-sm font-medium">{product.name}</h3>
              <div className="text-right">
                <div className="text-sm font-semibold">{formatCurrency(discounted)}</div>
                {isSale ? (
                  <div className="text-xs text-muted-foreground line-through">{formatCurrency(product.price)}</div>
                ) : null}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{product.category}</p>
              <RatingStars value={product.rating ?? 0} count={product.reviewsCount ?? 0} />
            </div>
          </CardContent>
        </Card>
      </button>

      {/* Inline link to full page */}
      <div className="mt-1 flex justify-end">
        <Link
          href={`/products/${product.id}`}
          className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          View details
        </Link>
      </div>
    </div>
  )
}
