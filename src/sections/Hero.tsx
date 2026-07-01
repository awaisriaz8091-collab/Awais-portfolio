import { motion } from 'framer-motion';
import { Bug, CheckCircle2, Code2, FileText, Terminal, ArrowDown, Mail, FolderGit2, FileBadge } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Magnetic } from '../components/Reveal';

const FLOATING_ICONS = [
  { Icon: Bug, x: '8%', y: '20%', delay: 0, duration: 12, size: 28 },
  { Icon: CheckCircle2, x: '85%', y: '15%', delay: 1.5, duration: 14, size: 32 },
  { Icon: Code2, x: '12%', y: '70%', delay: 0.8, duration: 11, size: 26 },
  { Icon: Terminal, x: '88%', y: '65%', delay: 2, duration: 13, size: 30 },
  { Icon: FileText, x: '20%', y: '45%', delay: 1, duration: 15, size: 24 },
  { Icon: CheckCircle2, x: '75%', y: '40%', delay: 2.5, duration: 10, size: 22 },
];

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-bg noise">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(250,250,250,0.9) 70%)',
        }}
      />

      {/* Floating QA icons */}
      {FLOATING_ICONS.map(({ Icon, x, y, delay, duration, size }, i) => (
        <motion.div
          key={i}
          className="absolute text-accent/20"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1, y: [0, -20, 0] }}
          transition={{
            opacity: { delay: delay + 0.5, duration: 1 },
            scale: { delay: delay + 0.5, duration: 1 },
            y: { delay, duration, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <Icon size={size} strokeWidth={1.5} />
        </motion.div>
      ))}

      {/* Animated flow lines */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.07]" preserveAspectRatio="none">
        <motion.path
          d="M0,300 Q400,200 800,350 T1600,300"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2"
          strokeDasharray="8 8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1, strokeDashoffset: [0, -100] }}
          transition={{
            pathLength: { duration: 3, delay: 0.5 },
            strokeDashoffset: { duration: 8, repeat: Infinity, ease: 'linear' },
          }}
        />
        <motion.path
          d="M0,500 Q500,600 1000,450 T2000,500"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2"
          strokeDasharray="8 8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1, strokeDashoffset: [0, 100] }}
          transition={{
            pathLength: { duration: 3, delay: 1 },
            strokeDashoffset: { duration: 10, repeat: Infinity, ease: 'linear' },
          }}
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-1.5 text-sm text-neutral-600 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          Available for opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-center text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {PROFILE.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-4 text-center text-xl text-neutral-500 sm:text-2xl"
        >
          {PROFILE.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-6 max-w-xl text-center text-base leading-relaxed text-neutral-600 text-balance"
        >
          {PROFILE.tagline}
        </motion.p>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10"
        >
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-accent/20 to-transparent blur-2xl" />
          <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-white shadow-lift sm:h-48 sm:w-48">
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white shadow-soft transition-all hover:shadow-lift"
            >
              <FileBadge size={16} />
              View Resume
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium text-ink transition-all hover:border-black/20 hover:shadow-soft"
            >
              <FolderGit2 size={16} />
              Explore Projects
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium text-ink transition-all hover:border-black/20 hover:shadow-soft"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </Magnetic>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-neutral-400"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
