import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Sparkles } from 'lucide-react';
import { ABOUT } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

export function About() {
  return (
    <section id="about" className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">About</span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              A bit about me
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left: Summary + Photo */}
          <div className="space-y-8">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-white p-8 shadow-card">
                <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-accent/5" />
                <h3 className="mb-4 font-display text-xl font-semibold text-ink">Professional Summary</h3>
                <p className="text-base leading-relaxed text-neutral-600">{ABOUT.summary}</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-black/5 bg-white p-8 shadow-card">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                    <BookOpen size={18} className="text-accent" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink">Current Learning</h3>
                </div>
                <p className="text-base leading-relaxed text-neutral-600">{ABOUT.learning}</p>
              </div>
            </Reveal>
          </div>

          {/* Right: Education + Career Journey */}
          <div className="space-y-8">
            <Reveal>
              <div className="rounded-3xl border border-black/5 bg-white p-8 shadow-card">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                    <GraduationCap size={18} className="text-accent" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink">Education</h3>
                </div>
                <div className="space-y-4">
                  {ABOUT.education.map((edu) => (
                    <div key={edu.degree} className="border-l-2 border-accent/20 pl-4">
                      <p className="font-medium text-ink">{edu.degree}</p>
                      <p className="text-sm text-neutral-500">{edu.institution}</p>
                      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-accent">
                        {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-black/5 bg-white p-8 shadow-card">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                    <Sparkles size={18} className="text-accent" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink">Career Journey</h3>
                </div>
                <div className="relative space-y-6 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-black/10">
                  {ABOUT.journey.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15, duration: 0.6 }}
                      className="relative pl-8"
                    >
                      <span className="absolute left-0 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-accent bg-bg">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      </span>
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">{item.year}</p>
                      <p className="mt-1 font-medium text-ink">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-500">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Quick stats */}
        <Reveal delay={0.2}>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: 'Years Experience', value: '1+' },
              { label: 'Defects Reported', value: '200+' },
              { label: 'Test Cases Written', value: '150+' },
              { label: 'Projects Tested', value: '3+' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-black/5 bg-white p-6 text-center shadow-soft"
              >
                <p className="font-display text-3xl font-semibold text-ink">{stat.value}</p>
                <p className="mt-1 text-sm text-neutral-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
