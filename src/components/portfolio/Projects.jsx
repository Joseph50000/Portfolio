import { motion } from "framer-motion";

const projects = [
  {
    title: "Système intelligent de gestion des plaintes",
    color: "text-[#f382ff]",
    problem: "Volume massif de requêtes clients traitées manuellement avec des délais de réponse longs.",
    solution: "Système de classification automatique par NLP et génération de réponses assistée par IA.",
    result: "Réduction de 70% du temps de traitement initial et amélioration de la satisfaction client.",
    tech: ["Python", "NLP", "React", "Node.js"],
    side: "left",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIwF5o8GgWiXMm7jA5PrJNQadIUJB-q1BNtDvzzCOyNIfxR8U6YMltPbykcO5AZcpXECvLFqxRtux54_ntK2aLU_KrCvALW5fTVmH0qTLc_-FII4OpJm1zjaWaRunyDXzl18yVAP8frMJGpzY5DBVy_Q1MdUOPC2x2bXeI7ARZx0W9UZ1p4gC7_AgH5OKespRQ5uvXhIsSstRNVWXTeXdWawHJCCEB0i0V_zFQvHLZxWyUoVk18ja53lUovheQn7JrW-P7Wk8d-do",
  },
  {
    title: "Analyse des risques — IMF",
    color: "text-[#af88ff]",
    problem: "Difficulté à évaluer la solvabilité des emprunteurs dans les zones à faible documentation.",
    solution: "Modèle prédictif basé sur des données alternatives et scoring comportemental via ML.",
    result: "Diminution du taux de défaut de 15% et accélération du processus de crédit.",
    tech: ["Python", "Pandas", "Laravel", "MySQL"],
    side: "right",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuABtvJCk_Rz9Gs4It-q6YWX0rVEwdwsTKYBnKMEZf5bAMhfK_YFdDkulUs8S6uYqbt_qzx6s7qG0PNVczOMjw6ZjsCw4Dj8oP5GmWNVDjdp7FYLCK-4D1MhwAOfAQQlRO8AC7fZJpuV6nww7kl1_1rlMJWkLEVLEFv68baoAQbnKl_fLyjIik8qDnn5-lhWVreHszJkzrzgElaGSr3x7td_PEWNjkv9PkgOFioAYEsShldwccX1zG6U9bEeCW1wbJ6MmqGmvkhiGW4",
  },
  {
    title: "Dashboard intelligent",
    color: "text-[#a1faff]",
    problem: "Manque de visibilité sur les performances métier en temps réel.",
    solution: "Dashboard avec indicateurs clés et capacité d'analyse avancée des données.",
    result: "Meilleure compréhension des données et décisions 3× plus rapides.",
    tech: ["React", "Python", "PostgreSQL", "API IA"],
    side: "left",
  },
];

function ProjectVisual({ color, image }) {
  if (image) {
    return (
      <div className="glass-card rounded-xl border border-[#48474a]/20 aspect-video relative overflow-hidden flex items-center justify-center group">
        <img alt="Project preview" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" src={image} />
        <div className="absolute inset-0 bg-gradient-to-tl from-[#0e0e10]/80 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div className="glass-card rounded-xl border border-[#48474a]/20 aspect-video relative overflow-hidden flex items-center justify-center">
      <div className={`w-24 h-24 rounded-full blur-3xl opacity-30 ${color === "text-[#f382ff]" ? "bg-[#f382ff]" : color === "text-[#af88ff]" ? "bg-[#af88ff]" : "bg-[#a1faff]"}`} />
      <div className="absolute inset-0 circuit-bg opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e10]/80 via-transparent to-transparent" />
      <span className={`relative z-10 text-6xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-r ${
        color === "text-[#f382ff]" ? "from-[#f382ff] to-[#af88ff]" :
        color === "text-[#af88ff]" ? "from-[#af88ff] to-[#f382ff]" :
        "from-[#a1faff] to-[#af88ff]"
      }`}>AI</span>
    </div>
  );
}

function ProjectContent({ p }) {
  return (
    <>
      <div className="space-y-3">
        <div className="bg-[#131315] p-4 rounded-lg">
          <span className="text-xs uppercase tracking-widest text-[#767577] block mb-1">Problème</span>
          <p className="text-sm text-[#f9f5f8]">{p.problem}</p>
        </div>
        <div className="bg-[#19191c] p-4 rounded-lg">
          <span className="text-xs uppercase tracking-widest text-[#af88ff] block mb-1">Solution</span>
          <p className="text-sm text-[#f9f5f8]">{p.solution}</p>
        </div>
        <div className="bg-[#1f1f22] p-4 rounded-lg border-l-2 border-[#a1faff]">
          <span className="text-xs uppercase tracking-widest text-[#a1faff] block mb-1">Résultat</span>
          <p className="text-sm font-bold text-[#f9f5f8]">{p.result}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <span key={t} className="px-3 py-1 bg-[#262528] rounded text-xs text-[#f9f5f8] border-l-2 border-[#af88ff]">{t}</span>
        ))}
      </div>
    </>
  );
}

export default function Projects() {
  return (
    <section id="projets" className="py-20 md:py-32 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <span className="text-xs tracking-[0.2em] uppercase text-[#a1faff] font-headline">Archive</span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#f9f5f8] mt-2">
            Projets Sélectionnés
          </h2>
        </motion.div>

        <div className="space-y-24">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {p.side === "left" ? (
                <>
                  <div className="lg:col-span-7"><ProjectVisual color={p.color} image={p.image} /></div>
                  <div className="lg:col-span-5 space-y-6">
                    <h3 className={`text-2xl font-headline font-bold ${p.color}`}>{p.title}</h3>
                    <ProjectContent p={p} />
                  </div>
                </>
              ) : (
                <>
                  <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
                    <h3 className={`text-2xl font-headline font-bold ${p.color}`}>{p.title}</h3>
                    <ProjectContent p={p} />
                  </div>
                  <div className="lg:col-span-7 order-1 lg:order-2"><ProjectVisual color={p.color} image={p.image} /></div>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
