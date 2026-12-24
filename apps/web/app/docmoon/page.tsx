import type { Metadata } from 'next';
import { TelegramIcon } from '@/components/icon';
import { buttonClass } from '@/components/ui/button';
import { contactLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Docmoon: e-Fatura ve İmza',
  description: 'e-Logo hesabındaki faturaları telefonunda gör, imzanı PDF üzerinde istediğin yere koy ve gönder.',
};

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const asset = (name: string) => `${BASE}/docmoon/${name}`;

/** Örnek verilerle alınmış uygulama ekranı. */
function Screen({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  return (
    <img
      src={asset(src)}
      alt={alt}
      width={600}
      height={1067}
      loading={eager ? 'eager' : 'lazy'}
      className="block h-auto w-full rounded-[28px] border-[6px] border-line-strong"
    />
  );
}

const DETAILS = [
  { src: 'liste.webp', alt: 'Gelen e-Faturalar listesi: arama kutusu, tarih düğmeleri ve fatura kartları', title: 'Faturaların tek yerde', text: 'Gelen, giden ve e-Arşiv faturaların ayrı sekmelerde. Birden çok firma kaydedip aralarında geçebilirsin.' },
  { src: 'filtre.webp', alt: 'Filtre ekranı: tarih, senaryo, fatura türü, tutar ve sıralama', title: 'Aradığını hemen bul', text: 'Numara, unvan veya VKN ile ara; tarih, tür ve tutara göre süz.' },
  { src: 'ayrinti.webp', alt: 'Fatura ayrıntısı: numara, tarih, tür, durum ve satıcı bilgisi', title: 'Ayrıntısına bak, paylaş', text: 'Durumu, kalemleri ve vergileri gör. Faturayı aç ya da PDF olarak paylaş.' },
];

const FACTS = [
  { title: 'e-Logo hesabı gerekir', text: 'Kendi faturalarını görmek için. Hesabın yoksa uygulamayı örnek verilerle deneyebilirsin.' },
  { title: 'Bilgilerin telefonunda kalır', text: "Moonvalesoft'un bu uygulama için bir sunucusu yok; faturalar e-Logo'dan doğrudan cihazına gelir." },
  { title: 'İmza bir görseldir', text: '5070 sayılı Kanun kapsamındaki elektronik imza yerine geçmez.' },
  { title: 'Ücretsiz, reklam içerir', text: 'Fatura, firma, giriş ve imza bilgilerin reklam bileşenine verilmez.' },
];

const H2 = 'text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1]';

export default function Docmoon() {
  return (
    <>
      <section className="mv-sky -mt-[96px] overflow-hidden pt-[96px]">
        <div className="container-mv grid items-center gap-14 pb-20 pt-12 md:grid-cols-[minmax(0,1fr)_280px] lg:gap-24 lg:pr-24">
          <div>
            <div className="flex items-center gap-4">
              <img src={asset('simge.webp')} alt="" width={72} height={72} className="rounded-lg" />
              <h1 className="text-[clamp(40px,5vw,64px)] font-semibold leading-none">Docmoon</h1>
            </div>
            <p className="mt-8 max-w-[18ch] font-heading text-[clamp(28px,3.4vw,44px)] font-semibold leading-[1.15] tracking-[-0.02em] text-fg">
              Faturanı aç, imzanı koy, gönder.
            </p>
            <p className="mt-5 max-w-[34em] text-[19px] text-fg">
              e-Logo hesabındaki e-Fatura ve e-Arşiv faturalarını telefonuna getiren Android uygulaması.
            </p>
            <p className="mt-8 font-semibold text-fg">Yakında Google Play&apos;de.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="#video" className={buttonClass('primary', 'px-7 py-4')}>
                Videoyu izle
              </a>
              <a href={contactLink()} className={buttonClass('outline', 'bg-bg/40 px-7 py-4')}>
                <TelegramIcon />
                Telegram&apos;dan sor
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[280px]">
            <Screen src="imza-yerlestirme.webp" alt="İmzayı yerleştir ekranı: imza, faturanın sağ altında sürüklenebilir bir kutuda" eager />
          </div>
        </div>
      </section>

      <section aria-labelledby="imza-baslik" className="container-mv grid items-center gap-12 py-24 md:grid-cols-[280px_minmax(0,1fr)] lg:gap-24 lg:pl-24">
        <div className="order-last mx-auto w-full max-w-[280px] md:order-first">
          <Screen src="imza.webp" alt="İmza ekranı: parmakla çizilmiş imza, Temizle, Kaydet ve Galeriden seç düğmeleri" />
        </div>
        <div>
          <h2 id="imza-baslik" className={H2}>
            İmzanı bir kez çiz
          </h2>
          <p className="mt-5 max-w-[46ch] text-[19px] text-muted">
            Parmağınla çiz ya da galeriden seç. Sonra PDF üzerinde istediğin yere sürükle, boyutunu ayarla ve gönder. Docmoon son
            kullandığın yeri hatırlar.
          </p>
        </div>
      </section>

      <section id="video" aria-labelledby="video-baslik" className="scroll-mt-8 border-y border-line bg-section py-20">
        <div className="container-mv">
          <h2 id="video-baslik" className={H2}>
            28 saniyede Docmoon
          </h2>
          <p className="mt-3 text-muted">Sessiz video; ekranlarda örnek veriler var.</p>
          <video
            controls
            muted
            playsInline
            preload="none"
            poster={asset('tanitim.webp')}
            width={1920}
            height={1080}
            aria-label="Docmoon tanıtım videosu"
            className="mt-8 h-auto w-full rounded-lg border border-line"
          >
            <source src={asset('tanitim.mp4')} type="video/mp4" />
          </video>
        </div>
      </section>

      <section aria-labelledby="fatura-baslik" className="container-mv py-24">
        <h2 id="fatura-baslik" className={H2}>
          Fatura takibi cebinde
        </h2>
        <ul className="mt-12 grid gap-14 md:grid-cols-3 md:gap-10">
          {DETAILS.map((d) => (
            <li key={d.src}>
              <div className="max-w-[280px]">
                <Screen src={d.src} alt={d.alt} />
              </div>
              <h3 className="mt-6 text-2xl font-semibold">{d.title}</h3>
              <p className="mt-2 max-w-[36ch] text-muted">{d.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="bilgi-baslik" className="border-t border-line bg-section py-20">
        <div className="container-mv">
          <h2 id="bilgi-baslik" className={H2}>
            Bilmen gerekenler
          </h2>
          <dl className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2">
            {FACTS.map((f) => (
              <div key={f.title}>
                <dt className="text-lg font-semibold">{f.title}</dt>
                <dd className="mt-1 max-w-[52ch] text-muted">{f.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 max-w-[68ch] text-sm text-subtle">
            Docmoon&apos;u Moonvalesoft geliştirir; Logo Yazılım&apos;ın resmî uygulaması değildir. e-Logo, sahibinin markasıdır.
          </p>
          <a href={`${BASE}/docmoon/gizlilik/`} className="mt-2 inline-flex min-h-11 items-center">
            Gizlilik politikası
          </a>
        </div>
      </section>
    </>
  );
}
