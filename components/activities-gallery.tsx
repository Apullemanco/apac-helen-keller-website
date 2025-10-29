"use client"

import Image from "next/image"
import { useState } from "react"

const activities = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CIMG2562%20%281%29-suEgh5fBONLmuBHIZDf9ioJ9DrqSNK.jpeg",
    alt: "Grupo de participantes y personal de APAC Helen Keller",
    title: "Nuestra Comunidad",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Foto%204-TZeOv4hiuLJWKn4ChnNUbmLzUG197k.jpeg",
    alt: "Terapia de vida independiente - uso de lavadora",
    title: "Vida Independiente",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CIMG2852-gnV97iX6AfOUO3VJjRlAceGeF9CKhp.jpeg",
    alt: "Taller de habilidades para la vida",
    title: "Talleres Prácticos",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Foto%201-NFQbpgTrcFDuEE5d25o7e8Ufy49oev.jpeg",
    alt: "Taller productivo - productos de limpieza",
    title: "Talleres Productivos",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Foto%203-m1xLRSWN3LnMd2rVrJuwBOtBaH7Gth.jpeg",
    alt: "Sesión de terapia física",
    title: "Terapia Física",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CIMG2785-13187gUBpWPd7Uue7OJtqYMFthgatL.jpeg",
    alt: "Taller de repostería",
    title: "Talleres de Repostería",
  },
]

export function ActivitiesGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section id="actividades" className="py-20 px-4 bg-[oklch(var(--warm-beige))]/20">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-heading text-primary mb-4">Nuestras Actividades</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Conoce el trabajo que realizamos día a día con nuestros niños y jóvenes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedImage(index)}
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src={activity.src || "/placeholder.svg"}
                  alt={activity.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-heading">{activity.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for enlarged image */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
              <Image
                src={activities[selectedImage].src || "/placeholder.svg"}
                alt={activities[selectedImage].alt}
                width={1200}
                height={900}
                className="object-contain max-h-full"
              />
              <button
                className="absolute top-4 right-4 text-white text-4xl hover:text-[oklch(var(--warm-beige))] transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
