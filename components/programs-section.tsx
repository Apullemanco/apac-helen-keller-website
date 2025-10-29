import { Card } from "@/components/ui/card"
import { Target, Briefcase } from "lucide-react"

export function ProgramsSection() {
  return (
    <section
      id="programas"
      className="py-20 px-4 bg-gradient-to-br from-primary/5 via-[oklch(var(--warm-beige))]/20 to-background"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-heading text-primary mb-4">Nuestros Programas</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Programas encaminados a mejorar la calidad de vida de las personas con discapacidad y sus familias
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br from-[oklch(var(--warm-rose))]/30 to-white border-l-4 border-l-secondary">
            <div className="bg-secondary/10 w-20 h-20 rounded-full flex items-center justify-center mb-6">
              <Target className="w-10 h-10 text-secondary" />
            </div>
            <h3 className="text-3xl font-heading text-primary mb-4">Vida Independiente</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Nuestro programa principal enfocado en desarrollar habilidades para la independencia de nuestros alumnos.
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-1">•</span>
                <span>Desarrollo de habilidades según capacidades individuales</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-1">•</span>
                <span>Enseñanza de habilidades para la vida diaria (life-skills)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-1">•</span>
                <span>Integración en diferentes contextos sociales</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8 hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br from-[oklch(var(--warm-beige))]/40 to-white border-l-4 border-l-[oklch(var(--dark-teal))]">
            <div className="bg-[oklch(var(--dark-teal))]/10 w-20 h-20 rounded-full flex items-center justify-center mb-6">
              <Briefcase className="w-10 h-10 text-[oklch(var(--dark-teal))]" />
            </div>
            <h3 className="text-3xl font-heading text-primary mb-4">Talleres Productivos</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Desarrollo de habilidades laborales y productivas para fomentar la autonomía económica.
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-[oklch(var(--dark-teal))] mt-1">•</span>
                <span>Producción de líquidos de limpieza</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[oklch(var(--dark-teal))] mt-1">•</span>
                <span>Venta de productos en plataforma digital</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[oklch(var(--dark-teal))] mt-1">•</span>
                <span>Capacitación en habilidades productivas</span>
              </li>
            </ul>
          </Card>
          {/* </CHANGE> */}
        </div>
      </div>
    </section>
  )
}
