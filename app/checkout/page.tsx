'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ShoppingBag, CheckCircle, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/components/cart-provider'
import { formatPrice } from '@/lib/products'

export default function CheckoutPage() {

  const { items, totalPrice, totalItems, clearCart } = useCart()
  const [showSuccess, setShowSuccess] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Cargando...</div>
      </main>
    )
  }

  if (showSuccess) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center max-w-md">

          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-500" />
          </div>

          <h1 className="text-2xl font-serif font-bold text-foreground mb-2">
            Pedido Confirmado
          </h1>

          <p className="text-muted-foreground mb-8">
            Gracias por tu pedido. Tus fermentos artesanales están siendo preparados
            con amor y llegarán pronto a tu puerta.
          </p>

          <Button asChild className="rounded-full">
            <Link href="/">Volver al Inicio</Link>
          </Button>

        </div>
      </main>
    )
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-6">

        <div className="text-center max-w-md">

          <ShoppingBag className="h-16 w-16 text-muted-foreground/30 mx-auto mb-6" />

          <h1 className="text-2xl font-serif font-bold text-foreground mb-2">
            Tu carrito está vacío
          </h1>

          <p className="text-muted-foreground mb-8">
            Agrega algunos productos deliciosos para continuar con tu pedido.
          </p>

          <Button asChild className="rounded-full">
            <Link href="/pedido">Ver Productos</Link>
          </Button>

        </div>

      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">

      {/* Header */}
      <header className="bg-card border-b border-border">

        <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />

        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">

          <div className="flex items-center gap-4">

            <Button variant="ghost" size="icon" asChild className="rounded-full">
              <Link href="/pedido">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>

            <Link href="/" className="flex items-center gap-2">

              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Leaf className="w-4 h-4 text-primary-foreground" />
              </div>

              <div>
                <h1 className="text-lg font-serif font-bold text-foreground">
                  Checkout
                </h1>
                <p className="text-xs text-muted-foreground">
                  Completa tu pedido
                </p>
              </div>

            </Link>

          </div>

        </div>

      </header>

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Resumen del pedido */}
          <div className="lg:col-span-1 order-2 lg:order-1">

            <div className="bg-card rounded-2xl border border-border p-6 sticky top-8">

              <h2 className="text-lg font-semibold text-foreground mb-4">
                Resumen del Pedido
              </h2>

              <ul className="space-y-4 mb-6">

                {items.map((item) => (

                  <li key={item.product.id} className="flex gap-3">

                    <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">

                      <p className="text-sm font-medium text-foreground truncate">
                        {item.product.name}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {item.quantity} x {formatPrice(item.product.priceInCents)}
                      </p>

                      <p className="text-sm font-medium text-primary mt-1">
                        {formatPrice(item.product.priceInCents * item.quantity)}
                      </p>

                    </div>

                  </li>

                ))}

              </ul>

              <div className="border-t border-border pt-4 space-y-2">

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Subtotal ({totalItems} productos)
                  </span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Envío</span>
                  <span>{totalPrice >= 50000 ? 'Gratis' : formatPrice(5000)}</span>
                </div>

                <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                  <span>Total</span>
                  <span className="text-primary">
                    {formatPrice(totalPrice >= 50000 ? totalPrice : totalPrice + 5000)}
                  </span>
                </div>

              </div>

              {totalPrice < 50000 && (
                <p className="text-xs text-muted-foreground mt-4 p-3 bg-secondary rounded-lg">
                  Agrega {formatPrice(50000 - totalPrice)} más para obtener envío gratis
                </p>
              )}

            </div>

          </div>

          {/* Información de pago */}
          <div className="lg:col-span-2 order-1 lg:order-2">

            <div className="bg-card rounded-2xl border border-border p-6">

              <h2 className="text-lg font-semibold text-foreground mb-6">
                Información de Pago
              </h2>

              <div className="space-y-4">

                <div className="border border-border p-4 rounded-xl flex items-center gap-3">
                  💳 Tarjeta
                  <span className="text-sm text-muted-foreground">Visa</span>
                  <span className="text-sm text-muted-foreground">Mastercard</span>
                </div>

                <div className="border border-border p-4 rounded-xl flex items-center gap-3">
                  💰 PayPal
                </div>

                <div className="border border-border p-4 rounded-xl flex items-center gap-3">
                  🏦 Transferencia bancaria
                </div>

              </div>

              <p className="text-sm text-muted-foreground mt-6">
                Para completar tu pago contáctanos por WhatsApp:
                <br />
                <strong>+52 55 1234 5678</strong>
              </p>

            </div>

          </div>

        </div>

      </div>

    </main>
  )
}