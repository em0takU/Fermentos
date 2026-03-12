'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ShoppingBag, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/components/cart-provider'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { totalItems, setIsCartOpen } = useCart()

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Papel picado decorative top border */}
      <div className="h-2 bg-gradient-to-r from-primary via-accent to-primary" />
      
      <nav className="bg-background/95 backdrop-blur-md border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex lg:flex-1">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <span className="text-xl font-serif font-bold text-foreground">La Milpa</span>
                <span className="block text-xs text-muted-foreground -mt-0.5">Fermentos Artesanales</span>
              </div>
            </Link>
          </div>
          
          <div className="flex lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Abrir menu</span>
              <Menu className="h-6 w-6" />
            </Button>
          </div>
          
          <div className="hidden lg:flex lg:gap-x-8">
            <Link href="#productos" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Productos
            </Link>
            <Link href="#combos" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Combos
            </Link>
            <Link href="#proceso" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Nuestro Proceso
            </Link>
            <Link href="#nosotros" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Nosotros
            </Link>
            <Link href="#contacto" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Contacto
            </Link>
          </div>
          
          <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
            <Button asChild className="rounded-full">
              <Link href="/pedido">Hacer Pedido</Link>
            </Button>
          </div>
        </div>
      </nav>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-card p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-xl font-serif font-bold text-foreground">La Milpa</span>
              </Link>
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                <X className="h-6 w-6" />
              </Button>
            </div>
            <div className="mt-8 flex flex-col gap-4">
              <Link 
                href="#productos" 
                className="text-lg font-medium text-foreground hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Productos
              </Link>
              <Link 
                href="#combos" 
                className="text-lg font-medium text-foreground hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Combos
              </Link>
              <Link 
                href="#proceso" 
                className="text-lg font-medium text-foreground hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Nuestro Proceso
              </Link>
              <Link 
                href="#nosotros" 
                className="text-lg font-medium text-foreground hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Nosotros
              </Link>
              <Link 
                href="#contacto" 
                className="text-lg font-medium text-foreground hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contacto
              </Link>
              <div className="mt-4 pt-4 border-t border-border flex flex-col gap-4">
                <Button
                  variant="outline"
                  className="w-full justify-between rounded-full"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setIsCartOpen(true)
                  }}
                >
                  <span>Ver Carrito</span>
                  {totalItems > 0 && (
                    <span className="h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </Button>
                <Button asChild className="w-full rounded-full">
                  <Link href="/pedido" onClick={() => setMobileMenuOpen(false)}>Hacer Pedido</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
