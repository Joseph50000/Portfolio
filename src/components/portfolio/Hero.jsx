import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="circuit-bg relative min-h-[90vh] md:min-h-screen flex items-start sm:items-center pt-24 sm:pt-16 md:pt-20 px-4 md:px-8 overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#f382ff]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-[#a1faff]/8 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 md:space-y-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-xs tracking-[0.2em] uppercase text-[#adaaad] font-headline">Benoît HOUNYOVI</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-headline font-bold text-[#f9f5f8] leading-none mt-4 tracking-tight">
              Full Stack Developer <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f382ff] to-[#af88ff]">
                &amp; AI Engineer
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base md:text-lg text-[#adaaad] max-w-xl leading-relaxed font-body"
          >
            Je développe des solutions intelligentes qui{" "}
            <span className="text-[#f9f5f8] font-semibold">automatisent les processus</span>,{" "}
            <span className="text-[#f9f5f8] font-semibold">analysent les données</span> et améliorent la{" "}
            <span className="text-[#f9f5f8] font-semibold">prise de décision</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4"
          >
            <a
              href="#projets"
              onClick={(e) => { e.preventDefault(); document.getElementById("projets")?.scrollIntoView({ behavior: "smooth" }); }}
              className="bg-[#f382ff] text-[#540061] font-bold px-8 py-4 rounded-lg shadow-[0_0_20px_rgba(243,130,255,0.25)] hover:scale-105 transition-transform font-headline text-sm text-center"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="border border-[#48474a] text-[#f9f5f8] font-bold px-8 py-4 rounded-lg hover:bg-[#2c2c2f] transition-colors font-headline text-sm text-center"
            >
              Discutons de votre projet
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 gap-4 md:gap-8 pt-4 md:pt-8"
          >
            {[
              { value: "3+", label: "Projets IA", color: "text-[#a1faff]" },
              { value: "5+", label: "Technologies", color: "text-[#f382ff]" },
              { value: "100%", label: "Orienté résultats", color: "text-[#af88ff]" },
            ].map((s) => (
              <div key={s.label} className="space-y-1">
                <div className={`text-2xl md:text-3xl font-headline font-bold ${s.color}`}>{s.value}</div>
                <div className="text-xs text-[#adaaad] uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Glassmorphic AI visual (Static) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:flex items-center justify-center"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#f382ff]/20 blur-[100px] pointer-events-none" />
          
          <div className="glass-card p-4 rounded-xl border border-[#48474a]/20 shadow-2xl overflow-hidden aspect-square flex items-center justify-center relative">
            <img 
              alt="AI Visualization" 
              className="rounded-lg object-cover w-full h-full opacity-90 transition-all duration-500 hover:opacity-100 hover:brightness-110 neural-pulse-effect" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6bajMsFcIy2hMdgGcODyIqsaMwfxd4D5vD5MpiTi8RKZXddBHo31_kwLJLc5_yrLXr0ZwZXeNcVFZfR3Gl9mKP9JBe1qQDxkidU3sPScaTW666vq1J_Blpg14d6oct5rdCVBjvBfXKEj41tc_eIM9Zc3WnxiCtOUQkgOBmGdmoJERp6JFzXk_0N7EYf1X4HLWyO65D2yEZO9ZXVXkfLml5PI6XU-OK1FUeccorPsPa8Em-4Z5z4Rc5Bnw1JwaFC9suKKWXcFw_xM" 
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e10] via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
