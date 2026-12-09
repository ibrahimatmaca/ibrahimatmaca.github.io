import React from 'react';
import KidTalesLegalLayout from './KidTalesLegalLayout';

const englishContent = `
      <p><strong>Last Updated:</strong> December 9, 2026<br />
      <strong>Developer and data controller:</strong> İbrahim Atmaca (individual developer, Türkiye)<br />
      <strong>Contact:</strong> <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a></p>

      <p>
        Wada Closet ("the App", "we", "our") is a digital wardrobe app that matches
        your clothes to the color combinations of Sanzo Wada. This policy explains
        what data the App processes, why, who receives it and what choices you
        have. The short version: your photos and closet are stored on your device.
        If you sign in with Apple, we also keep an account on our server with your
        name, email and a text-only copy of your closet details (section 2A). Other
        data leaves your device only for the services listed in this policy: AI
        photo processing after you accept the in-app notice (section 4), weather
        (section 5), purchases (section 8), anonymous usage statistics (section 9)
        and, on the free plan, ads (section 6). Premium removes ads.
      </p>

      <h2>1. Summary</h2>
      <ul>
        <li>Signing in with Apple creates an account on our server. It holds your name, email and closet details as text, never your photos. You can delete it in the App.</li>
        <li>We do not sell your data and we do not use your photos to train AI models.</li>
        <li>Photos are first analyzed on your device, and faces and backgrounds are removed there before anything is uploaded. After you accept the AI notice in the App, a photo or garment crop is sent to our server and processed by AI models from Google, OpenAI, Black Forest Labs, Meta and Microsoft, run through Cloudflare. Our server does not keep your original photo.</li>
        <li>Subscriptions are processed by Apple and managed through RevenueCat. We never see your payment details.</li>
        <li>We collect anonymous usage statistics with TelemetryDeck to improve the App. They are not linked to your identity and are not used for tracking or advertising.</li>
        <li>The free plan shows ads from Google AdMob, which may use an advertising identifier only if you allow tracking.</li>
        <li>Weather suggestions use your approximate location only if you allow it.</li>
      </ul>

      <h2>2. Data stored on your device</h2>
      <p>The following is saved locally by the App. It is not sent to us, except for the account data listed in section 2A:</p>
      <ul>
        <li><strong>Closet items:</strong> the photos, cut-outs and enhanced images of your clothes, their detected colors, matched Wada color, category and the date added.</li>
        <li><strong>Style profile:</strong> favorite colors, style preference, persona, goal, skin tone, undertone, hair color and eye color, if you choose to enter them. They are used to personalize outfit suggestions. Skin tone, undertone, hair color and eye color are never sent to our server or to AI providers. Favorite colors, style preference, persona and goal are saved to your account if you sign in.</li>
        <li><strong>Sign-in details:</strong> if you use Sign in with Apple, the name and email address Apple shares with the App are kept on your device to show your profile and are saved to your account (section 2A). Guest sessions from earlier versions of the App have no account.</li>
        <li><strong>Planner data:</strong> saved outfits, the outfits you plan or log for each day, wear statistics, and trip and packing lists. A small snapshot (today's plan and images) is shared with the App's widget through an App Group on your device.</li>
        <li><strong>Preferences and counters:</strong> appearance mode, onboarding progress, whether you accepted the AI notice, weather setting, daily upload and enhancement counters, and counters that limit how often full-screen ads appear.</li>
        <li><strong>Pending enhancements:</strong> if an AI enhancement cannot finish (for example offline), the photo needed to retry it is kept on your device until it is processed or you delete the item or your account.</li>
        <li><strong>Reminders:</strong> if you turn on reminders and allow notifications, the App schedules local notifications on your device. They use no server and send no data to us.</li>
        <li><strong>Weather cache:</strong> the last weather result and a rounded location (about 1 km precision, with the city name).</li>
        <li><strong>Backups:</strong> if you export a backup file, it is created on your device and goes only where you save or share it.</li>
      </ul>
      <p>
        Deleting an item, deleting your account in the App, or uninstalling the App
        removes this data from your device. Uninstalling or signing out does not
        delete your server account. The App cannot restore your closet from the
        server, so we cannot recover it for you.
      </p>

      <h2>2A. Your account</h2>
      <p>
        When you sign in with Apple, the App creates an account on our server, which
        runs on Cloudflare (Workers and the D1 database). We collect this data
        electronically, from Apple's sign-in response and from the App
        automatically. If you signed in with an earlier version, the account is
        created only when you choose to connect it on the Profile screen.
      </p>
      <p>We keep:</p>
      <ul>
        <li><strong>Identity:</strong> the user code Apple gives the App, your name and email address (or Apple's private relay address) if Apple shares them, and the dates of account creation and last sign-in.</li>
        <li><strong>Sign-in records:</strong> a one-way hash of your session key (valid for 90 days, extended with use) and your Apple refresh token, stored encrypted and used to revoke the App's access when you delete your account.</li>
        <li><strong>Closet details:</strong> for each item its identifier, category, colors, source, favorite mark and date; saved outfit names and the items in them; planned and worn days; style preference, persona, goal and favorite colors.</li>
      </ul>
      <p>
        <strong>Not sent to your account:</strong> photos, cut-outs, enhanced images,
        notes, skin tone, undertone, hair or eye color, and trip lists. The App
        uploads the closet details after sign-in and when it moves to the
        background. We use them only to run your account, not for advertising.
      </p>
      <p>
        <strong>Deleting your account:</strong> choose "Delete Account" in the App.
        This deletes the account and its data from our live database and asks Apple
        to revoke the App's access. Copies may remain in database recovery history
        for up to 30 days. We also delete the account if Apple tells us you revoked
        the App's access or deleted your Apple Account. If your session has expired, the App asks you to sign in with Apple again before it deletes the account. If you signed out, you can sign in again and delete it. If you can no longer use the App, email us and we will delete it.
      </p>

      <h2>3. Camera and photo library</h2>
      <p>
        The App asks for camera access to photograph your clothes and for photo
        library access so you can pick existing photos. Background removal and a
        first color and category analysis run on your device using Apple's Core ML
        and Vision frameworks. You can withdraw either permission at any time in iOS
        Settings; the App still works, but you cannot add photos.
      </p>

      <h2>4. AI photo processing</h2>
      <p>
        Before any photo leaves your device, the App shows an "AI enhancement"
        notice explaining that your photo is sent to our server and processed by
        Google's and OpenAI's models. You accept it by turning on "Allow AI enhancement" in the quick-start step, or by confirming the notice when the App shows it later. Until you accept, photos
        are processed only on your device. After you accept, the App uses our
        server, which runs on Cloudflare, for two purposes:
      </p>
      <ul>
        <li><strong>Separating garments:</strong> a reduced photo of the person or outfit you photographed (at most 768 px), with the background and any face or head already painted flat gray on your device (see below), is sent so that Google's Gemini model can identify the pieces you are wearing, their category, color family and position.</li>
        <li><strong>Product images:</strong> for each saved garment, a crop of that garment (at most 1024 px) and its cut-out are sent so that an image model can draw a clean product-style picture. OpenAI's image model is used; if it fails, Google's image model is tried. Requests that do not go to OpenAI's model (for example from older versions of the App) use the Black Forest Labs FLUX model; in that case a Microsoft ResNet-50 classifier may check that the cut-out shows a garment, and a small crop may be sent to Meta's Llama vision model only to detect colors. Enhancements run automatically for saved pieces within your monthly allowance.</li>
      </ul>
      <p>
        <strong>Faces and backgrounds stay on your device.</strong> Before a photo
        showing a person is sent, the App uses Apple's Vision framework on your
        device to find the person, paints everything except the person's clothes
        flat gray, and removes the face and head. The garment crops sent for
        product images are masked the same way. If the App cannot find a head but
        can see shoulders, it sends only a cut-out of the garment pixels, or
        nothing. If the on-device person check fails, or a face or person is found
        in a photo that should show only a garment, nothing is sent for that photo
        and it is processed on your device only. Our server cannot verify this
        itself; with each request the App declares that the image was prepared this
        way, and the declaration is covered by the signed request.
      </p>
      <p>Together with the images, the App sends:</p>
      <ul>
        <li>a hash (fingerprint) of each image, the garment category, type and colors,</li>
        <li>your App Store transaction identifier, if you have Premium, so our server can check your plan with Apple and count your quota,</li>
        <li>a device-integrity proof from Apple's App Attest service, which contains a random key identifier created for this App on your device. On its own it does not identify you; account requests send it together with your session.</li>
      </ul>
      <p>
        <strong>What is kept:</strong> our server does not store your original photo,
        the photo crops or the cut-out you send. It stores only the results so that
        the same garment is not processed twice: the enhanced garment image (deleted
        automatically after about 90 days) and the text result of the garment
        separation (categories, colors and positions, without any image or
        identifier), also deleted automatically after about 90 days. Both are stored on Cloudflare under names made from image hashes and
        are not linked to your name, email or Apple ID. When OpenAI's model is used,
        the generated image is first placed in Cloudflare AI Gateway storage, where
        its download link is valid for about 24 hours.
      </p>
      <p>
        <strong>AI providers:</strong> the models are reached through Cloudflare
        Workers AI and AI Gateway. Google's Gemini model is used under a zero data
        retention setting. OpenAI processes requests under its API terms, does not
        use API data to train its models by default and may keep request data for
        up to 30 days for abuse monitoring. We do not use your images to train AI
        models, to recognize faces or identify people, or for advertising.
      </p>
      <p>
        To limit abuse and cost, our server also keeps technical records: (a) the
        public part of your device's App Attest key and a counter, removed after
        about 180 days without use; (b) usage counters tied to that key, to your IP
        address (free plan, per day, at most a few days) and to an account
        identifier derived from your Premium purchase (up to about 40 days); and (c)
        a short-lived (about one hour) record of whether your purchase is valid and,
        if Apple notifies us that a purchase was refunded or revoked, that
        transaction identifier, kept for up to about 400 days. To verify a purchase,
        our server sends your transaction identifier to Apple's App Store Server API.
        Our application logs record error types and costs only and do not contain
        your images, device key, IP address or transaction identifier. Cloudflare may
        keep standard request metadata in its infrastructure logs under its own
        privacy policy.
      </p>
      <p>
        <strong>Please photograph only yourself or your own clothes. Do not use
        photos of other people without their permission, of children, or images
        containing documents or other sensitive content.</strong> You are
        responsible for having the right to use the photos you upload. If you do not
        want photos to leave your device, do not accept the AI notice; you can then
        still add clothes, but only on-device cut-outs are used. To withdraw your acceptance later, turn off "Allow AI enhancement" under Profile &gt; Data in the App. This takes effect immediately: no further photos are sent, and enhancements still waiting stay on your device unless you allow them again.
      </p>

      <h2>5. Weather and location</h2>
      <p>
        If you turn on weather-based outfit suggestions, the App asks for location
        access while you use it. It reads your location to find your city, rounds it
        to about 1 km, and sends that rounded location to Apple WeatherKit to get the
        local weather. To find the city name, iOS may send the coordinates to Apple's
        geocoding service. The App does not track you in the background or keep a
        location history; it may refresh the weather in the background using the
        rounded location it saved. You can decline or turn off location in iOS
        Settings. Weather data is provided by Apple Weather; see
        <a href="https://weatherkit.apple.com/legal-attribution.html" target="_blank" rel="noopener noreferrer">attribution</a>.
      </p>

      <h2>6. Advertising (Google AdMob)</h2>
      <p>
        The free plan shows ads provided by Google AdMob: banner and native ads,
        occasional full-screen ads, and optional rewarded video ads that unlock
        extra uploads or suggestions. <strong>Premium users see no ads.</strong>
      </p>
      <p>
        When ads are shown, Google and its ad partners may collect and use data from
        your device: your IP address, device and OS information, an advertising
        identifier (IDFA) if you allow tracking, and how you interact with ads, to
        deliver, personalize, measure and secure ads and to prevent fraud. We do not
        give Google your photos, closet contents, style profile, name or email.
      </p>
      <ul>
        <li><strong>Consent:</strong> where required (for example in the EEA, UK and Switzerland) the App shows Google's consent form (Google User Messaging Platform) before ads load.</li>
        <li><strong>Tracking permission:</strong> the App asks for Apple's App Tracking Transparency permission. If you decline, you still see ads, but they are not personalized with your advertising identifier. You can change this in iOS Settings &gt; Privacy &amp; Security &gt; Tracking.</li>
        <li><strong>Ad personalization:</strong> you can also manage Google's ad settings at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">adssettings.google.com</a>.</li>
      </ul>
      <p>
        See <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use its services</a>
        and the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.
        Ad content is provided by third-party advertisers; we do not control it.
      </p>

      <h2>7. Color palette download</h2>
      <p>
        The App downloads the Sanzo Wada color list from a public third-party source
        (sanzo-wada.dmbk.io). The request contains no personal data, but the host
        sees your IP address as with any web request. A bundled copy is used if you
        are offline.
      </p>

      <h2>8. Purchases (Apple and RevenueCat)</h2>
      <p>
        Premium is offered as weekly, monthly and yearly auto-renewing
        subscriptions, some with an introductory offer such as a free trial.
        Payments are processed by Apple; Apple handles billing and receipts under its
        own privacy policy, and we never receive your card or Apple ID password.
        Subscriptions renew automatically until you cancel them in your Apple ID
        settings at least 24 hours before the end of the current period.
      </p>
      <p>
        We use RevenueCat, Inc. (USA) to validate purchases and manage your
        subscription status. RevenueCat receives your purchase and subscription
        history (products, transaction identifiers, dates, prices, currency and
        country), basic device and app information, your IP address and an app user
        identifier. If you sign in with Apple, that identifier is the stable user
        code Apple gives the App for your account (it does not reveal your name or
        email), so Premium follows your Apple sign-in; if
        you sign out, a random identifier is used. We do not send RevenueCat your
        name, email, photos or closet. RevenueCat acts as our service provider; see
        the <a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noopener noreferrer">RevenueCat Privacy Policy</a>.
      </p>

      <h2>9. Anonymous usage statistics (TelemetryDeck)</h2>
      <p>
        To understand which parts of the App work and where people get stuck, the
        App sends anonymous usage signals to TelemetryDeck GmbH (Germany, servers in
        the EU). Examples: the App was opened, which setup step you reached
        (onboarding pages, sign-in, style profile steps, first item), whether
        Sign in with Apple succeeded or was cancelled, the subscription screen was
        shown (and from which feature), whether a purchase was started, completed, cancelled, failed or restored (and which plan), whether you turned AI enhancement on or off, whether you used the camera or photo library, whether that permission was denied, and when loading, analyzing, enhancing or saving a photo fails or gives a poor result. Signals carry only fixed names, error codes and counts (for example how many pieces were added or how many imported photos could not be used), never your photos or any text you type. Each signal also includes technical context such as app version,
        operating system version, device model, language and region.
      </p>
      <p>
        Signals contain no name, email, photos, closet content, location or
        advertising identifier. The user identifier is a one-way hash created
        on your device, so neither we nor TelemetryDeck can tell who you are, and
        TelemetryDeck states that it does not store IP addresses. The data is used only for
        aggregated statistics, not for advertising, profiling or tracking across
        apps. Our legal basis is our legitimate interest in improving the App (GDPR
        Art. 6(1)(f)). You can object at any time by emailing us. See the
        <a href="https://telemetrydeck.com/privacy/" target="_blank" rel="noopener noreferrer">TelemetryDeck Privacy Policy</a>.
      </p>

      <h2>10. Data categories (App Store privacy label)</h2>
      <table>
        <thead>
          <tr><th>Category</th><th>Collected?</th><th>Purpose</th><th>Linked to you</th><th>Tracking</th></tr>
        </thead>
        <tbody>
          <tr><td>Photos (photo, garment crops, cut-outs)</td><td>After you accept the AI notice; originals not stored</td><td>App functionality</td><td>No</td><td>No</td></tr>
          <tr><td>Device ID (App Attest key identifier)</td><td>When AI or account features are used</td><td>App functionality, abuse prevention</td><td>Yes</td><td>No</td></tr>
          <tr><td>Purchase history and user ID</td><td>Yes, through Apple and RevenueCat</td><td>App functionality (Premium)</td><td>Yes, to your account</td><td>No</td></tr>
          <tr><td>Product interaction and diagnostics (usage and error signals)</td><td>Yes, anonymous, through TelemetryDeck</td><td>Analytics</td><td>No</td><td>No</td></tr>
          <tr><td>Advertising data (ad identifier, ad interactions)</td><td>By Google AdMob on the free plan</td><td>Third-party advertising</td><td>No</td><td>Yes, only if you allow tracking</td></tr>
          <tr><td>Approximate location</td><td>Sent to Apple WeatherKit only if you enable weather; not stored on our servers</td><td>App functionality</td><td>No</td><td>No</td></tr>
          <tr><td>Contact info (name, email)</td><td>Yes, if you sign in with Apple</td><td>App functionality (account)</td><td>Yes</td><td>No</td></tr>
          <tr><td>User ID (Apple user code, account identifier)</td><td>Yes, if you sign in with Apple</td><td>App functionality</td><td>Yes</td><td>No</td></tr>
          <tr><td>Other user content (closet details, outfits, wear log, style preferences)</td><td>Yes, if you sign in with Apple</td><td>App functionality</td><td>Yes</td><td>No</td></tr>
        </tbody>
      </table>

      <h2>11. Service providers and international transfers</h2>
      <p>We share data only with the providers needed to run the features above:</p>
      <ul>
        <li><strong>Apple</strong> (App Store, StoreKit, Sign in with Apple, App Attest, WeatherKit): <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">privacy policy</a></li>
        <li><strong>Cloudflare</strong> (our server, account database, Workers AI, AI Gateway, storage): <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">privacy policy</a></li>
        <li><strong>Google</strong> (Gemini and image models through Cloudflare; AdMob advertising and consent form): <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a></li>
        <li><strong>OpenAI</strong> (image model through Cloudflare): <a href="https://openai.com/policies/privacy-policy/" target="_blank" rel="noopener noreferrer">privacy policy</a></li>
        <li><strong>Black Forest Labs</strong> (FLUX), <strong>Meta</strong> (Llama) and <strong>Microsoft</strong> (ResNet-50), open models run by Cloudflare; these companies do not receive your data directly.</li>
        <li><strong>RevenueCat</strong> (subscription management): <a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noopener noreferrer">privacy policy</a></li>
        <li><strong>TelemetryDeck</strong> (anonymous usage statistics, EU): <a href="https://telemetrydeck.com/privacy/" target="_blank" rel="noopener noreferrer">privacy policy</a></li>
        <li><strong>sanzo-wada.dmbk.io</strong> (public color list)</li>
      </ul>
      <p>
        Several of these providers are located in or process data in the United
        States or other countries outside Türkiye and the EU/UK. Such transfers rely
        on appropriate safeguards, such as the providers' standard contractual
        clauses, the standard contracts provided for in KVKK Art. 9, and their data
        processing terms. We
        may also disclose information if the law requires it. Exports you create
        (image or PDF) leave the App only when you share them.
      </p>

      <h2>12. Retention and deletion</h2>
      <p>
        On-device data stays until you delete it or uninstall the App. Account data
        is kept until the account is deleted (section 2A). Other server records are
        described in section 4 (from about one hour up to about 400 days,
        depending on the record). RevenueCat keeps purchase records as long as
        needed for subscription management and legal obligations. You can ask us to
        delete server data related to you by email. Records not tied to your account
        are keyed to hashes and random identifiers, so please include the
        approximate date of use and, for Premium, your purchase receipt.
      </p>

      <h2>13. Security</h2>
      <p>
        Data is encrypted in transit with HTTPS. Requests to our server are signed
        with Apple App Attest, and the App contains no secret server keys. No method
        of transmission or storage is completely secure, so we cannot guarantee
        absolute security.
      </p>

      <h2>14. Children</h2>
      <p>
        The App is not directed to children under 13 (or the minimum age required
        in your country), and we do not knowingly collect their personal data. Do
        not upload photos of children. If you believe a child has sent us data,
        contact us and we will delete it.
      </p>

      <h2>15. Your rights</h2>
      <p>
        Depending on where you live (for example under the EU/UK GDPR, the Turkish
        Personal Data Protection Law No. 6698 (KVKK), or the California CCPA), you
        may have the right to know what we hold about you, to request access,
        correction, deletion or restriction, to object to processing, to data
        portability, to withdraw consent at any time without affecting earlier
        processing, and to complain to your data protection authority (in Türkiye,
        the Personal Data Protection Authority, KVKK). To use these rights, email us;
        we may need to verify your request and will answer within the period the
        law requires (30 days under KVKK). For data held by Apple, Google or
        RevenueCat, you can also use their own tools.
      </p>
      <p>
        Our legal bases are: performance of the service you request (GDPR Art.
        6(1)(b), KVKK Art. 5(2)(c)) for your account, AI processing, purchases and app features;
        our legitimate interests in security, abuse prevention and improving the App
        (GDPR Art. 6(1)(f), KVKK Art. 5(2)(f)); legal obligations; and your consent
        where required (ad tracking and Google's consent form). Withdrawing consent
        does not affect processing carried out before it. California residents:
        we do not sell personal information for money; ad personalization through
        AdMob may count as "sharing" for cross-context advertising, which you can
        stop by declining tracking.
      </p>

      <h2>16. Limitation</h2>
      <p>
        AI results (garment separation, colors and enhanced images) are generated
        automatically and may be inaccurate. They are suggestions for organizing your
        wardrobe and are not professional advice. To the extent permitted by law, we
        are not responsible for the content of photos you choose to upload or for
        the practices of providers that act as independent data controllers under
        their own policies, such as Apple for App Store purchases and Google for
        AdMob advertising.
      </p>

      <h2>17. Changes</h2>
      <p>
        We may update this policy when the App or the law changes. The "Last
        Updated" date shows the current version. Material changes will also be
        announced in the App or its App Store listing where required. Continuing to
        use the App after a change means the updated policy applies.
      </p>

      <h2>18. Contact</h2>
      <p>
        İbrahim Atmaca<br />
        <strong>Email:</strong> <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a>
      </p>
`;

