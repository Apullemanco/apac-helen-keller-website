import { Card } from "@/components/ui/card"
import { Brain, MessageSquare, Activity, BookOpen, Sparkles, Bus, Users, Utensils } from "lucide-react"

const services = [
  {
    icon: Sparkles,
    title: "Sala Multisensorial",
    description: "Estimulación sensorial especializada para el desarrollo integral",
  },
  {
    icon: Activity,
    title: "Rehabilitación y Terapia Física",
    description: "Terapias personalizadas para mejorar la movilidad y funcionalidad",
  },
  {
    icon: BookOpen,
    title: "Pedagogía",
    description: "Educación especial adaptada a las necesidades de cada alumno",
  },
  {
    icon: MessageSquare,
    title: "Comunicación y Lenguaje",
    description: "Terapias de lenguaje para mejorar la comunicación",
  },
  {
    icon: Bus,
    title: "Servicio de Transporte",
    description: "Transporte seguro y accesible para nuestros alumnos",
  },
  {
    icon: Users,
    title: "Escuela para Padres",
    description: "Apoyo y orientación para las familias",
  },
  {
    icon: Utensils,
    title: "Alimentación",
    description: "Servicio de alimentación nutritiva y balanceada",
  },
  {
    icon: Brain,
    title: "Apoyo Complementario",
    description: "Servicios adicionales para el desarrollo integral",
  },
]

export function ServicesSection() {
  return (
    <section id="servicios" className="py-20 px-4 bg-gradient-to-br from-accent/5 to-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-heading text-primary mb-4">Nuestros Servicios</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ofrecemos terapias de rehabilitación integral, educación especial y apoyo complementario a personas con
            discapacidad
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-xl transition-all hover:-translate-y-1 border-l-4 border-l-secondary"
              >
                <Icon className="w-12 h-12 text-secondary mb-4" />
                <h3 className="text-xl font-heading text-primary mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
