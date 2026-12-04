import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Play, X } from 'lucide-react';
import { BIOME_WORLDS, BiomeWorld, RealmEpisode, WorldId } from '../data/clidemyData';
import { AdventurePathTrail, SparkleStar } from './StorybookDecorations';

const BIOME_CARD_STYLES: Record<WorldId, { border: string; boostedShadow: string; pillBg: string }> = {
  microbes: {
    border: 'border-emerald-950/10',
    boostedShadow: 'shadow-[0_24px_52px_-16px_rgba(16,185,129,0.28)]',
    pillBg: 'bg-emerald-100 text-emerald-800',
  },
  solar: {
    border: 'border-emerald-950/10',
    boostedShadow: 'shadow-[0_24px_52px_-16px_rgba(245,158,11,0.28)]',
    pillBg: 'bg-amber-100 text-amber-900',
  },
  ev: {
    border: 'border-emerald-950/10',
    boostedShadow: 'shadow-[0_24px_52px_-16px_rgba(14,165,233,0.28)]',
    pillBg: 'bg-sky-100 text-sky-900',
  },
};

interface LearningWorldsSectionProps {
  onSelectWorldShorts: (worldId: WorldId) => void;
}

/** Unique animated overlay layer for Microbes Forest */
const MicrobesForestOverlay: React.FC<{ boosted: boolean }> = ({ boosted }) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    {[
      { top: '22%', left: '18%', delay: '0s', size: 8 },
      { top: '34%', left: '72%', delay: '1.2s', size: 7 },
      { top: '54%', left: '46%', delay: '2.1s', size: 9 },
      { top: '26%', left: '52%', delay: '3.0s', size: 6 },
      ...(boosted
        ? [
            { top: '42%', left: '26%', delay: '0.4s', size: 10 },
            { top: '18%', left: '82%', delay: '0.9s', size: 9 },
          ]
        : []),
    ].map((fly, idx) => (
      <span
        key={idx}
        className="anim-firefly absolute rounded-full bg-yellow-200 shadow-[0_0_12px_4px_rgba(253,224,71,0.85)]"
        style={{
          top: fly.top,
          left: fly.left,
          width: fly.size,
          height: fly.size,
          animationDelay: fly.delay,
        }}
      />
    ))}

    {/* Cute Floating Friendly Microbes */}
    <motion.svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      className="absolute top-[24%] left-[26%] drop-shadow-md"
      animate={{
        y: [0, -10, 2, -7, 0],
        x: [0, 8, -4, 5, 0],
        rotate: [0, 8, -6, 0],
      }}
      transition={{ duration: boosted ? 2.6 : 5.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <circle cx="20" cy="20" r="13" fill="#4ADE80" stroke="#DCFCE7" strokeWidth="2.5" />
      <circle cx="9" cy="14" r="3" fill="#86EFAC" />
      <circle cx="31" cy="24" r="3" fill="#86EFAC" />
      <circle cx="16" cy="18" r="2.2" fill="#064E3B" />
      <circle cx="24" cy="18" r="2.2" fill="#064E3B" />
      <circle cx="15.3" cy="17.2" r="0.8" fill="#FFFFFF" />
      <circle cx="23.3" cy="17.2" r="0.8" fill="#FFFFFF" />
      <path d="M16.5 23.5 Q20 26.5 23.5 23.5" stroke="#064E3B" strokeWidth="2" strokeLinecap="round" fill="none" />
    </motion.svg>

    <motion.svg
      width="32"
      height="32"
      viewBox="0 0 40 40"
      className="absolute top-[42%] right-[16%] drop-shadow-md"
      animate={{
        y: [0, -12, 0],
        x: [0, -7, 4, 0],
      }}
      transition={{ duration: boosted ? 2.4 : 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
    >
      <ellipse cx="20" cy="20" rx="13" ry="11" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2.2" />
      <circle cx="16" cy="18.5" r="2" fill="#0C4A6E" />
      <circle cx="24" cy="18.5" r="2" fill="#0C4A6E" />
      <path d="M17 23 Q20 25.5 23 23" stroke="#0C4A6E" strokeWidth="1.9" strokeLinecap="round" fill="none" />
    </motion.svg>

    {/* Growing Fern & Bouncing Mushroom */}
    <motion.div
      initial={{ scaleY: 0.65, opacity: 0.4 }}
      whileInView={{ scaleY: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ type: 'spring', stiffness: 180, damping: 16 }}
      style={{ transformOrigin: 'bottom center' }}
      className="absolute bottom-2 left-3 flex items-end gap-2"
    >
      <svg width="30" height="44" viewBox="0 0 30 44" fill="none" className="anim-sway">
        <path d="M15 44 C15 30 12 18 17 6" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
        <path d="M14 32 C6 29 5 24 9 22 C13 22 14 27 14 32 Z" fill="#4ADE80" />
        <path d="M15 22 C23 19 25 14 20 12 C16 12 15 17 15 22 Z" fill="#86EFAC" />
      </svg>

      <motion.svg
        width="36"
        height="38"
        viewBox="0 0 36 38"
        fill="none"
        animate={{ scaleY: [1, 1.09, 0.96, 1], y: [0, -3, 0] }}
        transition={{ duration: boosted ? 1.5 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: 'bottom center' }}
      >
        <rect x="13" y="20" width="10" height="16" rx="4" fill="#FEF3C7" />
        <path d="M4 22 C4 10 11 4 18 4 C25 4 32 10 32 22 Z" fill="#F43F5E" />
        <circle cx="12" cy="13" r="2.6" fill="#FFFFFF" opacity="0.9" />
        <circle cx="22" cy="11" r="2.2" fill="#FFFFFF" opacity="0.9" />
        <circle cx="25" cy="17" r="1.8" fill="#FFFFFF" opacity="0.85" />
      </motion.svg>
    </motion.div>

    <SparkleStar size={14} color="#BEF264" className="absolute top-4 right-5" delay="0.6s" />
    <SparkleStar size={12} color="#FDE047" className="absolute bottom-12 right-10" delay="1.8s" />
  </div>
);

/** Unique animated overlay layer for Solar City */
const SolarCityOverlay: React.FC<{ boosted: boolean }> = ({ boosted }) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute top-2.5 right-3 flex h-14 w-14 items-center justify-center">
      <div
        className="anim-sun-glow absolute inset-0 rounded-full blur-md"
        style={{
          background: boosted
            ? 'radial-gradient(circle, rgba(253,224,71,0.95) 0%, transparent 72%)'
            : 'radial-gradient(circle, rgba(253,224,71,0.72) 0%, transparent 72%)',
        }}
      />
      <svg viewBox="0 0 60 60" className="anim-sun-spin absolute inset-0 h-full w-full text-yellow-200">
        {Array.from({ length: 10 }).map((_, i) => (
          <line
            key={i}
            x1="30"
            y1="3"
            x2="30"
            y2="11"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            transform={`rotate(${i * 36} 30 30)`}
          />
        ))}
      </svg>
      <div className="relative h-7 w-7 rounded-full bg-gradient-to-br from-yellow-100 via-amber-300 to-amber-400 shadow-sm" />
    </div>

    <div className="anim-cloud-medium absolute top-5 left-0 w-24 opacity-80">
      <svg viewBox="0 0 120 44" fill="none">
        <path
          d="M20 36 H96 C106 36 112 30 112 23 C112 16 106 11 98 11 C95 4 88 1 79 1 C70 1 64 6 60 13 C55 9 49 7 42 7 C32 7 25 14 24 22 C16 23 10 27 10 31 C10 34 15 36 20 36 Z"
          fill="#FFFFFF"
          fillOpacity="0.88"
        />
      </svg>
    </div>

    <div className="absolute inset-x-0 top-[42%] h-20 overflow-hidden opacity-70">
      <div
        className="anim-panel-shimmer h-full w-16 bg-gradient-to-r from-transparent via-white/75 to-transparent"
        style={{ animationDuration: boosted ? '2.4s' : '4.8s' }}
      />
    </div>

    {[
      { bottom: '28%', left: '16%', delay: '0s' },
      { bottom: '24%', left: '21%', delay: '1.6s' },
      { bottom: '32%', left: '37%', delay: '0.8s' },
      { bottom: '26%', left: '66%', delay: '2.3s' },
      { bottom: '22%', left: '72%', delay: '0.5s' },
    ].map((win, idx) => (
      <span
        key={idx}
        className="anim-window-blink absolute h-2.5 w-2 rounded-[2px] bg-amber-300 shadow-[0_0_8px_2px_rgba(251,191,36,0.9)]"
        style={{
          bottom: win.bottom,
          left: win.left,
          animationDelay: win.delay,
          opacity: boosted ? 1 : undefined,
        }}
      />
    ))}

    <svg viewBox="0 0 360 120" className="absolute inset-x-0 bottom-3 h-16 w-full" fill="none">
      <path
        d="M32 72 Q118 28 184 64 T332 48"
        stroke={boosted ? '#FDE047' : '#FEF08A'}
        strokeWidth={boosted ? '3.2' : '2.2'}
        strokeLinecap="round"
        className="anim-energy-dash"
        opacity={boosted ? 0.95 : 0.72}
      />
    </svg>
  </div>
);

/** Unique animated overlay layer for EV Street */
const EvStreetOverlay: React.FC<{ boosted: boolean }> = ({ boosted }) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    <div
      className="anim-charge-pulse absolute right-[25%] bottom-[24%] h-10 w-10 rounded-full bg-emerald-400/55 blur-md"
      style={{ animationDuration: boosted ? '1.1s' : '2.2s' }}
    />
    <div
      className="anim-charge-pulse absolute right-[33%] bottom-[38%] h-7 w-7 rounded-full bg-emerald-300/50 blur-sm"
      style={{ animationDelay: '0.7s' }}
    />

    <svg
      width="32"
      height="44"
      viewBox="0 0 32 44"
      fill="none"
      className="anim-sway absolute bottom-2 left-3 opacity-90"
    >
      <rect x="13.5" y="25" width="5" height="17" rx="2" fill="#92400E" />
      <circle cx="16" cy="17" r="11" fill="#22C55E" />
      <circle cx="12" cy="14" r="5" fill="#4ADE80" opacity="0.7" />
    </svg>

    <div
      className="anim-ev-cruise absolute inset-x-0 bottom-4"
      style={{ animationDuration: boosted ? '6.5s' : '10.5s' }}
    >
      <svg width="78" height="40" viewBox="0 0 78 40" fill="none" className="drop-shadow-md">
        <path
          d="M2 24 H11 M5 19 H12"
          stroke={boosted ? '#38BDF8' : '#7DD3FC'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M15 26 C15 20 20 16 26 16 L33 9 C36 6.5 41 6 47 6 H54 C60 6 65 10 68 16 H71 C74 16 76 18 76 21 V26 C76 28.5 74 30 71 30 H19 C16.5 30 15 28.5 15 26 Z"
          fill="#0EA5E9"
        />
        <path d="M35 10 H52 C56 10 60 12.5 62 16 H29 L35 10 Z" fill="#E0F2FE" />
        <path d="M46 19 L42.5 23.5 H45.5 L44 27 L48.5 22 H45.5 L46 19 Z" fill="#BEF264" />
        <circle cx="73" cy="22" r="2.6" fill="#FEF08A" />
        <g transform="translate(28, 30)">
          <circle cx="0" cy="0" r="7" fill="#1E293B" />
          <g className="anim-wheel-rotate">
            <circle cx="0" cy="0" r="3.6" fill="#E2E8F0" />
            <line x1="-3" y1="0" x2="3" y2="0" stroke="#475569" strokeWidth="1.4" />
            <line x1="0" y1="-3" x2="0" y2="3" stroke="#475569" strokeWidth="1.4" />
          </g>
        </g>
        <g transform="translate(61, 30)">
          <circle cx="0" cy="0" r="7" fill="#1E293B" />
          <g className="anim-wheel-rotate">
            <circle cx="0" cy="0" r="3.6" fill="#E2E8F0" />
            <line x1="-3" y1="0" x2="3" y2="0" stroke="#475569" strokeWidth="1.4" />
            <line x1="0" y1="-3" x2="0" y2="3" stroke="#475569" strokeWidth="1.4" />
          </g>
        </g>
      </svg>
    </div>

    <SparkleStar size={14} color="#38BDF8" className="absolute right-[22%] bottom-[34%]" delay="0.3s" />
    {boosted && (
      <SparkleStar size={16} color="#4ADE80" className="absolute right-[30%] bottom-[44%]" delay="0.1s" />
    )}
  </div>
);

export const LearningWorldsSection: React.FC<LearningWorldsSectionProps> = ({
  onSelectWorldShorts,
}) => {
  const [boostedWorlds, setBoostedWorlds] = useState<Record<WorldId, boolean>>({
    microbes: false,
    solar: false,
    ev: false,
  });
  const [activeModalWorld, setActiveModalWorld] = useState<BiomeWorld | null>(null);
  const [selectedEpisode, setSelectedEpisode] = useState<RealmEpisode | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeModalWorld) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModalWorld(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalWorld]);

  const toggleBoost = (id: WorldId) => {
    setBoostedWorlds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openRealm = (world: BiomeWorld, episode?: RealmEpisode) => {
    setActiveModalWorld(world);
    setSelectedEpisode(episode ?? world.episodes[0]);
  };

  return (
    <section id="worlds" className="relative bg-[#F6FBF8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Authentic www.clidemy.com Miniature Worlds Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-emerald-100/75 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-900">
            CliDemy Miniature Map · 3 Living Biomes · 15 Episodes
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F2419] sm:text-4xl">
            Explore the Miniature Worlds of CliDemy
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Step into the living biomes of climate action. Each realm brings real science to life
            with animated character stories, research breakthroughs, and practical solutions. Click
            any realm to open all its episodes!
          </p>
        </motion.div>

        <div className="mt-5 mb-10">
          <AdventurePathTrail label="Click any realm or episode to start watching" />
        </div>

        {/* 3 Distinct Animated Biome World Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {BIOME_WORLDS.map((world, index) => {
            const isBoosted = boostedWorlds[world.id];
            const theme = BIOME_CARD_STYLES[world.id];
            return (
              <motion.article
                key={world.id}
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: 'spring',
                  stiffness: 170,
                  damping: 20,
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -8,
                  rotate: index === 0 ? -0.6 : index === 2 ? 0.6 : 0,
                  transition: { type: 'spring', stiffness: 320, damping: 20 },
                }}
                whileTap={{ scale: 0.99 }}
                animate={isBoosted ? { scale: [1, 1.02, 1] } : { scale: 1 }}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-shadow ${theme.border} ${
                  isBoosted
                    ? theme.boostedShadow
                    : 'shadow-[0_14px_34px_-16px_rgba(15,36,25,0.14)] hover:shadow-[0_24px_48px_-18px_rgba(15,36,25,0.22)]'
                }`}
              >
                {/* Animated Illustrated World Stage */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-emerald-100">
                  {!brokenImages[world.id] ? (
                    <img
                      src={world.image}
                      alt={`${world.name} animated biome world`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setBrokenImages((prev) => ({ ...prev, [world.id]: true }))}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-100 to-sky-100 font-display text-xl font-bold text-emerald-950">
                      {world.name}
                    </div>
                  )}

                  {world.id === 'microbes' && <MicrobesForestOverlay boosted={isBoosted} />}
                  {world.id === 'solar' && <SolarCityOverlay boosted={isBoosted} />}
                  {world.id === 'ev' && <EvStreetOverlay boosted={isBoosted} />}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/55 to-transparent" />

                  <motion.button
                    type="button"
                    onClick={() => toggleBoost(world.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                    className={`absolute bottom-3 right-3 z-20 inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold shadow-md backdrop-blur-sm transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isBoosted
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white/94 text-slate-900 hover:bg-white'
                    }`}
                  >
                    <span>{isBoosted ? world.interactiveBoostedLabel : world.interactiveActionLabel}</span>
                  </motion.button>
                </div>

                {/* Card Copy + Real Clickable CliDemy Episode Previews */}
                <div className="flex flex-1 flex-col p-6">
                  <p className={`text-xs font-semibold ${world.accentText}`}>{world.realmLabel}</p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-[#0F2419]">
                    {world.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{world.description}</p>

                  {/* Authentic CliDemy Episodes Preview List */}
                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {world.episodes.slice(0, 3).map((ep, epIdx) => (
                      <button
                        key={ep.code}
                        type="button"
                        onClick={() => openRealm(world, ep)}
                        className="group/ep flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl bg-slate-50/80 px-2.5 py-2 text-left text-xs font-semibold text-slate-700 transition-colors hover:bg-emerald-50/90 hover:text-emerald-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            className={`inline-flex shrink-0 items-center rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold ${theme.pillBg}`}
                          >
                            Ep {epIdx + 1}
                          </span>
                          <span className="truncate">{ep.title}</span>
                        </span>
                        <Play className="h-3.5 w-3.5 shrink-0 text-emerald-600 transition-transform group-hover/ep:translate-x-0.5" />
                      </button>
                    ))}
                  </div>

                  {/* Card Footer Action */}
                  <div className="mt-auto pt-5">
                    <motion.button
                      type="button"
                      onClick={() => openRealm(world)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                      className={`group/cta inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${world.accentBg} hover:opacity-95`}
                    >
                      <span>Watch All {world.episodes.length} Episodes</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Realm Episodes Modal */}
      <AnimatePresence>
        {activeModalWorld && selectedEpisode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalWorld(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="world-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveModalWorld(null)}
                aria-label="Close realm episodes"
                className="absolute top-4 right-4 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/92 text-slate-800 shadow-md hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Animated Stage Header */}
              <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-emerald-950">
                <img
                  src={activeModalWorld.image}
                  alt={activeModalWorld.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                {activeModalWorld.id === 'microbes' && (
                  <MicrobesForestOverlay boosted={boostedWorlds.microbes} />
                )}
                {activeModalWorld.id === 'solar' && (
                  <SolarCityOverlay boosted={boostedWorlds.solar} />
                )}
                {activeModalWorld.id === 'ev' && (
                  <EvStreetOverlay boosted={boostedWorlds.ev} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />

                {/* Currently Playing Episode Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="font-mono text-xs font-semibold text-amber-300">
                    {selectedEpisode.code} · {selectedEpisode.duration} · {activeModalWorld.name}
                  </p>
                  <h3
                    id="world-modal-title"
                    className="mt-1 font-display text-xl font-extrabold text-white sm:text-2xl"
                  >
                    {selectedEpisode.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-emerald-50/95">
                    {selectedEpisode.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                {/* Key Science Takeaway + Interactive Biome Trigger */}
                <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-emerald-50/90 p-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-bold text-emerald-800">Episode Key Takeaway</p>
                    <p className="mt-0.5 text-sm font-semibold text-emerald-950">
                      {selectedEpisode.takeaway}
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    onClick={() => toggleBoost(activeModalWorld.id)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 whitespace-nowrap shrink-0"
                  >
                    <span>
                      {boostedWorlds[activeModalWorld.id]
                        ? activeModalWorld.interactiveBoostedLabel
                        : activeModalWorld.interactiveActionLabel}
                    </span>
                  </motion.button>
                </div>

                {/* All Episodes in this Realm */}
                <div className="mt-6">
                  <h4 className="font-display text-base font-bold text-[#0F2419]">
                    Episodes in {activeModalWorld.name} ({activeModalWorld.episodes.length})
                  </h4>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeModalWorld.episodes.map((ep) => {
                      const isCurrent = ep.code === selectedEpisode.code;
                      return (
                        <button
                          key={ep.code}
                          type="button"
                          onClick={() => setSelectedEpisode(ep)}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-2xl border p-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                            isCurrent
                              ? 'border-emerald-500 bg-emerald-50/80 text-emerald-950'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-slate-50'
                          }`}
                        >
                          <Play
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isCurrent ? 'fill-emerald-600 text-emerald-600' : 'text-slate-400'
                            }`}
                          />
                          <div className="min-w-0">
                            <p className="font-mono text-[11px] font-semibold text-emerald-700">
                              {ep.code} · {ep.duration}
                            </p>
                            <p className="mt-0.5 text-xs font-bold leading-snug">{ep.title}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  <p className="text-xs text-slate-500">
                    Fun fact: {activeModalWorld.funFact}
                  </p>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      const targetId = activeModalWorld.id;
                      setActiveModalWorld(null);
                      onSelectWorldShorts(targetId);
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 whitespace-nowrap"
                  >
                    <span>Explore {activeModalWorld.name} Shorts</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
