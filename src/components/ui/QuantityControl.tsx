type QuantityControlProps = {
  value: number
  onChange: (next: number) => void
  label: string
}

function QuantityControl({ value, onChange, label }: QuantityControlProps) {
  return (
    <div className="inline-flex items-center rounded-lg border border-border-strong bg-white">
      <button
        type="button"
        aria-label={`Kurangi jumlah ${label}`}
        onClick={() => onChange(value - 1)}
        className="flex h-11 w-11 items-center justify-center rounded-l-lg text-lg text-dark transition-colors duration-150 hover:bg-beige"
      >
        −
      </button>
      <span aria-live="polite" className="w-8 text-center text-sm font-semibold text-dark">
        {value}
      </span>
      <button
        type="button"
        aria-label={`Tambah jumlah ${label}`}
        disabled={value >= 99}
        onClick={() => onChange(value + 1)}
        className="flex h-11 w-11 items-center justify-center rounded-r-lg text-lg text-dark transition-colors duration-150 hover:bg-beige disabled:cursor-not-allowed disabled:opacity-50"
      >
        +
      </button>
    </div>
  )
}

export default QuantityControl
