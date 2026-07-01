import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Target, Wrench, Trophy, AlertTriangle, ListChecks } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl border border-black/5 bg-white shadow-card transition-shadow duration-300 hover:shadow-lift"
    >
      {/* Preview header */}
      <div className="relative h-44 overflow-hidden border-b border-black/5 bg-gradient-to-br from-neutral-50 to-neutral-100">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-soft">
              <span className="font-display text-xl font-semibold text-accent">
                {project.name.charAt(0)}
              </span>
            </div>
            <p className="text-sm font-medium text-neutral-400">{project.category}</p>
          </div>
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-neutral-500 backdrop-blur-sm">
          Project {String(index + 1).padStart(2, '0')}
        </div>
      </div>

      <div className="p-8">
        <h3 className="font-display text-2xl font-semibold text-ink">{project.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">{project.overview}</p>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-6 pt-6">
                <div>
                  <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    <Target size={13} /> Testing Scope
                  </h4>
                  <ul className="space-y-1.5">
                    {project.testingScope.map((s, i) => (
                      <li key={i} className="flex gap-2 text-sm text-neutral-600">
                        <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    <ListChecks size={13} /> Responsibilities
                  </h4>
                  <ul className="space-y-1.5">
                    {project.responsibilities.map((r, i) => (
                      <li key={i} className="flex gap-2 text-sm text-neutral-600">
                        <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    <AlertTriangle size={13} /> Challenges
                  </h4>
                  <ul className="space-y-1.5">
                    {project.challenges.map((c, i) => (
                      <li key={i} className="flex gap-2 text-sm text-neutral-600">
                        <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-amber-400" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    <Trophy size={13} /> Key Results
                  </h4>
                  <ul className="space-y-1.5">
                    {project.results.map((r, i) => (
                      <li key={i} className="flex gap-2 text-sm text-neutral-600">
                        <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-green-500" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {project.tools.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-lg border border-black/5 bg-bg px-2.5 py-1 text-xs font-medium text-neutral-700"
              >
                <Wrench size={11} className="text-neutral-400" />
                {t}
              </span>
            ))}
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex-shrink-0 rounded-full border border-black/10 px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-bg"
          >
            <span className="flex items-center gap-1.5">
              {expanded ? 'Show less' : 'Details'}
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
              />
            </span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Projects</span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Featured work
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-neutral-500">
              A selection of projects I've tested end-to-end, ensuring quality and reliability.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
