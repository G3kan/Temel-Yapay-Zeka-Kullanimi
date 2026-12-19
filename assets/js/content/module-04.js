/* Modül 04 — Gerçek Hayat Senaryoları ve Hazır Prompt Kütüphanesi */
window.COURSE = window.COURSE || { modules: [], prompts: {}, quizzes: {}, widgets: {}, sorters: {} };

(function (C) {
  const SCENARIOS = [
    { id: 's-summary', no: '01', cat: 'İş', title: 'Uzun bir PDF veya dokümanı özetleme' },
    { id: 's-simplify', no: '02', cat: 'Öğrenme', title: 'Karmaşık bir metni sadeleştirme' },
    { id: 's-email', no: '03', cat: 'İş', title: 'Resmî veya zor bir e-postayı profesyonelleştirme' },
    { id: 's-english', no: '04', cat: 'Öğrenme', title: 'İngilizce dil pratiği yapma' },
    { id: 's-learn', no: '05', cat: 'Öğrenme', title: 'Yeni bir konuyu sıfırdan öğrenme' },
    { id: 's-plan', no: '06', cat: 'Kişisel', title: 'Haftalık çalışma planı hazırlama' },
    { id: 's-ideas', no: '07', cat: 'Kişisel', title: 'Fikir üretme ve alternatifleri karşılaştırma' },
    { id: 's-meeting', no: '08', cat: 'İş', title: 'Toplantı notlarından görev listesi oluşturma' }
  ];

  C.modules.push({
    n: 4,
    part: 1,
    short: 'Hazır Prompt Kütüphanesi',
    title: 'Gerçek Hayat Senaryoları ve Hazır Prompt Kütüphanesi',
    tagline: '8 günlük senaryo ve tek tıkla kopyalanabilir Prompt Lab',
    intro: 'Öğrendiğiniz formülü ve teknikleri hemen günlük hayatınıza taşıyın. Bu modülde ofiste, okulda ve günlük işlerde en sık ihtiyaç duyulan 8 senaryo için test edilmiş, tek tıkla kopyalanabilir promptlar ve beklenen çıktı örnekleri bulacaksınız.',
    minutes: 20,
    goals: [
      'Sekiz yaygın günlük senaryoda etkili prompt yapısını doğrudan uygulayabilmek',
      'Şablonlardaki köşeli parantezli yer tutucuları kendi durumuna göre uyarlayabilmek',
      'Prompt Lab üzerinden kategori ve arama filtresiyle doğru prompta saniyeler içinde ulaşabilmek'
    ],
    quizzes: ['m4'],
    sections: (H) => [
      {
        id: 'nasil-kullanilir',
        title: 'Bu kütüphaneyi nasıl kullanacaksınız?',
        tocLabel: 'Kullanım',
        lead: 'Üç basit adım: kopyala, sarı alanları doldur, sonucu gözden geçir.',
        body: `
          <div class="grid-3">
            <div class="tile tile--line"><span class="k">01 · KOPYALA</span><h4>Tek tıkla panoya al</h4><p>Her kartın sağ üstündeki <strong>Kopyala</strong> butonuna basın. Metin doğrudan sohbet botuna yapıştırmaya hazır hâlde kopyalanır.</p></div>
            <div class="tile tile--line c2"><span class="k">02 · DOLDUR</span><h4>[KÖŞELİ PARANTEZLERİ] değiştir</h4><p>Sarı renkle vurgulanan alanlar sizin kendi bilginizi gireceğiniz yerlerdir. Parantezleri silip kendi metninizi yazın.</p></div>
            <div class="tile tile--line c3"><span class="k">03 · GELİŞTİR</span><h4>İlk cevabı son cevap sayma</h4><p>Çıkan sonucu beğenmezseniz "daha kısa yap", "3. maddeyi aç" gibi ek mesajlarla aynı sohbette iyileştirin.</p></div>
          </div>
          ${H.callout('warn', 'Gizlilik hatırlatması', '<p>Gerçek iş dokümanlarını veya toplantı notlarını yapıştırırken müşteri adları, T.C. kimlik numaraları, parolalar ve gizli ticari verileri çıkarın; yerlerine <code>[MÜŞTERİ A]</code> gibi takma adlar yazın.</p>')}
        `
      },
      {
        id: 'senaryolar',
        title: '8 gerçek hayat senaryosu',
        tocLabel: '8 Senaryo',
        lead: 'Her senaryoda kullanım amacı, nasıl çalıştığı, kopyalanabilir prompt, beklenen çıktı ve ipucu yer alır.',
        body: SCENARIOS.map((sc) => {
          const p = C.prompts[sc.id];
          return `<article class="scenario" id="${sc.id}">
            <div class="scenario-side">
              <div class="n">${sc.no}</div>
              <span class="cat">${sc.cat}</span>
              <h3>${sc.title}</h3>
            </div>
            <div class="scenario-main">
              <p class="how"><strong>Nasıl çalışır?</strong> ${p.how}</p>
              ${H.prompt(sc.id, { showHow: false })}
            </div>
          </article>`;
        }).join('')
      },
      {
        id: 'prompt-lab',
        title: 'Prompt Lab — Hızlı filtrele ve ara',
        tocLabel: 'Prompt Lab',
        lead: 'Sekiz senaryoyu kategoriye veya anahtar kelimeye göre süzün. Eğitimdeki tüm promptlara üst menüdeki "Prompt Lab" bağlantısından her zaman ulaşabilirsiniz.',
        body: H.lab({ ids: SCENARIOS.map((s) => s.id) })
      }
    ],
    sources: [
      { t: 'Anthropic — Prompt Library', u: 'https://docs.anthropic.com/en/prompt-library/library', d: 'Gerçek hayat görevleri için resmî örnek istem arşivi.' },
      { t: 'Google Workspace — Gemini Prompting Guide', u: 'https://workspace.google.com/resources/ai/', d: 'Ofis, e-posta ve doküman özetleme senaryoları.' },
      { t: 'OpenAI — Prompt Examples', u: 'https://platform.openai.com/docs/examples', d: 'Farklı görev türleri için örnek istem kalıpları.' }
    ]
  });
})(window.COURSE);
