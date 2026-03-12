'use client'

import Image from 'next/image'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useCart } from '@/components/cart-provider'
import { type Product, formatPrice } from '@/lib/products'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, setIsCartOpen } = useCart()

  const handleAddToCart = () => {
    addItem(product)
    setIsCartOpen(true)
  }

  return (
    <Card className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      <CardContent className="p-0">
        {/* Product Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {product.isPopular && (
              <span className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full shadow-md">
                Popular
              </span>
            )}
            {product.isNew && (
              <span className="px-3 py-1 text-xs font-medium bg-accent text-accent-foreground rounded-full shadow-md">
                Nuevo
              </span>
            )}
          </div>
          
          {/* Size badge */}
          <div className="absolute bottom-3 right-3">
            <span className="px-3 py-1 text-xs font-medium bg-card/90 backdrop-blur-sm text-foreground rounded-full">
              {product.size}
            </span>
          </div>
        </div>
        
        {/* Product Info */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              <p className="text-xs text-primary/70 font-medium mt-0.5">
                {product.subtitle}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-primary">
                {formatPrice(product.priceInCents)}
              </p>
            </div>
          </div>
          
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {product.description}
          </p>
          
          {/* Benefits */}
          {product.benefits && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.benefits.slice(0, 3).map((benefit, index) => (
                <span 
                  key={index}
                  className="px-2 py-0.5 text-xs bg-secondary text-muted-foreground rounded-full"
                >
                  {benefit}
                </span>
              ))}
            </div>
          )}
          
          <Button 
            onClick={handleAddToCart}
            className="w-full mt-4 gap-2 rounded-full"
            variant="outline"
          >
            <Plus className="h-4 w-4" />
            Agregar al Carrito
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
