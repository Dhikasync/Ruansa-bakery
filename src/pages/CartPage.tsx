import { usePageMeta } from '../lib/pageMeta'

function CartPage() {
  usePageMeta('Keranjang — Ruansa', 'Periksa produk yang sudah kamu pilih.')

  return (
    <section>
      <h1 className="font-display text-3xl text-dark md:text-4xl">Keranjang</h1>
      <p className="mt-2 text-muted">Isi keranjang akan ditampilkan di sini.</p>
    </section>
  )
}

export default CartPage
