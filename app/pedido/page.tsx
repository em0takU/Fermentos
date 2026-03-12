'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ShoppingBag, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'
import { CartDrawer } from '@/components/cart-drawer'
import { useCart } from '@/components/cart-provider'
import { PRODUCTS, CATEGORIES, formatPrice } from '@/lib/products'
import { cn } from '@/lib/utils'

export default function PedidoPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const { totalItems, totalPrice, setIsCartOpen } = useCart()

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory)

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
        {/* Decorative top border */}
        <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
        
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" asChild className="rounded-full">
                <Link href="/">
                  <ArrowLeft className="h-5 w-5" />
                </Link>
              </Button>
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-lg font-serif font-bold text-foreground">Hacer Pedido</h1>
                  <p className="text-xs text-muted-foreground">Selecciona tus productos favoritos</p>
                </div>
              </Link>
            </div>
            <Button
              variant="outline"
              className="relative gap-2 rounded-full"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Ver Carrito</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8 sticky top-[85px] bg-background/95 backdrop-blur-md py-4 -mx-6 px-6 z-30">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "bg-card text-foreground hover:bg-primary/10 border border-border"
              )}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-32">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Fixed bottom bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-40 shadow-lg">
          <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">{totalItems} productos</p>
              <p className="text-lg font-bold text-foreground">{formatPrice(totalPrice)}</p>
            </div>
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/checkout">Ir al Checkout</Link>
            </Button>
          </div>
        </div>
      )}

      <CartDrawer />
    </main>
  )
}
