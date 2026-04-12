import { motion } from "framer-motion";
import { Brain, Code2, Zap, BarChart3, Layers } from "lucide-react";

const services = [
  {
    icon: "psychology",
    title: "Intégration d'intelligence artificielle",
    desc: "Déploiement de modèles LLM et vision par ordinateur pour transformer vos outils existants.",
  },
  {
    icon: "language",
    title: "Applications intelligentes",
    desc: "Développement Full Stack robuste utilisant les dernières stacks modernes (React, Node.js).",
  },
  {
    icon: "settings_suggest",
    title: "Automatisation de processus métier",
    desc: "Optimisation des flux de travail répétitifs grâce à des scripts et agents IA autonomes.",
  },
  {
    icon: "analytics",
    title: "Analyse de données & dashboards",
    desc: "Visualisation interactive et prédictive pour une prise de décision basée sur les faits.",
  },
  {
    icon: "cloud_done",
    title: "Produits SaaS intelligents",
    desc: "Architecture logicielle évolutive pensée pour le déploiement multi-utilisateurs à grande échelle.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 md:mb-16"
        >
          <span className="text-xs tracking-widest uppercase text-portfolio-accent font-medium">Services</span>
          <h2 className="text-3xl md:text-5xl font-bold text-portfolio-text mt-3">
            Ce que je peux construire
            <br />
            <span className="text-portfolio-muted font-normal">pour vous</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group p-7 rounded-2xl border border-portfolio-border bg-portfolio-surface hover:border-portfolio-accent/40 hover:bg-portfolio-surface-hover transition-all duration-300"
            >
              <div className="w-12 h-12 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-4xl text-portfolio-accent">
                  {s.icon}
                </span>
              </div>
              <h3 className="font-semibold text-portfolio-text mb-2 text-base">{s.title}</h3>
              <p className="text-sm text-portfolio-muted leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
