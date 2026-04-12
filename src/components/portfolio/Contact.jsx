import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle, loading, success, error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      // 1. Envoi au mail (Formspree)
      const response = await fetch("https://formspree.io/f/mjgpzzrz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      // 2. Notification Telegram (Invisible pour l'utilisateur)
      const telegramToken = "8684494647:AAF3GPm-IAoCf8jTMp3WDxVJ47j66p2NmZY";
      const chatId = "7511381291";
      const text = `🚀 Nouveau message Portfolio\n\nNom: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`;
      
      await fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-16 md:py-28 px-6 bg-portfolio-surface">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="text-xs tracking-widest uppercase text-portfolio-accent font-medium">Contact</span>
          <h2 className="text-3xl md:text-5xl font-bold text-portfolio-text mt-3">Discutons de votre projet</h2>
          <p className="text-portfolio-muted mt-4 max-w-lg mx-auto">
            Vous avez un besoin d'automatisation, d'analyse de données ou d'intégration IA ? Parlons-en.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label className="text-xs font-medium text-portfolio-muted uppercase tracking-wider block mb-2">Nom</label>
              <input
                type="text" name="name" value={form.name} onChange={handleChange} required
                placeholder="Votre nom"
                className="w-full px-4 py-3 rounded-xl border border-portfolio-border bg-portfolio-bg text-portfolio-text placeholder-portfolio-muted/50 focus:outline-none focus:border-portfolio-accent transition-colors text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-portfolio-muted uppercase tracking-wider block mb-2">Email</label>
              <input
                type="email" name="email" value={form.email} onChange={handleChange} required
                placeholder="votre@email.com"
                className="w-full px-4 py-3 rounded-xl border border-portfolio-border bg-portfolio-bg text-portfolio-text placeholder-portfolio-muted/50 focus:outline-none focus:border-portfolio-accent transition-colors text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-portfolio-muted uppercase tracking-wider block mb-2">Message</label>
              <textarea
                name="message" value={form.message} onChange={handleChange} required rows={5}
                placeholder="Décrivez votre projet..."
                className="w-full px-4 py-3 rounded-xl border border-portfolio-border bg-portfolio-bg text-portfolio-text placeholder-portfolio-muted/50 focus:outline-none focus:border-portfolio-accent transition-colors text-sm resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-medium transition-all text-sm ${
                status === "success" ? "bg-green-600 text-white" : 
                status === "error" ? "bg-red-600 text-white" :
                "bg-portfolio-accent text-white hover:opacity-90"
              } disabled:opacity-50`}
            >
              {status === "loading" ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Envoi en cours...
                </span>
              ) : status === "success" ? (
                "Message envoyé ! ✓"
              ) : status === "error" ? (
                "Erreur, réessayez"
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Envoyer le message
                </>
              )}
            </button>

            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-green-600/10 border border-green-600/20 text-green-500 text-sm text-center"
              >
                Merci ! Votre message a bien été envoyé. <br />
                Je reviens vers vous sous 24h à 72h.
              </motion.div>
            )}
          </motion.form>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-2xl border border-portfolio-border bg-portfolio-bg">
              <h3 className="font-semibold text-portfolio-text mb-4">Disponible pour</h3>
              <ul className="space-y-3">
                {["Projets freelance", "Intégrations IA", "Développement full stack", "Conseil en automatisation"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-portfolio-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-portfolio-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <a href="mailto:hounyovibenoit18@gmail.com" className="flex items-center gap-4 p-4 rounded-xl border border-portfolio-border bg-portfolio-bg hover:border-portfolio-accent/40 transition-all group shadow-sm">
                <Mail className="w-5 h-5 text-portfolio-accent" />
                <span className="text-sm text-portfolio-text group-hover:text-portfolio-accent transition-colors font-headline">hounyovibenoit18@gmail.com</span>
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-portfolio-border bg-portfolio-bg hover:border-portfolio-accent/40 transition-all group shadow-sm">
                <Github className="w-5 h-5 text-portfolio-accent" />
                <span className="text-sm text-portfolio-text group-hover:text-portfolio-accent transition-colors font-headline">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/benoit-hounyovi-0794272a5/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-portfolio-border bg-portfolio-bg hover:border-portfolio-accent/40 transition-all group shadow-sm">
                <Linkedin className="w-5 h-5 text-portfolio-accent" />
                <span className="text-sm text-portfolio-text group-hover:text-portfolio-accent transition-colors font-headline">LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
