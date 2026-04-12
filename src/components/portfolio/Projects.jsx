import { motion } from "framer-motion";

const projects = [
  {
    title: "Analyse intelligente de données",
    color: "text-[#a1faff]",
    problem: "Les entreprises disposent de données mais peinent à en tirer des informations utiles.",
    solution: "Développement d’un outil capable d’analyser automatiquement des fichiers de données et de générer des insights exploitables grâce à l’intelligence artificielle.",
    result: "Amélioration de la prise de décision grâce à une meilleure compréhension des données.",
    tech: ["React", "Python (Pandas)", "API IA"],
    side: "left",
    image: "/projects/datalens_analysis.png",
    link: "https://data-lens-lilac.vercel.app/",
  },
  {
    title: "Assistant IA pour support métier",
    color: "text-[#af88ff]",
    problem: "Les équipes passent trop de temps à répondre aux mêmes questions.",
    solution: "Développement d’un assistant intelligent capable de répondre automatiquement en s’appuyant sur une base de connaissances interne.",
    result: "Réduction du temps de traitement et amélioration de la productivité.",
    tech: ["React", "Python", "API IA"],
    side: "right",
    image: "/projects/bizbot_chat.png",
    link: "https://bizbot-chatai.vercel.app/",
  },
];

function ProjectVisual({ color, image }) {
  if (image) {
    return (
      <div className="glass-card rounded-xl border border-[#48474a]/20 aspect-video relative overflow-hidden flex items-center justify-center group">
        <img alt="Project preview" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={image} />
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="px-3 py-1 bg-[#262528] rounded text-xs text-[#f9f5f8] border-l-2 border-[#af88ff]">{t}</span>
          ))}
        </div>
        {p.link && (
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-bold text-[#f9f5f8] hover:text-[#a1faff] transition-colors group"
          >
            Voir le projet
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </a>
        )}
      </div>
    </>
  );
}

export default function Projects() {
  return (
    <section id="projets" className="py-12 md:py-32 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="mb-12 md:mb-20"
        >
          <span className="text-xs tracking-[0.2em] uppercase text-[#a1faff] font-headline">Archive</span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#f9f5f8] mt-2">
            Projets Sélectionnés
          </h2>
        </motion.div>

        <div className="space-y-16 md:space-y-24">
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
