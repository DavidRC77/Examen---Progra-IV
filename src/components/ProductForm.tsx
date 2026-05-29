'use client'

import { useState } from 'react'

interface ProductFormProps {
  onProductAdded: () => void
}

export default function ProductForm({ onProductAdded }: ProductFormProps) {
  const [nombre, setNombre] = useState('')
  const [categoria, setCategoria] = useState('')
  const [precio_compra, setPrecioCompra] = useState('')
  const [stock, setStock] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const response = await fetch('/api/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          categoria,
          precio_compra: parseFloat(precio_compra),
          stock: parseInt(stock)
        })
      })

      if (!response.ok) {
        throw new Error('Error al crear producto')
      }

      const nuevoProducto = await response.json()
      setSuccess(`✓ "${nuevoProducto.nombre}" creado exitosamente`)
      
      setNombre('')
      setCategoria('')
      setPrecioCompra('')
      setStock('')
      
      setTimeout(() => setSuccess(''), 4000)
      onProductAdded()
    } catch (err) {
      setError('Error al crear el producto. Verifica los datos e intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Agregar Nuevo Producto</h2>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm font-medium">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm font-medium flex items-center gap-2">
          <span className="text-lg">✓</span> {success}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Nombre del Producto *</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-base"
            placeholder="Ej: Laptop Dell XPS 15"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Categoría *</label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            required
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-base"
          >
            <option value="">Selecciona una categoría</option>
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
          <label className="block text-sm font-bold text-gray-700 mb-2">Precio de Compra *</label>
          <div className="relative">
            <span className="absolute left-3 top-3 text-gray-500 font-bold">$</span>
            <input
              type="number"
              step="0.01"
              min="0"
              value={precio_compra}
              onChange={(e) => setPrecioCompra(e.target.value)}
              required
              className="w-full pl-8 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-base"
              placeholder="0.00"
            />
          </div>
          {precio_compra && (
            <p className="text-sm text-green-600 font-semibold mt-2">
              💰 Precio venta: ${(parseFloat(precio_compra) * 1.35).toFixed(2)} (+35%)
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Stock Inicial *</label>
          <input
            type="number"
            min="1"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-base"
            placeholder="1"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
      >
        {loading ? 'Creando producto...' : '➕ Crear Producto'}
      </button>
    </form>
  )
}
