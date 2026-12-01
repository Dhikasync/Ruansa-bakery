import type { Product } from '../../types'
import ProductCard from './ProductCard'

type ProductGridProps = {
  products: Product[]
  variant?: 'standard' | 'compact'
  onAdd?: (product: Product) => void
}

function ProductGrid({ products, variant = 'standard', onAdd }: ProductGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-4 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <li data-reveal key={product.id} className="flex">
          <div className="flex w-full">
            <ProductCard product={product} variant={variant} onAdd={onAdd} />
          </div>
        </li>
      ))}
    </ul>
  )
}

export default ProductGrid
