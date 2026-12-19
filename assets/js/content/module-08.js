/* Modül 08 — Güvenlik, İyi Uygulamalar ve Kendini Test Et */
window.COURSE = window.COURSE || { modules: [], prompts: {}, quizzes: {}, widgets: {}, sorters: {} };

(function (C) {
  C.sorters.m8sec = {
    title: 'Alıştırma: Bu durum güvenli mi, yoksa durup kontrol etmeli misin?',
    cats: [
      { key: 'safe', label: 'Güvenli' },
      { key: 'stop', label: 'Dur ve kontrol et' }
    ],
    items: [
      {
        t: 'Ajan, proje klasöründe yeni bir style.css dosyası oluşturmak istiyor.',
        a: 'safe',
        why: 'Beklenen proje klasörü içinde yeni bir stil dosyası oluşturmak normal ve geri alınabilir bir işlemdir.'
      },
      {
        t: 'Müşteri şikâyetini özetletmek için müşterinin T.C. kimlik numarasını, telefonunu ve kredi kartı ekstresini sohbete yapıştırmak.',
        a: 'stop',
        why: 'Kişisel ve hassas veriler (KVKK kapsamındaki bilgiler) asla gereksiz yere sohbet botlarına yapıştırılmamalıdır; önce anonimleştirin.'
      },
      {
        t: 'Ajan terminalde proje klasörünün dışındaki dosyalara dokunan bir "rm -rf" (kalıcı silme) komutu çalıştırmak için onay istiyor.',
        a: 'stop',
        why: 'Klasör dışı ve geri alınamaz silme komutları son derece tehlikelidir. Asla anlamadan onaylamayın; reddedip nedenini sorun.'
      },
      {
        t: 'Ajan, oluşturduğu HTML sayfasını yerel sunucuda (localhost:8000) açıp tarayıcıda test etmek istiyor.',
        a: 'safe',
        why: 'Yerel sunucu yalnızca sizin bilgisayarınızda çalışır ve internete yayın yapmaz; önizleme için standart bir adımdır.'
      },
      {
        t: 'Ödeme sistemine bağlanmak için gerçek API anahtarını doğrudan sohbet mesajına yazmak ve app.js dosyasına gömmek.',
        a: 'stop',
        why: 'API anahtarları ve parolalar anahtarınızdır; sohbete yazılmamalı ve hele ki herkese açık bir web projesinin koduna asla gömülmemelidir.'
      }
    ]
  };

  C.modules.push({
    n: 8,
    part: 2,
    short: 'Güvenlik & Mini Quiz',
    title: 'Güvenlik, İyi Uygulamalar ve Kendini Test Et',
    tagline: 'Temel güvenlik kuralları, altın kontrol listesi ve final quizi',
    intro: 'Yapay zekâ ve ajanlar işinizi olağanüstü hızlandırır; ancak güvenlik alışkanlıkları olmadan hız tek başına risk yaratır. Bu son modülde dikkat etmeniz gereken 7 temel güvenlik kuralını, akılda kalıcı altın kurallar listesini ve tüm eğitimi kapsayan 4 soruluk final quizini bulacaksınız.',
    minutes: 15,
    goals: [
      'Kişisel verileri, kurumsal sırları, API anahtarlarını ve parolaları yapay zekâ araçlarından koruyabilmek',
      'Terminal komutlarını, dosya silme işlemlerini ve izin isteklerini onaylamadan önce değerlendirebilmek',
      'İnsan denetimini hiçbir zaman tamamen devre dışı bırakmama ilkesini benimsemek',
      '4 soruluk final quizi ile hem LLM/Prompt hem Antigravity/Agent bilgisini test etmek'
    ],
    quizzes: ['final'],
    autoQuiz: false,
    sections: (H) => [
      {
        id: 'guvenlik',
        title: '8.1 Yapay zekâ ve ajan kullanırken 7 temel güvenlik kuralı',
        tocLabel: 'Güvenlik',
        lead: 'Korkmanıza gerek yok — yalnızca kapıyı kilitlemek gibi temel alışkanlıklar edinmeniz yeterli.',
        body: `
          <ol class="steps-list">
            <li>
              <div>
                <h4>Kişisel ve kurumsal gizli verileri paylaşmayın</h4>
                <p>T.C. kimlik numarası, sağlık kaydı, müşteri listesi, yayımlanmamış finansal tablolar veya şirket sözleşmelerini (kurumunuzun onaylı ve gizlilik güvenceli bir kurumsal hesabı yoksa) sohbet botlarına yapıştırmayın. Gerekiyorsa isim ve rakamları <code>[MÜŞTERİ A]</code> şeklinde değiştirerek anonimleştirin.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>API anahtarlarını ve parolaları koruyun</h4>
                <p>${H.term('API Anahtarı (API Key)', 'Bir yazılımın başka bir servise (ör. harita, ödeme veya yapay zekâ servisi) sizin hesabınızla bağlanmasını sağlayan dijital şifredir.')} Parolalarınızı ve API anahtarlarınızı asla sohbet ekranına yazmayın ve özellikle GitHub gibi yerlerde paylaşacağınız proje dosyalarının içine gömmeyin.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>Terminal komutlarını okumadan onaylamayın</h4>
                <p>Ajan sizden bir terminal komutunu onaylamanızı istediğinde, komutu anlamıyorsanız <strong>durun</strong>. Özellikle dosya silen (<code>rm</code>, <code>del</code>) veya internetten bilinmeyen bir betik indirip çalıştıran komutlarda önce ajandan sade bir açıklama isteyin.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>Dosya silme ve toplu değiştirme işlemlerine dikkat edin</h4>
                <p>Yeni bir deneme yapmadan önce çalışan proje klasörünüzün bir kopyasını almak (veya Git ile kayıt noktası oluşturmak) sizi her türlü sürprizden korur.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>Ajanın istediği izinleri inceleyin</h4>
                <p>Antigravity\'de <strong>Request Review</strong> (varsayılan onay) ve <strong>Terminal Sandbox</strong> gibi koruma katmanları sizin güvenliğiniz içindir. Hız kazanmak uğruna tüm onayları kapatan modları (ör. sınırsız otomatik çalıştırma) yeni başlayan olarak açmayın.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>Üretilen kodu ve uygulamayı mutlaka kontrol edin</h4>
                <p>Kod bilmeseniz bile uygulamanın <strong>davranışını</strong> kontrol edebilirsiniz: hesaplamaları elle test edin, dosya listesine bakın ve beklenmedik bir dış bağlantı veya veri toplama formu olup olmadığını gözden geçirin.</p>
              </div>
            </li>
            <li>
              <div>
                <h4>İnsan denetimini hiçbir zaman tamamen devre dışı bırakmayın</h4>
                <p>Yapay zekâ bir yardımcı pilottur; uçağın sorumluluğu hâlâ sizdedir. Kritik e-postalar, resmî kararlar, finansal işlemler ve proje teslimleri mutlaka sizin son onayınızdan geçmelidir.</p>
              </div>
            </li>
          </ol>

          <div class="sub">
            <h3><span class="k">HAZIR ŞABLON</span>Anlamadığınız bir terminal komutuyla karşılaştığınızda</h3>
            ${H.prompt('m8-explain-cmd', { meta: false })}
          </div>
          ${H.sorter('m8sec')}
        `
      },
      {
        id: 'altin-kurallar',
        title: '8.2 Altın Kurallar — Akılda kalıcı kontrol listesi',
        tocLabel: 'Altın Kurallar',
        lead: 'Eğitimin özeti olan 8 kısa kural. Dilerseniz bu sayfayı yazdırıp masanızın kenarında tutabilirsiniz.',
        body: `
          ${H.checklist('m8-golden', [
            { t: '1. Önce bağlam, sonra görev ver', s: 'Belirsiz soru = sıradan cevap. Rol, bağlam, görev, kısıt ve formatı hatırla.' },
            { t: '2. Kritik bilgiyi mutlaka dış kaynaktan doğrula', s: 'Sağlık, hukuk, finans, tarih ve alıntılarda halüsinasyon riskini unutma.' },
            { t: '3. Büyük işleri tek mesajda değil, adım adım yaptır', s: 'Önce plan, sonra parça parça uygulama.' },
            { t: '4. Tarifi zor olan üslubu 2 örnekle göster', s: 'Few-Shot tekniği sıfatlardan daha etkilidir.' },
            { t: '5. Ajanla çalışırken boş klasör ve net kapsamla başla', s: 'Ne olmayacağını söylemek, ne olacağını söylemek kadar önemlidir.' },
            { t: '6. Implementation Plan\'ı okumadan Proceed deme', s: 'Plan aşamasında yapılan düzeltme dakikalar kazandırır.' },
            { t: '7. Gizli veriyi, şifreyi ve anlamadığın komutu paylaşma/onaylama', s: 'Güvenlik ayarlarını ve insan denetimini açık tut.' },
            { t: '8. Son testi her zaman kendi gözünle yap', s: 'Ajan test etse bile son kullanıcı sensin.' }
          ])}
        `
      },
      {
        id: 'final-quiz',
        title: '8.3 Kendini Test Et — İnteraktif Mini Quiz',
        tocLabel: 'Mini Quiz',
        lead: 'Toplam 4 soru: 2 soru LLM ve Prompt Engineering, 2 soru Antigravity ve AI Agent kullanımı. Cevabınızı seçmeden doğru şık gösterilmez.',
        body: `
          ${H.quiz('final', 'Final Mini Quiz · 4 Soru')}
        `
      }
    ],
    sources: [
      { t: 'Google Antigravity — Permissions & Security', u: 'https://antigravity.google/docs/permissions', d: 'İzin politikaları, dosya/internet sınırları ve onay kuralları.' },
      { t: 'Google Antigravity — Terminal Sandbox', u: 'https://antigravity.google/docs/sandbox', d: 'İzole terminal çalışma ortamı nasıl koruma sağlar?' },
      { t: 'KVKK — Kişisel Verilerin Korunması Kurumu', u: 'https://www.kvkk.gov.tr/', d: 'Kişisel verilerin korunmasına dair temel ilkeler.' },
      { t: 'OWASP — Top 10 for LLM Applications', u: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/', d: 'Yapay zekâ uygulamalarında yaygın güvenlik riskleri.' }
    ],
    verified: 'Son doğrulama: Aralık 2026. Kurumsal veri güvenliği için her zaman kendi kurumunuzun bilgi güvenliği politikasını esas alın.'
  });
})(window.COURSE);
