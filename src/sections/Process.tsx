import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative mx-auto max-w-4xl px-6">
        <Reveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Process</span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              QA testing workflow
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-neutral-500">
              A structured approach to delivering quality at every stage of the development lifecycle.
            </p>
          </div>
        </Reveal>

        <div className="relative">
          {PROCESS_STEPS.map((step, i) => (
            <div key={i}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex items-start gap-5 rounded-2xl border border-black/5 bg-bg p-6 shadow-soft transition-all duration-300 hover:shadow-card"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-ink font-display text-lg font-semibold text-white">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">{step.description}</p>
                </div>
              </motion.div>

              {i < PROCESS_STEPS.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="flex justify-center py-2"
                >
                  <motion.div
                    animate={{ y: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-neutral-300"
                  >
                    <ArrowDown size={20} />
                  </motion.div>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
