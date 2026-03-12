"use client"

import Image from "next/image"
import { Leaf, Sun, Clock, Sparkles, Heart, Award } from "lucide-react"

const pasos = [
  {
    numero: "01",
    titulo: "Cultivo Tradicional",
    imagen: "/images/cultivo-chiles.jpg",
    descripcion: "Nuestros chiles crecen en la milpa, un sistema agricola ancestral mexicano donde conviven el maiz, frijol, calabaza y chile. Este metodo de cultivo, heredado de nuestros abuelos, enriquece naturalmente el suelo y produce chiles con sabores intensos y autenticos.",
    detalles: [
      "Sin pesticidas ni quimicos",
      "Semillas criollas mexicanas",
      "Riego por temporal",
      "Tierra rica en nutrientes"
    ],
    icono: Leaf,
    color: "from-green-500 to-emerald-600"
  },
  {
    numero: "02",
    titulo: "Cosecha en su Punto",
    imagen: "/images/cosecha.jpg",
    descripcion: "Cada chile, cada verdura es cosechada a mano en el momento exacto de madurez. Los habaneros cuando alcanzan su color naranja intenso, los jalapenos en su verde brillante, y los serranos cuando su picor esta en su punto perfecto.",
    detalles: [
      "Seleccion manual pieza por pieza",
      "Cosecha en maduracion optima",
      "Del campo a la cocina en 24 horas",
      "Respeto por los ciclos naturales"
    ],
    icono: Sun,
    color: "from-amber-500 to-orange-600"
  },
  {
    numero: "03",
    titulo: "Fermentacion Artesanal",
    imagen: "/images/proceso-fermentacion.jpg",
    descripcion: "La magia sucede en la fermentacion. Usamos tecnicas ancestrales combinadas con conocimiento moderno para crear fermentos vivos llenos de probioticos. Cada lote fermenta naturalmente durante semanas, desarrollando sabores complejos y beneficios para tu salud intestinal.",
    detalles: [
      "Fermentacion lacto-natural",
      "Sin vinagre artificial",
      "Probioticos vivos activos",
      "Tiempo de fermentacion: 2-6 semanas"
    ],
    icono: Clock,
    color: "from-primary to-pink-600"
  },
  {
    numero: "04",
    titulo: "Envasado con Amor",
    imagen: "/images/envasado.jpg",
    descripcion: "Cada frasco es preparado a mano con el mismo cuidado que pondrias en tu propia cocina. Etiquetamos con la fecha de elaboracion, los ingredientes y el lote, porque creemos en la transparencia total con nuestros clientes.",
    detalles: [
      "Frascos de vidrio reciclables",
      "Etiquetas hechas a mano",
      "Trazabilidad completa",
      "Empaque sustentable"
    ],
    icono: Heart,
    color: "from-rose-500 to-red-600"
  }
]

const beneficios = [
  {
    titulo: "Probioticos Naturales",
    descripcion: "Nuestros fermentos contienen millones de bacterias beneficas que mejoran tu digestion y fortalecen tu sistema inmune.",
    icono: Sparkles
  },
  {
    titulo: "Sin Conservadores",
    descripcion: "La fermentacion es un metodo de conservacion natural. No necesitamos agregar quimicos ni conservadores artificiales.",
    icono: Leaf
  },
  {
    titulo: "Sabor Autentico",
    descripcion: "El tiempo y la paciencia desarrollan sabores profundos y complejos que no se pueden replicar industrialmente.",
    icono: Award
  }
]

const chiles = [
  {
    nombre: "Chile Habanero",
    origen: "Peninsula de Yucatan",
    scoville: "100,000 - 350,000 SHU",
    sabor: "Frutal, citrico, extremadamente picante",
    uso: "Salsas, encurtidos, marinados",
    color: "bg-orange-500"
  },
  {
    nombre: "Chile Jalapeno",
    origen: "Xalapa, Veracruz",
    scoville: "2,500 - 8,000 SHU",
    sabor: "Vegetal, ligeramente dulce, picor medio",
    uso: "Encurtidos, rellenos, salsas verdes",
    color: "bg-green-600"
  },
  {
    nombre: "Chile Serrano",
    origen: "Sierras de Puebla e Hidalgo",
    scoville: "10,000 - 25,000 SHU",
    sabor: "Brillante, fresco, picor directo",
    uso: "Salsas crudas, pico de gallo, guacamole",
    color: "bg-green-500"
  },
  {
    nombre: "Chile Manzano",
    origen: "Altiplano Mexicano",
    scoville: "12,000 - 30,000 SHU",
    sabor: "Afrutado, jugoso, picor intenso",
    uso: "Encurtidos, salsas de mesa",
    color: "bg-yellow-500"
  }
]

