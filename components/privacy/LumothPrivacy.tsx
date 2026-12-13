import React from 'react';
import KidTalesLegalLayout from './KidTalesLegalLayout';

const englishContent = `
<p><strong>Last Updated:</strong> December 13, 2026<br /><strong>Developer and data controller:</strong> İbrahim Atmaca (individual developer, Türkiye)<br /><strong>Contact:</strong> <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a></p>
<p>Lumoth: Lantern Leap ("Lumoth", "the Game", "we") is a one-tap arcade game for iPhone. This policy explains what data the Game processes, why, and what choices you have.</p>
<h2>1. Summary</h2>
<ul>
<li>We run no servers and no user accounts for Lumoth, and we use no analytics tools of our own.</li>
<li>Your progress is stored on your device and, if you use iCloud, a small backup is kept in your own iCloud.</li>
<li>Ads are served by Google AdMob, which may use an advertising identifier only if you allow it.</li>
<li>Payments are handled by Apple. We never see your payment details.</li>
</ul>
<h2>2. Data stored on your device and in iCloud</h2>
<ul>
<li><strong>On your device:</strong> best score, currency balances, outfits, upgrades, missions, daily rewards, statistics, ad frequency counters and settings.</li>
<li><strong>iCloud backup:</strong> where iCloud key-value storage is available, the best score, currency balances, owned outfits and the numbers of completed purchase transactions are copied to your iCloud so they survive a reinstall. Apple handles this copy; we cannot access it.</li>
</ul>
<h2>3. Game Center</h2>
<p>If you are signed in to Game Center, the Game sends your scores and achievements to Apple and shows leaderboards, including player names and pictures as Game Center provides them. We do not keep a copy. You can manage Game Center in iOS Settings.</p>
<h2>4. Advertising (Google AdMob)</h2>
<p>The Game shows optional reward videos and full-screen ads between games. Buying Remove Ads stops the ads between games; reward videos stay available if you choose to watch them.</p>
<p>When ads are loaded or shown, Google and its ad partners may collect and use your IP address and an approximate location derived from it, device and operating system information, an advertising identifier (IDFA) if you allow tracking, other identifiers limited to the app, the ads you see and how you interact with them, and crash and performance data, to deliver, personalise, measure and secure ads and to prevent fraud.</p>
<ul>
<li><strong>Consent:</strong> where required (for example in the EEA, UK and Switzerland) Google’s consent form is shown before ads are requested. You can reopen your choices in the Game’s Settings under Privacy Choices.</li>
<li><strong>Tracking permission:</strong> the Game asks through Apple’s App Tracking Transparency. If you decline, the game plays exactly the same and ads are not personalised with your advertising identifier. You can change this in iOS Settings &gt; Privacy &amp; Security &gt; Tracking.</li>
</ul>
<p>See <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from apps that use its services</a> and the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</p>
<h2>5. Purchases</h2>
<p>In-app purchases are processed by Apple through the App Store. We do not receive your name, card or Apple Account details. The Game keeps the transaction number on your device and in your iCloud backup so that a purchase is delivered once. Apple’s <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer">standard End User License Agreement</a> applies to the Game.</p>
<h2>6. Data categories</h2>
<p>This table includes what the Google Mobile Ads SDK may collect.</p>
<table>
<thead><tr><th>Category</th><th>Collected?</th><th>Purpose</th><th>Tracking</th></tr></thead>
<tbody>
<tr><td>Device ID (advertising or app-limited identifier)</td><td>Yes, by Google AdMob</td><td>Third-party advertising, analytics</td><td>Only if you allow it</td></tr>
<tr><td>Advertising data and product interaction</td><td>Yes, by Google AdMob</td><td>Third-party advertising, analytics</td><td>Only if you allow it</td></tr>
<tr><td>Coarse location (from IP address)</td><td>Yes, by Google AdMob</td><td>Third-party advertising</td><td>Only if you allow it</td></tr>
<tr><td>Diagnostics (crash and performance data)</td><td>Yes, by Google AdMob</td><td>Diagnostics, advertising</td><td>No</td></tr>
<tr><td>Name, contacts, photos, precise location</td><td>No</td><td>-</td><td>No</td></tr>
</tbody>
</table>
<h2>7. Support messages</h2>
<p>If you email us, or use "Report inappropriate ad", your mail app sends us your email address and what you write. The ad report is pre-filled with the game version and the time. We use this only to answer you and delete it when it is no longer needed.</p>
<h2>8. Sharing and international transfers</h2>
<p>Data reaches Google (ads and consent: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>) and Apple (App Store, Game Center, iCloud: <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">privacy policy</a>). We do not sell your personal data and disclose information only if the law requires it. These providers process data outside Türkiye and the European Economic Area, including in the United States, under safeguards such as the EU standard contractual clauses and the EU-U.S. Data Privacy Framework and, for users in Türkiye, Article 9 of the KVKK.</p>
<h2>9. Retention and deletion</h2>
<p>Deleting the Game removes the data on your device. The iCloud backup stays until you delete it in iOS Settings &gt; your name &gt; iCloud storage. Data collected by Google or Apple is kept under their own policies.</p>
<h2>10. Children</h2>
<p>The Game is not directed to children under 13, and we do not knowingly collect personal information from them. If you believe a child has given us personal data, contact us and we will delete it.</p>
<h2>11. Your rights</h2>
<p>Depending on where you live (for example under the GDPR, the Turkish KVKK No. 6698 or the California CCPA), you may request access, correction or deletion, object to processing, withdraw consent at any time, and complain to your data protection authority. Our legal bases are providing the game you ask for, your consent for ads where the law requires it, and otherwise our legitimate interest in funding the free game with ads. We answer emails within 30 days.</p>
<h2>12. Changes and contact</h2>
<p>We may update this policy; the date above shows the latest version. Contact: İbrahim Atmaca, <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a></p>
`;

