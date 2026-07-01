import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  Globe,
  Layers,
  Gauge,
  CheckCircle2,
  Clock,
  DollarSign,
  Cpu,
  Zap,
  ArrowRight,
  Info,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';

const PROJECT_TYPES = [
  { value: 'landing', label: 'Landing Page', baseCost: 800, baseDays: 7 },
  { value: 'business', label: 'Business Website', baseCost: 2500, baseDays: 21 },
  { value: 'ecommerce', label: 'E-Commerce Store', baseCost: 6000, baseDays: 45 },
  { value: 'webapp', label: 'Web Application', baseCost: 12000, baseDays: 75 },
  { value: 'dashboard', label: 'Admin Dashboard', baseCost: 8000, baseDays: 60 },
];

const COMPLEXITY = [
  { value: 'simple', label: 'Simple', multiplier: 1, priority: 'Standard' },
  { value: 'moderate', label: 'Moderate', multiplier: 1.5, priority: 'Balanced' },
  { value: 'advanced', label: 'Advanced', multiplier: 2.2, priority: 'High' },
  { value: 'enterprise', label: 'Enterprise', multiplier: 3, priority: 'Critical' },
];

const FEATURES = [
  { id: 'auth', label: 'Authentication', cost: 1200, days: 8 },
  { id: 'admin', label: 'Admin Panel', cost: 2000, days: 12 },
  { id: 'dashboard', label: 'Dashboard', cost: 1800, days: 10 },
  { id: 'cms', label: 'CMS', cost: 1500, days: 9 },
  { id: 'booking', label: 'Booking System', cost: 2200, days: 14 },
  { id: 'payment', label: 'Payment Gateway', cost: 1500, days: 8 },
  { id: 'api', label: 'API Integration', cost: 1300, days: 7 },
  { id: 'contact', label: 'Contact Form', cost: 300, days: 2 },
  { id: 'animations', label: 'Advanced Animations', cost: 900, days: 5 },
];

