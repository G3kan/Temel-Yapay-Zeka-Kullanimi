/* Modül 03 — Günlük Hayatta Kullanılabilecek 4 Temel Prompt Tekniği */
window.COURSE = window.COURSE || { modules: [], prompts: {}, quizzes: {}, widgets: {}, sorters: {} };

(function (C) {
  C.modules.push({
    n: 3,
    part: 1,
    short: '4 Temel Prompt Tekniği',
    title: 'Günlük Hayatta Kullanılabilecek 4 Temel Prompt Tekniği',
    tagline: 'Örnek verme, adım adım ilerleme, soru sordurma ve çıktı formatlama',
    intro: 'Beş unsurlu formülü öğrendiniz. Şimdi günlük işlerinizin neredeyse tamamını çözecek dört pratik tekniğe geçiyoruz. Her tekniği basit tanımı, kötü ve iyi örneği, kopyalanabilir şablonu ve küçük bir uygulamayla inceleyeceksiniz.',
    minutes: 20,
    goals: [
      'Örnek Verme (Few-Shot) tekniğiyle istediğiniz üslup ve formatı kolayca gösterebilmek',
      'Karmaşık görevleri adım adım (önce plan, sonra uygulama) bölerek yönetebilmek',
      'Eksik bilgileri yapay zekânın size sormasını sağlayan Soru Sordurma tekniğini kullanabilmek',
      'Aynı bilgiyi tablo, yönetici özeti, e-posta veya JSON gibi farklı formatlarda alabilmek'
    ],
    quizzes: ['m3'],
    sections: (H) => [
      {
        id: 'few-shot',
        title: 'Örnek Verme (Few-Shot Prompting)',
        tocLabel: 'Örnek Verme',
        lead: 'Bazen sayfalarca tarif etmek yerine 2 kısa örnek göstermek çok daha hızlı sonuç verir.',
        body: `
          <div class="prose">
            <p>${H.term('Örnek Verme (Few-Shot Prompting)', 'Yapay zekâya yalnızca ne yapacağını söylemek yerine, istediğiniz çıktının 2-3 kısa örneğini vererek aynı üslup ve yapıyı sürdürmesini isteme tekniğidir.')}</p>
            <p><strong>Neden kullanılır?</strong> "Samimi ama profesyonel olsun, çok kısa olmasın ama uzun da olmasın" gibi sıfatlar herkes için farklı anlama gelir. Modelin aklınızdaki tona tam olarak oturması için en kesin yol, beğendiğiniz 2-3 örneği göstermenizdir.</p>
          </div>
          ${H.compare({
            badTitle: 'Kötü kullanım',
            bad: 'Online mağazam için bambu kesme tahtasına kısa, sıcak ve modern bir ürün açıklaması yaz.',
            badWhy: '"Sıcak ve modern" belirsizdir. Model büyük ihtimalle "Evinizin vazgeçilmezi olacak bu eşsiz ürün..." gibi klişe bir reklam dili yazar.',
            goodTitle: 'İyi kullanım (Few-Shot)',
            good: 'Örnek 1 — Seramik kupa: "Sabah kahveniz artık daha keyifli. El yapımı seramik gövdesi ısıyı uzun süre korur..."\nÖrnek 2 — Keten masa örtüsü: "Sofranıza doğal bir dokunuş. Yüzde yüz keten kumaşı nefes alır..."\nŞimdi aynı üslup ve uzunlukta yaz — Ürün: Bambu kesme tahtası.',
            goodWhy: 'Model cümle uzunluğunu, başlangıç ritmini ve sade dilini örneklerden doğrudan yakalar.'
          })}
          ${H.prompt('m3-fewshot')}
          ${H.callout('tip', 'Küçük uygulama', '<p>Daha önce yazdığınız ve çok beğendiğiniz 2 e-postayı veya sosyal medya paylaşımını kopyalayın. Yukarıdaki şablondaki örneklerin yerine kendi metinlerinizi koyup yeni bir konu için taslak isteyin.</p>')}
        `
      },
      {
        id: 'adim-adim',
        title: 'Adım Adım İlerleme (Önce Plan, Sonra Uygulama)',
        tocLabel: 'Adım Adım',
        lead: 'Büyük bir işi tek mesajda istemek, bir evi temelsiz tek günde dikmeye benzer.',
        body: `
          <div class="prose">
            <p>${H.term('Adım Adım İlerleme (Step-by-Step)', 'Karmaşık bir görevi tek seferde yazdırmak yerine önce taslak/plan isteyip, onaylayıp sonra parça parça ürettirme yaklaşımıdır.')}</p>
            <p><strong>Neden kullanılır?</strong> Tek mesajda "Bana 15 slaytlık sunum hazırla" dediğinizde model yüzeyselleşir, önemli yerleri atlar ve beğenmediğinizde her şeyi baştan yazdırmanız gerekir. Önce planı görmek, rotayı en başta düzeltmenizi sağlar.</p>
          </div>
          <ol class="timeline">
            <li><span class="tl-k">Aşama 1 · Plan</span><h4>Sadece iskeleti iste</h4><p>"Önce yalnızca 6 ana başlık öner, detay yazma." — 10 saniyede okursun, eksik varsa eklersin.</p></li>
            <li><span class="tl-k">Aşama 2 · Parça parça üretim</span><h4>Her bölümü sırayla yazdır</h4><p>"Harika, şimdi sadece 1. ve 2. başlığın içeriğini yaz." — Her bölüm çok daha derin ve tutarlı olur.</p></li>
            <li><span class="tl-k">Aşama 3 · Son rötuş</span><h4>Bütünü gözden geçirt</h4><p>"Tüm bölümlerin üslubunu eşitle ve konuşmacı notlarını ekle."</p></li>
          </ol>
          ${H.compare({
            badTitle: 'Kötü kullanım',
            bad: 'Şirkette yeni başlayanlar için kapsamlı bir oryantasyon sunumu hazırla.',
            badWhy: 'Tek seferde çok büyük bir iş istendiği için yüzeysel, genel geçer ve şirketinize uymayan bir metin çıkar.',
            goodTitle: 'İyi kullanım (Adım Adım)',
            good: 'Yeni başlayanlar için 20 dakikalık oryantasyon sunumu hazırlıyoruz.\n1. Önce sadece 5-7 başlık hâlinde sunum akışını öner.\n2. Ben onaylayınca slayt içeriklerini yazacağız.\nŞimdi sadece 1. adımı yap ve onayımı bekle.',
            goodWhy: 'Kontrol sizde kalır; yanlış bir başlığı ilk dakikada değiştirirsiniz.'
          })}
          ${H.prompt('m3-steps')}
          ${H.callout('tip', 'Küçük uygulama', '<p>Yakın zamanda yapacağınız bir sunum, etkinlik veya uzun bir rapor seçin. Şablonu kopyalayıp ilk adımı çalıştırın; gelen plandan en az 1 başlığı değiştirerek 2. adıma geçin.</p>')}
        `
      },
      {
        id: 'soru-sordurma',
        title: 'Soru Sordurma Tekniği',
        tocLabel: 'Soru Sordurma',
        lead: 'Hangi bilgiyi vermeniz gerektiğini bilmiyorsanız, bırakın yapay zekâ size sorsun.',
        body: `
          <div class="prose">
            <p>${H.term('Soru Sordurma Tekniği (Clarifying Questions)', 'Yapay zekâya doğrudan cevap üretmek yerine, önce eksik bilgileri ortaya çıkarmak için size birkaç net soru sormasını söylemektir.')}</p>
            <p><strong>Neden kullanılır?</strong> Bazen biz de neyi atladığımızı fark etmeyiz. İyi bir danışman gibi, önce sizi dinleyen bir yapay zekâ çok daha isabetli öneriler üretir.</p>
          </div>
          <div class="chat" aria-label="Soru sordurma tekniği örnek diyaloğu">
            <div class="msg user"><small>Siz</small>Özgeçmişimi güncellemek istiyorum. Başlamadan önce ihtiyacın olan bilgileri öğrenmek için bana en fazla 4 soru sor ve cevaplarımı bekle.</div>
            <div class="msg ai"><small>Yapay Zekâ</small>Elbette! En iyi öneriyi verebilmem için şu 4 soruyu yanıtlar mısın?<ol><li>Hangi pozisyona veya sektöre başvurmayı hedefliyorsun?</li><li>Son işinde en gurur duyduğun 2-3 somut başarın nedir?</li><li>Özgeçmişin Türkçe mi, İngilizce mi olacak?</li><li>Vurgulamak istediğin belirli bir beceri veya sertifika var mı?</li></ol></div>
            <div class="msg user"><small>Siz</small>1) Proje koordinatörlüğü, 2) 12 kişilik ekibin teslimat süresini %20 kısalttım, 3) Türkçe, 4) Excel ve Jira.</div>
            <div class="msg ai"><small>Yapay Zekâ</small>Harika, artık her şey net! İşte doğrudan proje koordinatörlüğü ilanlarına göre güçlendirilmiş özet ve deneyim maddelerin…</div>
          </div>
          ${H.compare({
            badTitle: 'Kötü kullanım',
            bad: 'Bana güzel bir özgeçmiş örneği yaz.',
            badWhy: 'Mesleğinizi, deneyiminizi ve hedefinizi bilmeden boş bir şablon üretir.',
            goodTitle: 'İyi kullanım (Soru Sordurma)',
            good: 'Özgeçmişimi güncellemek istiyorum. Başlamadan önce benden ihtiyaç duyduğun bilgileri en fazla 5 numaralı soru hâlinde sor. Ben cevapladıktan sonra önerini hazırla.',
            goodWhy: 'Aklınıza gelmeyen kritik detayları (somut başarılar, hedef rol vb.) sizin yerinize sorarak tamamlar.'
          })}
          ${H.prompt('m3-questions')}
          ${H.callout('tip', 'Küçük uygulama', '<p>Yakın zamanda planladığınız bir tatil, satın alacağınız bir bilgisayar veya katılacağınız bir kurs için şu cümleyi deneyin: <em>"[KONU] konusunda karar vermem gerekiyor. Öneri yapmadan önce bütçem ve ihtiyaçlarım hakkında bana en fazla 5 soru sor."</em></p>')}
        `
      },
      {
        id: 'cikti-formatlama',
        title: 'Çıktı Formatlama',
        tocLabel: 'Çıktı Formatlama',
        lead: 'Aynı bilgi, doğru formatta verildiğinde 5 kat daha hızlı okunur ve doğrudan kullanılır.',
        body: `
          <div class="prose">
            <p>${H.term('Çıktı Formatlama (Output Formatting)', 'Yapay zekâdan cevabı uzun paragraflar yerine doğrudan işinize yarayan bir yapıda — tablo, madde listesi, yönetici özeti, e-posta veya JSON — istemektir.')}</p>
            <p><strong>Neden kullanılır?</strong> Bir çıktıyı alıp sonra 15 dakika boyunca tabloya çevirmeye veya kısaltmaya uğraşmak yerine, en baştan hazır biçimde alırsınız. Aşağıdaki sekmelere tıklayarak aynı bilgi türünün 5 farklı formatta nasıl istendiğini inceleyin:</p>
          </div>
          ${H.tabs('m3-fmt', [
            {
              label: 'Tablo',
              html: `<p class="muted">Birden fazla seçeneği aynı ölçütlerle karşılaştırmak için birebirdir.</p>${H.prompt('m3-format-table', { meta: false })}`
            },
            {
              label: 'Madde Madde',
              html: `<p class="muted">Uzun metinleri taranabilir hâle getirir. Her maddenin uzunluğuna sınır koymak (ör. "en fazla 15 kelime") sonucu çok temizler.</p>
              ${H.compare({
                badTitle: 'Belirsiz',
                bad: 'Toplantıda konuşulanları özetle.',
                goodTitle: 'Net madde formatı',
                good: 'Toplantıda konuşulanları en fazla 6 madde hâlinde özetle. Her madde kalın bir anahtar kelimeyle başlasın ve 1 cümleyi geçmesin.'
              })}`
            },
            {
              label: 'Yönetici Özeti',
              html: `<p class="muted">Vakti kısıtlı bir karar vericinin 30 saniyede ana resmi görmesi için kullanılır.</p>${H.prompt('m3-format-exec', { meta: false })}`
            },
            {
              label: 'E-posta Taslağı',
              html: `<p class="muted">Konu satırı, hitap, gövde ve kapanışı hazır olduğu için doğrudan kopyalayıp gönderebilirsiniz.</p>${H.prompt('m3-format-email', { meta: false })}`
            },
            {
              label: 'JSON (Yapılandırılmış)',
              html: `<p class="muted"><strong>JSON nedir?</strong> Verileri "alan adı: değer" çiftleri hâlinde saklayan standart bir metin biçimidir. Kod bilmeseniz bile formlardan, faturalardan veya ilanlardan düzenli veri ayıklarken çok işe yarar.</p>${H.prompt('m3-format-json', { meta: false })}`
            }
          ])}
          ${H.callout('tip', 'Küçük uygulama', '<p>Herhangi bir haber metnini veya iş ilanını kopyalayın; aynı metni önce "Yönetici özeti", ardından "JSON" promptuyla isteyip iki çıktıyı yan yana inceleyin.</p>')}
        `
      }
    ],
    sources: [
      { t: 'Anthropic — Use Examples (Multishot Prompting)', u: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/multishot-prompting', d: 'Örnek vererek modelin üslup ve yapısını yönlendirme.' },
      { t: 'OpenAI — Split Complex Tasks into Simpler Subtasks', u: 'https://platform.openai.com/docs/guides/prompt-engineering', d: 'Karmaşık görevleri adımlara bölme ve çıktı formatlama.' },
      { t: 'Google AI — Add Few-Shot Examples & Structured Output', u: 'https://ai.google.dev/gemini-api/docs/prompting-strategies', d: 'Örneklerle öğretme ve yapılandırılmış çıktı stratejileri.' }
    ]
  });
})(window.COURSE);
