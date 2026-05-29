import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Calculadora de Ganancias',
  description: 'Aplicación para calcular y gestionar ganancias de productos con CRUD completo',
  keywords: 'ganancias, productos, calculadora, ventas, crud',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  )
}
