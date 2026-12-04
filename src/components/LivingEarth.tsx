import React, { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EARTH_MESSAGES } from '../data/clidemyData';

export type EarthExpression = 'happy' | 'excited' | 'winking' | 'amazed' | 'curious';
export type EarthPose = 'welcome' | 'curious' | 'cheering' | 'celebrating';

interface LivingEarthProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  pose?: EarthPose;
  messages?: string[];
  autoSpeak?: boolean;
  forcedExpression?: EarthExpression | null;
  forcedSpeech?: string | null;
  bubblePosition?: 'top' | 'left' | 'right';
  className?: string;
  onGreet?: () => void;
}

const SIZE_MAP = {
  sm: 112,
  md: 152,
  lg: 196,
  hero: 236,
};

export const LivingEarth: React.FC<LivingEarthProps> = ({
  size = 'hero',
  pose = 'welcome',
  messages = EARTH_MESSAGES,
  autoSpeak = false,
  forcedExpression = null,
  forcedSpeech = null,
  bubblePosition = 'top',
  className = '',
  onGreet,
}) => {
  const uid = useId().replace(/:/g, '');
  const pixelSize = SIZE_MAP[size];

  const [isHovered, setIsHovered] = useState(false);
  const [isGreeting, setIsGreeting] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [idleExpression, setIdleExpression] = useState<EarthExpression>(
    pose === 'curious' ? 'curious' : pose === 'cheering' || pose === 'celebrating' ? 'excited' : 'happy'
  );
  const [msgIndex, setMsgIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(autoSpeak);
  const [sparkleBurst, setSparkleBurst] = useState(0);

  // Natural organic blinking timer
  useEffect(() => {
    let blinkTimeout: number;
    let openTimeout: number;

    const scheduleBlink = () => {
      const delay = 2800 + Math.random() * 2600;
      blinkTimeout = window.setTimeout(() => {
        setIsBlinking(true);
        openTimeout = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 145);
      }, delay);
    };

    scheduleBlink();
    return () => {
      window.clearTimeout(blinkTimeout);
      window.clearTimeout(openTimeout);
    };
  }, []);

  // Gentle occasional expression cycling
  useEffect(() => {
    const expressions: EarthExpression[] =
      pose === 'curious'
        ? ['curious', 'happy', 'amazed']
        : pose === 'cheering' || pose === 'celebrating'
          ? ['excited', 'happy', 'winking']
          : ['happy', 'winking', 'happy', 'amazed'];

    let idx = 0;
    const interval = window.setInterval(() => {
      idx = (idx + 1) % expressions.length;
      setIdleExpression(expressions[idx]);
    }, 5200);

    return () => window.clearInterval(interval);
  }, [pose]);

  // Occasional playful speech bubbles when autoSpeak is enabled
  useEffect(() => {
    if (!autoSpeak) return;

    const hideTimer = window.setTimeout(() => {
      setShowBubble(false);
    }, 4600);

    const cycleInterval = window.setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
      setShowBubble(true);
      window.setTimeout(() => {
        setShowBubble(false);
      }, 4200);
    }, 9800);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearInterval(cycleInterval);
    };
  }, [autoSpeak, messages.length]);

  const handleClick = () => {
    setIsGreeting(true);
    setSparkleBurst((prev) => prev + 1);
    setMsgIndex((prev) => (prev + 1) % messages.length);
    setShowBubble(true);
    onGreet?.();

    window.setTimeout(() => {
      setIsGreeting(false);
    }, 1100);

    window.setTimeout(() => {
      setShowBubble(false);
    }, 4500);
  };

  const activeExpression: EarthExpression =
    forcedExpression ?? (isGreeting ? 'excited' : isHovered ? 'excited' : idleExpression);

  const activeSpeech = forcedSpeech ?? (showBubble ? messages[msgIndex] : null);

  const bubblePositionClasses =
    bubblePosition === 'left'
      ? 'right-full mr-3 top-1/4'
      : bubblePosition === 'right'
        ? 'left-full ml-3 top-1/4'
        : 'bottom-full mb-3 left-1/2 -translate-x-1/2';

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center select-none ${className}`}
      style={{ width: pixelSize, minHeight: pixelSize * 1.08 }}
    >
      {/* Interactive Speech Bubble */}
      <AnimatePresence mode="wait">
        {activeSpeech && (
          <motion.div
            key={activeSpeech}
            initial={{ opacity: 0, y: 10, scale: 0.86 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className={`pointer-events-none absolute z-30 w-max max-w-[220px] rounded-2xl bg-white/95 px-4 py-2.5 text-center text-sm font-semibold text-emerald-950 shadow-[0_12px_30px_-6px_rgba(14,116,144,0.28)] ring-2 ring-sky-200/80 backdrop-blur-sm ${bubblePositionClasses}`}
          >
            <span>{activeSpeech}</span>
            {bubblePosition === 'top' && (
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 rounded-br-sm bg-white ring-r-2 ring-b-2 ring-sky-200/80"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Clickable Interactive Living Earth Button */}
      <motion.button
        type="button"
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Say hello to Living Planet Earth"
        className="group relative cursor-pointer rounded-full bg-transparent p-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400/70"
        animate={
          isGreeting
            ? {
              y: [0, -22, 2, -10, 0],
              rotate: [0, -9, 9, -4, 0],
              scale: [1, 1.09, 0.96, 1.04, 1],
            }
            : isHovered
              ? {
                y: -10,
                scale: 1.06,
                rotate: [0, -4, 4, 0],
              }
              : {
                y: [0, -9, 0],
                scaleX: [1, 1.018, 1],
                scaleY: [1, 0.985, 1],
              }
        }
        transition={
          isGreeting
            ? { duration: 0.95, ease: 'easeInOut' }
            : isHovered
              ? {
                y: { type: 'spring', stiffness: 320, damping: 16 },
                scale: { type: 'spring', stiffness: 320, damping: 16 },
                rotate: { duration: 0.52, ease: 'easeInOut' },
              }
              : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
        }
        whileTap={{ scale: 0.93 }}
      >
        {/* Ambient Magical Halo behind Earth */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(74,222,128,0.28) 52%, rgba(255,255,255,0) 75%)',
          }}
          animate={{
            scale: isHovered || isGreeting ? 1.2 : [1, 1.09, 1],
            opacity: isHovered || isGreeting ? 0.95 : [0.65, 0.9, 0.65],
          }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Occasional Floating Golden Sparkles Around Planet */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 280"
          width={pixelSize}
          height={pixelSize}
          className="relative z-10 overflow-visible drop-shadow-[0_18px_28px_rgba(14,116,144,0.28)]"
        >
          <defs>
            {/* 3D Ocean Radial Base Shading */}
            <radialGradient id={`${uid}-ocean`} cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="28%" stopColor="#22B8EE" />
              <stop offset="68%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#074B83" />
            </radialGradient>

            {/* 3D Lush Continent Gradient */}
            <linearGradient id={`${uid}-land`} x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="45%" stopColor="#34D399" />
              <stop offset="85%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>

            {/* Soft Warm Meadow Highlight on Continents */}
            <linearGradient id={`${uid}-landWarm`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#BEF264" />
              <stop offset="55%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#16A34A" />
            </linearGradient>

            {/* 3D Volumetric Spherical Overlay (ambient occlusion + rim light) */}
            <radialGradient id={`${uid}-sphereShade`} cx="34%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
              <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.06" />
              <stop offset="72%" stopColor="#082F49" stopOpacity="0.08" />
              <stop offset="92%" stopColor="#082F49" stopOpacity="0.36" />
              <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.52" />
            </radialGradient>

            {/* Pixar Glossy Specular Dome Reflection */}
            <radialGradient id={`${uid}-specular`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            {/* Limb 3D Shading */}
            <radialGradient id={`${uid}-limb`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="55%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#0369A1" />
            </radialGradient>

            {/* Shoe / Foot 3D Shading */}
            <radialGradient id={`${uid}-foot`} cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="55%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </radialGradient>

            {/* Eye Iris Depth */}
            <radialGradient id={`${uid}-iris`} cx="45%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#3B2314" />
              <stop offset="65%" stopColor="#1E130D" />
              <stop offset="100%" stopColor="#0B090A" />
            </radialGradient>

            {/* Cheek Blush */}
            <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FB7185" stopOpacity="0.78" />
              <stop offset="65%" stopColor="#FDA4AF" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#FDA4AF" stopOpacity="0" />
            </radialGradient>

            {/* Atmospheric Rim Glow */}
            <radialGradient id={`${uid}-atmo`} cx="50%" cy="50%" r="50%">
              <stop offset="78%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="93%" stopColor="#7DD3FC" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0" />
            </radialGradient>

            {/* Clip Path for Spherical Globe Surface */}
            <clipPath id={`${uid}-globeClip`}>
              <circle cx="140" cy="136" r="88" />
            </clipPath>
          </defs>

          {/* Outer Soft Atmospheric Aura Ring */}
          <circle cx="140" cy="136" r="102" fill={`url(#${uid}-atmo)`} />

          {/* Tiny Dangling Cute 3D Feet */}
          <motion.g
            style={{ transformOrigin: '121px 206px' }}
            animate={
              isGreeting || pose === 'celebrating'
                ? { rotate: [-12, 16, -10, 14, 0] }
                : { rotate: [-4, 6, -4] }
            }
            transition={{
              duration: isGreeting ? 0.65 : 2.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M121 206 L119 214 C117 224 113 230 110 234"
              stroke="#0284C7"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <ellipse
              cx="106"
              cy="238"
              rx="13.5"
              ry="9"
              transform="rotate(-10 106 238)"
              fill={`url(#${uid}-foot)`}
            />
            <ellipse cx="102" cy="235" rx="4.5" ry="2.2" fill="#FFFFFF" opacity="0.4" />
          </motion.g>

          <motion.g
            style={{ transformOrigin: '159px 206px' }}
            animate={
              isGreeting || pose === 'celebrating'
                ? { rotate: [12, -16, 10, -14, 0] }
                : { rotate: [5, -5, 5] }
            }
            transition={{
              duration: isGreeting ? 0.65 : 2.6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.25,
            }}
          >
            <path
              d="M159 206 L161 214 C163 224 167 230 170 234"
              stroke="#0284C7"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <ellipse
              cx="174"
              cy="238"
              rx="13.5"
              ry="9"
              transform="rotate(10 174 238)"
              fill={`url(#${uid}-foot)`}
            />
            <ellipse cx="171" cy="235" rx="4.5" ry="2.2" fill="#FFFFFF" opacity="0.4" />
          </motion.g>

          {/* Left Little Arm (gentle cheer / balance wave) */}
          <motion.g
            style={{ transformOrigin: '72px 144px' }}
            animate={
              isGreeting || isHovered || pose === 'cheering' || pose === 'celebrating'
                ? { rotate: [0, -28, 8, -24, 0] }
                : { rotate: [-5, 7, -5] }
            }
            transition={{
              duration: isGreeting || isHovered ? 0.75 : 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M72 144 L58 144 C41 138 30 124 27 110"
              stroke={`url(#${uid}-limb)`}
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="25" cy="106" r="10.5" fill={`url(#${uid}-limb)`} />
            <circle cx="22" cy="102" r="3.2" fill="#FFFFFF" opacity="0.45" />
          </motion.g>

          {/* Right Waving Hand (friendly signature wave!) */}
          <motion.g
            style={{ transformOrigin: '208px 140px' }}
            animate={
              isGreeting || isHovered
                ? { rotate: [-6, -34, 12, -32, 10, -6] }
                : pose === 'welcome' || pose === 'celebrating'
                  ? { rotate: [0, -24, 6, -20, 0] }
                  : { rotate: [-4, 10, -4] }
            }
            transition={{
              duration: isGreeting || isHovered ? 0.85 : 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M208 140 L222 140 C240 132 252 114 254 96"
              stroke={`url(#${uid}-limb)`}
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="255" cy="92" r="11" fill={`url(#${uid}-limb)`} />
            {/* Tiny friendly thumb nub */}
            <circle cx="246" cy="94" r="5" fill={`url(#${uid}-limb)`} />
            <circle cx="252" cy="88" r="3.4" fill="#FFFFFF" opacity="0.48" />
          </motion.g>

          {/* === 3D SPHERICAL EARTH BODY === */}
          <g clipPath={`url(#${uid}-globeClip)`}>
            {/* Ocean Sphere Base */}
            <circle cx="140" cy="136" r="88" fill={`url(#${uid}-ocean)`} />

            {/* Slowly Rotating Seamless Continents Layer (2x tiled width = 360px loop) */}
            <g className="anim-earth-continents">
              {[0, 360].map((offsetX) => (
                <g key={offsetX} transform={`translate(${offsetX}, 0)`}>
                  {/* Lush Continent 1 (Americas-inspired soft rounded forms) */}
                  <path
                    d="M44 76 C58 64 88 62 104 75 C118 86 112 108 98 117 C86 125 94 142 108 152 C121 162 117 188 100 198 C82 208 66 196 64 176 C62 158 46 144 42 124 C38 104 34 86 44 76 Z"
                    fill={`url(#${uid}-land)`}
                    stroke="#A7F3D0"
                    strokeWidth="2"
                    strokeOpacity="0.45"
                  />
                  {/* Sunny Meadow Highlight Patch */}
                  <ellipse cx="76" cy="92" rx="18" ry="11" fill={`url(#${uid}-landWarm)`} opacity="0.72" />

                  {/* Lush Continent 2 (Eurasia/Africa-inspired rounded island clusters) */}
                  <path
                    d="M168 62 C194 52 232 58 248 76 C262 92 254 118 236 126 C220 133 228 156 216 178 C206 196 184 202 172 188 C158 172 162 146 154 128 C146 110 148 72 168 62 Z"
                    fill={`url(#${uid}-land)`}
                    stroke="#A7F3D0"
                    strokeWidth="2"
                    strokeOpacity="0.45"
                  />
                  <ellipse cx="206" cy="84" rx="22" ry="12" fill={`url(#${uid}-landWarm)`} opacity="0.68" />

                  {/* Cute Little Green Island */}
                  <path
                    d="M284 142 C298 134 322 138 330 152 C338 166 326 186 308 188 C290 190 274 176 274 162 C274 152 276 146 284 142 Z"
                    fill={`url(#${uid}-landWarm)`}
                    stroke="#BBF7D0"
                    strokeWidth="1.8"
                    strokeOpacity="0.5"
                  />

                  {/* Small Northern Polar Arch */}
                  <ellipse cx="144" cy="52" rx="26" ry="9" fill="#E0F2FE" opacity="0.68" />
                  <ellipse cx="320" cy="56" rx="24" ry="8" fill="#E0F2FE" opacity="0.6" />
                </g>
              ))}
            </g>

            {/* Drifting Soft White Cloud Wisps Curving Across Globe */}
            <g className="anim-earth-clouds" opacity="0.42">
              {[0, 360].map((offsetX) => (
                <g key={offsetX} transform={`translate(${offsetX}, 0)`}>
                  <rect x="64" y="76" width="46" height="10" rx="5" fill="#FFFFFF" />
                  <rect x="196" y="182" width="54" height="11" rx="5.5" fill="#FFFFFF" />
                  <rect x="280" y="96" width="40" height="9" rx="4.5" fill="#FFFFFF" />
                </g>
              ))}
            </g>

            {/* 3D Spherical Volume Shading & Atmospheric Rim */}
            <circle cx="140" cy="136" r="88" fill={`url(#${uid}-sphereShade)`} />

            {/* Pixar Glossy Specular Highlight Dome */}
            <ellipse
              cx="110"
              cy="92"
              rx="42"
              ry="24"
              transform="rotate(-24 110 92)"
              fill={`url(#${uid}-specular)`}
            />
          </g>

          {/* Soft Glowing Outline Rim */}
          <circle
            cx="140"
            cy="136"
            r="88.5"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="2.5"
            opacity="0.72"
          />

          {/* === EXPRESSIVE PIXAR-STYLE FACE === */}
          <g>
            {/* Rosy Glowing Blush Cheeks */}
            <ellipse
              cx="93"
              cy="149"
              rx={activeExpression === 'excited' ? 16 : 13.5}
              ry={activeExpression === 'excited' ? 10 : 8.5}
              fill={`url(#${uid}-blush)`}
            />
            <ellipse
              cx="187"
              cy="149"
              rx={activeExpression === 'excited' ? 16 : 13.5}
              ry={activeExpression === 'excited' ? 10 : 8.5}
              fill={`url(#${uid}-blush)`}
            />

            {/* Soft Expressive Eyebrows */}
            <path
              d={
                activeExpression === 'curious'
                  ? 'M96 104 Q110 95 123 102'
                  : activeExpression === 'amazed' || activeExpression === 'excited'
                    ? 'M96 101 Q110 92 123 99'
                    : 'M98 106 Q110 99 122 104'
              }
              stroke="#0C4A6E"
              strokeWidth="3.6"
              strokeLinecap="round"
              fill="none"
              opacity="0.78"
            />
            <path
              d={
                activeExpression === 'curious'
                  ? 'M157 106 Q170 101 184 106'
                  : activeExpression === 'amazed' || activeExpression === 'excited'
                    ? 'M157 99 Q170 92 184 101'
                    : 'M158 104 Q170 99 182 106'
              }
              stroke="#0C4A6E"
              strokeWidth="3.6"
              strokeLinecap="round"
              fill="none"
              opacity="0.78"
            />

            {/* LEFT EYE */}
            {isBlinking ? (
              <path
                d="M97 128 Q111 136 125 128"
                stroke="#0F172A"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
            ) : activeExpression === 'excited' ? (
              <path
                d="M97 132 Q111 116 125 132"
                stroke="#0F172A"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
            ) : (
              <g>
                {/* White glossy sclera with soft shadow */}
                <ellipse cx="111" cy="127" rx="15" ry="17" fill="#FFFFFF" />
                <ellipse cx="111" cy="128" rx="11" ry="13" fill={`url(#${uid}-iris)`} />
                {/* Warm golden-teal bottom iris glow */}
                <ellipse cx="111" cy="135" rx="6.5" ry="3.4" fill="#38BDF8" opacity="0.45" />
                {/* Big Pixar specular catchlight + secondary catchlight */}
                <circle cx="106" cy="121" r="4.8" fill="#FFFFFF" />
                <circle cx="116" cy="132" r="2.2" fill="#FFFFFF" opacity="0.88" />
              </g>
            )}

            {/* RIGHT EYE */}
            {isBlinking || activeExpression === 'winking' ? (
              <path
                d={
                  activeExpression === 'winking'
                    ? 'M155 129 Q169 119 183 129'
                    : 'M155 128 Q169 136 183 128'
                }
                stroke="#0F172A"
                strokeWidth="4.6"
                strokeLinecap="round"
                fill="none"
              />
            ) : activeExpression === 'excited' ? (
              <path
                d="M155 132 Q169 116 183 132"
                stroke="#0F172A"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
            ) : (
              <g>
                <ellipse cx="169" cy="127" rx="15" ry="17" fill="#FFFFFF" />
                <ellipse cx="169" cy="128" rx="11" ry="13" fill={`url(#${uid}-iris)`} />
                <ellipse cx="169" cy="135" rx="6.5" ry="3.4" fill="#38BDF8" opacity="0.45" />
                <circle cx="164" cy="121" r="4.8" fill="#FFFFFF" />
                <circle cx="174" cy="132" r="2.2" fill="#FFFFFF" opacity="0.88" />
              </g>
            )}

            {/* EXPRESSIVE MOUTH */}
            {activeExpression === 'excited' ? (
              <g>
                <path
                  d="M119 152 Q140 176 161 152 Q140 156 119 152 Z"
                  fill="#9F1239"
                  stroke="#0F172A"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                {/* Cute pink tongue */}
                <ellipse cx="140" cy="162" rx="10" ry="5" fill="#FB7185" />
                {/* Upper tooth gleam */}
                <path d="M126 154 Q140 157 154 154" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
              </g>
            ) : activeExpression === 'amazed' ? (
              <ellipse
                cx="140"
                cy="158"
                rx="9.5"
                ry="11"
                fill="#9F1239"
                stroke="#0F172A"
                strokeWidth="3"
              />
            ) : activeExpression === 'curious' ? (
              <path
                d="M126 156 Q140 164 154 154"
                stroke="#0F172A"
                strokeWidth="4.2"
                strokeLinecap="round"
                fill="none"
              />
            ) : (
              <path
                d="M118 152 Q140 171 162 152"
                stroke="#0F172A"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </g>

          {/* Twinkling Magical Sparkles Around Living Earth */}
          <g className="anim-sparkle" style={{ transformOrigin: '38px 66px' }}>
            <path
              d="M38 54 L41 63 L50 66 L41 69 L38 78 L35 69 L26 66 L35 63 Z"
              fill="#FDE047"
            />
          </g>
          <g
            className="anim-sparkle"
            style={{ transformOrigin: '240px 52px', animationDelay: '1.3s' }}
          >
            <path
              d="M240 43 L242.5 50 L249 52 L242.5 54.5 L240 61 L237.5 54.5 L231 52 L237.5 50 Z"
              fill="#FEF08A"
            />
          </g>
          <g
            className="anim-sparkle"
            style={{ transformOrigin: '248px 186px', animationDelay: '2.2s' }}
          >
            <path
              d="M248 179 L250 184 L255 186 L250 188 L248 193 L246 188 L241 186 L246 184 Z"
              fill="#7DD3FC"
            />
          </g>

          {/* Click Greeting Sparkle Burst */}
          <AnimatePresence>
            {sparkleBurst > 0 && isGreeting && (
              <motion.g
                key={sparkleBurst}
                initial={{ opacity: 1, scale: 0.6 }}
                animate={{ opacity: 0, scale: 1.45 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                style={{ transformOrigin: '140px 136px' }}
              >
                <circle cx="52" cy="48" r="5" fill="#FACC15" />
                <circle cx="228" cy="44" r="6" fill="#4ADE80" />
                <circle cx="246" cy="148" r="4.5" fill="#38BDF8" />
                <circle cx="32" cy="166" r="5" fill="#F472B6" />
                <circle cx="140" cy="24" r="5.5" fill="#FDE047" />
              </motion.g>
            )}
          </AnimatePresence>
        </svg>
      </motion.button>

      {/* Dynamic Soft Ground Shadow Synced to Floating Height */}
      <motion.div
        aria-hidden="true"
        className="mt-1 rounded-full bg-emerald-950/18 blur-md"
        style={{ width: pixelSize * 0.56, height: pixelSize * 0.08 }}
        animate={
          isHovered || isGreeting
            ? { scaleX: 0.78, opacity: 0.45 }
            : { scaleX: [1, 0.84, 1], opacity: [0.6, 0.4, 0.6] }
        }
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
};
