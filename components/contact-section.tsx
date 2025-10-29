import { Card } from "@/components/ui/card"
import { Phone, Mail, Facebook } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section
      id="contacto"
      className="py-20 px-4 bg-gradient-to-br from-[oklch(var(--warm-beige))]/30 via-white to-[oklch(var(--warm-rose))]/20"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-heading text-primary mb-4">Contáctanos</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Estamos aquí para responder tus preguntas y brindarte la información que necesitas
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-8 text-center hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br from-white to-[oklch(var(--warm-rose))]/20 border-t-4 border-t-secondary">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Phone className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl font-heading text-primary mb-3">Teléfono</h3>
            <a href="tel:8443961045" className="text-muted-foreground hover:text-secondary transition-colors text-lg">
              844 396 1045
            </a>
          </Card>

          <Card className="p-8 text-center hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br from-white to-[oklch(var(--warm-beige))]/30 border-t-4 border-t-[oklch(var(--dark-teal))]">
            <div className="w-16 h-16 bg-[oklch(var(--dark-teal))]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8 text-[oklch(var(--dark-teal))]" />
            </div>
            <h3 className="text-xl font-heading text-primary mb-3">Correo Electrónico</h3>
            <a
              href="mailto:apachelenkeller@hotmail.com"
              className="text-muted-foreground hover:text-[oklch(var(--dark-teal))] transition-colors break-all"
            >
              apachelenkeller@hotmail.com
            </a>
          </Card>

          <Card className="p-8 text-center hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br from-white to-[oklch(var(--warm-rose))]/20 border-t-4 border-t-primary">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Facebook className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-heading text-primary mb-3">Facebook</h3>
            <Button asChild variant="link" className="text-muted-foreground hover:text-primary">
              <a
                href="https://www.facebook.com/p/Apac-Helen-Keller-Saltillo-100076857060568/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visitar Página
              </a>
            </Button>
          </Card>
          {/* </CHANGE> */}
        </div>

        <Card className="mt-12 p-8 md:p-12 bg-gradient-to-br from-secondary to-primary text-center shadow-xl">
          <h3 className="text-2xl md:text-3xl font-heading text-white mb-4">¿Necesitas Más Información?</h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            No dudes en contactarnos. Estaremos encantados de atenderte y resolver todas tus dudas sobre nuestros
            servicios y programas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <a href="mailto:apachelenkeller@hotmail.com">Enviar Mensaje</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent"
            >
              <a href="tel:8443961045">Llamar Ahora</a>
            </Button>
          </div>
        </Card>
        {/* </CHANGE> */}
      </div>
    </section>
  )
}
