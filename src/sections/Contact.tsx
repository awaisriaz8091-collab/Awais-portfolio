import { useState } from 'react';
import { Mail, MapPin, Linkedin, Send, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal, Magnetic } from '../components/Reveal';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 3000);
  }

  return (
    <section id="contact" className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="mb-12 text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent">Contact</span>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Let's work together
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-neutral-500">
              Open to QA Engineer roles and freelance testing opportunities.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Left: Info card with photo */}
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-card">
                <div className="relative h-40 overflow-hidden bg-gradient-to-br from-accent/10 to-transparent">
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
                    <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-soft">
                      <img src={PROFILE.photo} alt={PROFILE.name} className="h-full w-full object-cover" loading="lazy" />
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-12 text-center">
                  <h3 className="font-display text-xl font-semibold text-ink">{PROFILE.name}</h3>
                  <p className="text-sm text-neutral-500">{PROFILE.role}</p>

                  <div className="mt-6 space-y-3 text-left">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-3 rounded-xl border border-black/5 bg-bg p-3 text-sm text-neutral-700 transition-colors hover:border-accent/20 hover:bg-accent/5"
                    >
                      <Mail size={16} className="text-accent" />
                      {PROFILE.email}
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-black/5 bg-bg p-3 text-sm text-neutral-700 transition-colors hover:border-accent/20 hover:bg-accent/5"
                    >
                      <Linkedin size={16} className="text-accent" />
                      LinkedIn Profile
                    </a>
                    <div className="flex items-center gap-3 rounded-xl border border-black/5 bg-bg p-3 text-sm text-neutral-700">
                      <MapPin size={16} className="text-accent" />
                      {PROFILE.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <form
                onSubmit={handleSubmit}
                className="h-full rounded-3xl border border-black/5 bg-white p-8 shadow-card"
              >
                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-ink">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-black/10 bg-bg px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-neutral-400 focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/10"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-ink">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-black/10 bg-bg px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-neutral-400 focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/10"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-ink">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project or role..."
                      className="w-full resize-none rounded-xl border border-black/10 bg-bg px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-neutral-400 focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/10"
                    />
                  </div>

                  <Magnetic strength={0.2}>
                    <button
                      type="submit"
                      disabled={sent}
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white shadow-soft transition-all hover:shadow-lift disabled:bg-green-600"
                    >
                      {sent ? (
                        <>
                          <CheckCircle2 size={16} />
                          Message sent
                        </>
                      ) : (
                        <>
                          Send message
                          <Send size={15} className="transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                  </Magnetic>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
