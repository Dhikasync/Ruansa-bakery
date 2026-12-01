import { useState } from 'react'
import { Link } from 'react-router-dom'
import QuantityControl from '../components/ui/QuantityControl'
import Button from '../components/ui/Button'
import { useCart } from '../context/cartStore'
import { products } from '../data/products'
import { formatRupiah } from '../lib/format'
import { usePageMeta } from '../lib/pageMeta'
import { buildWhatsAppUrl } from '../lib/whatsapp'
import type { OrderDetails } from '../types'

type PendingRemove = {
  productId: string
  name: string
}

function CartPage() {
  usePageMeta('Keranjang — Ruansa', 'Periksa produk yang sudah kamu pilih.')

  const { items, removeItem, setQuantity, clearCart, count, subtotal } = useCart()
  const [details, setDetails] = useState<OrderDetails>({})
  const [orderPrepared, setOrderPrepared] = useState(false)
  const [pendingRemove, setPendingRemove] = useState<PendingRemove | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)
  const productById = new Map(products.map((product) => [product.id, product]))

  const handleQuantity = (productId: string, name: string, next: number) => {
    if (next < 1) {
      setPendingRemove({ productId, name })
      return
    }
    setQuantity(productId, next)
  }

  const handleOrder = () => {
    if (items.length === 0) return
    const url = buildWhatsAppUrl(items, details)
    if (!url) return
    window.open(url, '_blank', 'noopener,noreferrer')
    setOrderPrepared(true)
  }

  return (
    <section data-reveal className="flex flex-col gap-6">
      <h1 className="font-display text-3xl text-dark md:text-4xl">Keranjang</h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-start gap-4 rounded-2xl bg-white p-6">
          <p className="text-muted">Keranjangmu masih kosong.</p>
          <Link to="/menu" className="inline-flex min-h-11 items-center text-sm font-semibold text-brown hover:underline">
            Lihat menu
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex flex-col gap-3">
            {items.map((item) => {
              const product = productById.get(item.productId)
              if (!product) return null
              return (
                <li data-reveal key={item.productId} className="flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    width={80}
                    height={100}
                    loading="lazy"
                    className="h-20 w-16 rounded-lg object-cover"
                  />
                  <div className="min-w-40 flex-1">
                    <p className="font-semibold text-dark">{product.name}</p>
                    <p className="text-sm text-muted">{formatRupiah(product.price)}</p>
                  </div>
                  <QuantityControl
                    value={item.quantity}
                    label={product.name}
                    onChange={(next) => handleQuantity(item.productId, product.name, next)}
                  />
                  <p className="w-24 text-right font-semibold text-brown">
                    {formatRupiah(product.price * item.quantity)}
                  </p>
                  <Button variant="text" onClick={() => setPendingRemove({ productId: item.productId, name: product.name })}>
                    Hapus
                  </Button>
                </li>
              )
            })}
          </ul>

          {pendingRemove && (
            <div
              role="group"
              aria-label="Konfirmasi hapus produk"
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-warning-bg p-4"
            >
              <p className="text-sm text-dark">
                Hapus <strong className="font-semibold">{pendingRemove.name}</strong> dari keranjang?
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => {
                    removeItem(pendingRemove.productId)
                    setPendingRemove(null)
                  }}
                >
                  Ya, hapus
                </Button>
                <Button variant="text" onClick={() => setPendingRemove(null)}>
                  Batal
                </Button>
              </div>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-4 rounded-2xl bg-white p-6">
              <h2 className="text-lg font-semibold text-dark">Detail pesanan</h2>
              <div className="flex flex-col gap-1">
                <label htmlFor="customer-name" className="text-sm font-medium text-dark">
                  Nama (opsional)
                </label>
                <input
                  id="customer-name"
                  type="text"
                  value={details.customerName ?? ''}
                  onChange={(event) => setDetails({ ...details, customerName: event.target.value })}
                  className="min-h-11 w-full rounded-lg border border-border-strong px-3 text-base"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="order-note" className="text-sm font-medium text-dark">
                  Catatan (opsional)
                </label>
                <textarea
                  id="order-note"
                  rows={3}
                  value={details.note ?? ''}
                  onChange={(event) => setDetails({ ...details, note: event.target.value })}
                  className="w-full rounded-lg border border-border-strong px-3 py-2 text-base"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl bg-white p-6">
              <h2 className="text-lg font-semibold text-dark">Ringkasan</h2>
              <p className="text-sm text-muted">{count} item</p>
              <p className="text-2xl font-semibold text-brown">{formatRupiah(subtotal)}</p>
              <p className="text-sm text-muted">
                Belum termasuk ongkir. Total akhir dikonfirmasi lewat WhatsApp.
              </p>
              <Button disabled={items.length === 0} onClick={handleOrder}>
                Pesan via WhatsApp
              </Button>
              {orderPrepared && (
                <p className="rounded-xl bg-success-bg px-4 py-3 text-sm text-success" role="status">
                  Pesan siap dikirim. Periksa dan kirim lewat WhatsApp. Pesanan dikonfirmasi
                  setelah penjual membalas.
                </p>
              )}
              <Button variant="text" onClick={() => setConfirmClear(true)}>
                Kosongkan keranjang
              </Button>
              {confirmClear && (
                <div
                  role="group"
                  aria-label="Konfirmasi kosongkan keranjang"
                  className="flex flex-col gap-3 rounded-xl bg-warning-bg p-4"
                >
                  <p className="text-sm text-dark">Kosongkan seluruh keranjang?</p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={() => {
                        clearCart()
                        setConfirmClear(false)
                        setPendingRemove(null)
                      }}
                    >
                      Ya, kosongkan
                    </Button>
                    <Button variant="text" onClick={() => setConfirmClear(false)}>
                      Batal
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  )
}

export default CartPage
