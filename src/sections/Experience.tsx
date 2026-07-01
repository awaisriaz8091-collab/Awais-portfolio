import { motion } from 'framer-motion';
import { Building2, MapPin, CheckCircle2, Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

export function Experience() {
  return (
    <section id="experience" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Experience</span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Professional journey
            </h2>
          </div>
        </Reveal>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent/30 via-black/10 to-transparent md:left-1/2 md:-translate-x-1/2" />

          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-12 pl-12 md:pl-0"
            >
              {/* Node */}
              <div className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent bg-white shadow-soft md:left-1/2 md:-translate-x-1/2">
                <Briefcase size={14} className="text-accent" />
              </div>

              <div className="md:grid md:grid-cols-2 md:gap-12">
                {/* Spacer for alternating layout on desktop */}
                <div className={i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:order-2 md:pl-12'}>
                  <div className="group rounded-3xl border border-black/5 bg-bg p-8 shadow-card transition-all duration-300 hover:shadow-lift hover:-translate-y-1">
                    <div className={`flex items-center gap-2 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                        {exp.duration}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-ink">{exp.role}</h3>
                    <div className={`mt-2 flex items-center gap-3 text-sm text-neutral-500 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <span className="inline-flex items-center gap-1">
                        <Building2 size={14} /> {exp.company}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={14} /> {exp.location}
                      </span>
                    </div>

                    <div className="mt-6 space-y-5">
                      <div>
                        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Responsibilities
                        </h4>
                        <ul className="space-y-2">
                          {exp.responsibilities.map((r, j) => (
                            <li key={j} className="flex gap-2 text-sm leading-relaxed text-neutral-600">
                              <span className={`mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent ${i % 2 === 0 ? 'md:order-2 md:ml-2' : ''}`} />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Achievements
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((a, j) => (
                            <li key={j} className="flex gap-2 text-sm leading-relaxed text-neutral-600">
                              <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0 text-green-500" />
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Technologies
                        </h4>
                        <div className={`flex flex-wrap gap-2 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                          {exp.technologies.map((t) => (
                            <span
                              key={t}
                              className="rounded-lg border border-black/5 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
