import React from 'react';
import KidTalesLegalLayout from './KidTalesLegalLayout';

const englishContent = `
      <p><strong>Last Updated:</strong> December 1, 2026<br />
      <strong>Developer and data controller:</strong> İbrahim Atmaca (individual developer, Türkiye)<br />
      <strong>Contact:</strong> <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a></p>

      <p>
        Pozita: Pose Guide Camera ("Pozita", "the App", "we", "our") is a camera
        app that shows animated pose guides, helps you hold the phone at the
        right distance and angle, and can turn the screen into a soft light for
        evening selfies. This policy explains what data the App processes, why,
        and what choices you have. The short version: your camera image and your
        photos stay on your device. On the free plan, ads are served by Google
        AdMob (section 5). Premium removes ads.
      </p>

      <h2>1. Summary</h2>
      <ul>
        <li>We do not run servers, user accounts or a user database for Pozita. We do not use analytics.</li>
        <li>The camera image is analyzed on your device only. Face measurements are never stored or sent anywhere.</li>
        <li>The App can add photos to your library but never reads it.</li>
        <li>The free plan shows ads from Google AdMob, which may use an advertising identifier if you allow it. Premium removes ads.</li>
        <li>Payments are handled entirely by Apple. We never see your payment details.</li>
      </ul>

      <h2>2. Camera and on-device face guidance</h2>
      <p>
        The App needs camera access to work. While the camera is open, it uses
        Apple's Vision framework on your device to find the largest face in the
        live image and measure its size and head angle (tilt and turn) a few
        times per second. These numbers drive the "closer / farther" and angle
        hints. They are kept only in memory for the moment they are used. They
        are not saved, not sent to us or anyone else, and not used to identify
        you. No face recognition or biometric template is created. The App also
        reads the phone's motion sensors on the device to help you level the
        phone, and it may raise the screen brightness while the screen light is
        on.
      </p>
      <p>
        You can withdraw camera access at any time in iOS Settings, but the App
        cannot take photos without it.
      </p>

      <h2>3. Photos you take</h2>
      <p>
        Photos you take are processed on your device. On the free plan a small
        "Pozita" watermark is drawn on the saved photo. When you save a photo, the
        App asks for add-only access to your photo library: it can add the new
        photo but cannot see, read or change any other photo. Photos are never
        uploaded to us. If you share a photo, it goes only where you choose to
        send it.
      </p>

      <h2>4. Data stored on your device</h2>
      <ul>
        <li><strong>Sign in with Apple:</strong> if you sign in, the App keeps only the anonymous user identifier Apple provides, in the iOS Keychain on this device. The App does not ask Apple for your name or email address. Signing out, or stopping the use of your Apple ID with the App in iOS Settings, removes it.</li>
        <li><strong>Preferences:</strong> settings such as camera side, timer, flash and light choices, onboarding progress and reminder choices, stored in the App's local settings.</li>
        <li><strong>Unlocked poses:</strong> the list of poses you unlocked with single purchases. It is stored on your device and, if you use iCloud, in Apple's iCloud key-value storage for this App, so your unlocks survive a reinstall and reach your other devices. This copy contains only pose numbers and purchase counters. It is handled by Apple under its own privacy policy, and we cannot access it.</li>
        <li><strong>Reminders:</strong> if you allow notifications, the App can schedule local notifications on your device: a reminder one day before a free trial ends, and optional pose reminders (up to four a day, never at night). They are created on your device, use no server and send no data to us. You can turn them off in the App or in iOS Settings.</li>
      </ul>
      <p>
        Uninstalling the App removes this data from your device. Because we do
        not hold a copy, we cannot recover it for you.
      </p>

      <h2>5. Advertising (Google AdMob)</h2>
      <p>
        The free plan shows ads provided by Google AdMob: a banner on the photo
        preview screen, and an optional rewarded video ad that lets you use a
        locked pose once. <strong>Premium users see no ads, and the ad SDK does
        not request ads for them.</strong>
      </p>
      <p>
        When ads are shown, Google and its ad partners may collect and use data
        from your device: your IP address, device and OS information, an
        advertising identifier (IDFA) if you allow tracking, and how you interact
        with ads, to deliver, personalize, measure and secure ads and to prevent
        fraud. We do not give Google your photos, camera image, face
        measurements, name or email.
      </p>
      <ul>
        <li><strong>Consent:</strong> where required (for example in the EEA, UK and Switzerland) the App shows Google's consent form (Google User Messaging Platform) before ads load, and ads are requested only if your choices allow it. Where this applies, you can reopen your choices from the App's settings.</li>
        <li><strong>Tracking permission:</strong> the App asks for Apple's App Tracking Transparency permission. If you decline, you may still see ads, but they are not personalized with your advertising identifier. You can change this in iOS Settings &gt; Privacy &amp; Security &gt; Tracking.</li>
        <li><strong>Ad personalization:</strong> you can also manage Google's ad settings at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">adssettings.google.com</a>.</li>
      </ul>
      <p>
        Google's use of data is described in
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use its services</a>
        and the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.
        Ad content comes from third-party advertisers; we do not control it.
      </p>

      <h2>6. Purchases</h2>
      <p>
        Premium is offered as weekly and yearly subscriptions (the yearly plan
        may include a free trial), and single poses can be unlocked with a
        one-time purchase. All purchases are processed by Apple through the App
        Store. Apple handles payment, billing and receipts under its own privacy
        policy. The App reads your purchase status on the device to unlock
        content. We do not receive your name, card or Apple ID details. You can
        manage or cancel subscriptions in your Apple ID settings.
      </p>

      <h2>7. Data categories (App Store privacy label)</h2>
      <table>
        <thead>
          <tr><th>Category</th><th>Collected by us?</th><th>Purpose</th><th>Tracking</th></tr>
        </thead>
        <tbody>
          <tr><td>Photos and camera image</td><td>No (processed on your device only)</td><td>-</td><td>No</td></tr>
          <tr><td>Face measurements (size and angle)</td><td>No (in memory on your device only, never stored)</td><td>-</td><td>No</td></tr>
          <tr><td>Advertising data, device ID and ad interactions</td><td>Collected by Google AdMob on the free plan</td><td>Third-party advertising</td><td>Yes, for personalized ads if you allow tracking</td></tr>
          <tr><td>Purchase history</td><td>No (handled by Apple)</td><td>-</td><td>No</td></tr>
          <tr><td>Contact info, location, usage analytics, diagnostics</td><td>No</td><td>-</td><td>No</td></tr>
        </tbody>
      </table>

      <h2>8. Sharing and service providers</h2>
      <p>Data reaches only the providers needed to run the features above:</p>
      <ul>
        <li><strong>Google</strong> (AdMob advertising and consent form): <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a></li>
        <li><strong>Apple</strong> (App Store, StoreKit, Sign in with Apple, iCloud, notifications): <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">privacy policy</a></li>
      </ul>
      <p>
        We do not sell your personal data. We may disclose information if the
        law requires it.
      </p>

      <h2>9. Retention and deletion</h2>
      <p>
        We do not keep any of your data on our own systems. Data on your device
        stays until you delete it or uninstall the App. The iCloud copy of your
        pose unlocks stays in your iCloud account until you remove the App's
        data from iCloud in iOS Settings. Data collected by Google for ads is
        kept under Google's own policies.
      </p>

      <h2>10. Security</h2>
      <p>
        The Sign in with Apple identifier is kept in the iOS Keychain and does
        not leave this device. Network traffic from the ad SDK and Apple services
        is encrypted with HTTPS. No method of storage or transmission is
        completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>11. Children</h2>
      <p>
        The App is not directed to children under 13, and we do not knowingly
        collect personal information from them or knowingly show them
        personalized ads. If you believe a child has given us personal data,
        contact us and we will delete it.
      </p>

      <h2>12. Your rights</h2>
      <p>
        Depending on where you live (for example under the EU/UK GDPR, the
        Turkish Personal Data Protection Law No. 6698 (KVKK), or the California
        CCPA), you may have the right to know what data is held about you, to
        request access, correction or deletion, to object to processing, to
        withdraw consent at any time (for example through the consent choices
        in the App or the Tracking permission in iOS Settings), and to complain
        to your data protection authority. Because we hold no data about you on
        our own systems, most requests can be met by deleting the App; for data
        held by Google or Apple, use their own tools. You can also email us. Our
        legal bases are performance of the service you request (GDPR Art.
        6(1)(b)) and, for personalized ads, your consent. California residents:
        we do not sell personal information for money; ad personalization
        through AdMob may count as "sharing" for cross-context advertising,
        which you can stop by declining tracking.
      </p>

      <h2>13. Changes</h2>
      <p>
        We may update this policy. The "Last Updated" date above shows the
        latest version. Material changes will also be reflected in the App or
        its App Store listing where required.
      </p>

      <h2>14. Contact</h2>
      <p>
        İbrahim Atmaca<br />
        <strong>Email:</strong> <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a>
      </p>
`;

