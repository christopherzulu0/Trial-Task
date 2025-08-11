"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import type { Product } from "@/types/product"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import ProductCard from "./product-card"
import ProductDetailDialog from "./product-detail-dialog"
import ProductToolbar, { type GridCols, type SortKey } from "./product-toolbar"
import { ProductGridSkeleton } from "./product-skeleton"
import { EmptyState } from "./empty-state"
import { useDebouncedValue } from "@/hooks/use-debounced-value"

const PAGE_SIZE = 8

export default function ProductList() {
  const router = useRouter()
  const params = useSearchParams()

  const [products, setProducts] = React.useState<Product[]>([])
  const [loading, setLoading] = React.useState<boolean>(true)
  const [error, setError] = React.useState<string | null>(null)

  // UI/filters
  const [search, setSearch] = React.useState<string>(params.get("q") ?? "")
  const debouncedSearch = useDebouncedValue(search, 200)
  const [category, setCategory] = React.useState<string>(params.get("cat") ?? "all")
  const [sort, setSort] = React.useState<SortKey>((params.get("sort") as SortKey) || "relevance")
  const [grid, setGrid] = React.useState<GridCols>(Number(params.get("grid") ?? 4) as GridCols)
  const [autoLoad, setAutoLoad] = React.useState<boolean>((params.get("auto") ?? "0") === "1")

  const [visible, setVisible] = React.useState<number>(PAGE_SIZE)

  const [selected, setSelected] = React.useState<Product | null>(null)
  const [open, setOpen] = React.useState<boolean>(false)

  React.useEffect(() => {
    let alive = true
    async function load() {
      try {
        setLoading(true)
        const res = await fetch("/api/products", { cache: "no-store" })
        if (!res.ok) throw new Error("Failed to fetch products")
        const data: Product[] = await res.json()
        if (alive) {
          setProducts(data)
          setError(null)
        }
      } catch (err: any) {
        console.error(err)
        if (alive) setError(err?.message ?? "Something went wrong")
      } finally {
        if (alive) setLoading(false)
      }
    }
    load()
    return () => {
      alive = false
    }
  }, [])

  // Unique categories
  const categories = React.useMemo(() => {
    const set = new Set<string>()
    products.forEach((p) => set.add(p.category))
    return ["all", ...Array.from(set).sort((a, b) => a.localeCompare(b))]
  }, [products])

  // Filtering
  const filtered = React.useMemo(() => {
    let list = products
    const q = debouncedSearch.trim().toLowerCase()
    if (q) {
      list = list.filter((p) => p.name.toLowerCase().includes(q))
    }
    if (category !== "all") {
      list = list.filter((p) => p.category === category)
    }

    // Sorting
    const byName = (a: Product, b: Product) => a.name.localeCompare(b.name)
    const byPrice = (a: Product, b: Product) => a.price - b.price
    const byRating = (a: Product, b: Product) => (b.rating ?? 0) - (a.rating ?? 0)
    const byRelevance = (a: Product, b: Product) => {
      if (!q) return 0
      const ai = a.name.toLowerCase().indexOf(q)
      const bi = b.name.toLowerCase().indexOf(q)
      const ascore = (ai === -1 ? 999 : ai) + Math.abs(a.name.length - q.length) * 0.01
      const bscore = (bi === -1 ? 999 : bi) + Math.abs(b.name.length - q.length) * 0.01
      return ascore - bscore
    }

    const sorted = [...list]
    switch (sort) {
      case "name-asc":
        sorted.sort(byName)
        break
      case "name-desc":
        sorted.sort((a, b) => byName(b, a))
        break
      case "price-asc":
        sorted.sort(byPrice)
        break
      case "price-desc":
        sorted.sort((a, b) => byPrice(b, a))
        break
      case "rating-desc":
        sorted.sort(byRating)
        break
      case "relevance":
      default:
        sorted.sort(byRelevance)
        break
    }
    return sorted
  }, [products, debouncedSearch, category, sort])

  // Reset visible when filters change
  React.useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [debouncedSearch, category, sort])

  const visibleProducts = React.useMemo(() => filtered.slice(0, visible), [filtered, visible])
  const hasMore = visible < filtered.length

  // URL sync
  React.useEffect(() => {
    const sp = new URLSearchParams()
    if (search) sp.set("q", search)
    if (category !== "all") sp.set("cat", category)
    if (sort !== "relevance") sp.set("sort", sort)
    if (grid !== 4) sp.set("grid", String(grid))
    if (autoLoad) sp.set("auto", "1")
    const qs = sp.toString()
    router.replace(qs ? `/?${qs}` : "/")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, category, sort, grid, autoLoad])

  // Auto load (infinite scroll) via IntersectionObserver
  const sentinelRef = React.useRef<HTMLDivElement | null>(null)
  React.useEffect(() => {
    if (!autoLoad) return
    if (!hasMore) return
    const el = sentinelRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible((v) => v + PAGE_SIZE)
          }
        })
      },
      { rootMargin: "200px" },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [autoLoad, hasMore])

  function handleOpenProduct(p: Product) {
    setSelected(p)
    setOpen(true)
  }

  function clearAll() {
    setSearch("")
    setCategory("all")
    setSort("relevance")
    setGrid(4)
    setAutoLoad(false)
  }

  const gridClass = grid === 2 ? "lg:grid-cols-2" : grid === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"

  return (
    <div className="space-y-6">
      <ProductToolbar
        search={search}
        onSearch={setSearch}
        category={category}
        categories={categories}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={setSort}
        grid={grid}
        onGridChange={setGrid}
        autoLoad={autoLoad}
        onAutoLoadChange={setAutoLoad}
        count={filtered.length}
        onClear={clearAll}
      />

      {loading ? (
        <ProductGridSkeleton />
      ) : error ? (
        <div className="flex items-center justify-between rounded-md border p-4">
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
          <Button variant="outline" onClick={() => location.reload()}>
            Retry
          </Button>
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No products found"
          description="Try clearing filters or adjusting your search."
          action={<Button onClick={clearAll}>Clear filters</Button>}
        />
      ) : (
        <>
          <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${gridClass}`}>
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} onClick={() => handleOpenProduct(product)} />
            ))}
          </div>

          {/* Load more */}
          {hasMore && !autoLoad && (
            <div className="flex justify-center">
              <Button variant="outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                Load more
              </Button>
            </div>
          )}

          {/* Auto-load sentinel */}
          {autoLoad && hasMore && (
            <div ref={sentinelRef} className="flex items-center justify-center py-6 text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Loading more…
            </div>
          )}
        </>
      )}

      {/* Detail dialog */}
      <ProductDetailDialog
        open={open}
        onOpenChange={setOpen}
        product={
          selected ?? {
            id: "0",
            name: "Sample Product",
            category: "misc",
            price: 0,
            imageSrc: "/placeholder.svg?height=800&width=800",
            imageAlt: "Sample product",
            description: "Product details",
            rating: 4.2,
            reviewsCount: 12,
            isNew: true,
            discountPercent: 0,
            stock: 5,
          }
        }
        footer={
          <Link
            href={selected ? `/products/${selected.id}` : "#"}
            className="text-sm font-medium underline underline-offset-4"
          >
            Open full details page
          </Link>
        }
      />
    </div>
  )
}
