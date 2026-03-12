import Image from 'next/image'
import { Leaf, Heart, Clock, Award } from 'lucide-react'

const features = [
  {
    icon: Leaf,
    title: 'Ingredientes Naturales',
    description: 'Solo usamos ingredientes organicos y de productores locales mexicanos.',
  },
  {
    icon: Award,
    title: 'Recetas Tradicionales',
    description: 'Nuestras recetas han pasado de generacion en generacion.',
  },
  {
    icon: Clock,
    title: 'Fermentacion Lenta',
    description: 'Respetamos los tiempos de fermentacion para obtener el mejor sabor.',
  },
  {
    icon: Heart,
    title: 'Hecho con Amor',
    description: 'Cada producto es elaborado artesanalmente con dedicacion.',
  },
]

export function AboutSection() {
  return (
    <section id="nosotros" className="py-24 bg-secondary/30">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent mb-16" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-primary font-medium text-lg">Sobre Nosotros</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-serif font-bold text-foreground text-balance">
              Tradicion y Sabor Mexicano
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              En La Milpa Fermentos, cada producto cuenta una historia de tradicion. 
              Somos una familia mexicana que ha dedicado anos a rescatar y compartir 
              las tecnicas ancestrales de fermentacion que nuestros abuelos nos ensenaron.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Creemos que los alimentos fermentados son un tesoro de la cultura 
              mexicana. Desde el tepache de nuestras fiestas hasta los chiles 
              encurtidos de la abuela, cada sabor tiene una raiz profunda en nuestra tierra.
            </p>
            
            {/* Mexican inspired quote */}
            <blockquote className="mt-8 border-l-4 border-primary pl-6 py-2">
              <p className="text-xl font-serif text-foreground italic">
                &quot;La cocina es el corazon de la casa, y el fermento es el alma de la cocina&quot;
              </p>
              <p className="text-primary font-medium mt-2">- Tradicion familiar</p>
            </blockquote>
          </div>
          
          <div className="space-y-6">
            {/* Image */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/images/combo-fermentos.jpg"
                alt="Nuestra familia y productos"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
            </div>
            
            {/* Features grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature) => (
                <div 
                  key={feature.title} 
                  className="p-5 bg-card rounded-xl border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
