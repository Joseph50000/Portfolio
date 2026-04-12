import { motion } from "framer-motion";

const categories = [
  { label: "Frontend", dot: "bg-[#f382ff]", items: ["React", "Vue.js", "HTML", "CSS", "JavaScript"] },
  { label: "Backend", dot: "bg-[#af88ff]", items: ["Node.js", "Laravel", "Spring Boot"] },
  { label: "IA / Data", dot: "bg-[#a1faff]", items: ["Python", "Pandas", "NumPy", "Machine Learning", "OpenAI API"] },
  { label: "Bases de données", dot: "bg-[#f382ff]", items: ["MySQL", "PostgreSQL"] },
  { label: "Outils", dot: "bg-[#af88ff]", items: ["Git", "GitHub", "Vercel", "Docker", "HuggingFace"] },
];

export default function Stack() {
  return (
    <section id="stack" className="py-12 md:py-32 px-4 md:px-8 bg-[#000000]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-20"
        >
          <span className="text-xs tracking-[0.2em] uppercase text-[#f382ff] font-headline">Stack Technique</span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#f9f5f8] mt-2">
            Maîtrise Technologique
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}
              className="space-y-4"
            >
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#adaaad] font-headline flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${cat.dot}`} />
                {cat.label}
              </h4>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <div
                    key={item}
                    className="px-3 py-1.5 bg-[#262528] rounded text-sm text-[#f9f5f8] hover:border-[#af88ff] border border-transparent transition-colors"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
