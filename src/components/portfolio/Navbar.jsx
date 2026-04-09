import { useState, useEffect } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Projets", href: "#projets" },
  { label: "Stack", href: "#stack" },
  { label: "À propos", href: "#apropos" },
  { label: "Contact", href: "#contact" },
];

function smoothScrollTo(href) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);

    // Active section logic (Intersection Observer)
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px", // Détection quand la section occupe le centre
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observer chaque section liée aux liens du menu + le haut de page
    const sectionsToObserve = ["home", ...links.map(l => l.href.replace("#", ""))];
    
    sectionsToObserve.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    // Sécurité supplémentaire pour le haut de page
    const handleTopCheck = () => {
      if (window.scrollY < 100) setActiveSection("");
    };
    window.addEventListener("scroll", handleTopCheck);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", handleTopCheck);
      observer.disconnect();
    };
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setOpen(false);
    smoothScrollTo(href);
    setActiveSection(href); // Mise à jour forcée lors du clic
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[#0e0e10]/40 backdrop-blur-xl shadow-[0_0_40px_rgba(243,130,255,0.08)]" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="font-headline font-bold text-lg md:text-xl tracking-tighter text-[#f382ff]"
        >
          B<span className="text-[#af88ff]">.</span>HOUNYOVI
        </a>

        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => handleClick(e, l.href)}
                className={`text-sm transition-all duration-200 font-headline ${
                  activeSection === l.href 
                    ? "text-[#f382ff] border-b-2 border-[#f382ff] pb-1" 
                    : "text-[#adaaad] hover:text-[#f382ff]"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={(e) => handleClick(e, "#contact")}
              className={`text-sm px-5 py-2.5 rounded-lg font-bold transition-all font-headline ${
                activeSection === "#contact"
                  ? "bg-[#ec63ff] text-white shadow-[0_0_20px_rgba(236,99,255,0.3)]"
                  : "bg-[#f382ff] text-[#540061] hover:opacity-90"
              }`}
            >
              Me contacter
            </a>
          </li>
        </ul>

        <button
          className="md:hidden text-[#f9f5f8] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0e0e10]/98 backdrop-blur-md border-b border-[#48474a]/30 px-6 pb-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleClick(e, l.href)}
              className={`block py-3 border-b border-[#48474a]/30 text-sm font-headline transition-colors ${
                activeSection === l.href ? "text-[#f382ff]" : "text-[#adaaad]"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleClick(e, "#contact")}
            className={`mt-4 block text-center py-2.5 rounded-lg font-bold text-sm font-headline transition-all ${
              activeSection === "#contact" ? "bg-[#ec63ff] text-white" : "bg-[#f382ff] text-[#540061]"
            }`}
          >
            Me contacter
          </a>
        </div>
      )}
    </nav>
  );
}
