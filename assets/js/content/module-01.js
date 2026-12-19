/* Modül 01 — Yapay Zekâ Nasıl Çalışır? */
window.COURSE = window.COURSE || { modules: [], prompts: {}, quizzes: {}, widgets: {}, sorters: {} };

(function (C) {
  C.widgets.predict = {
    start: 'Yarın sabah toplantıya yetişmek için',
    steps: [
      { cands: [['erken', 58], ['saat', 22], ['hızlıca', 12], ['taksiyle', 8]] },
      { cands: [['kalkmam', 64], ['çıkmam', 21], ['uyumam', 9], ['hazırlanmam', 6]] },
      { cands: [['gerekiyor.', 72], ['lazım.', 18], ['şart.', 7], ['istiyorum.', 3]] }
    ],
    done: 'Cümle tamamlandı. Model, "toplantının önemini" gerçekten anlamadığı hâlde milyarlarca cümleden öğrendiği kalıplara göre en olası kelimeleri seçerek anlamlı bir cümle kurdu.'
  };

  C.sorters.m1verify = {
    title: 'Alıştırma: Doğrudan kullan mı, mutlaka doğrula mı?',
    cats: [
      { key: 'ok', label: 'Taslak olarak kullan' },
      { key: 'check', label: 'Mutlaka doğrula' }
    ],
    items: [
      {
        t: 'Arkadaşının yeni işini tebrik etmek için samimi bir mesaj taslağı.',
        a: 'ok',
        why: 'Düşük riskli, yaratıcı bir metin işi. Gözden geçirip kendi üslubuna uydurman yeterli.'
      },
      {
        t: 'Baş ağrısı için iki farklı ilacı aynı anda içmenin güvenli olup olmadığı.',
        a: 'check',
        why: 'Sağlık bilgileri yüksek risklidir. Yapay zekâ tıbbi tavsiye yerine geçmez; mutlaka doktor veya eczacıya danış.'
      },
      {
        t: 'Kira artış oranı için bu yıl geçerli yasal üst sınır.',
        a: 'check',
        why: 'Hukuki ve güncel bilgiler sık değişir. Model eski mevzuatı hatırlayabilir; resmî kaynaklardan kontrol et.'
      },
      {
        t: 'Hafta sonu evdeki malzemelerle yapılabilecek 3 pratik yemek fikri.',
        a: 'ok',
        why: 'Fikir üretme yapay zekânın en güçlü olduğu alandır. Alerji gibi özel durumların yoksa doğrudan esinlenebilirsin.'
      },
      {
        t: 'Üniversite ödevinde kullanacağın akademik makale alıntıları ve yayın yılları.',
        a: 'check',
        why: 'Modeller var olmayan makale başlıkları veya yanlış yayın yılları uydurabilir (halüsinasyon). Her kaynağı bizzat açıp kontrol et.'
      }
    ]
  };

  C.modules.push({
    n: 1,
    part: 1,
    short: 'Yapay Zekâ Nasıl Çalışır?',
    title: 'Yapay Zekâ Nasıl Çalışır?',
    tagline: 'LLM mantığı, halüsinasyon ve doğrulama alışkanlığı',
    intro: 'Her gün açıp soru sorduğumuz ChatGPT, Google Gemini ve Claude aslında arka planda ne yapıyor? Bu modülde teknik terimlere boğulmadan sohbet botlarının temel çalışma mantığını, neden bazen kendinden emin bir şekilde yanlış bilgi verdiklerini ve onlardan nasıl güvenle yararlanacağımızı öğreniyoruz.',
    minutes: 15,
    goals: [
      'Yapay zekâ ve Büyük Dil Modeli (LLM) kavramlarını günlük dille açıklayabilmek',
      'Sohbet botlarının bir soruya nasıl kelime kelime cevap ürettiğini kavramak',
      'Halüsinasyonun ne olduğunu ve neden ortaya çıktığını anlamak',
      'Yapay zekâ ile arama motoru arasındaki farkı ayırt edebilmek',
      'Hangi bilgileri mutlaka başka kaynaklardan doğrulamanız gerektiğini bilmek',
      'Aynı soruyu farklı şekillerde sorarak cevabın kalitesini gözlemlemek'
    ],
    quizzes: ['m1'],
    sections: (H) => [
      {
        id: 'llm-nedir',
        title: 'Yapay zekâ ve Büyük Dil Modeli (LLM) nedir?',
        lead: 'İsmi teknik görünse de arkasındaki fikir şaşırtıcı derecede basittir.',
        body: `
          <div class="prose">
            <p>Günlük hayatta "yapay zekâ" dediğimizde aklımıza genellikle bir ekrana yazı yazıp karşılığında akıcı cevaplar aldığımız araçlar geliyor. Bu araçların arkasındaki teknolojiye ${H.term('Büyük Dil Modeli (LLM — Large Language Model)', 'İnternetteki kitaplar, makaleler, web sayfaları ve konuşmalar gibi devasa miktarda metni inceleyerek dilin kalıplarını öğrenmiş yapay zekâ sistemidir.')}</p>
            <p>ChatGPT (OpenAI), Gemini (Google) ve Claude (Anthropic) bugün en yaygın kullanılan sohbet botlarıdır. Farklı şirketler tarafından geliştirilseler de temel çalışma mantıkları aynıdır: hepsi birer Büyük Dil Modeli kullanır. Metin özetleme, e-posta taslağı yazma, dil çevirisi, fikir üretme, karmaşık konuları sadeleştirme ve hatta kod yazma gibi dil tabanlı işlerde çok yeteneklidirler.</p>
          </div>
          ${H.analogy(
            'Yapay zekâyı, dünyanın en büyük kütüphanesindeki milyonlarca kitabı okumuş, çok hızlı konuşan ama zaman zaman emin olmadığı konularda bile "bilmiyorum" demek yerine kulağa mantıklı gelen bir cevap uydurabilen bir asistan gibi düşünün.',
            'Bu benzetmeyi eğitim boyunca aklınızda tutun: asistanınız çok çalışkan ve yeteneklidir, ama son kontrol her zaman sizdedir.'
          )}
          <div class="grid-3">
            <div class="tile tile--line">
              <span class="k">ChatGPT · OpenAI</span>
              <h4>Genel amaçlı sohbet ve üretim</h4>
              <p>Metin yazma, özetleme, dosya inceleme, görsel üretme ve sesli sohbet gibi günlük işlerde yaygın kullanılır.</p>
            </div>
            <div class="tile tile--line c2">
              <span class="k">Gemini · Google</span>
              <h4>Google ekosistemiyle uyumlu</h4>
              <p>Uzun dokümanları inceleme, araştırma, görsel/video anlama ve Google araçlarıyla (Docs, Gmail vb.) çalışma gücüyle öne çıkar.</p>
            </div>
            <div class="tile tile--line c3">
              <span class="k">Claude · Anthropic</span>
              <h4>Doğal üslup ve uzun metinler</h4>
              <p>Akıcı yazım dili, uzun belgeleri dikkatle analiz etme ve adım adım düşünme gerektiren işlerde sık tercih edilir.</p>
            </div>
          </div>
          ${H.callout('tip', 'Hangisini kullanmalıyım?', '<p>Başlangıç seviyesinde araçlar arasındaki farktan çok <strong>sizin nasıl soru sorduğunuz</strong> sonucu belirler. Bu eğitimde öğreneceğiniz tüm teknikler ChatGPT, Gemini ve Claude\'un hepsinde aynı şekilde çalışır.</p>')}
        `
      },
      {
        id: 'nasil-cevap-uretir',
        title: 'Sohbet botları sorularımıza nasıl cevap üretir?',
        lead: 'Cevabı bir veritabanından kopyalayıp getirmez; kelime kelime yeniden yazar.',
        body: `
          <div class="prose">
            <p>Bir sohbet botuna soru sorduğunuzda ekranda kelimelerin tek tek belirdiğini fark etmişsinizdir. Bu sadece görsel bir efekt değildir; model gerçekten de <strong>bir sonraki en olası kelimeyi (veya kelime parçasını) tahmin ederek</strong> cevabı adım adım oluşturur.</p>
            <p>Eğitimi sırasında milyarlarca metin örneği gördüğü için "Yarın sabah toplantıya yetişmek için..." cümlesinden sonra "erken" kelimesinin gelme olasılığının çok yüksek olduğunu, "karpuz" kelimesinin ise neredeyse sıfır olduğunu öğrenmiştir. İşte bu tahmin sürecini saniyede onlarca kez tekrarlayarak tutarlı paragraflar kurar.</p>
          </div>
          <div class="predict" data-widget="predict"></div>
          <div class="prose">
            <p>Bu mekanizma iki önemli sonuç doğurur:</p>
            <ul>
              <li><strong>Aynı soruya her seferinde birebir aynı cevabı vermez:</strong> Çünkü olasılıklar arasında küçük seçimler yapar.</li>
              <li><strong>"Anlamak" yerine "kalıp eşleştirmek" üzerine kuruludur:</strong> Çok akıcı bir Türkçe ile yazması, söylediği her şeyin gerçek olduğu anlamına gelmez.</li>
            </ul>
          </div>
        `
      },
      {
        id: 'halusinasyon',
        title: 'Yapay zekâ neden bazen yanlış bilgi verir? (Halüsinasyon)',
        lead: 'Akıcı ve kendinden emin bir üslup, doğruluğun garantisi değildir.',
        body: `
          <div class="prose">
            <p>${H.term('Halüsinasyon (Hallucination)', 'Bir yapay zekâ modelinin gerçekte var olmayan bir bilgiyi, tarihi, kaynağı veya olayı, sanki kesin bir gerçekmiş gibi son derece ikna edici bir dille üretmesidir.')}</p>
            <p>Peki neden olur? Üç temel sebebi vardır:</p>
          </div>
          <ol class="steps-list">
            <li><div><h4>"Bilmiyorum" demek yerine tamamlamaya eğilimlidir</h4><p>Modelin temel görevi mantıklı görünen bir sonraki kelimeyi üretmektir. Elinde kesin bilgi yoksa bile cümleyi boş bırakmak yerine en "makul" görünen detayı uydurabilir.</p></div></li>
            <li><div><h4>Bilgi kesim tarihi vardır</h4><p>Her model belirli bir tarihe kadar olan verilerle eğitilir. İnternet araması açık değilse, o tarihten sonraki güncel gelişmeleri, yeni yasaları veya son fiyatları bilemez.</p></div></li>
            <li><div><h4>Belirsiz sorular yanlış yönlendirir</h4><p>Sorunuzda yanlış bir varsayım varsa (örneğin "2024\'te Nobel kazanan Türk fizikçi kimdi?") model bazen varsayımınızı düzeltmek yerine ona uyan bir cevap uydurabilir.</p></div></li>
          </ol>
          ${H.callout('warn', 'Önemli gerçek', '<p>Yapay zekâ bilerek yalan söylemez; çünkü neyin "doğru" neyin "yanlış" olduğuna dair insan gibi bir bilinci yoktur. Yalnızca dilde kulağa en uyumlu gelen kelimeleri art arda dizmektedir.</p>')}
        `
      },
      {
        id: 'arama-motoru-farki',
        title: 'Arama motoru ile yapay zekâ arasındaki fark',
        lead: 'Her soruyu Google\'a yazmadığımız gibi, her soruyu da sohbet botuna sormamalıyız.',
        body: `
          <div class="prose">
            <p>Birçok kullanıcı sohbet botunu klasik bir arama motorunun (ör. Google Arama) yerine koyar. Oysa ikisi çok farklı işler için tasarlanmıştır:</p>
          </div>
          ${H.table(
            ['Özellik', 'Klasik Arama Motoru', 'Yapay Zekâ Sohbet Botu (LLM)'],
            [
              ['Ne yapar?', 'İnternetteki mevcut sayfaları bulur ve kaynak bağlantılarıyla listeler.', 'Öğrendiği kalıplarla size özel yeni bir metin/cevap üretir.'],
              ['Kaynak şeffaflığı', 'Bilginin hangi siteden geldiğini doğrudan görürsünüz.', 'Web arama özelliği açık değilse kaynak vermez; verse bile kontrol edilmelidir.'],
              ['En güçlü olduğu yer', 'Güncel haberler, uçuş saatleri, resmî mevzuat, mağaza fiyatları, kesin adresler.', 'Özetleme, taslak yazma, fikir üretme, karmaşık konuyu sadeleştirme, çeviri.'],
              ['Risk', 'Doğru siteyi seçmek size kalır.', 'Kulağa çok mantıklı gelen ama yanlış bilgi (halüsinasyon) üretebilir.']
            ]
          )}
          <div class="prose">
            <p>Günümüzde ChatGPT, Gemini ve Claude\'un internet araması yapabilen sürümleri de vardır. Bu özellik güncelliği artırır; ancak modelin internetten okuduğu bir sayfayı yanlış özetleme ihtimali hâlâ vardır. Bu yüzden kritik konularda verilen kaynak bağlantısına tıklayıp asıl metni görmek en güvenli yoldur.</p>
          </div>
        `
      },
      {
        id: 'dogrulama',
        title: 'Cevapları nasıl doğrularız? Hangi bilgileri mutlaka kontrol etmeliyiz?',
        lead: 'Basit bir kontrol alışkanlığı, yapay zekâyı riskli olmaktan çıkarıp süper güce dönüştürür.',
        body: `
          <div class="prose">
            <p>Her cevabı tek tek araştırmak zorunda değilsiniz; önemli olan <strong>hata maliyetinin yüksek olduğu</strong> konuları tanımaktır. Aşağıdaki 6 alanda yapay zekâdan aldığınız bilgiyi mutlaka güvenilir bir dış kaynaktan doğrulayın:</p>
          </div>
          <div class="grid-3">
            <div class="tile tile--warn"><span class="k">Yüksek risk</span><h4>Sağlık ve tıbbi bilgi</h4><p>İlaç etkileşimleri, dozaj, teşhis ve tedavi. Her zaman doktor veya eczacıya danışın.</p></div>
            <div class="tile tile--warn"><span class="k">Yüksek risk</span><h4>Hukuk ve mevzuat</h4><p>Kanun maddeleri, iş hukuku, kira ve sözleşme hakları. Resmî Gazete veya avukat kaynağı esastır.</p></div>
            <div class="tile tile--warn"><span class="k">Yüksek risk</span><h4>Finans ve vergi</h4><p>Vergi oranları, yatırım kararları, kredi hesaplamaları ve resmî kurum tarifeleri.</p></div>
            <div class="tile"><span class="k">Kontrol et</span><h4>Rakamlar ve istatistikler</h4><p>Yüzdeler, nüfus verileri, araştırma sonuçları ve tarihler kolayca karışabilir.</p></div>
            <div class="tile"><span class="k">Kontrol et</span><h4>Kaynak ve alıntılar</h4><p>Akademik makale adları, kitap alıntıları ve web bağlantıları uydurulmuş olabilir.</p></div>
            <div class="tile"><span class="k">Kontrol et</span><h4>Güncel olaylar</h4><p>Son dakika gelişmeleri, güncel fiyatlar, açık/kapalı saatler ve yeni kurallar.</p></div>
          </div>
          <div class="prose sub">
            <h3><span class="k">3 ADIM</span>Pratik doğrulama yöntemi</h3>
            <ol>
              <li><strong>Önce modele kendi cevabını sorgulatın:</strong> Aşağıdaki doğrulama promptuyla emin olmadığı yerleri ayıklamasını isteyin.</li>
              <li><strong>İddiayı asıl kaynaktan kontrol edin:</strong> Rakam, tarih veya kanun maddesini resmî kurum sitesinde (ör. bakanlık, TÜİK, üniversite) arayın.</li>
              <li><strong>Çapraz kontrol yapın:</strong> Kritik bir konuda tek bir cevaba güvenmek yerine ikinci bir güvenilir kaynakla karşılaştırın.</li>
            </ol>
          </div>
          ${H.prompt('m1-verify')}
          ${H.sorter('m1verify')}
        `
      },
      {
        id: 'uygulama',
        title: 'Uygulama: Aynı soruyu 3 farklı şekilde sor',
        lead: 'Okumak yetmez — kendi sohbet botunuzda 2 dakikalık küçük bir deney yapın.',
        body: `
          <div class="prose">
            <p>Şimdi ChatGPT, Gemini veya Claude\'u yeni bir sekmede açın. Aşağıdaki üç promptu <strong>ayrı sohbetlerde</strong> tek tek yapıştırıp gelen cevapları karşılaştırın. Üçü de aynı soru, ama verdiğiniz detay miktarı farklı.</p>
          </div>
          ${H.prompt('m1-ask-1')}
          ${H.prompt('m1-ask-2')}
          ${H.prompt('m1-ask-3')}
          ${H.callout('good', 'Ne fark ettiniz?', '<p>İlk cevap büyük ihtimalle herkesin bildiği genel tavsiyeler ("Pomodoro yap, telefonunu sessize al") verdi. İkinci cevap iş ortamınıza uyum sağladı. Üçüncü cevap ise doğrudan yarın sabah masanıza koyabileceğiniz somut bir plan sundu. <strong>Model değişmedi — sadece siz nasıl sorduğunuzu değiştirdiniz.</strong> Modül 2\'de bunun sistemli formülünü öğreneceğiz.</p>')}
        `
      }
    ],
    sources: [
      { t: 'OpenAI — Prompt Engineering Guide', u: 'https://platform.openai.com/docs/guides/prompt-engineering', d: 'Dil modellerinin çalışma mantığı ve daha doğru sonuç alma stratejileri.' },
      { t: 'Google AI — Prompt Design Strategies', u: 'https://ai.google.dev/gemini-api/docs/prompting-strategies', d: 'Gemini modelleri için etkili istem yazma temelleri.' },
      { t: 'Anthropic — Reduce Hallucinations', u: 'https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations', d: 'Halüsinasyon nedir ve nasıl azaltılır?' },
      { t: 'Google Gemini Yardım — Yanıtları Doğrulama', u: 'https://support.google.com/gemini/', d: 'Yapay zekâ yanıtlarını kontrol etme ve sınırlamalar.' }
    ]
  });
})(window.COURSE);