const turkishContent = `
<p><strong>Son Güncelleme:</strong> 13 Aralık 2026<br /><strong>Geliştirici ve veri sorumlusu:</strong> İbrahim Atmaca (bireysel geliştirici, Türkiye)<br /><strong>İletişim:</strong> <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a></p>
<p>Lumoth: Lantern Leap ("Lumoth", "Oyun", "biz") iPhone için tek dokunuşlu bir arcade oyunudur. Bu politika Oyunun hangi verileri neden işlediğini ve hangi seçeneklere sahip olduğunu açıklar.</p>
<h2>1. Özet</h2>
<ul>
<li>Lumoth için sunucu veya kullanıcı hesabı işletmiyoruz ve kendi analitik aracımız yok.</li>
<li>İlerlemen cihazında saklanır; iCloud kullanıyorsan küçük bir yedek kendi iCloud hesabında tutulur.</li>
<li>Reklamları Google AdMob gösterir; reklam kimliği yalnızca izin verirsen kullanılır.</li>
<li>Ödemeleri Apple yürütür. Ödeme bilgilerini hiçbir zaman görmeyiz.</li>
</ul>
<h2>2. Cihazında ve iCloud’da saklanan veriler</h2>
<ul>
<li><strong>Cihazında:</strong> en iyi skor, para birimi bakiyeleri, kostümler, yükseltmeler, görevler, günlük ödüller, istatistikler, reklam sıklığı sayaçları ve ayarlar.</li>
<li><strong>iCloud yedeği:</strong> iCloud anahtar-değer depolaması kullanılabiliyorsa en iyi skor, bakiyeler, sahip olduğun kostümler ve tamamlanan satın alma işlem numaraları, yeniden yüklemede kaybolmaması için iCloud hesabına kopyalanır. Bu kopyayı Apple yönetir; bizim erişimimiz yoktur.</li>
</ul>
<h2>3. Game Center</h2>
<p>Game Center’a giriş yaptıysan Oyun skor ve başarımlarını Apple’a gönderir ve Game Center’ın sağladığı oyuncu adı ve resimleriyle liderlik tablolarını gösterir. Bir kopyasını tutmayız. Game Center’ı iOS Ayarları’ndan yönetebilirsin.</p>
<h2>4. Reklamlar (Google AdMob)</h2>
<p>Oyunda isteğe bağlı ödüllü videolar ve oyunlar arasında tam ekran reklamlar gösterilir. "Remove Ads" satın alımı oyun arası reklamları kaldırır; istersen ödüllü videoları izlemeye devam edebilirsin.</p>
<p>Reklam yüklendiğinde veya gösterildiğinde Google ve reklam ortakları IP adresini ve ondan çıkarılan yaklaşık konumu, cihaz ve işletim sistemi bilgilerini, izin verirsen reklam kimliğini (IDFA), uygulamayla sınırlı diğer kimlikleri, gördüğün reklamları ve etkileşimini, çökme ve performans verilerini; reklam sunmak, kişiselleştirmek, ölçmek, güvenli tutmak ve sahtekârlığı önlemek için toplayıp kullanabilir.</p>
<ul>
<li><strong>Onay:</strong> gerektiği yerlerde (örneğin AEA, Birleşik Krallık ve İsviçre) reklam istenmeden önce Google’ın onay formu gösterilir. Seçimlerini Oyun ayarlarındaki "Privacy Choices" bölümünden yeniden açabilirsin.</li>
<li><strong>İzleme izni:</strong> Oyun, Apple’ın Uygulama İzleme Şeffaflığı iznini ister. Reddedersen oyun aynı şekilde oynanır ve reklamlar reklam kimliğinle kişiselleştirilmez. iOS Ayarları &gt; Gizlilik ve Güvenlik &gt; İzleme bölümünden değiştirebilirsin.</li>
</ul>
<p>Ayrıntılar: <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google’ın hizmetlerini kullanan uygulamalardaki bilgileri nasıl kullandığı</a> ve <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Gizlilik Politikası</a>.</p>
<h2>5. Satın alımlar</h2>
<p>Uygulama içi satın alımlar App Store üzerinden Apple tarafından işlenir. Adını, kart veya Apple hesabı bilgilerini almayız. Bir satın alım bir kez teslim edilsin diye işlem numarası cihazında ve iCloud yedeğinde tutulur. Oyun için Apple’ın <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer">standart Son Kullanıcı Lisans Sözleşmesi</a> geçerlidir.</p>
<h2>6. Veri kategorileri</h2>
<p>Tablo, Google Mobile Ads SDK’nın toplayabileceği verileri de içerir.</p>
<table>
<thead><tr><th>Kategori</th><th>Toplanıyor mu?</th><th>Amaç</th><th>İzleme</th></tr></thead>
<tbody>
<tr><td>Cihaz kimliği (reklam veya uygulamayla sınırlı)</td><td>Evet, Google AdMob</td><td>Üçüncü taraf reklam, analiz</td><td>Yalnızca izin verirsen</td></tr>
<tr><td>Reklam verisi ve ürün etkileşimi</td><td>Evet, Google AdMob</td><td>Üçüncü taraf reklam, analiz</td><td>Yalnızca izin verirsen</td></tr>
<tr><td>Yaklaşık konum (IP adresinden)</td><td>Evet, Google AdMob</td><td>Üçüncü taraf reklam</td><td>Yalnızca izin verirsen</td></tr>
<tr><td>Tanılama (çökme ve performans)</td><td>Evet, Google AdMob</td><td>Tanılama, reklam</td><td>Hayır</td></tr>
<tr><td>Ad, kişiler, fotoğraflar, kesin konum</td><td>Hayır</td><td>-</td><td>Hayır</td></tr>
</tbody>
</table>
<h2>7. Destek mesajları</h2>
<p>Bize e-posta yazarsan veya "uygunsuz reklam bildir" seçeneğini kullanırsan, e-posta uygulaman adresini ve yazdıklarını bize gönderir. Reklam bildirimine oyun sürümü ve saat önceden eklenir. Bunları yalnızca yanıt vermek için kullanır, gerek kalmayınca sileriz.</p>
<h2>8. Paylaşım ve yurt dışına aktarım</h2>
<p>Veriler Google’a (reklam ve onay: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">gizlilik politikası</a>) ve Apple’a (App Store, Game Center, iCloud: <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">gizlilik politikası</a>) ulaşır. Kişisel verilerini satmayız; yalnızca yasa gerektirirse açıklarız. Bu sağlayıcılar verileri Amerika Birleşik Devletleri dahil Türkiye ve AEA dışında, AB standart sözleşme maddeleri ve AB-ABD Veri Gizliliği Çerçevesi gibi güvencelerle ve Türkiye’deki kullanıcılar için KVKK 9. madde kapsamında işler.</p>
<h2>9. Saklama ve silme</h2>
<p>Oyunu silmek cihazındaki veriyi kaldırır. iCloud yedeği, iOS Ayarları &gt; adın &gt; iCloud depolaması bölümünden silene kadar kalır. Google ve Apple’ın topladığı veriler kendi politikalarına göre saklanır.</p>
<h2>10. Çocuklar</h2>
<p>Oyun 13 yaşından küçük çocuklara yönelik değildir ve onlardan bilerek kişisel veri toplamayız. Bir çocuğun bize kişisel veri verdiğini düşünüyorsan bize yaz, silelim.</p>
<h2>11. Hakların</h2>
<p>Yaşadığın yere göre (örneğin GDPR, 6698 sayılı KVKK veya CCPA) erişim, düzeltme ve silme isteme, işlemeye itiraz etme, onayını istediğin an geri çekme ve veri koruma kurumuna şikâyet hakkın vardır. Hukuki dayanaklarımız istediğin oyunu sunmak, yasanın gerektirdiği yerlerde reklam için açık rızan ve diğer durumlarda ücretsiz oyunu reklamla finanse etme yönündeki meşru menfaatimizdir. E-postaları 30 gün içinde yanıtlarız.</p>
<h2>12. Değişiklikler ve iletişim</h2>
<p>Bu politikayı güncelleyebiliriz; yukarıdaki tarih son sürümü gösterir. İletişim: İbrahim Atmaca, <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a></p>
`;

const LumothPrivacy: React.FC = () => (
  <KidTalesLegalLayout
    englishContent={englishContent}
    turkishContent={turkishContent}
    titleEn="Lumoth Privacy Policy"
    titleTr="Lumoth Gizlilik Politikası"
  />
);

export default LumothPrivacy;