const turkishContent = `
      <p><strong>Son Güncelleme:</strong> 9 Aralık 2026<br />
      <strong>Geliştirici ve veri sorumlusu:</strong> İbrahim Atmaca (bireysel geliştirici, Türkiye)<br />
      <strong>İletişim:</strong> <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a></p>

      <p>
        Wada Closet ("Uygulama", "biz"), kıyafetlerinizi Sanzo Wada'nın renk
        kombinasyonlarıyla eşleştiren bir dijital gardırop uygulamasıdır. Bu
        politika, Uygulamanın hangi verileri neden işlediğini, kimlere aktardığını
        ve elinizdeki seçenekleri açıklar. Kısaca: fotoğraflarınız ve gardırobunuz
        cihazınızda saklanır. Apple ile giriş yaparsanız sunucumuzda adınız, e-postanız
        ve gardırop bilgilerinizin yalnızca metin olan bir kopyasıyla bir hesap da
        tutarız (2A bölümü). Diğer veriler cihazınızdan yalnızca bu politikada
        sayılan hizmetler için çıkar: uygulama içi bildirimi kabul ettikten sonra
        yapay zekâ ile fotoğraf işleme (4. bölüm), hava durumu (5. bölüm), satın
        alımlar (8. bölüm), anonim kullanım istatistikleri (9. bölüm) ve ücretsiz
        planda reklamlar (6. bölüm). Premium reklamları kaldırır.
      </p>
      <p>
        Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) madde 10
        kapsamındaki aydınlatma metni olarak da geçerlidir.
      </p>

      <h2>1. Özet</h2>
      <ul>
        <li>Apple ile giriş, sunucumuzda bir hesap oluşturur. Hesapta adınız, e-postanız ve metin olarak gardırop bilgileriniz tutulur; fotoğraflarınız tutulmaz. Hesabı Uygulamadan silebilirsiniz.</li>
        <li>Verilerinizi satmayız ve fotoğraflarınızı yapay zekâ modeli eğitmek için kullanmayız.</li>
        <li>Fotoğraflar önce cihazınızda analiz edilir; yüzler ve arka plan, hiçbir şey yüklenmeden önce orada kaldırılır. Uygulamadaki yapay zekâ bildirimini kabul ettikten sonra bir fotoğraf veya kıyafet kırpımı sunucumuza gönderilir ve Cloudflare üzerinden çalıştırılan Google, OpenAI, Black Forest Labs, Meta ve Microsoft modelleriyle işlenir. Sunucumuz orijinal fotoğrafınızı saklamaz.</li>
        <li>Abonelikler Apple tarafından işlenir ve RevenueCat ile yönetilir. Ödeme bilgilerinizi görmeyiz.</li>
        <li>Uygulamayı geliştirmek için TelemetryDeck ile anonim kullanım istatistikleri toplarız. Bunlar kimliğinize bağlanmaz, izleme veya reklam için kullanılmaz.</li>
        <li>Ücretsiz plan, yalnızca izlemeye izin verirseniz reklam kimliği kullanabilen Google AdMob reklamları gösterir.</li>
        <li>Hava durumu önerileri, yalnızca izin verirseniz yaklaşık konumunuzu kullanır.</li>
      </ul>

      <h2>2. Cihazınızda saklanan veriler</h2>
      <p>Aşağıdakiler Uygulama tarafından yerel olarak saklanır. 2A bölümünde sayılan hesap verileri dışında bize iletilmez:</p>
      <ul>
        <li><strong>Gardırop parçaları:</strong> kıyafetlerinizin fotoğrafları, kesitleri ve iyileştirilmiş görselleri, bulunan renkler, eşleşen Wada rengi, kategori ve eklenme tarihi.</li>
        <li><strong>Stil profili:</strong> girmeyi seçerseniz sevdiğiniz renkler, stil tercihi, persona, hedef, ten tonu, alt ton, saç rengi ve göz rengi. Kombin önerilerini kişiselleştirmek için kullanılır. Ten tonu, alt ton, saç ve göz rengi sunucumuza veya yapay zekâ sağlayıcılarına hiç gönderilmez. Giriş yaparsanız sevdiğiniz renkler, stil tercihi, persona ve hedef hesabınıza kaydedilir.</li>
        <li><strong>Giriş bilgileri:</strong> Apple ile giriş yaparsanız Apple'ın Uygulamayla paylaştığı ad ve e-posta, profilinizi göstermek için cihazınızda tutulur ve hesabınıza kaydedilir (2A bölümü). Uygulamanın eski sürümlerinden kalan misafir oturumlarının hesabı yoktur.</li>
        <li><strong>Planlayıcı verileri:</strong> kayıtlı kombinler, günlere planladığınız veya kaydettiğiniz kombinler, giyim istatistikleri ile seyahat ve bavul listeleri. Bugünün planı ve görselleri içeren küçük bir özet, cihazınızdaki bir App Group üzerinden widget ile paylaşılır.</li>
        <li><strong>Tercihler ve sayaçlar:</strong> görünüm modu, karşılama ilerlemesi, yapay zekâ bildirimini kabul edip etmediğiniz, hava durumu ayarı, günlük yükleme ve iyileştirme sayaçları ile tam ekran reklam sıklığını sınırlayan sayaçlar.</li>
        <li><strong>Bekleyen iyileştirmeler:</strong> bir yapay zekâ iyileştirmesi tamamlanamazsa (örneğin çevrimdışıyken), yeniden denemek için gereken fotoğraf işlenene ya da parçayı veya hesabınızı silene kadar cihazınızda tutulur.</li>
        <li><strong>Hatırlatmalar:</strong> hatırlatmaları açar ve bildirim izni verirseniz Uygulama cihazınızda yerel bildirimler planlar. Sunucu kullanmaz ve bize veri göndermez.</li>
        <li><strong>Hava durumu önbelleği:</strong> son hava durumu sonucu ve yuvarlanmış konum (yaklaşık 1 km hassasiyet, şehir adıyla).</li>
        <li><strong>Yedekler:</strong> yedek dosyası dışa aktarırsanız cihazınızda oluşturulur ve yalnızca sizin kaydettiğiniz veya paylaştığınız yere gider.</li>
      </ul>
      <p>
        Bir parçayı silmek, Uygulama içinde hesabınızı silmek veya Uygulamayı
        kaldırmak bu verileri cihazınızdan siler. Uygulamayı kaldırmak veya çıkış
        yapmak sunucudaki hesabınızı silmez. Uygulama gardırobunuzu sunucudan geri
        yükleyemediği için bu verileri sizin için geri getiremeyiz.
      </p>

      <h2>2A. Hesabınız</h2>
      <p>
        Apple ile giriş yaptığınızda Uygulama, Cloudflare üzerinde çalışan
        sunucumuzda (Workers ve D1 veritabanı) bir hesap oluşturur. Bu veriler
        elektronik ortamda, Apple'ın giriş yanıtından ve Uygulamadan otomatik
        yollarla toplanır. Eski bir sürümle giriş yaptıysanız hesap, yalnızca Profil
        ekranından bağlamayı seçtiğinizde oluşturulur.
      </p>
      <p>Tuttuklarımız:</p>
      <ul>
        <li><strong>Kimlik ve iletişim:</strong> Apple'ın Uygulamaya verdiği kullanıcı kodu, Apple paylaşırsa adınız, soyadınız ve e-posta adresiniz (veya Apple'ın gizli aktarma adresi), hesabın oluşturulma ve son giriş tarihi.</li>
        <li><strong>Oturum kayıtları:</strong> oturum anahtarınızın tek yönlü özeti (90 gün geçerli, kullandıkça uzar) ve hesabınızı sildiğinizde Uygulamanın erişimini iptal etmek için şifreli saklanan Apple yenileme jetonu.</li>
        <li><strong>Gardırop bilgileri:</strong> her parçanın kimliği, kategorisi, renkleri, kaynağı, favori işareti ve tarihi; kayıtlı kombin adları ve içindeki parçalar; planlanan ve giyilen günler; stil tercihi, persona, hedef ve sevdiğiniz renkler.</li>
      </ul>
      <p>
        <strong>Hesabınıza gönderilmeyenler:</strong> fotoğraflar, kesitler,
        iyileştirilmiş görseller, notlar, ten tonu, alt ton, saç ve göz rengi,
        seyahat listeleri. Uygulama gardırop bilgilerini girişten sonra ve arka
        plana geçerken gönderir. Bunları yalnızca hesabınızı işletmek için
        kullanırız, reklam için kullanmayız.
      </p>
      <p>
        <strong>Hesabı silme:</strong> Uygulamada "Hesabı Sil" seçeneğini kullanın.
        Hesap ve verileri canlı veritabanımızdan silinir ve Apple'dan Uygulamanın
        erişimini iptal etmesi istenir. Veritabanı kurtarma geçmişinde kopyalar 30
        güne kadar kalabilir. Apple, erişimi kaldırdığınızı veya Apple Hesabınızı
        sildiğinizi bildirirse de hesabı sileriz. Oturumunuzun süresi dolmuşsa Uygulama, hesabı silmeden önce Apple ile yeniden giriş yapmanızı ister. Çıkış yaptıysanız yeniden giriş yapıp hesabı silebilirsiniz. Uygulamayı artık kullanamıyorsanız bize e-posta gönderin, hesabı silelim.
      </p>

      <h2>3. Kamera ve fotoğraf arşivi</h2>
      <p>
        Uygulama, kıyafetlerinizi çekmek için kamera erişimi, mevcut fotoğrafları
        seçebilmeniz için fotoğraf arşivi erişimi ister. Arka plan kaldırma ile ilk
        renk ve kategori analizi cihazınızda, Apple'ın Core ML ve Vision
        çerçeveleriyle çalışır. İki izni de iOS Ayarları'ndan istediğiniz zaman geri
        alabilirsiniz; Uygulama çalışmaya devam eder ancak fotoğraf ekleyemezsiniz.
      </p>

      <h2>4. Yapay zekâ ile fotoğraf işleme</h2>
      <p>
        Herhangi bir fotoğraf cihazınızdan çıkmadan önce Uygulama, fotoğrafınızın
        sunucumuza gönderileceğini ve Google ile OpenAI modelleriyle işleneceğini
        açıklayan bir "AI ile iyileştirme" bildirimi gösterir. Bildirimi, hızlı başlangıç adımında "Yapay zekâ ile iyileştirmeye izin ver" anahtarını açarak veya Uygulama bildirimi daha sonra gösterdiğinde onaylayarak kabul edersiniz. Kabul edene kadar fotoğraflar yalnızca cihazınızda işlenir.
        Kabul ettikten sonra Uygulama, Cloudflare üzerinde çalışan sunucumuzu iki
        amaçla kullanır:
      </p>
      <ul>
        <li><strong>Parçaları ayırma:</strong> fotoğrafladığınız kişinin veya kombinin, arka planı ile yüzü ve başı cihazınızda düz griye boyanmış küçültülmüş fotoğrafı (en çok 768 px; aşağıya bakın), Google'ın Gemini modelinin üzerinizdeki parçaları, kategorilerini, renk ailelerini ve konumlarını belirlemesi için gönderilir.</li>
        <li><strong>Ürün görselleri:</strong> kaydedilen her parça için o parçanın kırpımı (en çok 1024 px) ve kesiti, bir görsel modelinin temiz bir ürün görseli çizmesi için gönderilir. OpenAI'nin görsel modeli kullanılır; başarısız olursa Google'ın görsel modeli denenir. OpenAI modeline gitmeyen istekler (örneğin Uygulamanın eski sürümlerinden gelenler) Black Forest Labs FLUX modelini kullanır; bu durumda bir Microsoft ResNet-50 sınıflandırıcısı kesitin bir kıyafet gösterip göstermediğini denetleyebilir ve yalnızca renk tespiti için küçük bir kırpım Meta'nın Llama görsel modeline gönderilebilir. İyileştirmeler, aylık hakkınız içinde kaydedilen parçalar için otomatik çalışır.</li>
      </ul>
      <p>
        <strong>Yüzler ve arka plan cihazınızda kalır.</strong> Bir kişiyi gösteren
        fotoğraf gönderilmeden önce Uygulama, cihazınızda Apple'ın Vision çerçevesiyle
        kişiyi bulur, kişinin kıyafetleri dışındaki her şeyi düz griye boyar ve yüzü
        ile başı siler. Ürün görselleri için gönderilen parça kırpımları da aynı
        şekilde maskelenir. Uygulama baş bulamaz ama omuzları görürse yalnızca
        kıyafet piksellerinden oluşan bir kesit gönderir ya da hiçbir şey göndermez.
        Cihazdaki kişi denetimi başarısız olursa veya yalnızca bir kıyafet
        göstermesi gereken fotoğrafta yüz ya da kişi bulunursa, o fotoğraf için hiçbir
        şey gönderilmez ve yalnızca cihazınızda işlenir. Sunucumuz bunu kendisi
        doğrulayamaz; Uygulama her istekte görselin bu şekilde hazırlandığını beyan
        eder ve bu beyan imzalı isteğin kapsamındadır.
      </p>
      <p>Görsellerle birlikte Uygulama şunları gönderir:</p>
      <ul>
        <li>her görselin özeti (hash), parça kategorisi, türü ve renkleri,</li>
        <li>Premium'unuz varsa, sunucumuzun planınızı Apple ile doğrulaması ve hakkınızı sayması için App Store işlem kimliğiniz,</li>
        <li>Apple'ın App Attest hizmetinden cihaz bütünlüğü kanıtı. Bu kanıt, bu Uygulama için cihazınızda üretilen rastgele bir anahtar kimliği içerir. Tek başına sizi tanımlamaz; hesap isteklerinde oturumunuzla birlikte gönderilir.</li>
      </ul>
      <p>
        <strong>Ne saklanır:</strong> sunucumuz gönderdiğiniz orijinal fotoğrafı,
        fotoğraf kırpımlarını veya kesiti saklamaz. Aynı parçanın iki kez işlenmemesi
        için yalnızca sonuçları saklar: iyileştirilmiş parça görseli (yaklaşık 90 gün
        sonra otomatik silinir) ve parça ayırmanın metin sonucu (kategoriler, renkler
        ve konumlar; görsel veya kimlik içermez; bu da yaklaşık 90 gün sonra otomatik
        silinir). İkisi de Cloudflare'de görsel
        özetlerinden oluşan adlarla saklanır ve adınız, e-postanız veya Apple
        Kimliğinizle ilişkilendirilmez. OpenAI modeli kullanıldığında üretilen görsel
        önce Cloudflare AI Gateway depolamasına konur; indirme bağlantısı yaklaşık
        24 saat geçerlidir.
      </p>
      <p>
        <strong>Yapay zekâ sağlayıcıları:</strong> modellere Cloudflare Workers AI ve
        AI Gateway üzerinden erişilir. Google'ın Gemini modeli sıfır veri saklama
        ayarıyla kullanılır. OpenAI istekleri kendi API koşullarına göre işler,
        varsayılan olarak API verilerini model eğitiminde kullanmaz ve kötüye
        kullanımı izlemek için istek verilerini 30 güne kadar saklayabilir.
        Görsellerinizi yapay zekâ modeli eğitmek, yüz tanımak veya kişileri
        belirlemek ya da reklam için kullanmayız.
      </p>
      <p>
        Kötüye kullanımı ve maliyeti sınırlamak için sunucumuz teknik kayıtlar da
        tutar: (a) cihazınızın App Attest anahtarının genel kısmı ve bir sayaç;
        yaklaşık 180 gün kullanılmazsa silinir; (b) bu anahtara, IP adresinize
        (ücretsiz plan, günlük, en çok birkaç gün) ve Premium satın alımınızdan
        türetilen bir hesap tanımlayıcısına (yaklaşık 40 güne kadar) bağlı kullanım
        sayaçları; (c) satın alımınızın geçerli olup olmadığına dair kısa süreli
        (yaklaşık bir saat) kayıt ve Apple bir satın alımın iade edildiğini veya
        iptal edildiğini bildirirse yaklaşık 400 güne kadar saklanan o işlem kimliği.
        Satın alımı doğrulamak için sunucumuz işlem kimliğinizi Apple'ın App Store
        Server API'sine gönderir. Uygulama günlüklerimiz yalnızca hata türlerini ve
        maliyetleri kaydeder; görsellerinizi, cihaz anahtarınızı, IP adresinizi veya
        işlem kimliğinizi içermez. Cloudflare, kendi gizlilik politikası kapsamında
        altyapı günlüklerinde standart istek meta verilerini tutabilir.
      </p>
      <p>
        <strong>Lütfen yalnızca kendinizi veya kendi kıyafetlerinizi fotoğraflayın.
        Başka kişilerin izni olmadan çekilmiş fotoğraflarını, çocukların
        fotoğraflarını veya belge ya da başka hassas içerik barındıran görselleri
        kullanmayın.</strong> Yüklediğiniz fotoğrafları kullanma hakkına sahip
        olmaktan siz sorumlusunuz. Fotoğraflarınızın cihazınızdan çıkmasını
        istemiyorsanız yapay zekâ bildirimini kabul etmeyin; kıyafet eklemeye
        devam edebilirsiniz, ancak yalnızca cihazdaki kesitler kullanılır. Kabulünüzü daha sonra geri almak için Uygulamada Profil &gt; Veri yönetimi altındaki "Yapay zekâ ile iyileştirmeye izin ver" anahtarını kapatın. Bu hemen geçerli olur: yeni fotoğraf gönderilmez ve bekleyen iyileştirmeler, yeniden izin vermedikçe cihazınızda kalır.
      </p>

      <h2>5. Hava durumu ve konum</h2>
      <p>
        Hava durumuna göre kombin önerilerini açarsanız Uygulama, kullandığınız
        sırada konum erişimi ister. Konumunuzu şehrinizi bulmak için okur, yaklaşık
        1 km hassasiyete yuvarlar ve yerel hava durumunu almak için bu yuvarlanmış
        konumu Apple WeatherKit'e gönderir. Şehir adını bulmak için iOS koordinatları
        Apple'ın coğrafi kodlama hizmetine gönderebilir. Uygulama sizi arka planda
        izlemez ve konum geçmişi tutmaz; kaydettiği yuvarlanmış konumla hava durumunu
        arka planda yenileyebilir. Konum iznini reddedebilir veya iOS Ayarları'ndan
        kapatabilirsiniz. Hava durumu verileri Apple Weather tarafından sağlanır; bkz.
        <a href="https://weatherkit.apple.com/legal-attribution.html" target="_blank" rel="noopener noreferrer">atıflar</a>.
      </p>

      <h2>6. Reklamlar (Google AdMob)</h2>
      <p>
        Ücretsiz plan, Google AdMob tarafından sağlanan reklamlar gösterir: banner ve
        yerel reklamlar, ara sıra tam ekran reklamlar ve ek yükleme ya da öneri hakkı
        açan isteğe bağlı ödüllü video reklamlar. <strong>Premium kullanıcılar reklam
        görmez.</strong>
      </p>
      <p>
        Reklam gösterilirken Google ve reklam ortakları cihazınızdan veri toplayıp
        kullanabilir: IP adresiniz, cihaz ve işletim sistemi bilgisi, izin verirseniz
        reklam kimliği (IDFA) ve reklamlarla etkileşiminiz. Bunlar reklamları sunmak,
        kişiselleştirmek, ölçmek, güvenliğini sağlamak ve sahteciliği önlemek içindir.
        Google'a fotoğraflarınızı, gardırop içeriğinizi, stil profilinizi, adınızı veya
        e-postanızı vermeyiz.
      </p>
      <ul>
        <li><strong>Onay:</strong> gerekli yerlerde (örneğin AEA, Birleşik Krallık ve İsviçre) Uygulama, reklamlar yüklenmeden önce Google'ın onay formunu (Google User Messaging Platform) gösterir.</li>
        <li><strong>İzleme izni:</strong> Uygulama Apple'ın Uygulama İzleme Şeffaflığı iznini ister. Reddederseniz yine reklam görürsünüz, ancak reklam kimliğinizle kişiselleştirilmez. Bunu iOS Ayarları &gt; Gizlilik ve Güvenlik &gt; İzleme bölümünden değiştirebilirsiniz.</li>
        <li><strong>Reklam kişiselleştirme:</strong> Google'ın reklam ayarlarını <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">adssettings.google.com</a> adresinden de yönetebilirsiniz.</li>
      </ul>
      <p>
        Bkz. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google'ın hizmetlerini kullanan sitelerden veya uygulamalardan elde edilen bilgileri nasıl kullandığı</a>
        ve <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Gizlilik Politikası</a>.
        Reklam içeriği üçüncü taraf reklam verenlerden gelir; bunu biz kontrol etmeyiz.
      </p>

      <h2>7. Renk paleti indirme</h2>
      <p>
        Uygulama, Sanzo Wada renk listesini herkese açık bir üçüncü taraf kaynaktan
        (sanzo-wada.dmbk.io) indirir. Bu istek kişisel veri içermez, ancak her web
        isteğinde olduğu gibi sunucu IP adresinizi görür. Çevrimdışıyken Uygulamayla
        gelen kopya kullanılır.
      </p>

      <h2>8. Satın alımlar (Apple ve RevenueCat)</h2>
      <p>
        Premium; haftalık, aylık ve yıllık otomatik yenilenen abonelikler olarak
        sunulur, bazılarında ücretsiz deneme gibi bir tanıtım teklifi bulunur.
        Ödemeleri Apple işler; faturalandırma ve makbuzları kendi gizlilik politikası
        kapsamında yönetir ve biz kart bilgilerinizi veya Apple Kimliği parolanızı
        hiçbir zaman almayız. Abonelikler, dönem bitmeden en az 24 saat önce Apple
        Kimliği ayarlarınızdan iptal edilmedikçe otomatik yenilenir.
      </p>
      <p>
        Satın alımları doğrulamak ve abonelik durumunuzu yönetmek için RevenueCat,
        Inc. (ABD) hizmetini kullanırız. RevenueCat; satın alma ve abonelik geçmişinizi
        (ürünler, işlem kimlikleri, tarihler, fiyat, para birimi ve ülke), temel cihaz
        ve uygulama bilgisini, IP adresinizi ve bir uygulama kullanıcı kimliğini alır.
        Apple ile giriş yaparsanız bu kimlik, Apple'ın hesabınız için Uygulamaya verdiği
        sabit kullanıcı kodudur (adınızı veya e-postanızı göstermez); böylece Premium, Apple girişinize bağlı kalır. Çıkış
        yaparsanız rastgele bir kimlik kullanılır. RevenueCat'e adınızı, e-postanızı,
        fotoğraflarınızı veya gardırobunuzu göndermeyiz. RevenueCat hizmet
        sağlayıcımız olarak çalışır; bkz.
        <a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noopener noreferrer">RevenueCat Gizlilik Politikası</a>.
      </p>

      <h2>9. Anonim kullanım istatistikleri (TelemetryDeck)</h2>
      <p>
        Uygulamanın hangi bölümlerinin işe yaradığını ve kullanıcıların nerede
        takıldığını anlamak için Uygulama, TelemetryDeck GmbH'ye (Almanya, sunucular
        AB'de) anonim kullanım sinyalleri gönderir. Örnekler: Uygulamanın açılması,
        bir karşılama sayfasının görüntülenmesi, atlanması veya tamamlanması,
        hangi kurulum adımına ulaştığınız (karşılama sayfaları, giriş, stil profili
        adımları, ilk parça), Apple ile girişin başarılı olup olmadığı veya iptal
        edildiği, abonelik ekranının gösterilmesi (ve hangi özellikten açıldığı),
        bir satın almanın başlatılması, tamamlanması, iptal edilmesi, başarısız olması veya geri yüklenmesi (ve hangi plan), yapay zekâ ile iyileştirmeyi açıp kapatmanız, kamera mı fotoğraf arşivi mi kullandığınız, bu iznin reddedilip reddedilmediği ve bir fotoğrafın yüklenmesi, analizi, iyileştirilmesi veya kaydedilmesi başarısız olduğunda ya da kötü sonuç verdiğinde oluşan durum. Sinyaller yalnızca sabit adlar, hata kodları ve sayılar (örneğin kaç parça eklendiği veya içe aktarılan kaç fotoğrafın kullanılamadığı) taşır; fotoğraflarınız veya yazdığınız metinler asla gönderilmez. Her sinyal
        ayrıca uygulama sürümü, işletim sistemi sürümü, cihaz modeli, dil ve bölge
        gibi teknik bağlam içerir.
      </p>
      <p>
        Sinyaller ad, e-posta, fotoğraf, gardırop içeriği, konum veya reklam kimliği
        içermez. Kullanıcı tanımlayıcısı cihazınızda tek yönlü özetlenerek
        (hash) oluşturulur; bu yüzden ne biz ne de TelemetryDeck kim olduğunuzu
        bilebilir ve TelemetryDeck IP adresinizi saklamaz. Veriler yalnızca toplu
        istatistik için kullanılır; reklam, profil çıkarma veya uygulamalar arası
        izleme için kullanılmaz. Hukuki dayanağımız Uygulamayı geliştirmedeki meşru
        menfaatimizdir (KVKK m. 5/2-f, GDPR m. 6(1)(f)). Bize e-posta göndererek
        istediğiniz zaman itiraz edebilirsiniz. Bkz.
        <a href="https://telemetrydeck.com/privacy/" target="_blank" rel="noopener noreferrer">TelemetryDeck Gizlilik Politikası</a>.
      </p>

      <h2>10. Veri kategorileri (App Store gizlilik etiketi)</h2>
      <table>
        <thead>
          <tr><th>Kategori</th><th>Toplanıyor mu?</th><th>Amaç</th><th>Kimliğinize bağlı</th><th>İzleme</th></tr>
        </thead>
        <tbody>
          <tr><td>Fotoğraflar (fotoğraf, parça kırpımları, kesitler)</td><td>Yapay zekâ bildirimini kabul ettikten sonra; orijinaller saklanmaz</td><td>Uygulama işlevselliği</td><td>Hayır</td><td>Hayır</td></tr>
          <tr><td>Cihaz kimliği (App Attest anahtar kimliği)</td><td>Yapay zekâ veya hesap özellikleri kullanıldığında</td><td>Uygulama işlevselliği, kötüye kullanımı önleme</td><td>Evet</td><td>Hayır</td></tr>
          <tr><td>Satın alma geçmişi ve kullanıcı kimliği</td><td>Evet, Apple ve RevenueCat üzerinden</td><td>Uygulama işlevselliği (Premium)</td><td>Evet, hesabınıza</td><td>Hayır</td></tr>
          <tr><td>Ürün etkileşimi ve tanılama (kullanım ve hata sinyalleri)</td><td>Evet, anonim, TelemetryDeck üzerinden</td><td>Analiz</td><td>Hayır</td><td>Hayır</td></tr>
          <tr><td>Reklam verisi (reklam kimliği, reklam etkileşimleri)</td><td>Ücretsiz planda Google AdMob tarafından</td><td>Üçüncü taraf reklamcılık</td><td>Hayır</td><td>Evet, yalnızca izlemeye izin verirseniz</td></tr>
          <tr><td>Yaklaşık konum</td><td>Yalnızca hava durumunu açarsanız Apple WeatherKit'e gönderilir; sunucularımızda saklanmaz</td><td>Uygulama işlevselliği</td><td>Hayır</td><td>Hayır</td></tr>
          <tr><td>İletişim bilgisi (ad, e-posta)</td><td>Evet, Apple ile giriş yaparsanız</td><td>Uygulama işlevselliği (hesap)</td><td>Evet</td><td>Hayır</td></tr>
          <tr><td>Kullanıcı kimliği (Apple kullanıcı kodu, hesap kimliği)</td><td>Evet, Apple ile giriş yaparsanız</td><td>Uygulama işlevselliği</td><td>Evet</td><td>Hayır</td></tr>
          <tr><td>Diğer kullanıcı içeriği (gardırop bilgileri, kombinler, giyim günlüğü, stil tercihleri)</td><td>Evet, Apple ile giriş yaparsanız</td><td>Uygulama işlevselliği</td><td>Evet</td><td>Hayır</td></tr>
        </tbody>
      </table>

      <h2>11. Hizmet sağlayıcılar ve yurt dışına aktarım</h2>
      <p>Verileri yalnızca yukarıdaki özellikleri çalıştırmak için gereken sağlayıcılarla paylaşırız:</p>
      <ul>
        <li><strong>Apple</strong> (App Store, StoreKit, Apple ile giriş, App Attest, WeatherKit): <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">gizlilik politikası</a></li>
        <li><strong>Cloudflare</strong> (sunucumuz, hesap veritabanı, Workers AI, AI Gateway, depolama): <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">gizlilik politikası</a></li>
        <li><strong>Google</strong> (Cloudflare üzerinden Gemini ve görsel modelleri; AdMob reklamları ve onay formu): <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">gizlilik politikası</a></li>
        <li><strong>OpenAI</strong> (Cloudflare üzerinden görsel modeli): <a href="https://openai.com/policies/privacy-policy/" target="_blank" rel="noopener noreferrer">gizlilik politikası</a></li>
        <li><strong>Black Forest Labs</strong> (FLUX), <strong>Meta</strong> (Llama) ve <strong>Microsoft</strong> (ResNet-50): Cloudflare tarafından çalıştırılan açık modeller; bu şirketler verilerinizi doğrudan almaz.</li>
        <li><strong>RevenueCat</strong> (abonelik yönetimi): <a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noopener noreferrer">gizlilik politikası</a></li>
        <li><strong>TelemetryDeck</strong> (anonim kullanım istatistikleri, AB): <a href="https://telemetrydeck.com/privacy/" target="_blank" rel="noopener noreferrer">gizlilik politikası</a></li>
        <li><strong>sanzo-wada.dmbk.io</strong> (herkese açık renk listesi)</li>
      </ul>
      <p>
        Bu sağlayıcıların bir kısmı ABD'de veya Türkiye ve AB/Birleşik Krallık dışındaki
        başka ülkelerde bulunur ya da verileri oralarda işler. Bu aktarımlar,
        sağlayıcıların standart sözleşme maddeleri, KVKK madde 9'da öngörülen
        standart sözleşmeler ve veri işleme koşulları gibi uygun güvencelere dayanır. Yasaların gerektirdiği
        durumlarda bilgi açıklayabiliriz. Oluşturduğunuz dışa aktarımlar (görsel
        veya PDF) yalnızca siz paylaştığınızda Uygulamadan çıkar.
      </p>

      <h2>12. Saklama ve silme</h2>
      <p>
        Cihazdaki veriler siz silene veya Uygulamayı kaldırana kadar kalır. Hesap
        verileri hesap silinene kadar saklanır (2A bölümü). Diğer sunucu kayıtları
        4. bölümde anlatılır (kayda göre yaklaşık bir saatten yaklaşık 400 güne
        kadar). RevenueCat, satın alma kayıtlarını abonelik yönetimi ve yasal
        yükümlülükler için gerektiği sürece tutar. Size ait sunucu verilerinin
        silinmesini e-posta ile isteyebilirsiniz. Hesabınıza bağlı olmayan kayıtlar
        özet ve rastgele kimliklerle anahtarlandığı için yaklaşık kullanım tarihini
        ve Premium için satın alma makbuzunuzu ekleyin.
      </p>

      <h2>13. Güvenlik</h2>
      <p>
        Veriler aktarım sırasında HTTPS ile şifrelenir. Sunucumuza giden istekler
        Apple App Attest ile imzalanır ve Uygulamada gizli sunucu anahtarı bulunmaz.
        Hiçbir iletim veya saklama yöntemi tamamen güvenli değildir, bu nedenle
        mutlak güvenliği garanti edemeyiz.
      </p>

      <h2>14. Çocuklar</h2>
      <p>
        Uygulama 13 yaşın (veya ülkenizdeki asgari yaşın) altındaki çocuklara yönelik
        değildir ve onların kişisel verilerini bilerek toplamayız. Çocukların
        fotoğraflarını yüklemeyin. Bir çocuğun bize veri gönderdiğini
        düşünüyorsanız bizimle iletişime geçin, sileriz.
      </p>

      <h2>15. Haklarınız</h2>
      <p>
        Bulunduğunuz yere göre (örneğin KVKK, AB/Birleşik Krallık GDPR'ı veya
        California CCPA kapsamında) hakkınızda ne tuttuğumuzu öğrenme; erişim,
        düzeltme, silme veya kısıtlama talep etme; işlemeye itiraz etme; veri
        taşınabilirliği; rızanızı önceki işlemeleri etkilemeden istediğiniz zaman
        geri çekme ve veri koruma otoritenize (Türkiye'de Kişisel Verileri Koruma
        Kurumu) şikâyette bulunma haklarına sahip olabilirsiniz. KVKK madde 11
        kapsamındaki başvurularınızı e-posta ile iletebilirsiniz; talebinizi
        doğrulamamız gerekebilir ve yasal süre içinde (KVKK'da 30 gün) yanıtlarız.
        Apple, Google veya RevenueCat'in elindeki veriler için onların kendi
        araçlarını da kullanabilirsiniz.
      </p>
      <p>
        Hukuki dayanaklarımız: hesabınız, yapay zekâ ile işleme, satın alımlar ve uygulama
        özellikleri için talep ettiğiniz hizmetin sunulması (KVKK m. 5/2-c, GDPR m.
        6(1)(b)); güvenlik, kötüye kullanımı önleme ve Uygulamayı geliştirmedeki
        meşru menfaatlerimiz (KVKK m. 5/2-f, GDPR m. 6(1)(f)); yasal yükümlülükler
        ve gerektiğinde açık rızanız (reklam izleme ve Google'ın onay formu). Rızanın
        geri çekilmesi, öncesinde yapılan işlemeyi etkilemez. California sakinleri: kişisel bilgileri para karşılığında satmayız;
        AdMob ile reklam kişiselleştirme bağlamlar arası reklamcılık için "paylaşım"
        sayılabilir ve izlemeyi reddederek bunu durdurabilirsiniz.
      </p>

      <h2>16. Sorumluluğun sınırı</h2>
      <p>
        Yapay zekâ sonuçları (parça ayırma, renkler ve iyileştirilmiş görseller)
        otomatik üretilir ve hatalı olabilir. Bunlar gardırobunuzu düzenlemek için
        önerilerdir, profesyonel tavsiye değildir. Yasaların izin verdiği ölçüde,
        yüklemeyi seçtiğiniz fotoğrafların içeriğinden ve kendi politikalarına göre
        bağımsız veri sorumlusu olarak çalışan sağlayıcıların (örneğin App Store
        satın alımlarında Apple, AdMob reklamlarında Google) uygulamalarından
        sorumlu değiliz.
      </p>

      <h2>17. Değişiklikler</h2>
      <p>
        Uygulama veya mevzuat değiştiğinde bu politikayı güncelleyebiliriz. Güncel
        sürüm "Son Güncelleme" tarihiyle belirtilir. Önemli değişiklikler gerektiğinde
        Uygulamada veya App Store sayfasında da duyurulur. Değişiklikten sonra
        Uygulamayı kullanmaya devam etmeniz güncel politikanın geçerli olduğu anlamına
        gelir.
      </p>

      <h2>18. İletişim</h2>
      <p>
        İbrahim Atmaca<br />
        <strong>E-posta:</strong> <a href="mailto:ibrahim.atmaca61@hotmail.com">ibrahim.atmaca61@hotmail.com</a>
      </p>
`;

const WadaClosetPrivacy: React.FC = () => (
  <KidTalesLegalLayout
    englishContent={englishContent}
    turkishContent={turkishContent}
    titleEn="Wada Closet Privacy Policy"
    titleTr="Wada Closet Gizlilik Politikası"
  />
);

export default WadaClosetPrivacy;
