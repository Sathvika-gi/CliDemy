import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Play, Smile } from 'lucide-react';
import { ASSETS, RIYA_MESSAGES } from '../data/clidemyData';
import { LivingEarth } from './LivingEarth';
import { AnimatedButterfly, SparkleStar } from './StorybookDecorations';

interface HeroSectionProps {
  onExploreWorlds: () => void;
  onStartQuiz: () => void;
  onMeetCharacters: () => void;
}

const HEADLINE_LINES = [
  'Explore Climate Science',
  'Through Magical Worlds',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWorlds,
  onStartQuiz,
  onMeetCharacters,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Gentle layered parallax between sky/backdrop and foreground elements
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const skyY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const foregroundY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  const [riyaTipIndex, setRiyaTipIndex] = useState(0);
  const [showRiyaBubble, setShowRiyaBubble] = useState(false);
  const [riyaBouncing, setRiyaBouncing] = useState(false);
  const [meadowLoaded, setMeadowLoaded] = useState(true);
  const [riyaLoaded, setRiyaLoaded] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handleRiyaClick = () => {
    setRiyaBouncing(true);
    setRiyaTipIndex((prev) => (prev + 1) % RIYA_MESSAGES.length);
    setShowRiyaBubble(true);
    window.setTimeout(() => setRiyaBouncing(false), 750);
    window.setTimeout(() => setShowRiyaBubble(false), 4500);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#DDF4FF] via-[#EFFAF4] to-[#E6F7EC]"
    >
      {/* Parallax Illustrated Storybook Meadow Backdrop */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        {meadowLoaded ? (
            <img
            src={ASSETS.heroMeadow}
            alt=""
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setMeadowLoaded(false)}
            className="h-[112%] w-full object-cover object-center opacity-95"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-b from-sky-200 via-emerald-100 to-emerald-200" />
        )}
        {/* Measured sunlit readability scrim on left for crystal-clear WCAG AA typography while letting the meadow shine */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7FCF9]/88 via-[#F7FCF9]/58 to-[#F7FCF9]/10 lg:via-[#F7FCF9]/46 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#E6F7EC] via-transparent to-sky-100/20" />
      </motion.div>

      {/* === LIVING SKY LAYER (Sun, Slowly Drifting Clouds, Sparkles) === */}
      <motion.div
        aria-hidden="true"
        style={{ y: skyY }}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {/* Warm Rotating & Pulsing Sun */}
        <div className="absolute top-6 right-8 sm:top-10 sm:right-16">
          <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
            <div
              className="anim-sun-glow absolute inset-0 rounded-full blur-xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(253,224,71,0.85) 0%, rgba(251,191,36,0.35) 55%, transparent 75%)',
              }}
            />
            <svg
              viewBox="0 0 120 120"
              className="anim-sun-spin absolute inset-0 h-full w-full text-amber-300/90"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1="60"
                  y1="6"
                  x2="60"
                  y2="20"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  transform={`rotate(${i * 30} 60 60)`}
                />
              ))}
            </svg>
            <div className="relative h-12 w-12 rounded-full bg-gradient-to-br from-yellow-200 via-amber-300 to-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.75)] sm:h-14 sm:w-14" />
          </div>
        </div>

        {/* Slowly Floating Clouds */}
        <div className="anim-cloud-slow absolute top-10 left-0 w-44 opacity-80 sm:w-56">
          <svg viewBox="0 0 200 76" fill="none">
            <path
              d="M36 62 H164 C180 62 190 52 190 40 C190 29 180 20 168 20 C164 8 152 2 138 2 C124 2 113 10 108 21 C102 15 93 12 83 12 C67 12 54 24 52 39 C40 39 28 45 28 53 C28 58 32 62 36 62 Z"
              fill="#FFFFFF"
              fillOpacity="0.9"
            />
          </svg>
        </div>

        <div
          className="anim-cloud-medium absolute top-24 left-0 w-36 opacity-65 sm:w-44"
          style={{ animationDelay: '-16s' }}
        >
          <svg viewBox="0 0 180 68" fill="none">
            <path
              d="M28 54 H146 C160 54 170 45 170 35 C170 25 161 18 150 18 C146 8 135 2 122 2 C110 2 100 10 95 19 C88 14 79 12 70 12 C56 12 45 22 43 34 C31 35 20 40 20 47 C20 51 24 54 28 54 Z"
              fill="#FFFFFF"
              fillOpacity="0.88"
            />
          </svg>
        </div>

        {/* Occasional Tiny Stars & Sparkles */}
        <SparkleStar size={16} color="#FACC15" className="absolute top-16 left-[34%]" delay="0.4s" />
        <SparkleStar size={13} color="#38BDF8" className="absolute top-28 left-[54%]" delay="1.7s" />
        <SparkleStar size={15} color="#FDE047" className="absolute top-44 right-[10%]" delay="2.6s" />

        {/* Gently Floating Leaves */}
        <div className="anim-leaf-glide absolute top-24 left-[18%]" style={{ animationDelay: '0s' }}>
          <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
            <path d="M2 12 C6 2 14 1 19 4 C16 11 9 14 2 12 Z" fill="#4ADE80" />
            <path d="M2 12 C8 8 13 6 18 4" stroke="#15803D" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="anim-leaf-glide absolute top-36 left-[58%]" style={{ animationDelay: '3.8s' }}>
          <svg width="18" height="12" viewBox="0 0 20 14" fill="none">
            <path d="M2 12 C6 2 14 1 19 4 C16 11 9 14 2 12 Z" fill="#86EFAC" />
          </svg>
        </div>

        {/* Tiny Environmental Butterfly */}
        <AnimatedButterfly
          color="#F59E0B"
          accent="#FDE68A"
          className="absolute top-36 right-[34%] hidden md:block"
        />
      </motion.div>

      {/* === MAIN HERO CONTENT STAGE === */}
      <motion.div
        style={{ y: foregroundY }}
        className="relative z-20 mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8 lg:pt-16 lg:pb-24"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Playful Staggered Headline & Spring CTAs */}
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 inline-flex items-center rounded-full bg-white/88 px-3.5 py-1.5 text-xs font-bold tracking-wide text-emerald-900 shadow-xs ring-1 ring-emerald-900/10 backdrop-blur-xs"
            >
              <span>Climate Academy</span>
            </motion.div>

            <h1 className="font-display text-[clamp(2.35rem,4.6vw,3.95rem)] font-extrabold leading-[1.07] tracking-tight text-[#0F2419]">
              {HEADLINE_LINES.map((line, lineIdx) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 22,
                    delay: 0.1 + lineIdx * 0.14,
                  }}
                  className={`block ${lineIdx === 1 ? 'text-emerald-700' : ''}`}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg"
            >
              CliDemy is a fun, visual online platform for children to explore climate science and
              sustainability alongside Riya, Dr. Root, and Living Planet Earth.
            </motion.p>

            {/* Tactile Spring CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <motion.button
                type="button"
                onClick={onMeetCharacters}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96, y: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-emerald-600 px-7 py-3.5 text-base font-bold text-white shadow-[0_12px_24px_-8px_rgba(22,163,74,0.55)] transition-shadow hover:bg-emerald-700 hover:shadow-[0_16px_30px_-8px_rgba(22,163,74,0.62)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <Smile className="h-5 w-5" />
                <span>Meet Riya</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                type="button"
                onClick={onExploreWorlds}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96, y: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-emerald-900/15 bg-white/92 px-6 py-3.5 text-base font-bold text-emerald-950 shadow-sm backdrop-blur-sm transition-colors hover:bg-white whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <Play className="h-4 w-4 fill-amber-500 text-amber-500" />
                <span>Explore Miniature Worlds</span>
              </motion.button>
            </motion.div>

            {/* Parent-Friendly Clarity & Quick Discovery Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.62 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 text-xs font-semibold text-emerald-950/80 sm:text-sm lg:justify-start"
            >
              <span className="rounded-full bg-white/75 px-3 py-1 ring-1 ring-emerald-900/10">
                Ages 6–12 · Kid-Safe &amp; Ad-Free
              </span>
              <span className="rounded-full bg-white/75 px-3 py-1 ring-1 ring-emerald-900/10">
                3 Worlds · 15 Episodes
              </span>
              <button
                type="button"
                onClick={onStartQuiz}
                className="cursor-pointer rounded-full bg-sky-50/90 px-3 py-1 text-sky-900 ring-1 ring-sky-900/10 transition-colors hover:bg-sky-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                Try 30-Second Quiz →
              </button>
            </motion.div>
          </div>

          {/* Right Column: Living Planet Earth + Riya Storybook Companions */}
          <div className="relative flex flex-col items-center justify-center pt-4 lg:col-span-6 lg:pt-2">
            <div className="relative mx-auto flex w-full max-w-[340px] items-end justify-center gap-3 sm:max-w-[540px] sm:gap-5">
              {/* Riya Character Portrait — Cardless Storybook Arch & Interactive */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.25 }}
                className="relative z-10 flex w-[156px] shrink-0 flex-col items-center sm:w-[224px]"
              >
                {/* Riya Speech Bubble on Click */}
                <AnimatePresence mode="wait">
                  {showRiyaBubble && (
                    <motion.div
                      key={riyaTipIndex}
                      initial={{ opacity: 0, y: 8, scale: 0.88 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.92 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                      className="pointer-events-none absolute -top-14 left-1/2 z-30 w-48 -translate-x-1/2 rounded-2xl bg-white/96 px-3.5 py-2.5 text-center text-xs font-semibold leading-snug text-emerald-950 shadow-lg ring-2 ring-emerald-200 sm:left-0 sm:w-56 sm:translate-x-0 sm:text-left"
                    >
                      {RIYA_MESSAGES[riyaTipIndex]}
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  type="button"
                  onClick={handleRiyaClick}
                  aria-label="Say hello to Riya, your climate explorer guide"
                  animate={
                    riyaBouncing
                      ? { y: [0, -14, 0, -6, 0], rotate: [0, -3, 3, 0] }
                      : { y: [0, -6, 0], rotate: [0, 1.2, 0, -1.2, 0] }
                  }
                  transition={
                    riyaBouncing
                      ? { duration: 0.72, ease: 'easeInOut' }
                      : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                  whileHover={{ scale: 1.05, y: -8 }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative block w-full cursor-pointer bg-transparent p-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500 rounded-3xl"
                >
                  {riyaLoaded ? (
                    <img
                      src={ASSETS.riyaCutout}
                      alt="Riya, CliDemy's friendly climate explorer guide waving hello"
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setRiyaLoaded(false)}
                      className="h-auto w-full object-contain drop-shadow-[0_22px_26px_rgba(15,36,25,0.28)] transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex aspect-[3/4] items-center justify-center rounded-3xl bg-emerald-100 p-4 text-center font-display text-lg font-bold text-emerald-900">
                      Riya · Climate Guide
                    </div>
                  )}
                </motion.button>
                <span className="-mt-4 relative z-20 w-[92%] max-w-[205px] rounded-full bg-white/95 px-3.5 py-1.5 text-center text-[11px] font-bold text-emerald-900 shadow-md ring-1 ring-emerald-900/10 sm:-translate-x-3 sm:px-5 sm:py-2 sm:text-sm">
                  Riya · Tap to say hi!
                </span>
              </motion.div>

              {/* Signature Living Planet Earth Companion Floating Beside Riya */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 190, damping: 18, delay: 0.42 }}
                className="relative z-20 mb-2 flex shrink-0 flex-col items-center sm:-ml-2 sm:mb-6"
              >
                <LivingEarth
                  size={isMobile ? 'md' : 'hero'}
                  pose="welcome"
                  autoSpeak={true}
                  bubblePosition="top"
                />
                <span className="mt-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-sky-900 shadow-sm backdrop-blur-xs sm:text-xs">
                  Click Living Earth!
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* === SWAYING FOREGROUND WILDFLOWERS & PLANTS === */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-20 mx-auto -mt-10 hidden max-w-7xl items-end justify-between px-6 sm:flex sm:px-10"
      >
        {/* Left Swaying Meadow Flowers */}
        <div className="flex items-end gap-3">
          <svg width="36" height="54" viewBox="0 0 36 54" fill="none" className="anim-sway">
            <path d="M18 54 C18 38 16 28 18 16" stroke="#15803D" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M18 38 C10 34 7 28 10 24 C14 24 17 30 18 38 Z" fill="#22C55E" />
            <circle cx="18" cy="14" r="5" fill="#FDE047" />
            <circle cx="12" cy="11" r="4" fill="#FFFFFF" />
            <circle cx="24" cy="11" r="4" fill="#FFFFFF" />
            <circle cx="13" cy="18" r="4" fill="#FFFFFF" />
            <circle cx="23" cy="18" r="4" fill="#FFFFFF" />
            <circle cx="18" cy="14" r="4.2" fill="#F59E0B" />
          </svg>
          <svg
            width="28"
            height="42"
            viewBox="0 0 28 42"
            fill="none"
            className="anim-sway"
            style={{ animationDelay: '-1.5s' }}
          >
            <path d="M14 42 C14 30 15 22 14 14" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="14" cy="11" r="6" fill="#FB7185" />
            <circle cx="14" cy="11" r="2.6" fill="#FEF08A" />
          </svg>
        </div>

        {/* Right Swaying Fern & Blossom */}
        <div className="hidden items-end gap-3 sm:flex">
          <svg
            width="30"
            height="46"
            viewBox="0 0 30 46"
            fill="none"
            className="anim-sway"
            style={{ animationDelay: '-0.8s' }}
          >
            <path d="M15 46 C15 32 14 22 15 14" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="15" cy="12" r="5.5" fill="#38BDF8" />
            <circle cx="15" cy="12" r="2.5" fill="#FEF9C3" />
          </svg>
          <svg
            width="40"
            height="58"
            viewBox="0 0 40 58"
            fill="none"
            className="anim-sway"
            style={{ animationDelay: '-2.2s' }}
          >
            <path d="M20 58 C20 40 22 28 20 16" stroke="#15803D" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M20 40 C28 36 32 30 29 25 C24 25 21 32 20 40 Z" fill="#4ADE80" />
            <circle cx="20" cy="13" r="6.5" fill="#FACC15" />
            <circle cx="20" cy="13" r="3" fill="#EA580C" />
          </svg>
        </div>
      </div>
    </section>
  );
};
