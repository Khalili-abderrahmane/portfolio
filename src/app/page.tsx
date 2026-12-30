import { AboutEducation } from "@/components/AboutEducation";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Leadership } from "@/components/Leadership";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <AboutEducation />
        <Experience />
        <Projects />
        <Skills />
        <Leadership />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
