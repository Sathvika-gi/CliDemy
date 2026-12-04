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
    <section id="characters" className="relative overflow-hidden bg-[#EEF8F2] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Authentic www.clidemy.com "Hi! I'm Riya." Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold text-emerald-800">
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
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 whitespace-nowrap"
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
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-900/15 bg-white px-5 py-2.5 text-sm font-bold text-emerald-950 hover:bg-emerald-50/70 whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <span>Explore Shorts</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Character Cards Grid */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
          {/* === RIYA CARD === */}
          <motion.article
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            className="flex flex-col rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-[0_14px_34px_-16px_rgba(15,36,25,0.14)]"
          >
            <div className="relative mb-5 overflow-hidden rounded-2xl bg-gradient-to-b from-sky-100 to-emerald-50">
              <motion.div
                animate={
                  riyaReacting
                    ? { y: [0, -14, 0, -6, 0], rotate: [0, -3.5, 3.5, 0] }
                    : { y: [0, -5, 0], rotate: [0, 0.8, 0, -0.8, 0] }
                }
                transition={
                  riyaReacting
                    ? { duration: 0.72, ease: 'easeInOut' }
                    : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
                }
                whileHover={{ scale: 1.04 }}
                onClick={triggerRiya}
                className="cursor-pointer"
              >
                {riyaImgOk ? (
                  <img
                    src={ASSETS.riya}
                    alt="Riya, your curious explorer guide at CliDemy"
                    referrerPolicy="no-referrer"
                    onError={() => setRiyaImgOk(false)}
                    className="aspect-[4/4.2] w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/4.2] items-center justify-center font-display text-xl font-bold text-emerald-900">
                    Riya
                  </div>
                )}
              </motion.div>
              <SparkleStar size={16} color="#FACC15" className="absolute top-3 right-3" delay="0.5s" />
            </div>

            <div className="flex flex-1 flex-col">
              <p className="text-xs font-semibold text-emerald-700">
                Your Guide · Curious Explorer
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#0F2419]">Riya</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Riya turns complex climate science into everyday “eureka!” moments across solar
                physics, battery chemistry, and living ecosystems.
              </p>

              <div className="mt-4 min-h-[68px] rounded-2xl bg-emerald-50/80 px-4 py-3 text-sm font-medium text-emerald-950">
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
              </div>

              <motion.button
                type="button"
                onClick={triggerRiya}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Wave to Riya</span>
              </motion.button>
            </div>
          </motion.article>

          {/* === DR. ROOT CARD === */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22, delay: 0.1 }}
            className="flex flex-col rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-[0_14px_34px_-16px_rgba(15,36,25,0.14)]"
          >
            <div className="relative mb-5 overflow-hidden rounded-2xl bg-gradient-to-b from-amber-50 to-emerald-50">
              <motion.div
                animate={
                  rootReacting
                    ? { y: [0, -12, 0, -5, 0], rotate: [0, 3, -3, 0] }
                    : { y: [0, -4, 0], rotate: [0, -1, 0, 1, 0] }
                }
                transition={
                  rootReacting
                    ? { duration: 0.72, ease: 'easeInOut' }
                    : { duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }
                }
                whileHover={{ scale: 1.04 }}
                onClick={triggerRoot}
                className="relative cursor-pointer"
              >
                {rootImgOk ? (
                  <img
                    src={ASSETS.drRoot}
                    alt="Dr. Root holding a glowing glass jar of helpful forest microbes"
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
              </motion.div>
              <SparkleStar size={15} color="#4ADE80" className="absolute bottom-6 right-5" delay="1.1s" />
            </div>

            <div className="flex flex-1 flex-col">
              <p className="text-xs font-semibold text-amber-800">
                Microbes Forest Mentor · Botanical Scientist
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#0F2419]">Dr. Root</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Co-starring alongside Riya in animated stories, Dr. Root reveals how microscopic
                cleanup crews turn waste into clean biogas and restore nature.
              </p>

              <div className="mt-4 min-h-[68px] rounded-2xl bg-amber-50/85 px-4 py-3 text-sm font-medium text-amber-950">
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
              </div>

              <motion.button
                type="button"
                onClick={triggerRoot}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-amber-700 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Ask Dr. Root</span>
              </motion.button>
            </div>
          </motion.article>

          {/* === LIVING PLANET EARTH COMPANION CARD === */}
          <motion.article
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22, delay: 0.18 }}
            className="flex flex-col rounded-3xl border border-sky-900/10 bg-gradient-to-b from-[#F0F9FF] via-white to-white p-6 shadow-[0_14px_34px_-16px_rgba(14,116,144,0.16)]"
          >
            <div className="relative mb-5 flex aspect-[4/4.2] flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-sky-100/80 via-cyan-50/60 to-emerald-50/70 pt-6">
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
            </div>

            <div className="flex flex-1 flex-col">
              <p className="text-xs font-semibold text-sky-700">
                Living Planet Companion · Always Ready to Wave
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#0F2419]">
                Living Planet Earth
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Our cheerful home planet floats beside Riya across every adventure—blinking,
                waving, and cheering every new climate secret you unlock.
              </p>

              <div className="mt-4 min-h-[68px] rounded-2xl bg-sky-50/90 px-4 py-3 text-sm font-medium text-sky-950">
                Hover over Living Earth for a happy bounce, or click their smiling face for a
                surprise planet greeting!
              </div>

              <div className="mt-5 flex items-center justify-between pt-2 text-xs font-semibold text-sky-800">
                <span>Interactive 3D Companion</span>
                <span aria-hidden="true">·</span>
                <span>Click Earth Above</span>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Riya's 5 Authentic CliDemy Traits Strip */}
        <div className="mt-14 border-t border-emerald-900/10 pt-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {RIYA_TRAITS.map((trait, idx) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-2xl bg-white/80 p-5 shadow-xs ring-1 ring-emerald-900/8"
              >
                <h4 className={`font-display text-lg font-bold ${trait.accent}`}>{trait.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{trait.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
