import { contactLink } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-mv flex flex-wrap items-center justify-between gap-4 py-10 text-sm text-subtle">
        <span>© {new Date().getFullYear()} Moonvalesoft · İstanbul</span>
        <div className="flex flex-wrap items-center gap-x-6">
          <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/docmoon/gizlilik/`} className="inline-flex min-h-11 items-center">
            Docmoon gizlilik politikası
          </a>
          <a href={contactLink()} className="inline-flex min-h-11 items-center">
            Telegram
          </a>
        </div>
      </div>
    </footer>
  );
}
