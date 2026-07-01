import { motion } from 'framer-motion';
import { Download, Eye, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal, Magnetic } from '../components/Reveal';

export function Resume() {
  return (
    <section id="resume" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <div className="mb-12 text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Resume</span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              My resume
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-bg p-8 shadow-card sm:p-12">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-full bg-accent/5" />

            <div className="relative flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-soft">
                  <FileText size={28} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">Awais Riaz — Resume</h3>
                  <p className="mt-1 text-sm text-neutral-500">PDF · Updated 2025</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Magnetic>
                  <a
                    href={PROFILE.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white shadow-soft transition-all hover:shadow-lift"
                  >
                    <Eye size={16} />
                    View Resume
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={PROFILE.resume}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium text-ink transition-all hover:border-black/20 hover:shadow-soft"
                  >
                    <Download size={16} />
                    Download
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Preview strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative mt-8 overflow-hidden rounded-2xl border border-black/5 bg-white p-6"
            >
              <div className="space-y-3">
                <div className="h-3 w-1/3 rounded-full bg-neutral-200" />
                <div className="h-2 w-2/3 rounded-full bg-neutral-100" />
                <div className="h-2 w-3/4 rounded-full bg-neutral-100" />
                <div className="h-2 w-1/2 rounded-full bg-neutral-100" />
                <div className="pt-2" />
                <div className="h-3 w-1/4 rounded-full bg-neutral-200" />
                <div className="h-2 w-3/5 rounded-full bg-neutral-100" />
                <div className="h-2 w-2/3 rounded-full bg-neutral-100" />
                <div className="h-2 w-1/3 rounded-full bg-neutral-100" />
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
