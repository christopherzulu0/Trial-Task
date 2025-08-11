export type Product = {
  id: string
  name: string
  category: string
  price: number
  imageSrc: string
  imageAlt: string
  description: string
  rating?: number
  reviewsCount?: number
  isNew?: boolean
  discountPercent?: number
  stock?: number
}
