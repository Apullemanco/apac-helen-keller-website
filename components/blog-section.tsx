import { Card } from "@/components/ui/card"
import { FileText } from "lucide-react"

export function BlogSection() {
  return (
    <section id="blog" className="py-20 px-4 bg-gradient-to-br from-accent/5 to-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-heading text-primary mb-4">Blog y Recursos</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Información y recursos sobre parálisis cerebral, autismo y otras discapacidades
          </p>
        </div>

        <Card className="p-12 text-center bg-white">
          <FileText className="w-20 h-20 text-muted-foreground/30 mx-auto mb-6" />
          <h3 className="text-2xl font-heading text-primary mb-4">Próximamente</h3>
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Estamos preparando contenido educativo sobre parálisis cerebral, autismo, discapacidad intelectual y otras
            condiciones neurológicas. Aquí encontrarás artículos, guías y recursos para familias y profesionales.
          </p>
        </Card>
      </div>
    </section>
  )
}
