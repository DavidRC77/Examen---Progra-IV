'use client'

import { Producto } from '@/models/types'
import { useState, useEffect } from 'react'

interface EditModalProps {
  producto: Producto | null
  isOpen: boolean
  onClose: () => void
  onSave: (producto: Producto) => void
}

export default function EditModal({ producto, isOpen, onClose, onSave }: EditModalProps) {
  const [nombre, setNombre] = useState('')
  const [categoria, setCategoria] = useState('')
  const [precio_compra, setPrecioCompra] = useState('')
  const [stock, setStock] = useState('')

  useEffect(() => {
    if (producto) {
      setNombre(producto.nombre)
      setCategoria(producto.categoria)
      setPrecioCompra(producto.precio_compra.toString())
      setStock(producto.stock.toString())
    }
  }, [producto])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!producto) return

    const precio_venta = Math.round(parseFloat(precio_compra) * 1.35 * 100) / 100

    onSave({
      ...producto,
      nombre,
      categoria,
      precio_compra: parseFloat(precio_compra),
      precio_venta,
      stock: parseInt(stock)
    })

    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-8 border border-gray-200 animate-slide-down">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Editar Producto</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Nombre</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Categoría</label>
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
            >
              <option value="Computadoras">Computadoras</option>
              <option value="Monitores">Monitores</option>
              <option value="Periféricos">Periféricos</option>
              <option value="Audio">Audio</option>
              <option value="Almacenamiento">Almacenamiento</option>
              <option value="Cámaras">Cámaras</option>
              <option value="Accesorios">Accesorios</option>
              <option value="Componentes">Componentes</option>
              <option value="Otros">Otros</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Precio Compra</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-500 font-bold">$</span>
              <input
                type="number"
                step="0.01"
                value={precio_compra}
                onChange={(e) => setPrecioCompra(e.target.value)}
                required
                className="w-full pl-8 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>
            {precio_compra && (
              <p className="text-xs text-green-600 font-semibold mt-2">Precio venta: ${(parseFloat(precio_compra) * 1.35).toFixed(2)}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Stock</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
            />
          </div>

          <div className="flex gap-3 mt-8 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-gray-200 text-gray-800 rounded-lg font-bold hover:bg-gray-300 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
