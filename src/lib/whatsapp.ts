import { products } from '../data/products'
import type { CartItem, OrderDetails } from '../types'
import { formatRupiah } from './format'

// PLACEHOLDER: ganti dengan nomor bisnis resmi sebelum dipakai di luar demo.
export const WHATSAPP_NUMBER = '6280000000000'

export function buildWhatsAppUrl(items: CartItem[], details: OrderDetails = {}): string {
  if (items.length === 0) return ''

  const productById = new Map(products.map((product) => [product.id, product]))
  const lines: string[] = []
  let subtotal = 0

  items.forEach((item, index) => {
    const product = productById.get(item.productId)
    if (!product) return
    const lineTotal = product.price * item.quantity
    subtotal += lineTotal
    lines.push(`${index + 1}. ${product.name} x${item.quantity} - ${formatRupiah(lineTotal)}`)
  })

  if (lines.length === 0) return ''

  const parts = [
    'Halo Ruansa, saya ingin memesan:',
    '',
    ...lines,
    '',
    `Subtotal: ${formatRupiah(subtotal)} (belum termasuk ongkir)`,
  ]

  if (details.customerName) parts.push('', `Nama: ${details.customerName}`)
  if (details.note) parts.push('', `Catatan: ${details.note}`)

  parts.push('', 'Pesan ini dibuat dari website demo Ruansa.')

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(parts.join('\n'))}`
}
