import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { WorldId } from '../data/clidemyData';
import { LivingEarth } from './LivingEarth';
import { AnimatedButterfly, WaveDivider } from './StorybookDecorations';

interface MissionFooterProps {
  reduceMotion: boolean;
  onToggleReduceMotion: () => void;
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
  reduceMotion,
  onToggleReduceMotion,
  onNavigate,
  onSelectRealmFilter,
}) => {
  return (
    <div className="relative bg-[#F6FBF8]">
      {/* Authentic www.clidemy.com "Ready to Take Real Climate Action?" Mission Section */}
      <section className="relative overflow-hidden py-18 sm:py-22">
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
              className="lg:col-span-8"
            >
              <p className="text-sm font-semibold text-emerald-800">The CliDemy Story</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F2419] sm:text-4xl">
                Ready to Take Real Climate Action?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700">
                CliDemy is on a mission to bring climate education, skilling, and action to 1
                billion people by 2030 and 3 billion by 2035 through engaging stories, accessible
                data, and empowering knowledge.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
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
            <p className="font-display text-2xl font-extrabold tracking-tight text-white">
              Cli<span className="text-sky-400">Demy</span>
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-emerald-200/80">
              Climate Education for Children — empowering 1 billion learners by 2030 and 3 billion
              by 2035.
            </p>
            <button
              type="button"
              onClick={onToggleReduceMotion}
              aria-pressed={reduceMotion}
              className="mt-5 cursor-pointer rounded-xl border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-2 text-xs font-semibold text-emerald-100 transition-colors hover:border-emerald-300/60 hover:bg-emerald-900/60 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {reduceMotion ? 'Animations: Calm Mode On' : 'Animations: Full Magic'}
            </button>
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
      </footer>
    </div>
  );
};
