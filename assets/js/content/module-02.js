/* Modül 02 — İyi Prompt Yazmanın Altın Kuralı */
window.COURSE = window.COURSE || { modules: [], prompts: {}, quizzes: {}, widgets: {}, sorters: {} };

(function (C) {
  C.widgets.builder = {
    base: 'Bana bir rapor hazırla.',
    elements: [
      {
        key: 'role',
        label: '1. Rol ekle',
        en: 'Role',
        line: 'Sen deneyimli bir satış analisti ve iş raporu yazarısın.'
      },
      {
        key: 'context',
        label: '2. Bağlam ekle',
        en: 'Context',
        line: 'Bir kırtasiye zincirinde bölge müdürüyüm. İlk çeyrekte İstanbul %12 büyüdü, Ankara %3 geriledi, online satışlar %25 arttı. Raporu vakti kısıtlı genel müdürümüz okuyacak.'
      },
      {
        key: 'task',
        label: '3. Görevi netleştir',
        en: 'Task',
        line: 'Bu verilerle ilk çeyrek satış performansını değerlendir. Ankara\'daki gerileme için 3 olası neden ve her biri için 1 somut aksiyon öner.'
      },
      {
        key: 'constraint',
        label: '4. Kısıt koy',
        en: 'Constraints',
        line: 'Tek sayfayı geçme. Elimde olmayan rakam uydurma; tahminleri "tahmin" diye işaretle. Teknik pazarlama jargonu kullanma.'
      },
      {
        key: 'format',
        label: '5. Çıktı formatı belirle',
        en: 'Output Format',
        line: 'Şu başlıkları kullan: Yönetici Özeti (3 madde), Bölge Karşılaştırması (tablo), Ankara İçin Hipotezler ve Aksiyonlar, Sonraki Adımlar.'
      }
    ],
    results: [
      'Model ne raporu istediğinizi bilemez. Ya "Hangi konuda rapor hazırlamamı istersiniz?" diye sorar ya da rastgele, boş bir genel şablon üretir.',
      'Rol belli olduğu için üslup daha profesyonel olur; ancak elinde hiçbir veri ve konu olmadığı için hâlâ genel geçer bir taslak üretir.',
      'Artık sizin gerçek verilerinizi ve kimin okuyacağını biliyor! Çıktı gerçekten işinizle ilgili hâle gelir, ama uzunluğu ve odağı hâlâ dağınık olabilir.',
      'Çok iyi: verilerinizle doğrudan Ankara sorununa odaklanan aksiyon önerileri üretir. Yine de fazla uzun yazabilir veya fazladan rakam tahmin edebilir.',
      'Neredeyse kusursuz: kısa, dürüst (uydurma yok), anlaşılır ve doğrudan amaca yönelik. Tek eksik, metnin gözle taranmasını kolaylaştıran yapı.',
      'Mükemmel! Doğrudan genel müdüre gönderilebilecek netlikte: 3 maddelik özet, temiz bir bölge tablosu, uydurma rakam içermeyen 3 hipotez ve somut aksiyonlar.'
    ]
  };

  C.modules.push({
    n: 2,
    part: 1,
    short: 'İyi Prompt Yazma',
    title: 'İyi Prompt Yazmanın Altın Kuralı',
    tagline: 'Rol, bağlam, görev, kısıt ve çıktı formatı',
    intro: 'Yapay zekâdan kötü bir cevap aldığınızda sorun çoğu zaman yapay zekâda değil, verdiğimiz talimatın belirsiz olmasındadır. Bu modülde, herhangi bir konuda ilk denemede çok daha kaliteli sonuç almanızı sağlayan 5 unsurlu prompt formülünü öğrenecek ve canlı karşılaştırmayla farkı göreceksiniz.',
    minutes: 15,
    goals: [
      'Prompt (istem) kavramının ne anlama geldiğini net olarak kavramak',
      'Etkili bir promptun 5 temel unsurunu (Rol, Bağlam, Görev, Kısıt, Format) ayrı ayrı tanımak',
      'Zayıf bir promptu adım adım güçlü bir prompta dönüştürebilmek',
      'Kendi günlük işiniz için 5 unsurlu bir prompt yazıp kopyalayabilmek'
    ],
    quizzes: ['m2'],
    sections: (H) => [
      {
        id: 'prompt-nedir',
        title: 'Prompt nedir ve neden bu kadar önemlidir?',
        lead: 'İyi bir talimat, yeni işe başlayan zeki bir çalışma arkadaşına iş devretmeye benzer.',
        body: `
          <div class="prose">
            <p>${H.term('Prompt (İstem)', 'Yapay zekâ sohbet botuna ne yapmasını istediğinizi anlattığınız metin, soru veya talimattır.')}</p>
            <p>Ofiste yeni işe başlayan çok yetenekli bir çalışma arkadaşınıza yalnızca <em>"Bana bir rapor hazırla"</em> deseniz ne olur? Muhtemelen size dönüp "Hangi konuda? Kime sunacağız? Kaç sayfa olsun? Elimizdeki veriler nerede?" diye sorar. Yapay zekâ ise çoğu zaman sormak yerine <strong>kendi kafasından varsayımlar yapar</strong> ve ortaya sizin işinize yaramayan, sıradan bir metin çıkar.</p>
            <p>İyi prompt yazmak için karmaşık "sihirli kelimeler" ezberlemenize gerek yoktur. Tek yapmanız gereken, karşınızdaki asistana işini düzgün yapabilmesi için gereken <strong>beş temel bilgiyi</strong> vermektir.</p>
          </div>
        `
      },
      {
        id: 'bes-unsur',
        title: 'Etkili promptun 5 unsuru',
        lead: 'Her bir unsur farklı bir belirsizliği ortadan kaldırır. Aşağıdaki renk kodlarını sonraki modüllerde de kullanacağız.',
        body: `
          <div class="grid-2">
            <div class="tile" style="border-top:3px solid var(--c-role)">
              <span class="k" style="color:var(--c-role)">01 · ROL (ROLE)</span>
              <h4>Hangi uzman gibi davranmalı?</h4>
              <p>Yapay zekâya bir şapka giydirdiğinizde seçtiği kelimeler, bakış açısı ve derinlik değişir. Bir metni "ilkokul öğretmeni" gibi anlatmakla "finans direktörü" gibi anlatmak bambaşkadır.</p>
              <p class="small muted mt-2"><strong>Örnek:</strong> "Sen deneyimli bir insan kaynakları uzmanısın."</p>
            </div>
            <div class="tile" style="border-top:3px solid var(--c-context)">
              <span class="k" style="color:var(--c-context)">02 · BAĞLAM (CONTEXT)</span>
              <h4>Hangi arka plan bilgisini bilmeli?</h4>
              <p>Sizin kim olduğunuz, hedef kitleniz, elinizdeki veriler ve durumunuz. Bağlam ne kadar netse, cevap da o kadar size özel olur.</p>
              <p class="small muted mt-2"><strong>Örnek:</strong> "5 yıldır muhasebede çalışıyorum, ilk kez yönetici pozisyonuna başvuracağım."</p>
            </div>
            <div class="tile" style="border-top:3px solid var(--c-task)">
              <span class="k" style="color:var(--c-task)">03 · GÖREV (TASK)</span>
              <h4>Tam olarak ne yapmasını istiyorsunuz?</h4>
              <p>Net bir fiille ne üretileceğini söyleyin: özetle, karşılaştır, taslak yaz, eleştir, listele. Muğlak "yardım et" yerine somut bir eylem seçin.</p>
              <p class="small muted mt-2"><strong>Örnek:</strong> "Özgeçmişimdeki en zayıf 3 noktayı bul ve her biri için daha güçlü bir cümle öner."</p>
            </div>
            <div class="tile" style="border-top:3px solid var(--c-constraint)">
              <span class="k" style="color:var(--c-constraint)">04 · KISITLAR (CONSTRAINTS)</span>
              <h4>Neler yapılmamalı? Sınırlar neler?</h4>
              <p>Çoğu kişinin unuttuğu ama sonucu en çok keskinleştiren adımdır. Uzunluk sınırı, yasaklı jargonlar veya "bilmediğini uydurma" kuralı buraya yazılır.</p>
              <p class="small muted mt-2"><strong>Örnek:</strong> "200 kelimeyi geçme, klişe ifadeler kullanma, elimde olmayan deneyim ekleme."</p>
            </div>
          </div>
          <div class="tile" style="border-top:3px solid var(--c-format)">
            <span class="k" style="color:var(--c-format)">05 · ÇIKTI FORMATI (OUTPUT FORMAT)</span>
            <h4>Sonuç nasıl sunulmalı?</h4>
            <p>Uzun bir duvar metni yerine okuması kolay bir yapı isteyin: tablo, numaralı liste, e-posta taslağı, yönetici özeti veya belirli başlıklar. Çıktıyı nerede kullanacaksanız (Word, e-posta, sunum) ona uygun format isteyin.</p>
            <p class="small muted mt-2"><strong>Örnek:</strong> "Önce 3 maddelik özet, ardından Mevcut Hâli | Önerilen Hâli | Neden? sütunlarıyla bir tablo ver."</p>
          </div>
          ${H.callout('tip', 'Her seferinde 5 unsurun hepsi şart mı?', '<p>Hayır! Çok basit bir soruda (ör. "Bu cümledeki yazım hatasını düzelt") sadece Görev yeterlidir. Ama işiniz önemliyse, sonucu birine sunacaksanız veya ilk deneme tatmin etmediyse bu 5 unsurdan hangisinin eksik olduğuna bakın.</p>')}
        `
      },
      {
        id: 'canli-karsilastirma',
        title: 'Canlı karşılaştırma: Zayıf prompt → Güçlü prompt',
        lead: 'Sol taraftan unsurları tek tek açın; promptun ve muhtemel sonucun nasıl değiştiğini izleyin.',
        body: `
          <div class="builder" data-widget="builder"></div>
          <div class="sub">
            <h3><span class="k">YAN YANA</span>İki yaklaşım arasındaki fark</h3>
            ${H.compare({
              badTitle: 'Kötü prompt',
              bad: 'Bana bir rapor hazırla.',
              badWhy: 'Konu yok, veri yok, kimin okuyacağı yok, uzunluk ve format yok. Yapay zekâ her şeyi tahmin etmek zorunda kalır ve işinize yaramayan genel bir metin döner.',
              goodTitle: 'İyi prompt (5 unsurlu)',
              good: 'Sen deneyimli bir satış analistisin. [Rol]\nKırtasiye zincirinde bölge müdürüyüm; İstanbul +%12, Ankara -%3, online +%25. Raporu vakti kısıtlı genel müdür okuyacak. [Bağlam]\nİlk çeyreği değerlendir, Ankara için 3 hipotez ve aksiyon öner. [Görev]\nTek sayfayı geçme, rakam uydurma, jargon kullanma. [Kısıt]\nYönetici Özeti, Bölge Tablosu, Hipotezler, Sonraki Adımlar başlıklarıyla sun. [Format]',
              goodWhy: 'Hiçbir kritik belirsizlik kalmadı. İlk denemede doğrudan kullanılabilir, temiz ve dürüst bir taslak elde edersiniz.'
            })}
          </div>
          ${H.prompt('m2-good')}
        `
      },
      {
        id: 'kendi-promptun',
        title: 'Uygulama: Kendi 5 unsurlu promptunu oluştur',
        lead: 'Gerçek hayatınızdan bir iş seçin (bir e-posta, rapor, plan veya araştırma) ve kutuları doldurup kopyalayın.',
        body: `
          <div class="prose">
            <p>Yazdıklarınız yalnızca bu ekranda birleştirilir, hiçbir sunucuya gönderilmez. Bitirdiğinizde kopyalayıp kendi sohbet botunuzda hemen deneyebilirsiniz.</p>
          </div>
          <div class="split" data-composer>
            <div class="composer">
              <label style="--el:var(--c-role)"><span><span class="dot"></span>1. Rol (Kim gibi davransın?)</span>
                <textarea rows="2" data-compose placeholder="Örn: Sen deneyimli bir kurumsal iletişim uzmanısın."></textarea>
              </label>
              <label style="--el:var(--c-context)"><span><span class="dot"></span>2. Bağlam (Durumun ve hedef kitlen ne?)</span>
                <textarea rows="2" data-compose placeholder="Örn: Küçük bir ekibi yönetiyorum. Evden çalışma günlerini değiştirdiğimizi duyuracağız."></textarea>
              </label>
              <label style="--el:var(--c-task)"><span><span class="dot"></span>3. Görev (Tam olarak ne yapsın?)</span>
                <textarea rows="2" data-compose placeholder="Örn: Ekibe gönderebileceğim açık ve yapıcı bir duyuru metni yaz."></textarea>
              </label>
              <label style="--el:var(--c-constraint)"><span><span class="dot"></span>4. Kısıtlar (Nelerden kaçınsın?)</span>
                <textarea rows="2" data-compose placeholder="Örn: 150 kelimeyi geçme, emir kipi kullanma, bahane üretme."></textarea>
              </label>
              <label style="--el:var(--c-format)"><span><span class="dot"></span>5. Çıktı Formatı (Nasıl sunsun?)</span>
                <textarea rows="2" data-compose placeholder="Örn: Konu satırı + 2 kısa paragraf + sık sorulabilecek 2 soru ve cevabı."></textarea>
              </label>
            </div>
            <div>
              <span class="ab-label">Birleştirilmiş promptun</span>
              <div class="b-prompt" id="m2-composed" data-compose-out aria-live="polite">Alanları doldurdukça promptunuz burada birleşecek…</div>
              <div class="mt-2">
                <button class="btn btn-primary" type="button" data-copy-target="#m2-composed">${H.icon('copy')}<span>Oluşturduğum promptu kopyala</span></button>
              </div>
              <p class="small muted mt-2">İpucu: Beş kutunun hepsini doldurmak zorunda değilsiniz; 3-4 tanesini bile doldurmak sonucu şaşırtıcı derecede iyileştirir.</p>
            </div>
          </div>
        `
      }
    ],
    sources: [
      { t: 'OpenAI — Six Strategies for Getting Better Results', u: 'https://platform.openai.com/docs/guides/prompt-engineering', d: 'Net talimat verme, rol tanımlama ve çıktı biçimi belirleme rehberi.' },
      { t: 'Anthropic — Be Clear and Direct', u: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/be-clear-and-direct', d: 'Bağlam verme ve açık talimat yazmanın altın kuralları.' },
      { t: 'Google AI — Prompt Design Strategies', u: 'https://ai.google.dev/gemini-api/docs/prompting-strategies', d: 'Kısıtlar, formatlar ve görev tanımlama örnekleri.' }
    ]
  });
})(window.COURSE);
