'use client'

import { useState } from 'react'
import { ProductCard } from '@/components/product-card'
import { PRODUCTS, CATEGORIES } from '@/lib/products'
import { cn } from '@/lib/utils'

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS.filter(p => p.category !== 'combos')
    : PRODUCTS.filter(p => p.category === activeCategory)

  return (
    <section id="productos" className="py-24 bg-secondary/30">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-16" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-medium text-lg">Nuestros Productos</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-bold text-foreground text-balance">
            Fermentos con Sabor a Mexico
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Cada producto es elaborado artesanalmente con ingredientes naturales 
            y recetas tradicionales que han pasado de generacion en generacion.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
