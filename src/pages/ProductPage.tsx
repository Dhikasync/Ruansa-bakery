import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductGrid from '../components/products/ProductGrid'
import Button from '../components/ui/Button'
import QuantityControl from '../components/ui/QuantityControl'
import { useCart } from '../context/cartStore'
import { formatRupiah } from '../lib/format'
import { usePageMeta } from '../lib/pageMeta'
import { products } from '../data/products'
import { CATEGORY_LABELS } from '../types'

function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()
  const product = products.find((item) => item.slug === slug)

  usePageMeta(
    product ? `${product.name} — Ruansa` : 'Produk tidak ditemukan — Ruansa',
    product ? product.description : 'Produk yang kamu cari tidak tersedia.',
  )

  if (!product) {
    return (
      <section data-reveal className="flex min-h-[50vh] flex-col justify-center gap-4">
        <h1 className="font-display text-3xl text-dark md:text-4xl">Produk tidak ditemukan</h1>
        <p className="text-muted">Maaf, produk ini tidak ada di menu kami.</p>
        <Link to="/menu" className="inline-flex min-h-11 w-fit items-center text-brown hover:underline">
          Kembali ke menu
        </Link>
      </section>
    )
  }

  const available = product.available !== false
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4)

  return (
    <div className="flex flex-col gap-12">
      <section data-reveal className="grid gap-8 md:grid-cols-2">
        <img
          src={product.image}
          alt={product.imageAlt}
          width={400}
          height={500}
          className="aspect-[4/5] w-full rounded-2xl object-cover"
        />

        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold text-brown">{CATEGORY_LABELS[product.category]}</p>
          <h1 className="font-display text-3xl text-dark md:text-4xl">{product.name}</h1>
          {!available && (
            <p className="w-fit rounded-lg bg-error-bg px-2 py-1 text-sm font-semibold text-error">Habis</p>
          )}
          <p className="text-2xl font-semibold text-brown">{formatRupiah(product.price)}</p>
          <p className="text-base text-muted">{product.description}</p>
          {product.details && <p className="text-sm text-muted">{product.details}</p>}
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <QuantityControl value={quantity} label={product.name} onChange={setQuantity} />
            <Button
              disabled={!available}
              onClick={() => addItem(product.id, quantity)}
              className="px-6"
            >
              Tambah ke keranjang
            </Button>
          </div>
          <Link to="/menu" className="inline-flex min-h-11 w-fit items-center text-sm font-semibold text-brown hover:underline">
            Kembali ke menu
          </Link>
        </div>
      </section>

      {related.length > 0 && (
        <section data-reveal aria-labelledby="related-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="related-heading" className="font-display text-2xl text-dark md:text-3xl">
              Produk serupa
            </h2>
            <Link
              to={`/menu?kategori=${product.category}`}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-brown hover:underline"
            >
              Lihat kategori
            </Link>
          </div>
          <div className="mt-6">
            <ProductGrid products={related} onAdd={(item) => addItem(item.id)} />
          </div>
        </section>
      )}
    </div>
  )
}

export default ProductPage
