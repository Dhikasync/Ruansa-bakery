export type Category = 'bread' | 'pastry' | 'cake' | 'drink'

export const CATEGORY_LABELS: Record<Category, string> = {
  bread: 'Roti',
  pastry: 'Pastry',
  cake: 'Kue',
  drink: 'Minuman',
}

export type Product = {
  id: string
  slug: string
  name: string
  description: string
  details?: string
  price: number
  category: Category
  image: string
  imageAlt: string
  featured?: boolean
  available?: boolean
}

export type CartItem = {
  productId: string
  quantity: number
}

export type OrderDetails = {
  customerName?: string
  note?: string
}
