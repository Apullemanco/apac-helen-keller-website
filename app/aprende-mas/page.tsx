import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BookOpen, Brain, Users, ExternalLink } from "lucide-react"

export default function AprendeMasPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="max-w-4xl mx-auto text-center mb-16 animate-slide-up">
            <BookOpen className="w-16 h-16 text-secondary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-heading text-primary mb-4">Aprende Más</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Información educativa sobre las condiciones que atendemos en A.P.A.C. HELEN KELLER
            </p>
          </div>

          {/* Parálisis Cerebral Section */}
          <section className="max-w-5xl mx-auto mb-16 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border-2 border-[oklch(var(--warm-beige))]">
              <div className="flex items-center gap-4 mb-6">
                <Brain className="w-12 h-12 text-primary" />
                <h2 className="text-3xl font-heading text-primary">Parálisis Cerebral</h2>
              </div>

              <div className="prose prose-lg max-w-none">
                <h3 className="text-2xl font-heading text-primary mb-4">¿Qué es la parálisis cerebral?</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La parálisis cerebral (PC) es un grupo de trastornos neurológicos que causan problemas del movimiento,
                  el equilibrio y la postura. La primera parte del nombre de esta afección, parálisis, significa
                  debilidad o problemas para usar los músculos; mientras que la segunda, cerebral, significa que tiene
                  que ver con el cerebro.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La parálisis cerebral puede variar de leve a grave. El daño cerebral y las discapacidades que provoca
                  son permanentes. Sin embargo, los tratamientos pueden mejorar la vida de las personas que padecen esta
                  afección. Por ejemplo, los tratamientos pueden ayudar a mejorar sus habilidades motoras y su capacidad
                  de comunicarse.
                </p>

                <h3 className="text-2xl font-heading text-primary mb-4 mt-8">Tipos de parálisis cerebral</h3>
                <ul className="space-y-3 mb-6">
                  <li className="text-muted-foreground">
                    <strong className="text-primary">Parálisis cerebral espástica:</strong> Es el tipo más común.
                    Provoca un aumento del tono muscular, rigidez de los músculos y dificultad con los movimientos.
                  </li>
                  <li className="text-muted-foreground">
                    <strong className="text-primary">Parálisis cerebral discinética:</strong> Causa problemas para
                    controlar el movimiento de manos, brazos, pies y piernas. Esto puede dificultar estar sentado y
                    caminar.
                  </li>
                  <li className="text-muted-foreground">
                    <strong className="text-primary">Parálisis cerebral atáxica:</strong> Causa problemas de equilibrio
                    y coordinación.
                  </li>
                  <li className="text-muted-foreground">
                    <strong className="text-primary">Parálisis cerebral mixta:</strong> Significa que tiene síntomas de
                    más de un tipo.
                  </li>
                </ul>

                <h3 className="text-2xl font-heading text-primary mb-4 mt-8">¿Qué causa la parálisis cerebral?</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La causa de la parálisis cerebral es un desarrollo anormal o daño al cerebro en desarrollo. Cuando
                  este desarrollo o daño ocurre antes del nacimiento, se conoce como parálisis cerebral congénita. La
                  mayoría de los casos de parálisis cerebral son congénitos y sus causas pueden incluir:
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="text-muted-foreground">• Cambios genéticos (variantes)</li>
                  <li className="text-muted-foreground">• Malformaciones cerebrales</li>
                  <li className="text-muted-foreground">• Infecciones o fiebre en la madre embarazada</li>
                  <li className="text-muted-foreground">• Una lesión en el bebé en desarrollo</li>
                </ul>

                <div className="mt-8 p-6 bg-[oklch(var(--warm-rose))]/20 rounded-lg border-l-4 border-primary">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    <span>
                      <strong>Fuente:</strong> MedlinePlus - Biblioteca Nacional de Medicina de EE. UU.{" "}
                      <a
                        href="https://medlineplus.gov/spanish/cerebralpalsy.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        Ver artículo completo
                      </a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Trastorno del Espectro Autista Section */}
          <section className="max-w-5xl mx-auto mb-16 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border-2 border-[oklch(var(--warm-beige))]">
              <div className="flex items-center gap-4 mb-6">
                <Users className="w-12 h-12 text-secondary" />
                <h2 className="text-3xl font-heading text-primary">Trastorno del Espectro Autista</h2>
              </div>

              <div className="prose prose-lg max-w-none">
                <h3 className="text-2xl font-heading text-primary mb-4">Descripción general</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El trastorno del espectro autista es una afección relacionada con el desarrollo del cerebro que afecta
                  la forma en que las personas ven a los demás y socializan con ellos. Esto causa problemas en la
                  comunicación y en llevarse bien con los demás. La afección también incluye patrones de comportamiento
                  limitados y repetidos.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El término "espectro" en el trastorno del espectro autista se refiere a la amplia gama de síntomas y
                  la gravedad de estos síntomas. El trastorno del espectro autista comienza en la primera infancia. Con
                  el tiempo, puede causarle dificultades a la persona para desenvolverse en la sociedad.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  No existe cura para el trastorno del espectro autista. Pero recibir tratamiento temprano, durante los
                  años preescolares, puede marcar una gran diferencia en las vidas de muchos niños con esta afección.
                </p>

                <h3 className="text-2xl font-heading text-primary mb-4 mt-8">Síntomas comunes</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Algunos niños muestran signos de trastorno del espectro autista en la primera infancia. Los síntomas
                  suelen observarse entre los 2 y 3 años de edad. Es probable que cada niño con trastorno del espectro
                  autista tenga un patrón de comportamiento único.
                </p>

                <h4 className="text-xl font-heading text-primary mb-3 mt-6">Comunicación e interacción social</h4>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  Las personas con trastorno del espectro autista pueden tener problemas para llevarse bien con los
                  demás y comunicarse:
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="text-muted-foreground">• No responden a su nombre o parece que no escuchan</li>
                  <li className="text-muted-foreground">• Prefieren jugar solos, retirándose a sus propios mundos</li>
                  <li className="text-muted-foreground">• Hacen poco contacto visual y no tienen expresión facial</li>
                  <li className="text-muted-foreground">
                    • No hablan o tienen retraso en el habla o pierden la capacidad de decir palabras
                  </li>
                  <li className="text-muted-foreground">
                    • Hablan con un tono o ritmo poco común, a veces con voz cantarina o robótica
                  </li>
                  <li className="text-muted-foreground">
                    • No muestran emociones ni sentimientos y no parecen ser conscientes de cómo se sienten los demás
                  </li>
                </ul>

                <h4 className="text-xl font-heading text-primary mb-3 mt-6">Patrones de comportamiento</h4>
                <ul className="space-y-2 mb-6">
                  <li className="text-muted-foreground">
                    • Realizan movimientos repetitivos, como mecerse, girar o agitar las manos
                  </li>
                  <li className="text-muted-foreground">
                    • Desarrollan rutinas o rituales específicos y se alteran ante cualquier cambio
                  </li>
                  <li className="text-muted-foreground">
                    • Tienen problemas con la coordinación o muestran patrones de movimiento extraños
                  </li>
                  <li className="text-muted-foreground">
                    • Pueden ser muy sensibles a la luz, el sonido o el tacto, pero no sentir dolor o temperatura
                  </li>
                </ul>

                <div className="mt-8 p-6 bg-[oklch(var(--warm-rose))]/20 rounded-lg border-l-4 border-secondary">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    <span>
                      <strong>Fuente:</strong> Mayo Clinic -{" "}
                      <a
                        href="https://www.mayoclinic.org/es/diseases-conditions/autism-spectrum-disorder/symptoms-causes/syc-20352928"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        Ver artículo completo
                      </a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary to-secondary text-white rounded-2xl p-12 shadow-xl animate-fade-in">
            <h2 className="text-3xl font-heading mb-4">¿Necesitas más información?</h2>
            <p className="text-lg mb-8 opacity-90">
              En A.P.A.C. HELEN KELLER brindamos atención integral y personalizada para cada niño y joven
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/#contacto"
                className="bg-white text-primary px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Contáctanos
              </a>
              <a
                href="/servicios"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
              >
                Ver Servicios
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
