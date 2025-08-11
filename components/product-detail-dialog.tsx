"use client"

import type * as React from "react"
import Link from "next/link"
import type { Product } from "@/types/product"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import RatingStars from "./rating-stars"
import { formatCurrency } from "@/lib/format"

type Props = {
  product?: Product
  open?: boolean
  onOpenChange?: (open: boolean) => void
  footer?: React.ReactNode
}

const fallback: Product = {
  id: "0",
  name: "Sample Product",
  category: "misc",
  price: 0,
  imageSrc: "/placeholder.svg?height=800&width=800",
  imageAlt: "Sample product",
  description: "No description provided.",
  rating: 4.5,
  reviewsCount: 24,
  isNew: true,
  discountPercent: 10,
  stock: 3,
}

export default function ProductDetailDialog({
  product = fallback,
  open = false,
  onOpenChange = () => {},
  footer,
}: Props) {
  const isSale = (product.discountPercent ?? 0) > 0
  const discounted = isSale ? product.price * (1 - (product.discountPercent ?? 0) / 100) : product.price

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between gap-3">
            <span className="truncate">{product.name}</span>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{product.category}</Badge>
              {product.isNew ? <Badge variant="secondary">New</Badge> : null}
              {isSale ? (
                <Badge className="bg-emerald-600 text-white hover:bg-emerald-600/90">-{product.discountPercent}%</Badge>
              ) : null}
            </div>
          </DialogTitle>
          <DialogDescription className="sr-only">Product details quick view</DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <img
              src={product.imageSrc || "/placeholder.svg?height=800&width=800&query=product-image"}
              alt={product.imageAlt || product.name}
              className="aspect-square w-full rounded-md object-cover"
            />
          </div>
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <RatingStars value={product.rating ?? 0} count={product.reviewsCount ?? 0} />
              {typeof product.stock === "number" ? (
                <p className="text-xs text-muted-foreground">
                  {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                </p>
              ) : null}
            </div>

            <div>
              <div className="text-2xl font-semibold">{formatCurrency(discounted)}</div>
              {isSale ? (
                <div className="text-sm text-muted-foreground line-through">{formatCurrency(product.price)}</div>
              ) : null}
            </div>

            <p className="text-sm text-muted-foreground">{product.description}</p>

            <div className="flex flex-wrap gap-2">
              <Button>Add to cart</Button>
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Close
              </Button>
              {footer}
              <Link href={`/products/${product.id}`} className="ml-auto text-sm underline underline-offset-4">
                Open product page
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
