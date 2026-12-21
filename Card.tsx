import type { Product } from '../types'
import Button from './Button'

interface CardProps {
  product: Product
  onAdd?: (id: number) => void
  buttonText?: string
  disabled?: boolean
}

export default function Card({ product, onAdd, buttonText = 'Записаться', disabled = false }: CardProps) {
  return (
    <article className="overflow-hidden rounded-md border border-line bg-white transition-colors hover:border-pool">
      <img src={product.image} alt={product.title} className="h-44 w-full object-cover" />
      <div className="p-4">
        <p className="text-sm text-pool">{product.category}</p>
        <h3 className="mt-1 text-lg font-bold">{product.title}</h3>
        <p className="mt-1 font-medium">{product.price} сом за занятие</p>
        {onAdd && (
          disabled ? (
            <p className="mt-3 font-medium text-pool">Вы записаны</p>
          ) : (
            <Button onClick={() => onAdd(product.id)} className="mt-3">
              {buttonText}
            </Button>
          )
        )}
      </div>
    </article>
  )
}