const turkishContent = `
      <p><strong>Son Güncelleme:</strong> 1 Aralık 2026<br />
      <strong>Geliştirici ve veri sorumlusu:</strong> İbrahim Atmaca (bireysel geliştirici, Türkiye)<br />
      <strong>İletişim:</strong> <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a></p>

      <p>
        Pozita: Selfie Poz Rehberi ("Pozita", "Uygulama", "biz") animasyonlu poz
        rehberleri gösteren, telefonu doğru mesafe ve açıda tutmana yardım eden
        ve akşam çekimleri için ekranı yumuşak bir ışığa çevirebilen bir kamera
        uygulamasıdır. Bu politika, Uygulamanın hangi verileri neden işlediğini
        ve hangi seçeneklere sahip olduğunu açıklar. Kısaca: kamera görüntün ve
        fotoğrafların cihazında kalır. Ücretsiz planda reklamlar Google AdMob
        tarafından gösterilir (bölüm 5). Premium reklamları kaldırır.
      </p>

      <h2>1. Özet</h2>
      <ul>
        <li>Pozita için sunucu, kullanıcı hesabı veya kullanıcı veritabanı işletmiyoruz. Analitik araç kullanmıyoruz.</li>
        <li>Kamera görüntüsü yalnızca cihazında analiz edilir. Yüz ölçümleri hiçbir yerde saklanmaz ve hiçbir yere gönderilmez.</li>
        <li>Uygulama fotoğraf arşivine fotoğraf ekleyebilir ama arşivini asla okumaz.</li>
        <li>Ücretsiz planda Google AdMob reklamları gösterilir; izin verirsen reklam kimliği kullanılabilir. Premium reklamları kaldırır.</li>
        <li>Ödemeler tamamen Apple tarafından yürütülür. Ödeme bilgilerini hiçbir zaman görmeyiz.</li>
      </ul>

      <h2>2. Kamera ve cihaz üzerinde yüz yönlendirmesi</h2>
      <p>
        Uygulamanın çalışması için kamera izni gerekir. Kamera açıkken Uygulama,
        Apple'ın Vision çerçevesiyle canlı görüntüdeki en büyük yüzü cihazında
        bulur ve saniyede birkaç kez boyutunu ve baş açısını (eğim ve dönüş)
        ölçer. Bu sayılar "yaklaş / uzaklaş" ve açı ipuçlarını oluşturur. Yalnızca
        kullanıldıkları an için bellekte tutulur; kaydedilmez, bize ya da
        başkasına gönderilmez ve seni tanımak için kullanılmaz. Yüz tanıma veya
        biyometrik şablon oluşturulmaz. Uygulama ayrıca telefonu düz tutmana
        yardım etmek için cihazdaki hareket sensörlerini okur ve ekran ışığı
        açıkken ekran parlaklığını artırabilir.
      </p>
      <p>
        Kamera iznini istediğin zaman iOS Ayarları'ndan geri alabilirsin; ancak
        Uygulama izin olmadan fotoğraf çekemez.
      </p>

      <h2>3. Çektiğin fotoğraflar</h2>
      <p>
        Çektiğin fotoğraflar cihazında işlenir. Ücretsiz planda kaydedilen
        fotoğrafa küçük bir "Pozita" filigranı eklenir. Fotoğrafı kaydettiğinde
        Uygulama fotoğraf arşivin için yalnızca ekleme izni ister: yeni fotoğrafı
        ekleyebilir, ama diğer fotoğraflarını göremez, okuyamaz ve değiştiremez.
        Fotoğraflar bize hiçbir zaman yüklenmez. Bir fotoğrafı paylaşırsan,
        yalnızca senin seçtiğin yere gider.
      </p>

      <h2>4. Cihazında saklanan veriler</h2>
      <ul>
        <li><strong>Apple ile Giriş Yap:</strong> giriş yaparsan Uygulama yalnızca Apple'ın verdiği anonim kullanıcı kimliğini bu cihazdaki iOS Anahtar Zinciri'nde saklar. Uygulama Apple'dan adını veya e-posta adresini istemez. Çıkış yapmak ya da iOS Ayarları'nda Apple Kimliğinin bu Uygulamayla kullanımını durdurmak bu kimliği siler.</li>
        <li><strong>Tercihler:</strong> kamera yönü, zamanlayıcı, flaş ve ışık seçimleri, tanıtım ekranlarının durumu ve hatırlatıcı seçimleri gibi ayarlar, Uygulamanın yerel ayarlarında saklanır.</li>
        <li><strong>Açılan pozlar:</strong> tek tek satın alarak açtığın pozların listesi. Cihazında ve iCloud kullanıyorsan bu Uygulamaya ait iCloud anahtar-değer depolamasında tutulur; böylece açtığın pozlar yeniden yüklemede kaybolmaz ve diğer cihazlarına ulaşır. Bu kopya yalnızca poz numaraları ve satın alma sayaçlarını içerir; Apple tarafından kendi gizlilik politikasıyla yönetilir ve bizim erişimimiz yoktur.</li>
        <li><strong>Hatırlatıcılar:</strong> bildirimlere izin verirsen Uygulama cihazında yerel bildirimler planlayabilir: ücretsiz deneme bitmeden bir gün önce bir hatırlatma ve isteğe bağlı poz hatırlatıcıları (günde en fazla dört, gece hiç). Cihazında oluşturulur, sunucu kullanmaz ve bize veri göndermez. Uygulamadan veya iOS Ayarları'ndan kapatabilirsin.</li>
      </ul>
      <p>
        Uygulamayı silmek bu verileri cihazından kaldırır. Bir kopyasını
        tutmadığımız için senin adına geri getiremeyiz.
      </p>

      <h2>5. Reklamlar (Google AdMob)</h2>
      <p>
        Ücretsiz planda Google AdMob reklamları gösterilir: fotoğraf önizleme
        ekranında bir banner ve kilitli bir pozu bir kez kullanmanı sağlayan
        isteğe bağlı ödüllü video reklam. <strong>Premium kullanıcılar reklam
        görmez ve onlar için reklam istenmez.</strong>
      </p>
      <p>
        Reklam gösterildiğinde Google ve reklam ortakları cihazından şu verileri
        toplayıp kullanabilir: IP adresin, cihaz ve işletim sistemi bilgileri,
        izlemeye izin verirsen reklam kimliği (IDFA) ve reklamlarla etkileşimin.
        Bu veriler reklamları sunmak, kişiselleştirmek, ölçmek, güvenli tutmak ve
        sahtekârlığı önlemek için kullanılır. Google'a fotoğraflarını, kamera
        görüntünü, yüz ölçümlerini, adını veya e-postanı vermeyiz.
      </p>
      <ul>
        <li><strong>Onay:</strong> gerektiği yerlerde (örneğin AEA, Birleşik Krallık ve İsviçre) Uygulama reklamlar yüklenmeden önce Google'ın onay formunu (Google User Messaging Platform) gösterir ve reklamlar yalnızca seçimlerin izin veriyorsa istenir. Bu durumda seçimlerini Uygulama ayarlarından yeniden açabilirsin.</li>
        <li><strong>İzleme izni:</strong> Uygulama Apple'ın Uygulama İzleme Şeffaflığı iznini ister. Reddedersen yine reklam görebilirsin, ama reklamlar reklam kimliğinle kişiselleştirilmez. Bunu iOS Ayarları &gt; Gizlilik ve Güvenlik &gt; İzleme bölümünden değiştirebilirsin.</li>
        <li><strong>Reklam kişiselleştirme:</strong> Google reklam ayarlarını <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">adssettings.google.com</a> adresinden de yönetebilirsin.</li>
      </ul>
      <p>
        Google'ın veri kullanımı
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google'ın, hizmetlerini kullanan site veya uygulamalardaki bilgileri nasıl kullandığı</a>
        sayfasında ve <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Gizlilik Politikası</a>'nda açıklanır.
        Reklam içerikleri üçüncü taraf reklamverenlerden gelir; bunları biz kontrol etmeyiz.
      </p>

      <h2>6. Satın alımlar</h2>
      <p>
        Premium haftalık ve yıllık abonelik olarak sunulur (yıllık plan ücretsiz
        deneme içerebilir); tek tek pozlar da tek seferlik satın alımla
        açılabilir. Tüm satın alımlar App Store üzerinden Apple tarafından
        işlenir. Ödeme, faturalama ve makbuzlar Apple'ın kendi gizlilik
        politikasına tabidir. Uygulama içeriği açmak için satın alma durumunu
        cihazında okur. Adını, kart bilgilerini veya Apple Kimliği bilgilerini
        almayız. Aboneliklerini Apple Kimliği ayarlarından yönetebilir veya iptal
        edebilirsin.
      </p>

      <h2>7. Veri kategorileri (App Store gizlilik etiketi)</h2>
      <table>
        <thead>
          <tr><th>Kategori</th><th>Bizim tarafımızdan toplanıyor mu?</th><th>Amaç</th><th>İzleme</th></tr>
        </thead>
        <tbody>
          <tr><td>Fotoğraflar ve kamera görüntüsü</td><td>Hayır (yalnızca cihazında işlenir)</td><td>-</td><td>Hayır</td></tr>
          <tr><td>Yüz ölçümleri (boyut ve açı)</td><td>Hayır (yalnızca cihazın belleğinde, hiç saklanmaz)</td><td>-</td><td>Hayır</td></tr>
          <tr><td>Reklam verileri, cihaz kimliği ve reklam etkileşimleri</td><td>Ücretsiz planda Google AdMob tarafından toplanır</td><td>Üçüncü taraf reklam</td><td>İzlemeye izin verirsen kişiselleştirilmiş reklam için evet</td></tr>
          <tr><td>Satın alma geçmişi</td><td>Hayır (Apple yönetir)</td><td>-</td><td>Hayır</td></tr>
          <tr><td>İletişim bilgileri, konum, kullanım analitiği, tanılama</td><td>Hayır</td><td>-</td><td>Hayır</td></tr>
        </tbody>
      </table>

      <h2>8. Paylaşım ve hizmet sağlayıcılar</h2>
      <p>Veriler yalnızca yukarıdaki özellikleri çalıştırmak için gereken sağlayıcılara ulaşır:</p>
      <ul>
        <li><strong>Google</strong> (AdMob reklamları ve onay formu): <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">gizlilik politikası</a></li>
        <li><strong>Apple</strong> (App Store, StoreKit, Apple ile Giriş Yap, iCloud, bildirimler): <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">gizlilik politikası</a></li>
      </ul>
      <p>
        Kişisel verilerini satmayız. Yasanın gerektirdiği durumlarda bilgi
        paylaşabiliriz.
      </p>

      <h2>9. Saklama ve silme</h2>
      <p>
        Verilerinden hiçbirini kendi sistemlerimizde tutmayız. Cihazındaki veriler
        sen silene ya da Uygulamayı kaldırana kadar kalır. Açılan pozların iCloud
        kopyası, iOS Ayarları'ndan Uygulamanın iCloud verilerini silene kadar
        iCloud hesabında kalır. Google'ın reklam için topladığı veriler Google'ın
        kendi politikalarına göre saklanır.
      </p>

      <h2>10. Güvenlik</h2>
      <p>
        Apple ile Giriş Yap kimliği iOS Anahtar Zinciri'nde tutulur ve bu
        cihazdan çıkmaz. Reklam SDK'sının ve Apple hizmetlerinin ağ trafiği HTTPS
        ile şifrelenir. Hiçbir saklama veya iletim yöntemi tamamen güvenli
        olmadığından mutlak güvenlik garanti edemeyiz.
      </p>

      <h2>11. Çocuklar</h2>
      <p>
        Uygulama 13 yaşından küçük çocuklara yönelik değildir; onlardan bilerek
        kişisel bilgi toplamayız ve onlara bilerek kişiselleştirilmiş reklam
        göstermeyiz. Bir çocuğun bize kişisel veri verdiğini düşünüyorsan bizimle
        iletişime geç, silelim.
      </p>

      <h2>12. Hakların</h2>
      <p>
        Yaşadığın yere göre (örneğin AB/BK GDPR, 6698 sayılı Kişisel Verilerin
        Korunması Kanunu (KVKK) veya Kaliforniya CCPA) hakkında hangi verilerin
        tutulduğunu öğrenme, erişim, düzeltme veya silme isteme, işlemeye itiraz
        etme, onayını istediğin zaman geri alma (örneğin Uygulamadaki onay
        seçenekleri veya iOS Ayarları'ndaki İzleme izni ile) ve veri koruma
        otoritesine şikâyet etme haklarına sahip olabilirsin. Kendi
        sistemlerimizde hakkında veri tutmadığımız için çoğu istek Uygulamayı
        silerek karşılanır; Google veya Apple'daki veriler için onların kendi
        araçlarını kullan. Bize e-postayla da yazabilirsin. Hukuki dayanaklarımız,
        istediğin hizmetin sunulması (GDPR md. 6(1)(b)) ve kişiselleştirilmiş
        reklamlar için açık rızandır. Kaliforniya sakinleri: kişisel bilgileri
        para karşılığı satmayız; AdMob ile reklam kişiselleştirme bağlamlar arası
        reklam için "paylaşım" sayılabilir ve izlemeyi reddederek bunu
        durdurabilirsin.
      </p>

      <h2>13. Değişiklikler</h2>
      <p>
        Bu politikayı güncelleyebiliriz. Yukarıdaki "Son Güncelleme" tarihi en
        güncel sürümü gösterir. Önemli değişiklikler gerektiğinde Uygulamada
        veya App Store sayfasında da belirtilir.
      </p>

      <h2>14. İletişim</h2>
      <p>
        İbrahim Atmaca<br />
        <strong>E-posta:</strong> <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a>
      </p>
`;

const PozitaPrivacy: React.FC = () => (
  <KidTalesLegalLayout
    englishContent={englishContent}
    turkishContent={turkishContent}
    titleEn="Pozita Privacy Policy"
    titleTr="Pozita Gizlilik Politikası"
  />
);

export default PozitaPrivacy;
