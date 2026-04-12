import { Mail, Github, Linkedin } from "lucide-react";
import Navbar from "../components/portfolio/Navbar";
import Hero from "../components/portfolio/Hero";
import Services from "../components/portfolio/Services";
import Projects from "../components/portfolio/Projects";
import Stack from "../components/portfolio/Stack";
import Methodology from "../components/portfolio/Methodology";
import About from "../components/portfolio/About";
import Contact from "../components/portfolio/Contact";

export default function Home() {
  return (
    <main className="bg-[#0e0e10] text-[#f9f5f8] font-body antialiased">
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <Stack />
      <Methodology />
      <About />
      <Contact />
      <footer className="py-10 bg-portfolio-surface border-t border-portfolio-border">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-lg font-headline font-bold text-portfolio-accent tracking-tighter">B.HOUNYOVI</span>
          <p className="text-sm text-portfolio-muted font-body text-center">
            © 2026 Benoît HOUNYOVI — Full Stack Developer &amp; AI Engineer
          </p>
          <div className="flex gap-6">
            <a href="mailto:hounyovibenoit18@gmail.com" className="text-portfolio-muted hover:text-portfolio-accent transition-colors"><Mail className="w-5 h-5" /></a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-portfolio-muted hover:text-portfolio-accent transition-colors"><Github className="w-5 h-5" /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-portfolio-muted hover:text-portfolio-accent transition-colors"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </main>
  );
}