export function ProcesoSection() {
  return (
    <section id="proceso" className="py-20 bg-secondary/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-primary via-accent to-green-500 opacity-80" />
      
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Del Campo a Tu Mesa
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Nuestro Proceso Artesanal
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Cada producto que creamos lleva consigo generaciones de conocimiento, 
            respeto por la tierra y una pasion inquebrantable por preservar las tradiciones culinarias de Mexico.
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-24 mb-24">
          {pasos.map((paso, index) => (
            <div 
              key={paso.numero}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2 relative">
                <div className={`absolute -inset-4 bg-gradient-to-br ${paso.color} rounded-3xl opacity-20 blur-xl`} />
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-4 border-card shadow-2xl">
                  <Image
                    src={paso.imagen}
                    alt={paso.titulo}
                    fill
                    className="object-cover"
                  />
                  <div className={`absolute top-4 left-4 w-16 h-16 bg-gradient-to-br ${paso.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                    <span className="text-white font-bold text-2xl">{paso.numero}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 bg-gradient-to-br ${paso.color} rounded-xl shadow-lg`}>
                    <paso.icono className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-foreground">
                    {paso.titulo}
                  </h3>
                </div>
                
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {paso.descripcion}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {paso.detalles.map((detalle, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground">
                      <span className={`w-2 h-2 rounded-full bg-gradient-to-br ${paso.color}`} />
                      {detalle}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border mb-24">
          <h3 className="font-serif text-3xl font-bold text-center text-foreground mb-12">
            Beneficios de los Fermentos
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {beneficios.map((beneficio, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg">
                  <beneficio.icono className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-serif text-xl font-bold text-foreground">
                  {beneficio.titulo}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {beneficio.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Chile Guide */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="font-serif text-3xl font-bold text-foreground mb-4">
              Guia de Chiles Mexicanos
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Conoce los chiles que usamos en nuestros productos. Cada uno tiene su personalidad, 
              su historia y su lugar especial en la cocina mexicana.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {chiles.map((chile, index) => (
              <div 
                key={index}
                className="bg-card rounded-2xl p-6 border border-border shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-4 h-full min-h-[120px] ${chile.color} rounded-full`} />
                  <div className="flex-1 space-y-3">
                    <h4 className="font-serif text-xl font-bold text-foreground">
                      {chile.nombre}
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p className="text-muted-foreground">
                        <span className="font-medium text-foreground">Origen:</span> {chile.origen}
                      </p>
                      <p className="text-muted-foreground">
                        <span className="font-medium text-foreground">Picor:</span> {chile.scoville}
                      </p>
                      <p className="text-muted-foreground">
                        <span className="font-medium text-foreground">Sabor:</span> {chile.sabor}
                      </p>
                      <p className="text-muted-foreground">
                        <span className="font-medium text-foreground">Uso:</span> {chile.uso}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Heat Scale */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h4 className="font-serif text-lg font-bold text-foreground mb-4 text-center">
              Escala de Picor Scoville
            </h4>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground whitespace-nowrap">Suave</span>
              <div className="flex-1 h-4 rounded-full bg-gradient-to-r from-green-400 via-yellow-400 via-orange-500 to-red-600" />
              <span className="text-sm text-muted-foreground whitespace-nowrap">Muy Picante</span>
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>0 SHU</span>
              <span>50,000 SHU</span>
              <span>100,000 SHU</span>
              <span>350,000+ SHU</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom decorative border */}
      <div className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-r from-green-500 via-accent to-primary opacity-80" />
    </section>
  )
}
