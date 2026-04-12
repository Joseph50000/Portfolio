import { motion } from "framer-motion";

const steps = [
  { title: "Compréhension du besoin", desc: "Analyse approfondie de vos objectifs métier et identification des points de friction automatisables." },
  { title: "Analyse des données", desc: "Audit des données disponibles pour valider la faisabilité technique des solutions IA." },
  { title: "Conception de la solution", desc: "Définition de l'architecture logicielle et choix de la stack technologique optimale." },
  { title: "Développement et intégration", desc: "Phase de codage itérative avec tests unitaires et intégration continue." },
  { title: "Tests et amélioration continue", desc: "Validation finale et mise en place de boucles de feedback pour optimiser les performances." },
];

export default function Methodology() {
  return (
    <section id="methode" className="py-12 md:py-32 px-4 md:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <span className="text-xs tracking-[0.2em] uppercase text-[#af88ff] font-headline">Algorithme de Travail</span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#f9f5f8] mt-2 mb-6">Ma Méthodologie</h2>
          <p className="text-[#adaaad] leading-relaxed font-body">
            Chaque projet est traité comme un système complexe nécessitant une ingénierie de précision, de la phase de découverte au déploiement.
          </p>
        </motion.div>

        <div className="lg:col-span-7 relative">
          <div className="space-y-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex gap-6 group"
              >
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full border-2 border-[#af88ff] flex items-center justify-center bg-[#0e0e10] z-10">
                    <div className="w-2 h-2 rounded-full bg-[#af88ff] group-hover:scale-150 transition-transform" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-px flex-1 bg-gradient-to-b from-[#af88ff]/50 to-transparent mt-2" />
                  )}
                </div>
                <div className="pb-4">
                  <h4 className="text-lg font-headline font-bold text-[#f9f5f8] mb-2">
                    <span className="text-[#af88ff] mr-2">{String(i + 1).padStart(2, "0")}.</span>
                    {step.title}
                  </h4>
                  <p className="text-sm text-[#adaaad] leading-relaxed max-w-md font-body">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
