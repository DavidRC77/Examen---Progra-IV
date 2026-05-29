import { NextRequest, NextResponse } from 'next/server'
import { obtenerProductos, guardarProductos, calcularPrecioVenta, obtenerProximoId, actualizarProducto, eliminarProducto } from '@/models/productoModel'
import { Producto } from '@/models/types'

export async function GET() {
  try {
    const productos = await obtenerProductos()
    return NextResponse.json(productos)
  } catch (error) {
    return NextResponse.json({ error: 'Error obteniendo productos' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nombre, categoria, precio_compra, stock } = body

    if (!nombre || !categoria || precio_compra === undefined || stock === undefined) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      )
    }

    const productos = await obtenerProductos()
    const precio_venta = calcularPrecioVenta(precio_compra)
    
    const nuevoProducto: Producto = {
      id: obtenerProximoId(productos),
      nombre,
      categoria,
      precio_compra,
      precio_venta,
      stock: parseInt(stock)
    }

    productos.push(nuevoProducto)
    await guardarProductos(productos)

    return NextResponse.json(nuevoProducto, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Error creando producto' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, nombre, categoria, precio_compra, stock } = body

    if (!id || !nombre || !categoria || precio_compra === undefined || stock === undefined) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      )
    }

    const precio_venta = calcularPrecioVenta(precio_compra)
    const productoActualizado: Producto = {
      id,
      nombre,
      categoria,
      precio_compra,
      precio_venta,
      stock: parseInt(stock)
    }

    await actualizarProducto(id, productoActualizado)
    return NextResponse.json(productoActualizado, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Error actualizando producto' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'ID requerido' },
        { status: 400 }
      )
    }

    await eliminarProducto(parseInt(id))
    return NextResponse.json({ mensaje: 'Producto eliminado' }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Error eliminando producto' }, { status: 500 })
  }
}
