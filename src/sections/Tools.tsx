import { motion } from 'framer-motion';
import { TOOLS } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

export function Tools() {
  return (
    <section id="tools" className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Tools</span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Tools & technologies
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-neutral-500">
              The tools I use daily to test, track, and deliver quality software.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {TOOLS.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="group flex flex-col items-center justify-center rounded-2xl border border-black/5 bg-white p-6 text-center shadow-soft transition-shadow duration-300 hover:shadow-lift"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-neutral-50 to-neutral-100 font-display text-lg font-semibold text-ink transition-colors duration-300 group-hover:from-accent/10 group-hover:to-accent/5 group-hover:text-accent">
                {tool.name.charAt(0)}
              </div>
              <p className="text-sm font-medium text-ink">{tool.name}</p>
              <p className="mt-0.5 text-xs text-neutral-400">{tool.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
