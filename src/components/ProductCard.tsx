'use client'

import { Producto } from '@/models/types'

interface ProductCardProps {
  producto: Producto
  onEdit: (producto: Producto) => void
  onDelete: (id: number) => void
}

export default function ProductCard({ producto, onEdit, onDelete }: ProductCardProps) {
  const ganancia = producto.precio_venta - producto.precio_compra
  const margenPorcentaje = ((ganancia / producto.precio_compra) * 100).toFixed(1)

  const handleDelete = () => {
    if (confirm(`¿Estás seguro de que quieres eliminar "${producto.nombre}"?`)) {
      onDelete(producto.id)
    }
  }

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 p-6 hover:border-blue-300 hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 hover:text-blue-600 transition">{producto.nombre}</h3>
          <span className="text-xs text-gray-500 uppercase mt-2 inline-block bg-gray-100 px-2 py-1 rounded">{producto.categoria}</span>
        </div>
        <span className="bg-blue-100 text-blue-700 text-sm font-bold px-3 py-1 rounded-full">ID: {producto.id}</span>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100 mb-4">
        <p className="text-xs text-blue-600 font-bold uppercase mb-1">Precio Compra</p>
        <p className="text-2xl font-bold text-blue-900">${producto.precio_compra.toFixed(2)}</p>
      </div>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-100 mb-4">
        <p className="text-xs text-green-600 font-bold uppercase mb-1">Precio Venta</p>
        <p className="text-2xl font-bold text-green-900">${producto.precio_venta.toFixed(2)}</p>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-lg border border-orange-100 mb-4">
        <p className="text-xs text-orange-600 font-bold uppercase mb-1">Ganancia Unitaria</p>
        <p className="text-lg font-bold text-orange-900">${ganancia.toFixed(2)} <span className="text-sm font-semibold">(+{margenPorcentaje}%)</span></p>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 mb-4">
        <div>
          <p className="text-xs text-gray-600 font-bold uppercase">Stock</p>
          <p className={`text-2xl font-bold ${producto.stock > 10 ? 'text-green-600' : 'text-orange-600'}`}>
            {producto.stock}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-600 font-bold uppercase">Ganancia Total</p>
          <p className="text-2xl font-bold text-blue-600">${(ganancia * producto.stock).toFixed(2)}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(producto)}
          className="flex-1 px-3 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-bold rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-sm hover:shadow-md"
        >
          Editar
        </button>
        <button
          onClick={handleDelete}
          className="flex-1 px-3 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-bold rounded-lg hover:from-red-600 hover:to-red-700 transition-all shadow-sm hover:shadow-md"
        >
          Eliminar
        </button>
      </div>
    </div>
  )
}
