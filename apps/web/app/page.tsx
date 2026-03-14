import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import LogoCloud from "@/components/logo-cloud"
import Services from "@/components/services"
import Projects from "@/components/projects"
import Stats from "@/components/stats"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-[#020617]" style={{ cursor: "none" }}>
      <Navbar />
      <Hero />
      <LogoCloud />
      <Services />
      <Projects />
      <Stats />
      <Contact />
      <Footer />
    </main>
  )
}
