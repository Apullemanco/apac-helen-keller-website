import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BookOpen, Calendar } from "lucide-react"

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-[oklch(var(--warm-beige))]/30 via-background to-[oklch(var(--warm-rose))]/20">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-heading text-primary mb-6">Blog y Recursos</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Información y recursos sobre parálisis cerebral, autismo, discapacidad intelectual y otras condiciones
              neurológicas
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-12 rounded-2xl shadow-lg text-center border-2 border-[oklch(var(--warm-beige))]">
              <div className="bg-[oklch(var(--warm-rose))]/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-3xl font-heading text-primary mb-4">Próximamente</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Estamos preparando contenido educativo e informativo sobre las diferentes condiciones que atendemos,
                recursos para familias, y actualizaciones sobre nuestros programas.
              </p>
              <div className="flex items-center justify-center gap-2 text-secondary">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">Contenido en desarrollo</span>
              </div>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-primary to-secondary p-6 rounded-xl text-white text-center">
                <h3 className="font-heading text-xl mb-2">Parálisis Cerebral</h3>
                <p className="text-sm text-white/80">Información y recursos</p>
              </div>
              <div className="bg-gradient-to-br from-secondary to-[oklch(var(--dark-teal))] p-6 rounded-xl text-white text-center">
                <h3 className="font-heading text-xl mb-2">Autismo</h3>
                <p className="text-sm text-white/80">Guías y apoyo</p>
              </div>
              <div className="bg-gradient-to-br from-[oklch(var(--dark-teal))] to-primary p-6 rounded-xl text-white text-center">
                <h3 className="font-heading text-xl mb-2">Discapacidad Intelectual</h3>
                <p className="text-sm text-white/80">Recursos educativos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
