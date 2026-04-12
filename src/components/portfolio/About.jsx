import { motion } from "framer-motion";

const values = [
  { icon: "auto_awesome", label: "Automatisation", color: "text-[#f382ff]" },
  { icon: "database", label: "Données", color: "text-[#af88ff]" },
  { icon: "rocket_launch", label: "Scalabilité", color: "text-[#a1faff]" },
  { icon: "psychology_alt", label: "Pragmatisme", color: "text-[#f382ff]" },
];

export default function About() {
  return (
    <section id="apropos" className="py-12 md:py-32 px-4 md:px-8 bg-[#1f1f22] relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch gap-10 md:gap-16">
        {/* Left: Image container matches text height */}
        <motion.div
          initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="w-full md:w-1/3 relative"
        >
          <div className="relative h-full w-full min-h-[350px]">
            <div className="absolute inset-0 bg-[#f382ff] blur-2xl opacity-15 animate-pulse rounded-xl" />
            <img 
              alt="Portrait Benoît HOUNYOVI" 
              className="rounded-xl absolute inset-0 w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500 z-10 shadow-2xl" 
              src="/images/portrait.png" 
            />
          </div>
        </motion.div>

        {/* Right: text container (defines the height) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="w-full md:w-2/3 flex flex-col justify-center space-y-8 py-2"
        >
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-[#a1faff] font-headline font-medium">Visionnaire Tech</span>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#f9f5f8] mt-2 leading-tight">
              Développeur orienté <br/> impact réel
            </h2>
          </div>

          <p className="text-lg text-[#adaaad] leading-relaxed font-body">
            Développeur Full Stack en transition vers le{" "}
            <span className="text-[#f9f5f8] font-semibold">Machine Learning Engineering</span>, je me spécialise dans l'intégration de solutions intelligentes dans des applications. Mon objectif est de concevoir des systèmes{" "}
            <span className="text-[#f9f5f8] font-semibold">utiles, performants</span> et adaptés aux réalités des entreprises.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {values.map((v) => (
              <div key={v.label} className="flex flex-col items-center justify-center p-5 glass-card rounded-lg border border-[#48474a]/10 hover:border-[#f382ff]/30 transition-colors group">
                <span className={`material-symbols-outlined text-2xl mb-2 transition-transform group-hover:scale-110 ${v.color}`}>{v.icon}</span>
                <span className="text-[10px] uppercase font-headline tracking-tighter text-[#f9f5f8] text-center">{v.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