const TECH_STACKS: Record<string, string[]> = {
  landing: ['React', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
  business: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
  ecommerce: ['Next.js', 'TypeScript', 'Stripe', 'Supabase', 'Tailwind CSS'],
  webapp: ['React', 'TypeScript', 'Node.js', 'Supabase', 'Tailwind CSS', 'Docker'],
  dashboard: ['React', 'TypeScript', 'Recharts', 'Supabase', 'Tailwind CSS'],
};

interface Result {
  cost: number;
  days: number;
  stack: string[];
  complexity: string;
  priority: string;
}

export function Estimator() {
  const [url, setUrl] = useState('');
  const [projectType, setProjectType] = useState('business');
  const [pages, setPages] = useState(5);
  const [complexity, setComplexity] = useState('moderate');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  function toggleFeature(id: string) {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }

  function calculate() {
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const type = PROJECT_TYPES.find((t) => t.value === projectType)!;
      const comp = COMPLEXITY.find((c) => c.value === complexity)!;

      let cost = type.baseCost;
      let days = type.baseDays;

      // Pages factor
      const pageFactor = Math.max(1, pages / 5);
      cost += type.baseCost * 0.1 * (pageFactor - 1);
      days += Math.ceil((pages - 5) * 0.5);

      // Features
      selectedFeatures.forEach((id) => {
        const f = FEATURES.find((ft) => ft.id === id);
        if (f) {
          cost += f.cost;
          days += f.days;
        }
      });

      // Complexity multiplier
      cost = Math.round((cost * comp.multiplier) / 50) * 50;
      days = Math.ceil(days * (0.7 + comp.multiplier * 0.15));

      setResult({
        cost,
        days,
        stack: TECH_STACKS[projectType],
        complexity: comp.label,
        priority: comp.priority,
      });
      setLoading(false);
    }, 900);
  }

  return (
    <section id="estimator" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="mb-12 text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Estimator</span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Website Cost & Timeline Estimator
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-neutral-500">
              Get an instant estimated development cost and timeline for your project.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-3xl border border-black/5 bg-bg shadow-card">
            {/* Form */}
            <div className="p-8 sm:p-10">
              <div className="grid gap-6 md:grid-cols-2">
                {/* URL */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-ink">
                    Website URL <span className="text-neutral-400">(optional)</span>
                  </label>
                  <div className="relative">
                    <Globe size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="text"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://example.com"
                      className="w-full rounded-xl border border-black/10 bg-white py-3 pl-11 pr-4 text-sm text-ink outline-none transition-all placeholder:text-neutral-400 focus:border-accent focus:ring-2 focus:ring-accent/10"
                    />
                  </div>
                </div>

                {/* Project Type */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-ink">Project Type</label>
                  <div className="relative">
                    <Layers size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-black/10 bg-white py-3 pl-11 pr-10 text-sm text-ink outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/10"
                    >
                      {PROJECT_TYPES.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Pages */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-ink">
                    Number of Pages: <span className="text-accent">{pages}</span>
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={50}
                    value={pages}
                    onChange={(e) => setPages(Number(e.target.value))}
                    className="mt-3 w-full accent-accent"
                  />
                  <div className="mt-1 flex justify-between text-xs text-neutral-400">
                    <span>1</span>
                    <span>50</span>
                  </div>
                </div>

                {/* Complexity */}
                <div className="md:col-span-2">
                  <label className="mb-3 block text-sm font-medium text-ink">Complexity Level</label>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {COMPLEXITY.map((c) => (
                      <button
                        key={c.value}
                        onClick={() => setComplexity(c.value)}
                        className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                          complexity === c.value
                            ? 'border-accent bg-accent/5 text-accent shadow-soft'
                            : 'border-black/10 bg-white text-neutral-600 hover:border-black/20'
                        }`}
                      >
                        <Gauge size={15} />
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="md:col-span-2">
                  <label className="mb-3 block text-sm font-medium text-ink">Additional Features</label>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {FEATURES.map((f) => {
                      const active = selectedFeatures.includes(f.id);
                      return (
                        <button
                          key={f.id}
                          onClick={() => toggleFeature(f.id)}
                          className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                            active
                              ? 'border-accent bg-accent/5 text-ink shadow-soft'
                              : 'border-black/10 bg-white text-neutral-600 hover:border-black/20'
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border transition-all ${
                              active ? 'border-accent bg-accent text-white' : 'border-neutral-300'
                            }`}
                          >
                            {active && <CheckCircle2 size={13} />}
                          </span>
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Estimate button */}
              <div className="mt-8 flex justify-center">
                <button
                  onClick={calculate}
                  disabled={loading}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-3.5 text-sm font-medium text-white shadow-soft transition-all hover:shadow-lift disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <Calculator size={16} />
                      </motion.span>
                      Calculating...
                    </>
                  ) : (
                    <>
                      Estimate Project
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Results */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-black/5"
                >
                  <div className="bg-gradient-to-b from-bg to-white p-8 sm:p-10">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                    >
                      {/* Cost */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft"
                      >
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-green-50">
                          <DollarSign size={18} className="text-green-600" />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Estimated Cost
                        </p>
                        <p className="mt-1 font-display text-3xl font-semibold text-ink">
                          ${result.cost.toLocaleString()}
                        </p>
                      </motion.div>

                      {/* Timeline */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft"
                      >
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                          <Clock size={18} className="text-accent" />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Estimated Timeline
                        </p>
                        <p className="mt-1 font-display text-3xl font-semibold text-ink">
                          {result.days} days
                        </p>
                      </motion.div>

                      {/* Priority */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft sm:col-span-2 lg:col-span-1"
                      >
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
                          <Zap size={18} className="text-amber-600" />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Development Priority
                        </p>
                        <p className="mt-1 font-display text-3xl font-semibold text-ink">
                          {result.priority}
                        </p>
                      </motion.div>

                      {/* Tech Stack */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft sm:col-span-2"
                      >
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100">
                          <Cpu size={18} className="text-neutral-700" />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Recommended Tech Stack
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {result.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-black/5 bg-bg px-3 py-1.5 text-sm font-medium text-neutral-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>

                      {/* Complexity */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft"
                      >
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50">
                          <Gauge size={18} className="text-purple-600" />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                          Project Complexity
                        </p>
                        <p className="mt-1 font-display text-3xl font-semibold text-ink">
                          {result.complexity}
                        </p>
                      </motion.div>
                    </motion.div>

                    {/* Disclaimer */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200/50 bg-amber-50/50 p-4"
                    >
                      <Info size={16} className="mt-0.5 flex-shrink-0 text-amber-600" />
                      <p className="text-sm leading-relaxed text-amber-800">
                        This is an approximate estimate. Final pricing and timeline will be confirmed after a
                        detailed project discussion.
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
