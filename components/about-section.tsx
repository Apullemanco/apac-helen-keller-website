import { Card } from "@/components/ui/card"

export function AboutSection() {
  return (
    <section
      id="nosotros"
      className="py-20 px-4 bg-gradient-to-br from-[oklch(var(--warm-beige))]/40 via-white to-[oklch(var(--warm-rose))]/30"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-heading text-primary mb-4">Quiénes Somos</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-8 hover:shadow-xl transition-shadow border-t-4 border-t-primary bg-gradient-to-br from-white to-[oklch(var(--warm-rose))]/20">
            <h3 className="text-2xl font-heading text-primary mb-4">Misión</h3>
            <p className="text-muted-foreground leading-relaxed">
              Mejorar la calidad de vida de nuestros niños y jóvenes con discapacidad y la de sus familias, brindando
              atención integral y especializada.
            </p>
          </Card>

          <Card className="p-8 hover:shadow-xl transition-shadow border-t-4 border-t-secondary bg-gradient-to-br from-white to-[oklch(var(--warm-beige))]/30">
            <h3 className="text-2xl font-heading text-secondary mb-4">Visión</h3>
            <p className="text-muted-foreground leading-relaxed">
              Lograr que los alumnos se integren en diferentes contextos donde puedan aplicar los conocimientos
              adquiridos y llevar una vida independiente.
            </p>
          </Card>

          <Card className="p-8 hover:shadow-xl transition-shadow border-t-4 border-t-[oklch(var(--dark-teal))] bg-gradient-to-br from-white to-[oklch(var(--warm-rose))]/20">
            <h3 className="text-2xl font-heading text-primary mb-4">Objetivo</h3>
            <p className="text-muted-foreground leading-relaxed">
              Brindar atención y rehabilitación integral a niños y jóvenes con parálisis cerebral, autismo, discapacidad
              intelectual y otras discapacidades neurológicas.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}
