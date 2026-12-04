import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ASSETS } from '../data/clidemyData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'characters', label: 'Meet Riya' },
  { id: 'worlds', label: 'Worlds' },
  { id: 'stories', label: 'Shorts' },
  { id: 'quiz', label: '30s Quiz' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/8 bg-[#F6FBF8]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="inline-flex items-center shrink-0 transition-transform duration-150 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-md"
        >
          <img
            src={ASSETS.logo}
            alt="CliDemy — The Climate Academy"
            className="h-10 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Clean single-line navigation links mirroring www.clidemy.com */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[15px] font-semibold text-slate-700"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-md ${
                  isActive ? 'text-emerald-800' : 'text-slate-700'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-x-0 -bottom-0.5 h-1 rounded-full bg-emerald-500"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            onClick={() => handleLinkClick('worlds')}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96, y: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_16px_-4px_rgba(22,163,74,0.45)] transition-shadow hover:bg-emerald-700 hover:shadow-[0_10px_22px_-4px_rgba(22,163,74,0.52)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            Watch Videos
          </motion.button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 hover:bg-emerald-100/70 md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-emerald-900/8 bg-white md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`rounded-lg px-3 py-2.5 text-base font-semibold transition-colors ${
                    activeSection === item.id
                      ? 'bg-emerald-50 text-emerald-800'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => handleLinkClick('worlds')}
                className="mt-2 w-full rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-bold text-white hover:bg-emerald-700"
              >
                Watch Videos
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
