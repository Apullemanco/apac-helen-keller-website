"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePathname, useRouter } from "next/navigation"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const navbarHeight = 80
      const elementPosition = element.offsetTop
      const offsetPosition = elementPosition - navbarHeight

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Handle "Inicio" link
    if (href === "/") {
      e.preventDefault()
      if (pathname === "/") {
        // Already on home page, just scroll to top
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      } else {
        // Navigate to home page
        router.push("/")
      }
      setIsMobileMenuOpen(false)
      return
    }

    // Handle section links (/#section-id)
    if (href.startsWith("/#")) {
      e.preventDefault()
      const targetId = href.substring(2)

      if (pathname === "/") {
        // Already on home page, just scroll to section
        scrollToSection(targetId)
      } else {
        // Navigate to home page first, then scroll
        router.push("/")
        // Wait for navigation to complete before scrolling
        setTimeout(() => {
          scrollToSection(targetId)
        }, 100)
      }
      setIsMobileMenuOpen(false)
    }
  }

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/#nosotros", label: "Nosotros" },
    { href: "/servicios", label: "Servicios" },
    { href: "/#programas", label: "Programas" },
    { href: "/aprende-mas", label: "Aprende Más" },
    { href: "/blog", label: "Blog" },
    { href: "/#contacto", label: "Contacto" },
  ]
  // </CHANGE>

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-primary/95 backdrop-blur-sm shadow-lg" : "bg-primary"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center" onClick={(e) => handleSmoothScroll(e, "/")}>
            <Image
              src="/images/design-mode/Wordmark-APAC-Helen-Keller.png"
              alt="A.P.A.C. HELEN KELLER"
              width={200}
              height={60}
              className="h-12 w-auto brightness-0 invert"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="text-white hover:text-[oklch(var(--warm-beige))] transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="bg-secondary hover:bg-secondary/90">
              <Link href="/#voluntario" onClick={(e) => handleSmoothScroll(e, "/#voluntario")}>
                Ser Voluntario
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white hover:text-[oklch(var(--warm-beige))] transition-colors font-medium py-2"
                  onClick={(e) => {
                    handleSmoothScroll(e, link.href)
                    setIsMobileMenuOpen(false)
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild className="bg-secondary hover:bg-secondary/90 w-full">
                <Link
                  href="/#voluntario"
                  onClick={(e) => {
                    handleSmoothScroll(e, "/#voluntario")
                    setIsMobileMenuOpen(false)
                  }}
                >
                  Ser Voluntario
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
