import { contactLink } from '@/lib/site';
import { TelegramIcon } from './icon';
import { Logo } from './logo';
import { ThemeToggle } from './theme';
import { buttonClass } from './ui/button';

/** Bölüm bağlantıları alt sayfalardan da ana sayfaya gitsin. */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function Header() {
  return (
    <header className="container-mv relative z-20 flex h-24 items-center justify-between gap-4">
      <Logo />
      <nav aria-label="Ana menü" className="hidden gap-x-6 text-[15px] lg:flex [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center">
        <a href={`${BASE}/#urunler`} className="text-muted no-underline hover:text-fg">Yazılımlar</a>
        <a href={`${BASE}/#entegrasyonlar`} className="text-muted no-underline hover:text-fg">Entegrasyonlar</a>
        <a href={`${BASE}/#logo`} className="text-muted no-underline hover:text-fg">Logo</a>
        <a href={`${BASE}/docmoon/`} className="text-muted no-underline hover:text-fg">Docmoon</a>
        <a href={`${BASE}/#nasil`} className="text-muted no-underline hover:text-fg">Nasıl çalışır</a>
        <a href={`${BASE}/#ben`} className="text-muted no-underline hover:text-fg">Hakkımda</a>
      </nav>
      <div className="flex shrink-0 items-center gap-2 text-[15px] sm:gap-3">
        <ThemeToggle />
        <a href={contactLink()} className={buttonClass("primary", "gap-2 px-3 sm:px-5")}>
          <TelegramIcon />
          <span className="sr-only sm:not-sr-only">Bana yaz</span>
        </a>
      </div>
    </header>
  );
}
