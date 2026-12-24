'use client';

import { useEffect, useRef, useState } from 'react';
import { contactLink } from '@/lib/site';
import { TelegramIcon } from './icon';
import { Logo } from './logo';
import { ThemeToggle } from './theme';
import { buttonClass } from './ui/button';

/** Bölüm bağlantıları alt sayfalardan da ana sayfaya gitsin. */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const LINKS = [
  { href: `${BASE}/#urunler`, label: 'Yazılımlar' },
  { href: `${BASE}/#entegrasyonlar`, label: 'Entegrasyonlar' },
  { href: `${BASE}/#logo`, label: 'Logo' },
  { href: `${BASE}/docmoon/`, label: 'Docmoon' },
  { href: `${BASE}/#nasil`, label: 'Nasıl çalışır' },
  { href: `${BASE}/#ben`, label: 'Hakkımda' },
];

/**
 * Kaydırınca üstte kalır. En üstte saydamdır (açılış sahnesi görünür), kaydırınca zemin rengi gelir.
 * 1024 px altında bağlantılar "Menü" düğmesiyle açılır.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onOutside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [open]);

  return (
    // Yükseklik 96 px; üstte kalınca 12 px yukarı taşar, görünen şerit 72 px olur (globals.css: scroll-padding-top).
    <header ref={header} className="sticky -top-3 z-40">
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-3 top-0 -z-10 border-b transition-colors ${scrolled || open ? 'border-line bg-bg' : 'border-transparent'}`}
      />
      <div className="container-mv flex h-24 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Ana menü" className="hidden gap-x-6 text-[15px] lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav-link inline-flex min-h-11 items-center">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 text-[15px] sm:gap-3">
          <ThemeToggle />
          <a href={contactLink()} className={buttonClass('primary', 'gap-2 px-5 max-sm:hidden')}>
            <TelegramIcon />
            Bana yaz
          </a>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobil-menu"
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line-strong text-fg lg:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </div>
      <nav
        id="mobil-menu"
        aria-label="Ana menü"
        hidden={!open}
        className="absolute inset-x-0 top-[84px] max-h-[calc(100dvh-84px)] overflow-y-auto border-b border-line bg-bg lg:hidden"
      >
        <ul className="container-mv py-3">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="nav-link flex min-h-12 items-center text-lg">
                {l.label}
              </a>
            </li>
          ))}
          <li className="py-3 sm:hidden">
            <a href={contactLink()} onClick={() => setOpen(false)} className={buttonClass('primary', 'w-full')}>
              <TelegramIcon />
              Bana yaz
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
