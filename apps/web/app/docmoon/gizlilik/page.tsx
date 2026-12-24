import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Docmoon Gizlilik Politikası',
  description: 'Docmoon: e-Fatura ve İmza uygulamasının hangi verileri nerede sakladığı ve kimlerle paylaştığı.',
};

const EMAIL = 'moonvalesoft@gmail.com';

function Mail() {
  return <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
}

/** Google Play'in istediği gizlilik politikası. Uygulamanın veri davranışı değişirse burası ve tarih de değişir. */
export default function DocmoonPrivacy() {
  return (
    <article className="container-mv pb-28 pt-12">
      <div className="legal-prose max-w-[68ch] [overflow-wrap:anywhere]">
        <h1>Docmoon Gizlilik Politikası</h1>
        <p>Yürürlük tarihi: 24 Aralık 2026</p>
        <p>
          Docmoon: e-Fatura ve İmza uygulamasını Moonvalesoft (İstanbul) yayımlar. İletişim: <Mail />
        </p>

        <h2>Özet</h2>
        <p>
          Moonvalesoft&apos;un bu uygulama için bir sunucusu yoktur. Fatura, firma, giriş ve imza bilgilerin Moonvalesoft&apos;a
          gönderilmez. Uygulama Google AdMob reklamı gösterir; Google, reklam için bazı cihaz verilerini işler.
        </p>

        <h2>Cihazında saklananlar</h2>
        <ul>
          <li>Firma adı, e-Logo kullanıcı adı ve şifresi: cihazın güvenli deposunda, şifreli olarak.</li>
          <li>İmza görseli ve son kullandığın imza yeri: uygulamanın kendi alanında.</li>
          <li>
            Faturalar: kalıcı olarak kaydedilmez, uygulama açıkken bellekte tutulur. Paylaşım ve önizleme için geçici dosya
            oluşturulabilir; paylaşım dosyaları uygulama açılışında ve çıkışta silinir.
          </li>
        </ul>
        <p>Uygulama verileri Android yedeklemesine dahil edilmez.</p>

        <h2>e-Logo bağlantısı</h2>
        <p>
          Faturalarını getirebilmek için kullanıcı adın ve şifren, şifreli bağlantıyla (HTTPS) cihazından doğrudan e-Logo servisine
          gönderilir. Bu servisteki verilerin, hizmeti sunan şirketin kendi koşullarına tabidir.
        </p>

        <h2>Paylaşma</h2>
        <p>Bir fatura veya imzalı belge, yalnızca sen paylaşmayı seçtiğinde ve senin seçtiğin uygulamaya aktarılır.</p>

        <h2>Reklamlar</h2>
        <p>
          Reklamları Google AdMob sunar. Google; IP adresi, cihaz bilgisi ve reklam etkileşimi gibi verileri işleyebilir ve bu veriler
          yurt dışında işlenebilir. Uygulama, Android reklam kimliği iznini kullanmaz. Fatura, firma, giriş ve imza bilgilerin reklam
          bileşenine verilmez. Gerekli ülkelerde açılışta izin formu gösterilir; izin seçenekleri varsa uygulamanın Ayarlar bölümünden
          değiştirilebilir.
        </p>
        <p>
          Ayrıntılar: <a href="https://policies.google.com/privacy?hl=tr">Google Gizlilik Politikası</a> ve{' '}
          <a href="https://policies.google.com/technologies/partner-sites?hl=tr">Google&apos;ın verileri kullanma şekli</a>.
        </p>

        <h2>Verilerini silme</h2>
        <p>
          Ayarlar bölümündeki &quot;Bu cihazdaki verileri sil&quot; düğmesi kayıtlı firmaları, şifreleri ve imzayı siler. Uygulamayı
          kaldırdığında da uygulama verileri cihazdan silinir. Bana e-posta yazarsan, yazışmamızın silinmesini aynı adresten
          isteyebilirsin.
        </p>

        <h2>Hakların</h2>
        <p>
          6698 sayılı Kişisel Verilerin Korunması Kanunu&apos;nun 11. maddesindeki haklarınla ilgili sorularını <Mail /> adresine
          yazabilirsin.
        </p>

        <h2>Çocuklar</h2>
        <p>Uygulama işletmelere yöneliktir ve çocuklara hitap etmez.</p>

        <h2>Değişiklikler</h2>
        <p>Bu metin değişirse güncel hâli bu sayfada, yeni yürürlük tarihiyle yayımlanır.</p>
      </div>
    </article>
  );
}
