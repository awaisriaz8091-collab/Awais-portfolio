import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

export function Skills() {
  return (
    <section id="skills" className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Skills</span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Technical expertise
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-neutral-500">
              A focused toolkit built across manual testing, API validation, and automation.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, i) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-black/5 bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/5 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <Icon size={20} className="text-accent transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink">{group.title}</h3>
                  <ul className="mt-3 space-y-1.5">
                    {group.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2 text-sm text-neutral-600">
                        <span className="h-1 w-1 rounded-full bg-accent/50" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
