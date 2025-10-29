import { Button } from "@/components/ui/button"
import { Bus, Heart } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="pt-32 pb-20 px-4 bg-gradient-to-br from-[oklch(var(--warm-rose))] via-[oklch(var(--warm-beige))]/30 to-background"
    >
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-heading text-primary mb-6 leading-tight">
            Mejorando Vidas,
            <br />
            <span className="text-secondary">Construyendo Futuros</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Brindamos atención integral a niños y jóvenes con discapacidad, ayudándoles a alcanzar una vida
            independiente
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-lg">
              <Link href="/servicios">Nuestros Servicios</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
            >
              <Link href="#contacto">Contáctanos</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-3xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow animate-float border-2 border-[oklch(var(--warm-beige))]">
              <Bus className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-heading text-primary mb-2">Transporte Gratuito</h3>
              <p className="text-muted-foreground leading-relaxed">
                Ofrecemos servicio de transporte sin costo para facilitar el acceso a nuestras terapias y programas
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow animate-float border-2 border-[oklch(var(--warm-beige))]">
              <Heart className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="text-2xl font-heading text-primary mb-2">Apoya con tu Redondeo</h3>
              <p className="text-muted-foreground leading-relaxed">
                Al redondear tus compras, apoyas directamente a nuestra organización y a los niños que atendemos
              </p>
            </div>
          </div>
          {/* </CHANGE> */}
        </div>
      </div>
    </section>
  )
}
