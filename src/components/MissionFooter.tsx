import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ASSETS, WorldId } from '../data/clidemyData';
import { LivingEarth } from './LivingEarth';
import { AnimatedButterfly, WaveDivider } from './StorybookDecorations';

interface MissionFooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectRealmFilter: (worldId: WorldId) => void;
}

const MISSION_PILLARS = [
  {
    value: '1 Billion',
    label: 'Minds empowered with climate knowledge by 2030',
  },
  {
    value: '3 Billion',
    label: 'Global learners equipped for regeneration by 2035',
  },
  {
    value: '30 Seconds',
    label: 'Bite-sized quizzes & Shorts that make science stick',
  },
];

export const MissionFooter: React.FC<MissionFooterProps> = ({
  onNavigate,
  onSelectRealmFilter,
}) => {
  return (
    <div className="relative bg-[#F6FBF8]">
      {/* Authentic www.clidemy.com "Ready to Take Real Climate Action?" Mission Section */}
      <section className="relative overflow-hidden py-16 sm:py-22">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span
            className="anim-bubble-rise absolute bottom-10 left-[12%] h-5 w-5 rounded-full border border-sky-300/80 bg-sky-100/40"
            style={{ animationDelay: '0s' }}
          />
          <span
            className="anim-bubble-rise absolute bottom-16 left-[18%] h-3.5 w-3.5 rounded-full border border-emerald-300/80 bg-emerald-100/40"
            style={{ animationDelay: '2.4s' }}
          />
          <AnimatedButterfly
            color="#38BDF8"
            accent="#BAE6FD"
            className="absolute top-12 right-[12%] hidden md:block"
            delay={1.4}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="text-center lg:col-span-8 lg:text-left"
            >
              <p className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold text-emerald-900 ring-1 ring-emerald-900/10">
                <img src={ASSETS.logoIcon} alt="" aria-hidden="true" className="h-4 w-4 object-contain" />
                The CliDemy Story
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F2419] sm:text-4xl">
                Ready to Take Real Climate Action?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-700 lg:mx-0">
                CliDemy is on a mission to bring climate education, skilling, and action to 1
                billion people by 2030 and 3 billion by 2035 through engaging stories, accessible
                data, and empowering knowledge.
              </p>

              <p className="mt-3 text-xs font-semibold tracking-wide text-emerald-800/85">
                For Parents &amp; Educators · Kid-Safe · 100% Ad-Free · Ages 6–12 · Real Climate Science
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <motion.button
                  type="button"
                  onClick={() => onNavigate('worlds')}
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 whitespace-nowrap"
                >
                  <span>Explore Video Realms</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-900/15 bg-white px-5 py-3 text-sm font-bold text-emerald-950 hover:bg-emerald-50/70 whitespace-nowrap"
                >
                  <span>Try 30-Second Challenge</span>
                </motion.button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-emerald-900/10 pt-7 sm:grid-cols-3">
                {MISSION_PILLARS.map((item) => (
                  <div key={item.value}>
                    <p className="font-display text-2xl font-extrabold tabular-nums text-emerald-800">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-slate-600">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Waving Living Earth Farewell Companion */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
              className="flex flex-col items-center justify-center pt-6 lg:col-span-4 lg:pt-0"
            >
              <LivingEarth
                size="md"
                pose="celebrating"
                bubblePosition="top"
                messages={[
                  'See you on our next adventure!',
                  'Together we keep Earth smiling!',
                  'Share a cool fact with a friend!',
                ]}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <WaveDivider fillColor="#0F291E" />

      {/* Authentic www.clidemy.com Structured Footer (Brand + Navigation + Video Realms + Calm Mode) */}
      <footer className="bg-[#0F291E] py-12 text-emerald-100/90">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hero');
              }}
              className="inline-flex items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <img
                src={ASSETS.logo}
                alt="CliDemy — The Climate Academy"
                className="h-11 w-auto object-contain"
              />
            </a>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-emerald-200/80">
              Climate Education for Children — empowering 1 billion learners by 2030 and 3 billion
              by 2035.
            </p>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display text-sm font-bold text-white">Navigation</h4>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { id: 'characters', label: 'Meet Riya (Guide)' },
                { id: 'worlds', label: 'CliDemy Miniature Map' },
                { id: 'stories', label: 'Shorts Universe' },
                { id: 'quiz', label: '30-Second Climate Quiz' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-emerald-200/85 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display text-sm font-bold text-white">Video Realms</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRealmFilter('microbes')}
                  className="cursor-pointer text-left text-emerald-200/85 transition-colors hover:text-white"
                >
                  Microbes Forest &amp; Bio-Recycling
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRealmFilter('solar')}
                  className="cursor-pointer text-left text-emerald-200/85 transition-colors hover:text-white"
                >
                  Solar City &amp; Agrivoltaics
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectRealmFilter('ev')}
                  className="cursor-pointer text-left text-emerald-200/85 transition-colors hover:text-white"
                >
                  EV Street &amp; Clean Mobility
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  className="cursor-pointer text-left text-emerald-200/85 transition-colors hover:text-white"
                >
                  Climate Data Matters in 30 Seconds
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright Bar */}
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <a
              href="https://www.youtube.com/@CliDemy"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CliDemy on YouTube"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/clidemy/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CliDemy on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="https://twitter.com/clidemy"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CliDemy on X"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-emerald-200/15 pt-6 text-xs text-emerald-200/65 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 CliDemy - The Climate Academy. All rights reserved.</p>
            <p>Designed for 1 Billion Climate Heroes</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
