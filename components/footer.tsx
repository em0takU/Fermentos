import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, Leaf, Instagram, Facebook } from 'lucide-react'

export function Footer() {
  return (
    <footer id="contacto" className="bg-card border-t border-border">
      {/* Decorative top border - papel picado style */}
      <div className="h-2 bg-gradient-to-r from-primary via-accent to-primary" />
      
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <span className="text-xl font-serif font-bold text-foreground">La Milpa</span>
                <span className="block text-xs text-muted-foreground -mt-0.5">Fermentos</span>
              </div>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Fermentos artesanales mexicanos hechos con amor, tradicion y los mejores 
              ingredientes naturales. Salud para tu cuerpo y sabor para tu mesa.
            </p>
            
            {/* Social links */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Products */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Productos</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/pedido" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Bebidas Fermentadas
                </Link>
              </li>
              <li>
                <Link href="/pedido" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Fermentos
                </Link>
              </li>
              <li>
                <Link href="/pedido" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Chiles Encurtidos
                </Link>
              </li>
              <li>
                <Link href="/pedido" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Salsas Fermentadas
                </Link>
              </li>
              <li>
                <Link href="#combos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Combos y Paquetes
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-1 shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Mercado de Coyoacan, Local 45, CDMX
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">+52 55 1489 1706</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">arielahernanzer.9@gmail.com</span>
              </li>
            </ul>
          </div>
          
          {/* Hours */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Horario</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-primary mt-1 shrink-0" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground">Lunes - Viernes</p>
                  <p>9:00 AM - 7:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-primary mt-1 shrink-0" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground">Sabado - Domingo</p>
                  <p>10:00 AM - 5:00 PM</p>
                </div>
              </li>
            </ul>
            
            {/* Delivery note */}
            <div className="mt-4 p-3 bg-secondary rounded-lg">
              <p className="text-xs text-muted-foreground">
                Envios a toda la CDMX y zona metropolitana. Envio gratis en compras mayores a $500.
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} La Milpa Fermentos. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terminos
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
