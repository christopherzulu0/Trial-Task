"use client"
import { SearchIcon, Wand2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"

export type SortKey = "relevance" | "price-asc" | "price-desc" | "name-asc" | "name-desc" | "rating-desc"
export type GridCols = 2 | 3 | 4

type Props = {
  search?: string
  onSearch?: (v: string) => void
  category?: string
  categories?: string[]
  onCategoryChange?: (v: string) => void
  sort?: SortKey
  onSortChange?: (v: SortKey) => void
  grid?: GridCols
  onGridChange?: (v: GridCols) => void
  autoLoad?: boolean
  onAutoLoadChange?: (v: boolean) => void
  count?: number
  onClear?: () => void
}

export default function ProductToolbar({
  search = "",
  onSearch = () => {},
  category = "all",
  categories = ["all"],
  onCategoryChange = () => {},
  sort = "relevance",
  onSortChange = () => {},
  grid = 4,
  onGridChange = () => {},
  autoLoad = false,
  onAutoLoadChange = () => {},
  count = 0,
  onClear = () => {},
}: Props) {
  return (
    <div className="sticky top-0 z-10 -mx-4 border-b bg-background/60 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/50 sm:mx-0 sm:rounded-md sm:border">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:items-end">
        <div className="space-y-2">
          <Label htmlFor="search">Search</Label>
          <div className="relative">
            <Input
              id="search"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search by product name"
              className="pl-9"
              aria-label="Search products by name"
            />
            <SearchIcon className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={onCategoryChange}>
              <SelectTrigger id="category" aria-label="Filter by category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c === "all" ? "All categories" : c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sort">Sort</Label>
            <Select value={sort} onValueChange={(v) => onSortChange(v as SortKey)}>
              <SelectTrigger id="sort" aria-label="Sort products">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="rating-desc">Rating</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="name-asc">Name: A–Z</SelectItem>
                <SelectItem value="name-desc">Name: Z–A</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Grid</span>
            <div className="inline-flex rounded-md border p-1">
              <Button
                type="button"
                size="sm"
                variant={grid === 2 ? "default" : "ghost"}
                onClick={() => onGridChange(2)}
                aria-pressed={grid === 2}
              >
                2
              </Button>
              <Button
                type="button"
                size="sm"
                variant={grid === 3 ? "default" : "ghost"}
                onClick={() => onGridChange(3)}
                aria-pressed={grid === 3}
              >
                3
              </Button>
              <Button
                type="button"
                size="sm"
                variant={grid === 4 ? "default" : "ghost"}
                onClick={() => onGridChange(4)}
                aria-pressed={grid === 4}
              >
                4
              </Button>
            </div>

            <div className="ml-3 flex items-center gap-2">
              <Switch id="auto" checked={autoLoad} onCheckedChange={onAutoLoadChange} />
              <Label htmlFor="auto" className="text-xs">
                Auto load
              </Label>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="secondary">
              {count} result{count === 1 ? "" : "s"}
            </Badge>
            <Button size="sm" variant="ghost" onClick={onClear}>
              <Wand2 className="mr-2 h-4 w-4" />
              Clear
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
