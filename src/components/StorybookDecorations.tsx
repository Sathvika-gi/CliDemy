import React from 'react';
import { motion } from 'motion/react';

/** Playful organic wave divider between homepage sections */
export const WaveDivider: React.FC<{
  fillColor: string;
  flip?: boolean;
  variant?: 'hill' | 'double';
  className?: string;
}> = ({ fillColor, flip = false, variant = 'hill', className = '' }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none -my-px w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''} ${className}`}
  >
    <svg
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      className="block h-10 w-full sm:h-14"
    >
      <path
        d={
          variant === 'double'
            ? 'M0,42 C180,10 360,68 540,34 C720,0 900,66 1080,32 C1260,4 1360,48 1440,36 L1440,72 L0,72 Z'
            : 'M0,36 C240,76 480,0 720,34 C960,68 1200,8 1440,40 L1440,72 L0,72 Z'
        }
        fill={fillColor}
      />
    </svg>
  </div>
);

/** Tiny animated butterfly that drifts gently across storybook sections */
export const AnimatedButterfly: React.FC<{
  color?: string;
  accent?: string;
  className?: string;
  delay?: number;
}> = ({ color = '#F59E0B', accent = '#FEF08A', className = '', delay = 0 }) => (
  <motion.div
    aria-hidden="true"
    className={`pointer-events-none ${className}`}
    animate={{
      x: [0, 26, 48, 22, 0],
      y: [0, -14, -4, -20, 0],
      rotate: [0, 8, -6, 5, 0],
    }}
    transition={{
      duration: 11,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  >
    <svg width="28" height="24" viewBox="0 0 28 24" fill="none">
      <g className="anim-butterfly-wing">
        <ellipse cx="9" cy="9" rx="7" ry="6" transform="rotate(-18 9 9)" fill={color} />
        <ellipse cx="10" cy="16" rx="4.5" ry="4" transform="rotate(14 10 16)" fill={accent} />
        <ellipse cx="19" cy="9" rx="7" ry="6" transform="rotate(18 19 9)" fill={color} />
        <ellipse cx="18" cy="16" rx="4.5" ry="4" transform="rotate(-14 18 16)" fill={accent} />
      </g>
      <rect x="13" y="6" width="2" height="12" rx="1" fill="#451A03" />
    </svg>
  </motion.div>
);

/** Subtle adventure trail with little footsteps & wiggling exploration arrow */
export const AdventurePathTrail: React.FC<{ label?: string }> = ({
  label = 'Follow the footprints to explore each world',
}) => {
  const steps = [0, 1, 2, 3, 4, 5];

  return (
    <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-3 py-2 text-center text-xs font-semibold text-emerald-900/75 sm:gap-4 sm:text-sm">
      <div aria-hidden="true" className="flex items-center gap-2 sm:gap-3">
        {steps.map((step) => (
          <motion.svg
            key={step}
            width="16"
            height="14"
            viewBox="0 0 16 14"
            fill="none"
            initial={{ opacity: 0.2, scale: 0.8 }}
            whileInView={{ opacity: 0.85, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: step * 0.12, duration: 0.45 }}
            className={step > 3 ? 'hidden sm:block' : ''}
            style={{ transform: `translateY(${step % 2 === 0 ? -3 : 3}px)` }}
          >
            <ellipse cx="6" cy="7" rx="4.2" ry="2.8" fill="#16A34A" opacity="0.55" />
            <circle cx="12.5" cy="5.2" r="1.4" fill="#16A34A" opacity="0.55" />
            <circle cx="13.2" cy="8.2" r="1.1" fill="#16A34A" opacity="0.45" />
          </motion.svg>
        ))}
      </div>
      <span>{label}</span>
      <svg
        aria-hidden="true"
        width="22"
        height="16"
        viewBox="0 0 22 16"
        fill="none"
        className="anim-wiggle-arrow text-emerald-700"
      >
        <path
          d="M2 8 H18 M13 3 L19 8 L13 13"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/** Twinkling four-point golden sparkle star */
export const SparkleStar: React.FC<{
  size?: number;
  color?: string;
  className?: string;
  delay?: string;
}> = ({ size = 18, color = '#FACC15', className = '', delay = '0s' }) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={`anim-sparkle pointer-events-none ${className}`}
    style={{ animationDelay: delay }}
  >
    <path
      d="M12 1 L14.8 9.2 L23 12 L14.8 14.8 L12 23 L9.2 14.8 L1 12 L9.2 9.2 Z"
      fill={color}
    />
  </svg>
);
