'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { mobileNavVariants, mobileNavItem, easeSmooth } from '@/lib/framer';
import { siteConfig } from '@/config/site';
import { splitLocale } from '@/config/i18n';
import { useTranslation } from './LanguageProvider';
import { LocaleLink } from './LocaleLink';
import { LanguageToggle } from './LanguageToggle';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();
  const { rest } = splitLocale(pathname);
  const isLightBg = rest.startsWith('/cafe-verde/') && rest !== '/cafe-verde';

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="max-w-content mx-auto px-5 md:px-8 xl:px-20 flex items-center justify-end h-16 md:h-20">
          <nav className="hidden lg:flex items-center gap-4 xl:gap-7">
            {siteConfig.nav.main.map((item) => (
              <LocaleLink
                key={item.key}
                href={item.href}
                className={`text-[11px] tracking-[0.1em] uppercase transition-colors ${isLightBg ? 'text-coffee-black hover:text-gray-600' : 'text-coffee-white hover:text-coffee-200'}`}
              >
                {t.nav[item.key]}
              </LocaleLink>
            ))}
            <LanguageToggle
              className={`text-[11px] tracking-[0.1em] uppercase ml-2 pl-4 border-l flex items-center gap-1.5 ${isLightBg ? 'text-gray-400 border-gray-300' : 'text-coffee-400 border-coffee-700'}`}
              activeClassName={`font-medium ${isLightBg ? 'text-coffee-black' : 'text-coffee-white'}`}
              inactiveClassName="hover:opacity-80 transition-opacity"
            />
            <LocaleLink href="/tostado" className={`ml-2 ${isLightBg ? 'text-coffee-black' : 'text-coffee-white'}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </LocaleLink>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden p-2 min-h-[44px] min-w-[44px] flex items-center justify-center ${isLightBg ? 'text-coffee-black' : 'text-coffee-white'}`}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Outside the fixed header so the logo scrolls away with the page while the nav stays.
          Pages leave room for it with .below-logo. Not on the password page, which shows its own. */}
      {rest !== '/acceso' && (
        <div className="absolute top-0 left-0 right-0 z-50 pointer-events-none">
          <div className="max-w-content mx-auto px-5 md:px-8 lg:px-20">
            <LocaleLink href="/" className="pointer-events-auto inline-flex flex-col items-center pt-3 md:pt-4">
              <Image
                src="/logo.svg"
                alt="Coffee Five"
                width={120}
                height={190}
                className="w-[92px] md:w-[120px] h-auto max-w-none brightness-0 invert"
              />
              <span
                className="text-xl md:text-2xl whitespace-nowrap tracking-tight mt-2 text-white"
                style={{ fontFamily: "'salted', cursive" }}
              >
                The Coffee Five
              </span>
            </LocaleLink>
          </div>
        </div>
      )}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={mobileNavVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={easeSmooth}
            className="fixed inset-0 z-40 bg-coffee-black flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {siteConfig.nav.main.map((item) => (
                <motion.div key={item.key} variants={mobileNavItem}>
                  <LocaleLink
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-coffee-white text-2xl tracking-[0.15em] uppercase"
                  >
                    {t.nav[item.key]}
                  </LocaleLink>
                </motion.div>
              ))}
              <motion.div variants={mobileNavItem}>
                <LanguageToggle
                  className="text-coffee-400 text-sm tracking-[0.1em] uppercase mt-4 flex items-center gap-2"
                  activeClassName="text-coffee-white font-medium"
                  inactiveClassName="hover:text-coffee-200 transition-colors"
                />
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
