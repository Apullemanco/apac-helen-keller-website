import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Brain, MessageSquare, Activity, Users, Bus, GraduationCap, Sparkles, Heart } from "lucide-react"

export default function ServiciosPage() {
  const services = [
    {
      icon: Sparkles,
      title: "Sala Multisensorial",
      description:
        "Espacio diseñado para estimular los sentidos y promover el desarrollo cognitivo y sensorial de nuestros alumnos.",
    },
    {
      icon: Activity,
      title: "Rehabilitación y Terapia Física",
      description:
        "Programas personalizados de terapia física para mejorar la movilidad, fuerza y coordinación motora.",
    },
    {
      icon: Brain,
      title: "Pedagogía",
      description:
        "Educación especial adaptada a las necesidades individuales de cada alumno para maximizar su potencial de aprendizaje.",
    },
    {
      icon: MessageSquare,
      title: "Comunicación y Lenguaje",
      description: "Terapias especializadas para desarrollar habilidades de comunicación verbal y no verbal.",
    },
    {
      icon: Heart,
      title: "Alimentación",
      description:
        "Apoyo nutricional y terapias de alimentación para garantizar una nutrición adecuada y desarrollo de habilidades alimentarias.",
    },
    {
      icon: Bus,
      title: "Servicio de Transporte",
      description: "Transporte seguro y accesible para facilitar el acceso de nuestros alumnos al centro.",
    },
    {
      icon: Users,
      title: "Escuela para Padres",
      description:
        "Programas de capacitación y apoyo para familias, fortaleciendo el trabajo conjunto en el desarrollo de los niños.",
    },
    {
      icon: GraduationCap,
      title: "Apoyo Complementario",
      description:
        "Servicios adicionales de apoyo educativo y terapéutico según las necesidades específicas de cada alumno.",
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-[oklch(var(--warm-rose))] via-background to-[oklch(var(--warm-beige))]/20">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-heading text-primary mb-6">Nuestros Servicios</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Brindamos terapias de rehabilitación integral, educación especial y apoyo complementario a personas con
              discapacidad
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-secondary animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-[oklch(var(--warm-beige))]/30 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-heading text-primary mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-primary to-secondary p-8 rounded-2xl shadow-xl max-w-3xl mx-auto">
              <h2 className="text-3xl font-heading text-white mb-4">Atención Personalizada</h2>
              <p className="text-white/90 text-lg leading-relaxed">
                Todos nuestros servicios están diseñados para brindar atención y rehabilitación integral a niños y
                jóvenes con parálisis cerebral, autismo, discapacidad intelectual y otras discapacidades de origen
                neurológico.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
