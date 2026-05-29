'use client'

import { Producto } from '@/models/types'
import ProductCard from './ProductCard'

interface ProductGridProps {
  productos: Producto[]
  onEdit: (producto: Producto) => void
  onDelete: (id: number) => void
}

export default function ProductGrid({ productos, onEdit, onDelete }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {productos.map((producto) => (
        <ProductCard 
          key={producto.id} 
          producto={producto}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
