'use client'

import Image from 'next/image'
import { Check, Plus, Gift, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { useCart } from '@/components/cart-provider'
import { PRODUCTS, formatPrice } from '@/lib/products'

export function CombosSection() {
  const combos = PRODUCTS.filter(p => p.category === 'combos')
  const { addItem, setIsCartOpen } = useCart()

  const handleAddToCart = (productId: string) => {
    const product = PRODUCTS.find(p => p.id === productId)
    if (product) {
      addItem(product)
      setIsCartOpen(true)
    }
  }

  const comboFeatures: Record<string, string[]> = {
    'combo-iniciacion': [
      'Kombucha de Jamaica (500ml)',
      'Chucrut Morado (400g)',
      'Chiles en Escabeche (500g)',
      'Guia de uso y conservacion',
    ],
    'combo-familiar': [
      'Tepache Tradicional (750ml)',
      'Kombucha de Jamaica (500ml)',
      'Kimchi Mexicano (450g)',
      'Verduras en Escabeche (450g)',
      'Salsa de Habanero (200ml)',
    ],
    'combo-experto': [
      'Miso Artesanal (300g)',
      'Kimchi Mexicano (450g)',
      'Kefir de Agua (500ml)',
      'Vinagre con Madre (500ml)',
      'Salsa Habanero + Verde',
      'Recetario exclusivo',
    ],
  }

  return (
    <section id="combos" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            <Gift className="w-4 h-4" />
            <span>Ahorra con Nuestros Combos</span>
          </div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-bold text-foreground text-balance">
            Paquetes para Cada Gusto
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Descubre nuestros combos especialmente disenados para que pruebes 
            la variedad de fermentos artesanales a un precio especial.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {combos.map((combo, index) => (
            <Card 
              key={combo.id} 
              className={`relative overflow-hidden border-border hover:border-primary/50 transition-all duration-300 ${
                index === 0 ? 'ring-2 ring-primary shadow-xl shadow-primary/10' : ''
              }`}
            >
              {index === 0 && (
                <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-xs font-medium px-3 py-2 text-center flex items-center justify-center gap-2">
                  <Sparkles className="w-3 h-3" />
                  Mas Popular
                </div>
              )}
              
              {/* Combo Image */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={combo.image}
                  alt={combo.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                
                {/* Savings badge */}
                {combo.benefits?.[0] && (
                  <div className="absolute bottom-3 right-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                    {combo.benefits[0]}
                  </div>
                )}
              </div>
              
              <CardHeader className={`pb-4 ${index === 0 ? 'pt-2' : ''}`}>
                <div className="space-y-1">
                  <p className="text-xs text-primary font-medium">{combo.subtitle}</p>
                  <h3 className="text-xl font-semibold text-foreground">{combo.name}</h3>
                  <p className="text-sm text-muted-foreground">{combo.size}</p>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-foreground">
                    {formatPrice(combo.priceInCents)}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {comboFeatures[combo.id]?.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  onClick={() => handleAddToCart(combo.id)}
                  className="w-full gap-2 rounded-full"
                  variant={index === 0 ? 'default' : 'outline'}
                >
                  <Plus className="h-4 w-4" />
                  Agregar al Carrito
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
