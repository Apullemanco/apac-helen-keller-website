import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, HandHeart, Users2 } from "lucide-react"

export function VolunteerSection() {
  return (
    <section
      id="voluntario"
      className="py-20 px-4 bg-gradient-to-br from-[oklch(var(--warm-rose))]/40 via-[oklch(var(--warm-beige))]/30 to-background"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-heading text-primary mb-4">Únete Como Voluntario</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Tu tiempo y dedicación pueden hacer una gran diferencia en la vida de nuestros niños y jóvenes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 text-center hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br from-white to-[oklch(var(--warm-rose))]/20 border-t-2 border-t-secondary">
            <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl font-heading text-primary mb-2">Marca la Diferencia</h3>
            <p className="text-muted-foreground text-sm">Contribuye al desarrollo de personas con discapacidad</p>
          </Card>
          <Card className="p-6 text-center hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br from-white to-[oklch(var(--warm-beige))]/30 border-t-2 border-t-[oklch(var(--dark-teal))]">
            <div className="bg-[oklch(var(--dark-teal))]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <HandHeart className="w-8 h-8 text-[oklch(var(--dark-teal))]" />
            </div>
            <h3 className="text-xl font-heading text-primary mb-2">Comparte tu Tiempo</h3>
            <p className="text-muted-foreground text-sm">Dedica unas horas a una causa noble y significativa</p>
          </Card>
          <Card className="p-6 text-center hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br from-white to-[oklch(var(--warm-rose))]/20 border-t-2 border-t-primary">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users2 className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-heading text-primary mb-2">Únete a la Familia</h3>
            <p className="text-muted-foreground text-sm">Forma parte de una comunidad comprometida</p>
          </Card>
          {/* </CHANGE> */}
        </div>

        <Card className="p-8 md:p-12 bg-gradient-to-br from-primary to-[oklch(var(--dark-teal))] text-center shadow-xl">
          <h3 className="text-2xl md:text-3xl font-heading text-white mb-4">¿Listo para Comenzar?</h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Contáctanos para conocer más sobre las oportunidades de voluntariado disponibles y cómo puedes contribuir a
            nuestra misión.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <a href="mailto:apachelenkeller@hotmail.com">Enviar Correo</a>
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
