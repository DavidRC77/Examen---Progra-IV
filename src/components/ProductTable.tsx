'use client'

import { Producto } from '@/models/types'

interface ProductTableProps {
  productos: Producto[]
  onEdit: (producto: Producto) => void
  onDelete: (id: number) => void
}

export default function ProductTable({ productos, onEdit, onDelete }: ProductTableProps) {
  const handleDelete = (id: number, nombre: string) => {
    if (confirm(`¿Estás seguro de que quieres eliminar "${nombre}"?`)) {
      onDelete(id)
    }
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-gradient-to-b from-white to-gray-50">
      <table className="w-full">
        <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-bold">ID</th>
            <th className="px-6 py-4 text-left text-sm font-bold">Nombre</th>
            <th className="px-6 py-4 text-left text-sm font-bold">Categoría</th>
            <th className="px-6 py-4 text-right text-sm font-bold">P. Compra</th>
            <th className="px-6 py-4 text-right text-sm font-bold">P. Venta</th>
            <th className="px-6 py-4 text-center text-sm font-bold">Stock</th>
            <th className="px-6 py-4 text-right text-sm font-bold">Ganancia Unit.</th>
            <th className="px-6 py-4 text-right text-sm font-bold">Ganancia Total</th>
            <th className="px-6 py-4 text-center text-sm font-bold">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {productos.map((producto, index) => (
            <tr 
              key={producto.id} 
              className={`transition-all duration-200 hover:bg-blue-50 ${
                index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              }`}
            >
              <td className="px-6 py-4 text-sm font-bold text-blue-600">{producto.id}</td>
              <td className="px-6 py-4 text-sm font-medium text-gray-900">{producto.nombre}</td>
              <td className="px-6 py-4 text-sm text-gray-600">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium">{producto.categoria}</span>
              </td>
              <td className="px-6 py-4 text-sm font-medium text-gray-900">${producto.precio_compra.toFixed(2)}</td>
              <td className="px-6 py-4 text-sm font-bold text-green-600">${producto.precio_venta.toFixed(2)}</td>
              <td className="px-6 py-4 text-sm text-center">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                  producto.stock > 10 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-orange-100 text-orange-800'
                }`}>
                  {producto.stock}
                </span>
              </td>
              <td className="px-6 py-4 text-sm font-bold text-gray-900">
                ${((producto.precio_venta - producto.precio_compra)).toFixed(2)}
              </td>
              <td className="px-6 py-4 text-sm font-bold text-blue-600">
                ${((producto.precio_venta - producto.precio_compra) * producto.stock).toFixed(2)}
              </td>
              <td className="px-6 py-4 text-sm text-center">
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => onEdit(producto)}
                    className="px-3 py-1 text-xs font-bold text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors shadow-sm hover:shadow-md"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(producto.id, producto.nombre)}
                    className="px-3 py-1 text-xs font-bold text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors shadow-sm hover:shadow-md"
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
