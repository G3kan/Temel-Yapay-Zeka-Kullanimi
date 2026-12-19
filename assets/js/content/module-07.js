/* Modül 07 — İlk AI Agent Projemizi Geliştirelim */
window.COURSE = window.COURSE || { modules: [], prompts: {}, quizzes: {}, widgets: {}, sorters: {} };

(function (C) {
  C.modules.push({
    n: 7,
    part: 2,
    short: 'İlk AI Agent Projemiz',
    title: 'İlk AI Agent Projemizi Geliştirelim',
    tagline: 'Sıfırdan Kişisel Bütçe Takipçisi (veya Pomodoro)',
    intro: 'Eğitimin en önemli bölümüne geldiniz. Bu modülde teoriyi bırakıyor, sıfırdan çalışan bir web uygulamasını adım adım Google Antigravity ajanıyla geliştiriyoruz. Kod bilmenize gerek yok — her adımda sizin ne yapacağınız ve ajanın ne yapacağı ayrı ayrı gösteriliyor.',
    minutes: 45,
    goals: [
      'Antigravity\'de boş bir proje klasörü açıp kapsamı netleştirebilmek',
      'Teknik bilgi gerektirmeyen ama kapsamlı bir başlangıç promptu yazabilmek',
      'Ajanın sunduğu Implementation Plan\'ı okuyup eksik adımları düzeltebilmek',
      'Dosya üretimini takip edip uygulamayı tarayıcıda önizleyebilmek',
      'Doğal dil komutlarıyla (Vibe Coding / Agentic Development) uygulamayı adım adım iyileştirebilmek',
      'Son kontrol listesiyle uygulamanın doğruluğunu bizzat test edebilmek'
    ],
    quizzes: ['m7'],
    sections: (H) => [
      {
        id: 'proje-secimi',
        title: 'Projenizi seçin',
        tocLabel: 'Proje Seçimi',
        lead: 'Ana örneğimiz Kişisel Bütçe Takipçisi. Dilerseniz alternatif olarak Pomodoro Zamanlayıcıyı da seçebilirsiniz.',
        body: `
          <div data-proj-root="budget">
            <div class="seg" role="group" aria-label="Örnek proje seçimi">
              <button type="button" data-action="set-project" data-value="budget" aria-pressed="true">Kişisel Bütçe Takipçisi (Önerilen)</button>
              <button type="button" data-action="set-project" data-value="pomodoro" aria-pressed="false">Pomodoro Zamanlayıcı (Alternatif)</button>
            </div>

            <div class="callout callout--tip" data-proj="budget">
              <b>Seçili proje · Kişisel Bütçe Takipçisi</b>
              <p>Gelir ve gider ekleyebildiğiniz, kategorilere göre harcamalarınızı grafikte gördüğünüz, toplam bakiye hesaplayan ve telefonunuzda da rahat açılan sade bir web uygulaması geliştireceksiniz.</p>
            </div>
            <div class="callout callout--tip" data-proj="pomodoro">
              <b>Seçili proje · Pomodoro Zamanlayıcı</b>
              <p>25 dakikalık odak ve 5 dakikalık mola döngüsüyle çalışan, dairesel ilerleme çubuğuna, sesli uyarıya ve günlük sayaç özelliğine sahip bir odaklanma uygulaması geliştireceksiniz.</p>
            </div>

            <ol class="stepper">
              <!-- ADIM 1 -->
              <li id="adim-1">
                <span class="step-k">ADIM 01 · HAZIRLIK</span>
                <h3>Proje Hazırlığı</h3>
                <div class="prose">
                  <p>Bir ajana iş vermeden önce tıpkı temiz bir çalışma masası açar gibi boş bir klasör hazırlamak en iyi alışkanlıktır. Böylece ajan yalnızca bu projenin dosyalarıyla çalışır.</p>
                  <ol>
                    <li>Bilgisayarınızda yeni ve boş bir klasör oluşturun: <span data-proj="budget"><code>butce-takipcisi</code></span><span data-proj="pomodoro"><code>pomodoro-zamanlayici</code></span>.</li>
                    <li><strong>Google Antigravity</strong>\'yi (App veya IDE) açın ve bu boş klasörü çalışma alanı (Project / Folder) olarak seçin.</li>
                    <li>Kod yazmaya başlamadan önce <strong>kapsamı netleştirin</strong>: uygulamada <em>ne olacak</em> ve <em>ne olmayacak</em>?</li>
                  </ol>
                </div>
                <div class="grid-2" data-proj="budget">
                  <div class="tile tile--line c3"><span class="k">OLACAKLAR</span><h4>İlk sürüm kapsamı</h4><p>Gelir/gider ekleme, kategori seçimi, toplam gelir/gider/bakiye, kayıt silme, kategori grafiği, mobil uyum ve verilerin tarayıcıda saklanması.</p></div>
                  <div class="tile tile--line c4"><span class="k">OLMAYACAKLAR</span><h4>İlk sürümde gerekmiyor</h4><p>Kullanıcı girişi/şifre, banka hesabı bağlantısı, bulut veritabanı, çoklu para birimi. (İleride isterseniz eklersiniz.)</p></div>
                </div>
                <div class="grid-2" data-proj="pomodoro">
                  <div class="tile tile--line c3"><span class="k">OLACAKLAR</span><h4>İlk sürüm kapsamı</h4><p>25/5/15 dk zamanlayıcı, başlat/duraklat/sıfırla, dairesel grafik, bitiş sesi, sekme başlığında süre, günlük tamamlanan sayaç ve süre ayarları.</p></div>
                  <div class="tile tile--line c4"><span class="k">OLMAYACAKLAR</span><h4>İlk sürümde gerekmiyor</h4><p>Üyelik sistemi, bulut eşitleme, ekip paylaşımı veya mobil mağaza paketi.</p></div>
                </div>
                ${H.duo(
                  ['Boş proje klasörü oluşturmak ve Antigravity\'de açmak.', 'İlk sürümde ne istediğinizi (ve ne istemediğinizi) netleştirmek.'],
                  ['Açılan boş klasörü tanımak ve ilk görevinizi beklemek.']
                )}
              </li>

              <!-- ADIM 2 -->
              <li id="adim-2">
                <span class="step-k">ADIM 02 · BAŞLANGIÇ PROMPTU</span>
                <h3>Kapsamlı Başlangıç Promptunu Gönderin</h3>
                <div class="prose">
                  <p>Modül 2\'de öğrendiğiniz 5 unsurlu formülü şimdi doğrudan Antigravity ajanına uyguluyoruz. Aşağıdaki promptu kopyalayıp Antigravity sohbet kutusuna yapıştırın. Dikkat: son satırda ajandan <strong>önce plan sunmasını</strong> özellikle istiyoruz.</p>
                </div>
                <div data-proj="budget">
                  ${H.prompt('m7-start-budget')}
                  <h4 class="mt-2">Bu promptta her bölüm ne işe yarıyor?</h4>
                  <div class="annotated">
                    <div class="ann-row"><div class="code" style="--el:var(--c-role)">Sen, yeni başlayanlara yardım eden deneyimli bir web geliştiricisisin.</div><div class="note"><b>Rol:</b> Ajanın teknik terimlere boğmadan, anlaşılır açıklamalarla ilerlemesini sağlar.</div></div>
                    <div class="ann-row"><div class="code" style="--el:var(--c-context)">Ben kod bilmiyorum. Uygulama yalnızca benim bilgisayarımda, tarayıcıda çalışacak.</div><div class="note"><b>Bağlam:</b> Karmaşık sunucu veya veritabanı kurulumlarına girmesini engeller.</div></div>
                    <div class="ann-row"><div class="code" style="--el:var(--c-task)">1. Gelir ekleme ... 6. Veriler tarayıcıda saklansın</div><div class="note"><b>Görev:</b> Numaralı liste hâlinde ne istediğinizi verirsiniz; böylece ajan hiçbir özelliği unutmaz.</div></div>
                    <div class="ann-row"><div class="code" style="--el:var(--c-constraint)">Sadece HTML, CSS ve JavaScript kullan; negatif değer girilmesini engelle; Türkçe ve ₺ olsun.</div><div class="note"><b>Kısıtlar:</b> Gereksiz karmaşıklığı ve sık yapılan hesaplama/dil hatalarını baştan önler.</div></div>
                    <div class="ann-row"><div class="code" style="--el:var(--c-format)">Kod yazmadan önce Implementation Plan sun ve onayımı bekle. İş bitince tarayıcıda test et.</div><div class="note"><b>Süreç ve Format:</b> Kontrolü sizde tutar ve ajanın kendi işini test etmesini sağlar.</div></div>
                  </div>
                </div>
                <div data-proj="pomodoro">
                  ${H.prompt('m7-start-pomodoro')}
                  <p class="small muted">Not: Aynı 5 unsurlu yapı Pomodoro projesinde de geçerlidir — rol, bağlam, numaralı görevler, kurulumsuz teknoloji kısıtı ve önce plan onayı.</p>
                </div>
                ${H.duo(
                  ['Başlangıç promptunu kopyalayıp Antigravity sohbetine yapıştırmak (gerekirse kendi kategorilerinizi/sürelerinizi değiştirerek).'],
                  ['İsteğinizi analiz etmek, klasörü kontrol etmek ve kod yazmadan önce bir Implementation Plan hazırlamak.']
                )}
              </li>

              <!-- ADIM 3 -->
              <li id="adim-3">
                <span class="step-k">ADIM 03 · PLAN İNCELEME</span>
                <h3>Implementation Plan\'ı İnceleyin ve Onaylayın</h3>
                <div class="prose">
                  <p>Ajan hemen kod yazmaya başlamak yerine size bir <strong>Implementation Plan</strong> sunacaktır. Peki teknik bilginiz olmadan bir uygulama planını nasıl okuyacaksınız? Sadece şu 4 soruyu sorun:</p>
                  <ul>
                    <li><strong>İstediğim tüm özellikler listede var mı?</strong> (Örn. grafik, silme butonu, tarayıcıda kayıt.)</li>
                    <li><strong>İstemediğim karmaşık bir şey eklemiş mi?</strong> (Örn. veritabanı kurulumu, kullanıcı girişi, İngilizce arayüz.)</li>
                    <li><strong>Dosya yapısı sade mi?</strong> (Genellikle <code>index.html</code>, <code>style.css</code>, <code>app.js</code> yeterlidir.)</li>
                    <li><strong>Test planı yazıyor mu?</strong> (Uygulamayı bitirince nasıl doğrulayacağını belirtmiş mi?)</li>
                  </ul>
                  <p>Eksik veya fazla bir şey görürseniz plan üzerinde yorum bırakın ya da aşağıdaki şablonla düzeltme isteyin. Her şey içinize sindiğinde <strong>Proceed / Onayla</strong> deyin.</p>
                </div>
                ${H.prompt('m7-plan-review', { meta: false })}
                ${H.duo(
                  ['Planı 4 soruyla gözden geçirmek; eksik varsa düzeltme istemek; her şey netleşince onay (Proceed) vermek.'],
                  ['Yorumlarınıza göre planı güncellemek; onay gelmeden hiçbir dosyayı oluşturmamak.']
                )}
              </li>

              <!-- ADIM 4 -->
              <li id="adim-4">
                <span class="step-k">ADIM 04 · GELİŞTİRME VE ÖNİZLEME</span>
                <h3>Uygulamanın Geliştirilmesini İzleyin ve Önizleyin</h3>
                <div class="prose">
                  <p>Onay verdikten sonra ajan dosyaları sırayla oluşturacak ve uygulamayı tarayıcıda açıp test edecektir. Aşağıdaki temsili simülasyonda bu sürecin nasıl aktığını görebilirsiniz:</p>
                </div>
                ${H.mock('Antigravity · Dosya Oluşturma ve Önizleme', `
                  <div class="build-sim" data-build>
                    <div class="build-files">
                      <div>index.html</div>
                      <div>style.css</div>
                      <div>app.js</div>
                      <div>browser → localhost önizleme</div>
                    </div>
                    <div class="build-log">
                      <p>1. Sayfa iskeleti, özet kartları ve form oluşturuldu.</p>
                      <p>2. Modern tasarım, renkler ve mobil düzen yazıldı.</p>
                      <p>3. Gelir/gider hesaplama, grafik ve localStorage eklendi.</p>
                      <p>4. Tarayıcıda açıldı; temel akış test edildi.</p>
                    </div>
                  </div>
                  <div class="m-approve">
                    <span>Süreci adım adım görmek için:</span>
                    <button class="btn btn-primary btn-sm" type="button" data-action="build-play">${H.icon('play')} Oluşturmayı canlandır</button>
                  </div>
                `, { caption: '<b>Temsili geliştirme akışı:</b> Ajan dosyaları oluşturur ve ardından tarayıcıda açıp kontrol eder.' })}
                <div class="prose">
                  <p>Ajan işini bitirdiğinde uygulamayı <strong>siz de kendi tarayıcınızda açın</strong> ve şu iki hata türünü gözünüzle arayın:</p>
                  <ul>
                    <li><strong>Görsel hatalar:</strong> Yazılar üst üste biniyor mu? Renkler okunuyor mu? Pencereyi daraltınca (telefon genişliğinde) yana doğru taşma oluyor mu?</li>
                    <li><strong>İşlevsel hatalar:</strong> Gelir ekleyince toplam artıyor mu? Kayıt silince bakiye güncelleniyor mu? Sayfayı yenileyince veriler yerinde duruyor mu?</li>
                  </ul>
                </div>
                ${H.duo(
                  ['Ajanın oluşturduğu dosyaları ve tarayıcı önizlemesini kendi gözünüzle incelemek; gördüğünüz eksikleri not almak.'],
                  ['Onaylanan plana göre dosyaları yazmak, yerel sunucuda açmak ve ilk doğrulamayı yapmak.']
                )}
              </li>

              <!-- ADIM 5 -->
              <li id="adim-5">
                <span class="step-k">ADIM 05 · DOĞAL DİL İLE İYİLEŞTİRME</span>
                <h3>Doğal Dil Komutlarıyla Uygulamayı Geliştirin</h3>
                <div class="prose">
                  <p>İlk sürüm neredeyse hiçbir zaman son sürüm değildir — ve harika olan şu ki değişiklik yapmak için tek satır kod yazmanız gerekmez. Gördüğünüz her eksiği normal Türkçe cümlelerle ajana söyleyip adım adım iyileştirebilirsiniz.</p>
                </div>
                ${H.tabs('m7-iter', [
                  { label: '1. Buton rengi', html: H.prompt('m7-fix-color', { meta: false }) },
                  { label: '2. Mobil uyum', html: H.prompt('m7-fix-mobile', { meta: false }) },
                  { label: '3. Gelir/Gider rengi', html: `${H.compare({ badTitle: 'Öncesi (Tek renk)', bad: 'Maaş · 15.000 ₺\nKira · 4.250 ₺\nMarket · 1.200 ₺', badWhy: 'Gelir ve gider ilk bakışta ayrışmıyor.', goodTitle: 'Sonrası (Renk + işaret)', good: 'Maaş · +15.000 ₺ (yeşil)\nKira · −4.250 ₺ (kırmızı)\nMarket · −1.200 ₺ (kırmızı)', goodWhy: 'Gözle taramak saniyeler sürer; renk körlüğü için + / − işareti de vardır.' })}${H.prompt('m7-fix-colors', { meta: false })}` },
                  { label: '4. Grafik ekle', html: H.prompt('m7-fix-chart', { meta: false }) },
                  { label: '5. Hesaplama kontrolü', html: H.prompt('m7-fix-calc', { meta: false }) }
                ])}

                <div class="sub">
                  <h3><span class="k">KAVRAMLAR</span>Vibe Coding ve Agentic Development</h3>
                  <div class="prose">
                    <p>Az önce yaptığınız bu çalışma biçiminin teknoloji dünyasında iki yaygın adı vardır:</p>
                    <p>${H.term('Vibe Coding', 'Kodu satır satır elle yazmak yerine, yapay zekâya doğal dille ne istediğinizi tarif ederek ve çıkan sonuca bakıp yeni isteklerle yönlendirerek hızlıca uygulama geliştirme yaklaşımıdır.')}</p>
                    <p>${H.term('Agentic Development (Ajan Tabanlı Geliştirme)', 'Yapay zekâ ajanlarıyla planlama, dosya düzenleme, otomatik test ve insan denetimini birleştiren daha disiplinli geliştirme sürecidir.')}</p>
                  </div>
                  ${H.callout('warn', 'Önemli ayrım', '<p>Sadece "vibe" ile ilerleyip hiçbir şeyi test etmeden ve kontrol etmeden bırakmak risklidir (gizli hesaplama hataları veya güvenlik açıkları kalabilir). Bizim burada uyguladığımız yöntem <strong>Plan → Uygulama → Test → İnsan Kontrolü</strong> döngüsüdür; yani disiplinli bir <strong>Agentic Development</strong> pratiğidir.</p>')}
                </div>
                ${H.duo(
                  ['Tek seferde 10 değişiklik değil, her seferinde 1-2 net iyileştirme istemek ve her değişiklikten sonra sonucu görmek.'],
                  ['Mevcut çalışan özellikleri bozmadan yalnızca istenen değişiklikleri uygulamak ve tekrar test etmek.']
                )}
              </li>

              <!-- ADIM 6 -->
              <li id="adim-6">
                <span class="step-k">ADIM 06 · SON KONTROL</span>
                <h3>Uygulamanızı Teslim Almadan Önce Test Edin</h3>
                <div class="prose">
                  <p>Ajan size "her şey hazır" dediğinde son sözü siz söylersiniz. Aşağıdaki kontrol listesini uygulamanızda tek tek deneyip işaretleyin (ilerlemeniz kaydedilir):</p>
                </div>
                <div data-proj="budget">
                  ${H.checklist('m7-budget-check', [
                    { t: 'Hesaplama senaryosu doğru çalışıyor', s: '15.000 ₺ gelir, 4.250,50 ₺ kira ve 1.200 ₺ market ekledim → bakiye tam 9.549,50 ₺ göründü.' },
                    { t: 'Silme işlemi toplamları güncelliyor', s: 'Market giderini sildiğimde toplam gider ve bakiye anında güncellendi.' },
                    { t: 'Hatalı giriş engelleniyor', s: 'Boş veya negatif (−100) tutar eklemeye çalıştığımda uygulama uyardı.' },
                    { t: 'Veriler yenileme sonrası kaybolmuyor', s: 'Tarayıcıyı yenilediğimde (F5) eklediğim kayıtlar yerinde duruyordu.' },
                    { t: 'Grafik doğru veriyi gösteriyor', s: 'Yeni gider eklediğimde kategori grafiği güncellendi.' },
                    { t: 'Mobil görünüm düzgün', s: 'Tarayıcı penceresini telefon genişliğine daralttığımda yatay taşma olmadı ve butonlar rahat basıldı.' },
                    { t: 'Oluşturulan dosyaları gözden geçirdim', s: 'Klasörde sadece beklediğim proje dosyaları (HTML, CSS, JS) var.' }
                  ])}
                </div>
                <div data-proj="pomodoro">
                  ${H.checklist('m7-pomo-check', [
                    { t: 'Başlat, duraklat ve sıfırla butonları çalışıyor', s: 'Sayaç saniye saniye doğru geri sayıyor.' },
                    { t: 'Odak → Mola geçişi doğru', s: 'Süre bitince mola moduna geçiyor ve renk değişiyor.' },
                    { t: 'Sesli uyarı ve sekme başlığı çalışıyor', s: 'Süre bitince uyarı sesi çalıyor, tarayıcı sekmesinde kalan süre görünüyor.' },
                    { t: 'Günlük sayaç yenileme sonrası korunuyor', s: 'Sayfayı yenilediğimde tamamlanan odak sayısı sıfırlanmadı.' },
                    { t: 'Mobil görünüm düzgün', s: 'Telefon genişliğinde sayaç ve butonlar ekrana tam sığıyor.' },
                    { t: 'Oluşturulan dosyaları gözden geçirdim', s: 'Klasörde sadece beklediğim proje dosyaları var.' }
                  ])}
                </div>
                ${H.duo(
                  ['Kontrol listesindeki her maddeyi bizzat denemek; sorun varsa ajana net bir cümleyle bildirip düzelttirmek.'],
                  ['Son doğrulama özetini (Walkthrough) sunmak ve bulunan son aksaklıkları gidermek.']
                )}
              </li>
            </ol>
          </div>
        `
      }
    ],
    sources: [
      { t: 'Google Antigravity — Getting Started', u: 'https://antigravity.google/docs/getting-started', d: 'Yeni proje başlatma ve ilk ajan görevi.' },
      { t: 'Google Antigravity — Browser Automation', u: 'https://antigravity.google/docs/ide/browser', d: 'Geliştirilen uygulamayı tarayıcıda önizleme ve test etme.' }
    ],
    verified: 'Son doğrulama: Aralık 2026. Bu modüldeki promptlar harici bir sunucu veya kurulum gerektirmeden doğrudan tarayıcıda çalışan projeler üretecek şekilde tasarlanmıştır.'
  });
})(window.COURSE);
