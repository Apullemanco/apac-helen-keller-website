import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ActivitiesGallery } from "@/components/activities-gallery"
import { ProgramsSection } from "@/components/programs-section"
import { VolunteerSection } from "@/components/volunteer-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ActivitiesGallery />
      {/* </CHANGE> */}
      <ProgramsSection />
      <VolunteerSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
