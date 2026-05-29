'use client'

import { useState, useEffect } from 'react'
import { Producto } from '@/models/types'
import ProductTable from '@/components/ProductTable'
import ProductGrid from '@/components/ProductGrid'
import ProductForm from '@/components/ProductForm'
import EditModal from '@/components/EditModal'

export default function Home() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table')
  const [loading, setLoading] = useState(true)
  const [editingProducto, setEditingProducto] = useState<Producto | null>(null)
  const [showEditModal, setShowEditModal] = useState(false)

  const cargarProductos = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/productos')
      if (response.ok) {
        const data = await response.json()
        setProductos(data)
      }
    } catch (error) {
      console.error('Error cargando productos:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarProductos()
  }, [])

  const handleEdit = (producto: Producto) => {
    setEditingProducto(producto)
    setShowEditModal(true)
  }

  const handleSaveEdit = async (productoActualizado: Producto) => {
    try {
      const response = await fetch('/api/productos', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productoActualizado)
      })

      if (response.ok) {
        cargarProductos()
        setShowEditModal(false)
      }
    } catch (error) {
      console.error('Error actualizando producto:', error)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/productos?id=${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        cargarProductos()
      }
    } catch (error) {
      console.error('Error eliminando producto:', error)
    }
  }

  const totalProductos = productos.length
  const totalStock = productos.reduce((sum, p) => sum + p.stock, 0)
  const ingresoTotal = productos.reduce((sum, p) => sum + (p.precio_venta * p.stock), 0)
  const gananciaTotal = productos.reduce((sum, p) => sum + ((p.precio_venta - p.precio_compra) * p.stock), 0)

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Barra de navegación */}
      <nav className="bg-white shadow-md sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Gestor de Inventario</h1>
              <p className="text-sm text-gray-500 mt-1">Maximiza tus ganancias con inteligencia</p>
            </div>
            <div className="text-right bg-gradient-to-br from-green-50 to-emerald-50 px-6 py-4 rounded-xl border border-green-100">
              <p className="text-4xl font-bold text-green-600">${gananciaTotal.toFixed(2)}</p>
              <p className="text-sm text-gray-600 font-medium">Ganancia Total</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tarjetas de estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300 hover:shadow-2xl animate-fade-in">
            <p className="text-blue-100 text-sm font-semibold mb-2">TOTAL PRODUCTOS</p>
            <p className="text-4xl font-bold">{totalProductos}</p>
            <p className="text-blue-100 text-xs mt-3">Productos en catálogo</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300 hover:shadow-2xl animate-fade-in">
            <p className="text-green-100 text-sm font-semibold mb-2">STOCK TOTAL</p>
            <p className="text-4xl font-bold">{totalStock}</p>
            <p className="text-green-100 text-xs mt-3">Unidades disponibles</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300 hover:shadow-2xl animate-fade-in">
            <p className="text-purple-100 text-sm font-semibold mb-2">INGRESO TOTAL</p>
            <p className="text-4xl font-bold">${ingresoTotal.toFixed(0)}</p>
            <p className="text-purple-100 text-xs mt-3">Valor de inventario</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300 hover:shadow-2xl animate-fade-in">
            <p className="text-orange-100 text-sm font-semibold mb-2">GANANCIA NETA</p>
            <p className="text-4xl font-bold">${gananciaTotal.toFixed(0)}</p>
            <p className="text-orange-100 text-xs mt-3">Ganancias brutas</p>
          </div>
        </div>

        {/* Formulario */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12 border border-gray-100 animate-fade-in">
          <ProductForm onProductAdded={cargarProductos} />
        </div>

        {/* Sección de catálogo */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 animate-fade-in">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Catálogo de Productos</h2>
              <p className="text-gray-600 mt-2">{totalProductos} productos disponibles</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('table')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  viewMode === 'table'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Tabla
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Grid
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block">
                <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              </div>
              <p className="text-gray-600 mt-4 font-medium">Cargando productos...</p>
            </div>
          ) : productos.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg font-medium">No hay productos aún</p>
              <p className="text-gray-500 mt-2">Crea tu primer producto usando el formulario arriba</p>
            </div>
          ) : (
            <>
              {viewMode === 'table' ? (
                <ProductTable
                  productos={productos}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ) : (
                <ProductGrid
                  productos={productos}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              )}
            </>
          )}
        </div>
      </div>

      <EditModal
        producto={editingProducto}
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSave={handleSaveEdit}
      />
    </main>
  )
}
