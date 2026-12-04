import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUp, Pause, Play, X } from 'lucide-react';
import { ClimateShort, SHORTS_UNIVERSE, WorldId } from '../data/clidemyData';

interface StoriesSectionProps {
  selectedWorldFilter: WorldId | 'all';
  onChangeFilter: (filter: WorldId | 'all') => void;
  onJumpToQuiz: () => void;
}

const WORLD_ACCENT_BAR: Record<WorldId, string> = {
  microbes: 'bg-emerald-500',
  solar: 'bg-amber-400',
  ev: 'bg-sky-500',
};

const FILTER_TABS: { id: WorldId | 'all'; label: string }[] = [
  { id: 'all', label: 'All Shorts' },
  { id: 'microbes', label: 'Microbes Forest' },
  { id: 'solar', label: 'Solar & Oceans' },
  { id: 'ev', label: 'EV Street' },
];

export const StoriesSection: React.FC<StoriesSectionProps> = ({
  selectedWorldFilter,
  onChangeFilter,
  onJumpToQuiz,
}) => {
  const [activeShortIdx, setActiveShortIdx] = useState<number | null>(null);
  const [beatIdx, setBeatIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const filteredShorts =
    selectedWorldFilter === 'all'
      ? SHORTS_UNIVERSE
      : SHORTS_UNIVERSE.filter((short) => short.worldId === selectedWorldFilter);

  const activeShort: ClimateShort | null =
    activeShortIdx !== null ? filteredShorts[activeShortIdx] ?? null : null;

  const openShort = (idx: number) => {
    setActiveShortIdx(idx);
    setBeatIdx(0);
    setIsPlaying(true);
  };

  const goPrevShort = () => {
    if (activeShortIdx === null) return;
    setActiveShortIdx((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredShorts.length - 1));
    setBeatIdx(0);
    setIsPlaying(true);
  };

  const goNextShort = () => {
    if (activeShortIdx === null) return;
    setActiveShortIdx((prev) => (prev !== null ? (prev + 1) % filteredShorts.length : 0));
    setBeatIdx(0);
    setIsPlaying(true);
  };

  // Auto-cycle beats inside the fullscreen Short player
  useEffect(() => {
    if (!activeShort || !isPlaying) return;
    const timer = window.setInterval(() => {
      setBeatIdx((prev) => (prev + 1) % activeShort.beats.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [activeShort, isPlaying]);

  useEffect(() => {
    if (!activeShort) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveShortIdx(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeShort]);

  return (
    <section id="stories" className="relative bg-[#F8FBFF] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Authentic www.clidemy.com Shorts Universe Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="inline-flex items-center gap-2 rounded-full bg-sky-100/80 px-3.5 py-1 text-xs font-bold tracking-wide text-sky-900">
              60 Seconds or Less · Bite-Sized Climate Revelations
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F2419] sm:text-4xl">
              Shorts Universe
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Bite-sized climate revelations in 60 seconds or less. Hover to preview, click for the
              fullscreen swipeable experience!
            </p>
          </motion.div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter Shorts by theme"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-slate-100 p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedWorldFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    onChangeFilter(tab.id);
                    setActiveShortIdx(null);
                  }}
                  className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 sm:text-sm ${
                    active ? 'text-emerald-950' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="story-filter-bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-white shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Shorts Cards Grid (Vertical-leaning playful video cards) */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredShorts.map((short, idx) => (
              <motion.button
                key={short.id}
                layout
                type="button"
                onClick={() => openShort(idx)}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  type: 'spring',
                  stiffness: 220,
                  damping: 22,
                  delay: (idx % 4) * 0.05,
                }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200/85 bg-white text-left shadow-[0_10px_28px_-16px_rgba(15,36,25,0.12)] transition-shadow hover:shadow-[0_20px_40px_-16px_rgba(15,36,25,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <div className={`h-1.5 w-full ${WORLD_ACCENT_BAR[short.worldId]}`} />
                {/* Thumbnail with Hover Zoom & Gently Pulsing Play Button */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-emerald-900">
                  <img
                    src={short.thumbnail}
                    alt={short.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                  {/* Gently Pulsing Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex h-13 w-13 items-center justify-center rounded-full bg-white/94 text-emerald-700 shadow-[0_10px_25px_rgba(0,0,0,0.32)] transition-transform duration-200 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white"
                    >
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </motion.div>
                  </div>

                  {/* Clean Overlay Title & Unboxed Metadata */}
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-200">
                      <span>{short.characters}</span>
                      <span aria-hidden="true">·</span>
                      <span>{short.duration}</span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold leading-snug text-white">
                      {short.title}
                    </h3>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onJumpToQuiz}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald-900/12 bg-emerald-50/80 px-5 py-2.5 text-sm font-bold text-emerald-900 transition-colors hover:bg-emerald-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <span>Ready to test what you learned? Take the 30-Second Quiz</span>
            <ArrowRight className="h-4 w-4 text-emerald-600" />
          </button>
        </div>
      </div>

      {/* Fullscreen Swipeable / Prev-Next Shorts Viewer Modal */}
      <AnimatePresence>
        {activeShort && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveShortIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="short-player-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-md flex-col overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-2xl"
            >
              {/* Top Bar */}
              <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between p-4">
                <button
                  type="button"
                  onClick={() => setActiveShortIdx(null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-black/55 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-sm hover:bg-black/75"
                >
                  <X className="h-4 w-4" />
                  <span>Back</span>
                </button>
                <span className="font-mono text-xs font-semibold text-white/90">
                  {(activeShortIdx ?? 0) + 1}/{filteredShorts.length}
                </span>
              </div>

              {/* Vertical Animated Short Stage */}
              <div className="relative aspect-[9/13] w-full overflow-hidden">
                <motion.img
                  key={`${activeShort.id}-${beatIdx}`}
                  src={activeShort.thumbnail}
                  alt={activeShort.title}
                  referrerPolicy="no-referrer"
                  initial={{ scale: 1.07, opacity: 0.75 }}
                  animate={{ scale: 1 + beatIdx * 0.04, opacity: 1 }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-slate-950/30" />

                {/* Captions & Fact Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-semibold text-emerald-300">
                    {activeShort.worldName} · {activeShort.characters} · {activeShort.duration}
                  </p>
                  <h3 id="short-player-title" className="mt-1 font-display text-2xl font-extrabold">
                    {activeShort.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/85">{activeShort.hook}</p>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeShort.id}-${beatIdx}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28 }}
                      className="mt-4 rounded-2xl bg-white/12 p-4 backdrop-blur-md"
                    >
                      <p className="text-sm font-semibold text-white">
                        {activeShort.beats[beatIdx].caption}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-amber-200">
                        Fun Fact: {activeShort.beats[beatIdx].fact}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Beat progress bars */}
                  <div className="mt-4 flex gap-2">
                    {activeShort.beats.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Beat ${idx + 1}`}
                        onClick={() => setBeatIdx(idx)}
                        className="h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/25"
                      >
                        <motion.div
                          className="h-full rounded-full bg-emerald-400"
                          animate={{ width: idx <= beatIdx ? '100%' : '0%' }}
                          transition={{ duration: 0.3 }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Prev / Pause / Next / Quiz Controls Bar */}
              <div className="flex items-center justify-between gap-2 bg-slate-900 px-4 py-3.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrevShort}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20 whitespace-nowrap"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20 whitespace-nowrap"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={goNextShort}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20 whitespace-nowrap"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                    <span>Next</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveShortIdx(null);
                    onJumpToQuiz();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-emerald-950 hover:bg-emerald-400 whitespace-nowrap"
                >
                  <span>30s Quiz</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
