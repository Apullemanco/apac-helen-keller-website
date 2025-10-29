import Image from "next/image"
import Link from "next/link"
import { Facebook, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <Image
              src="/images/design-mode/Wordmark-APAC-Helen-Keller.png"
              alt="A.P.A.C. HELEN KELLER"
              width={180}
              height={54}
              className="h-10 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-primary-foreground/80 leading-relaxed text-sm">
              Asociación civil sin fines de lucro dedicada a mejorar la calidad de vida de personas con discapacidad.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#nosotros"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="#servicios"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Servicios
                </Link>
              </li>
              <li>
                <Link
                  href="#programas"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Programas
                </Link>
              </li>
              <li>
                <Link
                  href="#blog"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="#voluntario"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Ser Voluntario
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a
                  href="tel:8443961045"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  844 396 1045
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a
                  href="mailto:apachelenkeller@hotmail.com"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors break-all"
                >
                  apachelenkeller@hotmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Facebook size={16} />
                <a
                  href="https://www.facebook.com/p/Apac-Helen-Keller-Saltillo-100076857060568/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} A.P.A.C. HELEN KELLER. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
