import { Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <a href="#hero" className="font-display text-lg font-semibold tracking-tight text-ink">
              Awais<span className="text-accent">.</span>
            </a>
            <p className="mt-1 text-sm text-neutral-500">
              SQA Engineer · {PROFILE.location}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition-colors hover:border-accent hover:text-accent"
              aria-label="Email"
            >
              <Mail size={17} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition-colors hover:border-accent hover:text-accent"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <a
              href="#hero"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition-colors hover:border-accent hover:text-accent"
              aria-label="Back to top"
            >
              <ArrowUp size={17} />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-black/5 pt-6 text-center">
          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
