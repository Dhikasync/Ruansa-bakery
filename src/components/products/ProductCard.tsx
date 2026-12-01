import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatRupiah } from '../../lib/format'
import type { Product } from '../../types'
import Button from '../ui/Button'

type ProductCardProps = {
  product: Product
  variant?: 'standard' | 'compact'
  onAdd?: (product: Product) => void
}

function ProductCard({ product, variant = 'standard', onAdd }: ProductCardProps) {
  const available = product.available !== false
  const compact = variant === 'compact'

  const image = (
    <img
      src={product.image}
      alt={product.imageAlt}
      width={400}
      height={500}
      loading="lazy"
      className="aspect-[4/5] w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  )

  return (
    <article className="flex h-full flex-col gap-3 rounded-2xl bg-white p-3 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <Link to={`/menu/${product.slug}`} className="group block overflow-hidden rounded-xl">
        {image}
      </Link>

      <h3 className={`text-base font-semibold text-dark ${compact ? 'line-clamp-2' : ''}`}>
        {product.name}
      </h3>

      {!compact && (
        <p className="line-clamp-1 text-sm text-muted">{product.description}</p>
      )}

      {!available && (
        <p className="w-fit rounded-lg bg-error-bg px-2 py-1 text-xs font-semibold text-error">
          Habis
        </p>
      )}

      <div className="mt-auto flex items-center justify-between gap-2 pt-1">
        <span className="text-base font-semibold text-brown">{formatRupiah(product.price)}</span>

        {compact ? (
          <Button
            aria-label={`Tambah ${product.name} ke keranjang`}
            disabled={!available}
            onClick={() => onAdd?.(product)}
            className="h-11 w-11 px-0"
          >
            <Plus size={20} aria-hidden="true" />
          </Button>
        ) : (
          <Button disabled={!available} onClick={() => onAdd?.(product)}>
            Tambah ke keranjang
          </Button>
        )}
      </div>
    </article>
  )
}

export default ProductCard
