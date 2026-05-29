import fs from 'fs'
import path from 'path'
import { Producto } from './types'

function getDataPath(): string {
  return path.join(process.cwd(), 'src', 'data', 'productos.json')
}

export async function obtenerProductos(): Promise<Producto[]> {
  try {
    const DATA_PATH = getDataPath()
    if (!fs.existsSync(DATA_PATH)) {
      console.warn(`Archivo no encontrado: ${DATA_PATH}`)
      return []
    }
    const data = fs.readFileSync(DATA_PATH, 'utf-8')
    const productos = JSON.parse(data)
    return Array.isArray(productos) ? productos : []
  } catch (error) {
    console.error('Error leyendo productos:', error)
    return []
  }
}

export async function guardarProductos(productos: Producto[]): Promise<void> {
  try {
    const DATA_PATH = getDataPath()
    const dataDir = path.dirname(DATA_PATH)
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }
    fs.writeFileSync(DATA_PATH, JSON.stringify(productos, null, 2), 'utf-8')
  } catch (error) {
    console.error('Error guardando productos:', error)
    throw error
  }
}

export async function obtenerProductoPorId(id: number): Promise<Producto | null> {
  const productos = await obtenerProductos()
  return productos.find(p => p.id === id) || null
}

export function calcularPrecioVenta(preciCompra: number): number {
  return Math.round(preciCompra * 1.35 * 100) / 100
}

export function obtenerProximoId(productos: Producto[]): number {
  return productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1
}

export async function actualizarProducto(id: number, productoActualizado: Producto): Promise<void> {
  try {
    const productos = await obtenerProductos()
    const index = productos.findIndex(p => p.id === id)
    if (index !== -1) {
      productos[index] = productoActualizado
      await guardarProductos(productos)
    }
  } catch (error) {
    console.error('Error actualizando producto:', error)
    throw error
  }
}

export async function eliminarProducto(id: number): Promise<void> {
  try {
    const productos = await obtenerProductos()
    const filtrados = productos.filter(p => p.id !== id)
    await guardarProductos(filtrados)
  } catch (error) {
    console.error('Error eliminando producto:', error)
    throw error
  }
}
