import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, MessageCircle, Play } from 'lucide-react';
import { ASSETS, DR_ROOT_MESSAGES, RIYA_MESSAGES, RIYA_TRAITS } from '../data/clidemyData';
import { LivingEarth } from './LivingEarth';
import { SparkleStar } from './StorybookDecorations';

interface CharactersSectionProps {
  onStartLearning: () => void;
  onExploreShorts: () => void;
}

export const CharactersSection: React.FC<CharactersSectionProps> = ({
  onStartLearning,
  onExploreShorts,
}) => {
  const [riyaIdx, setRiyaIdx] = useState(0);
  const [riyaReacting, setRiyaReacting] = useState(false);

  const [rootIdx, setRootIdx] = useState(0);
  const [rootReacting, setRootReacting] = useState(false);

  const [riyaImgOk, setRiyaImgOk] = useState(true);
  const [rootImgOk, setRootImgOk] = useState(true);

  const triggerRiya = () => {
    setRiyaReacting(true);
    setRiyaIdx((prev) => (prev + 1) % RIYA_MESSAGES.length);
    window.setTimeout(() => setRiyaReacting(false), 750);
  };

  const triggerRoot = () => {
    setRootReacting(true);
    setRootIdx((prev) => (prev + 1) % DR_ROOT_MESSAGES.length);
    window.setTimeout(() => setRootReacting(false), 750);
  };

  return (
    <section id="characters" className="relative overflow-hidden bg-[#EEF8F2] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Authentic www.clidemy.com "Hi! I'm Riya." Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-800 ring-1 ring-emerald-900/10">
            Meet Riya (Your Guide) · Dr. Root · Living Earth
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F2419] sm:text-4xl">
            “Hi! I’m Riya.”
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            I will be your guide inside CliDemy. No boring lectures — just wild discoveries, super
            microbes, and the real solutions to protect our planet!
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              onClick={onStartLearning}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <span>Start Learning with Riya</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>
            <motion.button
              type="button"
              onClick={onExploreShorts}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-900/15 bg-white px-5 py-2.5 text-sm font-bold text-emerald-950 hover:bg-emerald-50/70 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <Play className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <span>Explore Shorts</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Cardless 2-Column Storybook Character Stage: Riya & Dr. Root */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
          {/* === RIYA (CARDLESS STAGE) === */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative flex w-full max-w-[270px] justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-b from-sky-200/60 via-emerald-200/45 to-transparent blur-2xl"
              />
              <motion.button
                type="button"
                onClick={triggerRiya}
                aria-label="Wave to Riya"
                animate={
                  riyaReacting
                    ? { y: [0, -14, 0, -6, 0], rotate: [0, -3.5, 3.5, 0] }
                    : { y: [0, -6, 0], rotate: [0, 0.9, 0, -0.9, 0] }
                }
                transition={
                  riyaReacting
                    ? { duration: 0.72, ease: 'easeInOut' }
                    : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
                }
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="relative z-10 w-full cursor-pointer overflow-hidden rounded-t-full rounded-b-[2.5rem] border-[6px] border-white bg-gradient-to-b from-sky-100 to-emerald-50 shadow-[0_24px_48px_-16px_rgba(15,36,25,0.22)] focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500"
              >
                {riyaImgOk ? (
                  <img
                    src={ASSETS.riya}
                    alt="Riya, your curious explorer guide at CliDemy"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setRiyaImgOk(false)}
                    className="aspect-[4/4.2] w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/4.2] items-center justify-center font-display text-xl font-bold text-emerald-900">
                    Riya
                  </div>
                )}
              </motion.button>
              <SparkleStar size={18} color="#FACC15" className="absolute top-3 right-2 z-20" delay="0.5s" />
            </div>

            <div className="mt-6 flex max-w-md flex-col items-center">
              <p className="text-xs font-bold tracking-wide text-emerald-700 uppercase">
                Your Guide · Curious Explorer
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-[#0F2419] sm:text-3xl">
                Riya
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Riya turns complex climate science into everyday “eureka!” moments across solar
                physics, battery chemistry, and living ecosystems.
              </p>

              <motion.div
                layout
                transition={{ duration: 0.2 }}
                className="mt-4 w-full rounded-2xl bg-white/90 px-4 py-3 text-sm font-medium text-emerald-950 shadow-xs ring-1 ring-emerald-900/8"
              >
                <AnimatePresence mode="wait">
                  <motion.p
                    key={riyaIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    “{RIYA_MESSAGES[riyaIdx]}”
                  </motion.p>
                </AnimatePresence>
              </motion.div>

              <motion.button
                type="button"
                onClick={triggerRiya}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Wave to Riya</span>
              </motion.button>
            </div>
          </motion.div>

          {/* === DR. ROOT (CARDLESS STAGE) === */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22, delay: 0.1 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative flex w-full max-w-[270px] justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-b from-amber-200/60 via-emerald-200/45 to-transparent blur-2xl"
              />
              <motion.button
                type="button"
                onClick={triggerRoot}
                aria-label="Ask Dr. Root"
                animate={
                  rootReacting
                    ? { y: [0, -12, 0, -5, 0], rotate: [0, 3, -3, 0] }
                    : { y: [0, -5, 0], rotate: [0, -1, 0, 1, 0] }
                }
                transition={
                  rootReacting
                    ? { duration: 0.72, ease: 'easeInOut' }
                    : { duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }
                }
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="relative z-10 w-full cursor-pointer overflow-hidden rounded-t-full rounded-b-[2.5rem] border-[6px] border-white bg-gradient-to-b from-amber-50 to-emerald-50 shadow-[0_24px_48px_-16px_rgba(15,36,25,0.22)] focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-500"
              >
                {rootImgOk ? (
                  <img
                    src={ASSETS.drRoot}
                    alt="Dr. Root holding a glowing glass jar of helpful forest microbes"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setRootImgOk(false)}
                    className="aspect-[4/4.2] w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/4.2] items-center justify-center font-display text-xl font-bold text-emerald-900">
                    Dr. Root
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="anim-sun-glow pointer-events-none absolute bottom-[12%] left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-emerald-400/35 blur-xl"
                />
              </motion.button>
              <SparkleStar size={17} color="#4ADE80" className="absolute bottom-6 right-2 z-20" delay="1.1s" />
            </div>

            <div className="mt-6 flex max-w-md flex-col items-center">
              <p className="text-xs font-bold tracking-wide text-amber-800 uppercase">
                Microbes Forest Mentor · Botanical Scientist
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-[#0F2419] sm:text-3xl">
                Dr. Root
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Co-starring alongside Riya in animated stories, Dr. Root reveals how microscopic
                cleanup crews turn waste into clean biogas and restore nature.
              </p>

              <motion.div
                layout
                transition={{ duration: 0.2 }}
                className="mt-4 w-full rounded-2xl bg-white/90 px-4 py-3 text-sm font-medium text-amber-950 shadow-xs ring-1 ring-amber-900/10"
              >
                <AnimatePresence mode="wait">
                  <motion.p
                    key={rootIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    “{DR_ROOT_MESSAGES[rootIdx]}”
                  </motion.p>
                </AnimatePresence>
              </motion.div>

              <motion.button
                type="button"
                onClick={triggerRoot}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-amber-700 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Ask Dr. Root</span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Dedicated Open Living Planet Earth Companion Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 flex flex-col items-center gap-6 rounded-[2.25rem] bg-gradient-to-r from-[#E0F2FE]/85 via-white/80 to-[#DCFCE7]/75 px-6 py-8 ring-1 ring-sky-900/10 sm:flex-row sm:justify-between sm:px-10"
        >
          <div className="flex shrink-0 flex-col items-center pt-6 sm:pt-4">
            <LivingEarth
              size="lg"
              pose="curious"
              bubblePosition="top"
              messages={[
                'Tickles! Tap me again!',
                'Did you know 71% of me is ocean?',
                'Let’s explore all three worlds!',
                'You’re an awesome planet protector!',
              ]}
            />
            <span className="mt-2 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-sky-900 shadow-xs ring-1 ring-sky-900/10">
              Tap Earth for a surprise!
            </span>
          </div>

          <div className="max-w-xl text-center sm:text-left">
            <p className="text-xs font-bold tracking-wide text-sky-700 uppercase">
              Living Planet Companion · Always Ready to Wave
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold text-[#0F2419] sm:text-3xl">
              Living Planet Earth
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Our cheerful home planet floats beside Riya across every adventure—blinking, waving,
              and cheering every new climate secret you unlock.{' '}
              <strong className="font-bold text-sky-900">Tap Earth for a surprise greeting!</strong>
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
              <motion.button
                type="button"
                onClick={onStartLearning}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-sky-700 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
              >
                <span>Explore Earth’s Worlds</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Riya's 5 Authentic CliDemy Traits Ribbon (Snap-scroll on mobile, 5-up on desktop) */}
        <div className="mt-12 border-t border-emerald-900/10 pt-10">
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden touch-pan-x pt-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:pt-0 lg:pb-0">
            {RIYA_TRAITS.map((trait, idx) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="w-[78%] shrink-0 snap-start rounded-2xl bg-white/90 p-5 shadow-xs ring-1 ring-emerald-900/8 transition-shadow duration-200 hover:shadow-sm lg:transition-transform lg:hover:-translate-y-0.5 sm:w-[46%] lg:w-auto"
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 font-mono text-xs font-bold text-emerald-800">
                    {idx + 1}
                  </span>
                  <h4 className={`font-display text-lg font-bold ${trait.accent}`}>{trait.title}</h4>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{trait.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
