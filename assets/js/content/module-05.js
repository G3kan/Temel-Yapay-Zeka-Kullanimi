/* Modül 05 — Chatbot'tan AI Agent'a Geçiş */
window.COURSE = window.COURSE || { modules: [], prompts: {}, quizzes: {}, widgets: {}, sorters: {} };

(function (C) {
  C.sorters.m5role = {
    title: 'Alıştırma: Bu iş için Chatbot mu yeterli, AI Agent mı gerekir?',
    cats: [
      { key: 'chat', label: 'Chatbot yeterli' },
      { key: 'agent', label: 'AI Agent gerekir' }
    ],
    items: [
      {
        t: 'Müşteriye göndereceğin kısa bir özür e-postasının taslağını yazmak.',
        a: 'chat',
        why: 'Sadece metin üretimi gerekiyor; bilgisayarındaki dosyalara veya tarayıcıya dokunmaya gerek yok.'
      },
      {
        t: 'Bilgisayarındaki boş bir klasörde gelir-gider takip eden bir web uygulaması oluşturup tarayıcıda çalışır hâlde test etmek.',
        a: 'agent',
        why: 'Dosya oluşturma, kod yazma, tarayıcıda açıp kontrol etme ve hata düzeltme adımları gerekiyor — bu tam bir ajan görevidir.'
      },
      {
        t: 'İngilizce bir makaledeki bilmediğin üç paragrafı Türkçeye çevirip özetlemek.',
        a: 'chat',
        why: 'Klasik sohbet botunun en güçlü olduğu tek adımlı metin işidir.'
      },
      {
        t: 'Mevcut bir web sitesindeki 5 farklı dosyanın renklerini güncelleyip mobil ekranda taşma olup olmadığını kontrol etmek.',
        a: 'agent',
        why: 'Birden fazla dosyayı okuyup düzenleme ve ardından tarayıcıda görsel doğrulama yapma yeteneği gerektirir.'
      },
      {
        t: 'Klasöründeki 20 metin dosyasının içindeki tarih biçimini tarayıp hepsini standart hâle getirmek.',
        a: 'agent',
        why: 'Dosyaları tek tek kopyalayıp sohbete yapıştırmak yerine ajan çalışma klasöründe bu işi planlayıp senin onayınla uygular.'
      }
    ]
  };

  C.modules.push({
    n: 5,
    part: 2,
    short: 'Chatbot\'tan AI Agent\'a',
    title: 'Chatbot\'tan AI Agent\'a Geçiş',
    tagline: 'Sadece cevap veren bottan, iş yapan ajana',
    intro: 'Bölüm 1\'de yapay zekâ sohbet botlarıyla nasıl etkili konuşacağımızı öğrendik. Şimdi büyük bir eşiği atlıyoruz: yalnızca ekranda metin üreten sohbet botlarından, bilgisayarınızda dosya oluşturabilen, komut çalıştırabilen ve uygulamayı test edebilen Yapay Zekâ Ajanlarına (AI Agent) geçiyoruz.',
    minutes: 12,
    goals: [
      'Klasik Chatbot ile AI Agent (Yapay Zekâ Ajanı) arasındaki farkı net olarak açıklayabilmek',
      'Bir ajanın planlama, araç kullanma, uygulama ve test döngüsünü kavrayabilmek',
      'Ajanların hangi somut eylemleri (dosya, terminal, tarayıcı) yapabildiğini bilmek',
      'İnsan denetimi ve onay mekanizmasının neden vazgeçilmez olduğunu anlamak'
    ],
    quizzes: ['m5'],
    sections: (H) => [
      {
        id: 'chatbot-vs-agent',
        title: 'Chatbot nedir, AI Agent nedir?',
        tocLabel: 'Farkları',
        lead: 'Biri size nasıl yapılacağını anlatır; diğeri mutfağa girip sizin gözetiminizde yemeği pişirir.',
        body: `
          <div class="prose">
            <p>${H.term('Chatbot (Sohbet Botu)', 'Sizinle yazışarak sorularınızı yanıtlayan, metin üreten ancak bilgisayarınızdaki dosyalara veya uygulamalara doğrudan müdahale etmeyen yapay zekâ aracıdır.')}</p>
            <p>${H.term('AI Agent (Yapay Zekâ Ajanı)', 'Verdiğiniz hedefe ulaşmak için önce plan yapan, ardından dosya düzenleme, terminal komutu çalıştırma ve tarayıcıda test etme gibi araçları sırayla kullanarak işi baştan sona yürüten yapay zekâ sistemidir.')}</p>
          </div>
          ${H.analogy(
            'Chatbot, size çok iyi yemek tarifi veren bir arkadaş gibidir: tarifi okursunuz ama malzemeyi kesip ocağı yakmak size kalır. AI Agent ise mutfağa girip tarifi adım adım uygulayan, tadına bakıp tuzunu ayarlayan ama dolaptan önemli bir şey almadan önce size soran bir yardımcı aşçı gibidir.',
            'Kısacası: Chatbot konuşur, AI Agent hem konuşur hem de araç kullanarak iş yapar.'
          )}
          <div class="flow-wrap" data-flow>
            <div class="flow-lane chat">
              <div class="flow-lane-label"><b>Chatbot</b><span>Tek adım · Sadece metin</span></div>
              <div class="flow" aria-label="Chatbot akışı: Kullanıcı, Soru, Cevap">
                <span class="flow-step">Kullanıcı</span><span class="flow-arrow" aria-hidden="true">→</span>
                <span class="flow-step">Soru</span><span class="flow-arrow" aria-hidden="true">→</span>
                <span class="flow-step">Cevap</span>
              </div>
            </div>
            <div class="flow-lane agent">
              <div class="flow-lane-label"><b>AI Agent</b><span>Çok adım · Araçlı döngü</span></div>
              <div class="flow" aria-label="AI Agent akışı: Kullanıcı, Görev, Planlama, Araç Kullanımı, Uygulama, Test, Sonuç">
                <span class="flow-step">Kullanıcı</span><span class="flow-arrow" aria-hidden="true">→</span>
                <span class="flow-step">Görev</span><span class="flow-arrow" aria-hidden="true">→</span>
                <span class="flow-step">Planlama</span><span class="flow-arrow" aria-hidden="true">→</span>
                <span class="flow-step tool">Araç Kullanımı</span><span class="flow-arrow" aria-hidden="true">→</span>
                <span class="flow-step tool">Uygulama</span><span class="flow-arrow" aria-hidden="true">→</span>
                <span class="flow-step loop">Test</span><span class="flow-arrow" aria-hidden="true">→</span>
                <span class="flow-step">Sonuç</span>
              </div>
            </div>
            <div class="flow-foot">
              <p>Test aşamasında bir hata bulunursa ajan geriye dönüp kodu düzeltir ve yeniden test eder.</p>
              <button class="btn btn-primary btn-sm" type="button" data-action="flow-play">${H.icon('play')} Akışı canlandır</button>
            </div>
          </div>
          ${H.table(
            ['Özellik', 'Klasik Chatbot', 'AI Agent (Yapay Zekâ Ajanı)'],
            [
              ['Çıktı türü', 'Sohbet ekranında metin / kod parçası', 'Klasörünüzde gerçek çalışan dosyalar ve uygulamalar'],
              ['Çok aşamalı işler', 'Her adımı siz kopyalayıp yapıştırırsınız', 'Önce planlar, ardından adımları sırayla yürütür'],
              ['Araç kullanımı', 'Sınırlı veya yok', 'Dosya sistemi, terminal, tarayıcı, harici araçlar'],
              ['Hata düzeltme', 'Hatayı siz kopyalayıp geri yapıştırırsınız', 'Hatayı kendisi görür, düzeltir ve tekrar test eder'],
              ['İnsan rolü', 'Soru soran ve kopyalayan kişi', 'Hedefi veren, planı ve kritik adımları onaylayan yönetici']
            ]
          )}
        `
      },
      {
        id: 'ajan-ne-yapar',
        title: 'Ajanlar yalnızca cevap vermekle neden kalmaz?',
        tocLabel: 'Yetenekleri',
        lead: 'Bir dil modeline "eller ve gözler" (araçlar) verildiğinde çalışma şekli tamamen değişir.',
        body: `
          <div class="prose">
            <p>Ajanın arkasında yine bir Büyük Dil Modeli (LLM) vardır; ancak bu kez model yalnızca metin yazmakla sınırlı değildir. Çalışma ortamı ona dört temel yetenek verir:</p>
          </div>
          <div class="grid-2">
            <div class="tile icon-tile">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>
              <h4>Dosya okuma ve oluşturma</h4>
              <p>Proje klasörünüzdeki dosyaları okur, yeni HTML/CSS/JS dosyaları oluşturur ve mevcut dosyalarda yalnızca değişmesi gereken satırları günceller.</p>
            </div>
            <div class="tile icon-tile">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/></svg>
              <h4>Terminal komutları çalıştırma</h4>
              <p>${H.term('Terminal', 'Bilgisayara fareyle tıklamak yerine yazılı komutlarla iş yaptırdığımız metin ekranıdır.')} Ajan, yerel sunucu başlatma veya otomatik test çalıştırma gibi işleri terminalden yapabilir.</p>
            </div>
            <div class="tile icon-tile">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14l2 2 5-5"/></svg>
              <h4>Tarayıcıda görüntüleme ve test etme</h4>
              <p>Geliştirdiği web uygulamasını gerçek bir tarayıcıda açar, butonlara tıklar, form doldurur, ekran görüntüsü alır ve görsel bir bozukluk varsa fark edip düzeltir.</p>
            </div>
            <div class="tile icon-tile">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h7"/><circle cx="18" cy="15" r="3"/></svg>
              <h4>Çok aşamalı görevleri yürütme</h4>
              <p>"Kişisel bütçe takipçisi yap" gibi geniş bir hedefi önce küçük görevlere böler, her birini sırayla tamamlar ve nerede kaldığını takip eder.</p>
            </div>
          </div>
        `
      },
      {
        id: 'insan-denetimi',
        title: 'İnsan denetimi ve onay mekanizması',
        tocLabel: 'İnsan Denetimi',
        lead: 'Ajanın otonom olması, her şeyi size sormadan yapması anlamına gelmez.',
        body: `
          <div class="prose">
            <p>Yeni başlayanların en sık sorduğu soru şudur: <em>"Yapay zekâ bilgisayarımdaki dosyaları değiştirebiliyorsa yanlışlıkla önemli bir şeyimi silmez mi?"</em></p>
            <p>İyi tasarlanmış ajan ortamları — Google Antigravity dâhil — <strong>insan denetimi (Human-in-the-Loop)</strong> ilkesiyle çalışır. Bu ne demektir?</p>
            <ul>
              <li><strong>Önce plan, sonra uygulama:</strong> Karmaşık bir işte ajan dosyalara dokunmadan önce ne yapacağını size bir plan olarak sunar.</li>
              <li><strong>Kısıtlı çalışma alanı:</strong> Ajan varsayılan olarak yalnızca açtığınız proje klasörü içinde çalışır; masaüstünüzdeki kişisel dosyalara kafasına göre erişemez.</li>
              <li><strong>Riskli adımlarda onay isteme:</strong> Kritik veya dışarıya etki eden bir komut çalıştırılacaksa sistem durur ve sizin onayınızı bekler.</li>
            </ul>
          </div>
          ${H.callout('good', 'Sizin yeni rolünüz', '<p>Ajanla çalışırken kod yazan kişi değil, <strong>ürün sahibi ve yönetici</strong> olursunuz. Ne istediğinizi net söylersiniz, planı onaylarsınız, çıkan sonucu test edersiniz ve beğenmediğiniz yerleri doğal dille düzelttirirsiniz.</p>')}
          ${H.sorter('m5role')}
        `
      }
    ],
    sources: [
      { t: 'Google Antigravity — Getting Started', u: 'https://antigravity.google/docs/getting-started', d: 'Ajan tabanlı geliştirme yaklaşımına giriş.' },
      { t: 'Anthropic — Building Effective Agents', u: 'https://www.anthropic.com/research/building-effective-agents', d: 'Sohbet botları, iş akışları ve ajanlar arasındaki kavramsal farklar.' },
      { t: 'Google Antigravity — Permissions & Security', u: 'https://antigravity.google/docs/permissions', d: 'İnsan onayı, izin politikaları ve güvenli çalışma sınırları.' }
    ]
  });
})(window.COURSE);
