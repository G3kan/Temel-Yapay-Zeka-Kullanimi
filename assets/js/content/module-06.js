/* Modül 06 — Google Antigravity Arayüzü ve Temel Özellikleri */
window.COURSE = window.COURSE || { modules: [], prompts: {}, quizzes: {}, widgets: {}, sorters: {} };

(function (C) {
  C.modules.push({
    n: 6,
    part: 2,
    short: 'Antigravity Arayüzü',
    title: 'Google Antigravity Arayüzü ve Temel Özellikleri',
    tagline: 'Editor, Manager, Artifacts, Araçlar ve Özelleştirme',
    intro: 'Artık bir yapay zekâ ajanının ne yaptığını biliyorsunuz. Şimdi bu ajanlarla çalışacağımız ortamı — Google Antigravity\'yi — yakından tanıyalım. Aşağıdaki arayüz çizimlerinin tamamı kavramları kolay anlamanız için hazırlanmış temsili görsellerdir.',
    minutes: 25,
    goals: [
      'Antigravity\'nin farklı kullanım yüzeylerini (IDE, App, CLI) ayırt edebilmek',
      'Editor ve Manager görünümlerinin görevlerini ve ne zaman hangisinin kullanılacağını bilmek',
      'Task List, Implementation Plan ve Walkthrough çıktılarını (Artifacts) okuyup yönlendirebilmek',
      'Yerleşik araçların (dosya, terminal, tarayıcı) nasıl iş birliği yaptığını kavramak',
      'Rules, Workflows (eski yapı), Skills ve MCP arasındaki farkı karıştırmadan açıklayabilmek'
    ],
    quizzes: ['m6'],
    sections: (H) => [
      {
        id: 'yuzeyler',
        title: 'Antigravity\'ye nereden erişilir? (IDE, App ve CLI)',
        tocLabel: 'Yüzeyler',
        lead: 'Antigravity tek bir ekran değildir; çalışma tarzınıza göre üç farklı yüzey sunar.',
        body: `
          <div class="prose">
            <p>Google Antigravity, yapay zekâ ajanı odaklı bir geliştirme platformudur. Güncel sürümünde üç temel şekilde kullanılabilir:</p>
          </div>
          <div class="grid-3">
            <div class="tile tile--line"><span class="k">Antigravity IDE</span><h4>Kod editörü içinde çalışma</h4><p>VS Code tabanlı masaüstü geliştirme ortamıdır. Dosyalarınızı, kodunuzu ve ajan panelini tek pencerede görmek istediğinizde kullanılır. Editor ve Manager görünümleri burada bulunur.</p></div>
            <div class="tile tile--line c2"><span class="k">Antigravity App</span><h4>Ajan odaklı masaüstü uygulaması</h4><p>Kod editörüne girmeden, doğrudan sohbet ekranı üzerinden projeler açıp ajanları yönettiğiniz bağımsız masaüstü uygulamasıdır. Sol menüde Projeler, Zamanlanmış Görevler, Eklentiler ve Ayarlar yer alır.</p></div>
            <div class="tile tile--line c3"><span class="k">Antigravity CLI (agy)</span><h4>Terminal arayüzü</h4><p>Doğrudan komut satırından <code>agy</code> yazarak çalışan metin tabanlı arayüzdür; daha çok terminale alışkın kullanıcılar tercih eder.</p></div>
          </div>
          ${H.callout('tip', 'Yeni başlayanlar nereden başlamalı?', '<p>Kod yazmaya alışkın değilseniz <strong>Antigravity App</strong> veya <strong>Antigravity IDE</strong> ile başlamak en kolayıdır. Bu modülde hem IDE\'deki Editor/Manager mantığını hem de her iki yüzeyde ortak olan Artifacts, Araçlar ve Özelleştirme yapılarını öğreneceksiniz.</p>')}
        `
      },
      {
        id: 'editor-manager',
        title: '6.1 Editor ve Manager görünümü',
        tocLabel: 'Editor & Manager',
        lead: 'İki farklı perspektif: Dosyaların içinde yakından çalışmak mı, yoksa görevleri yukarıdan yönetmek mi?',
        body: `
          <div class="prose">
            <p>Antigravity IDE\'de (ve benzeri ajan çalışma alanlarında) iki ana çalışma biçimi öne çıkar:</p>
            <ul>
              <li><strong>Editor Görünümü:</strong> Klasik bir metin/kod editörüne benzer. Solda proje dosyalarınız (dosya ağacı), ortada açık dosyanın içeriği, yanda ise ajanla konuştuğunuz sohbet paneli vardır. Ajanın oluşturduğu dosyaları anlık görmek ve küçük değişiklikleri incelemek için idealdir.</li>
              <li><strong>Manager Görünümü (Agent Manager):</strong> Bir "görev kontrol merkezi" gibidir. Kod satırlarına odaklanmak yerine ajanlara verdiğiniz görevleri, hangisinin çalıştığını, hangisinin sizden onay beklediğini ve üretilen raporları tek ekrandan takip edersiniz.</li>
            </ul>
          </div>
          ${H.mock('Antigravity IDE · Editor Görünümü', `
            <div class="m-editor">
              <div class="m-tree" aria-label="Dosya ağacı">
                <div class="dir">▾ butce-takipcisi/</div>
                <div class="on">  index.html</div>
                <div>  style.css</div>
                <div class="new">  app.js</div>
                <div class="dir">▾ .agents/</div>
                <div>  rules/</div>
              </div>
              <div class="m-code" aria-label="Kod alanı">
                <div><span class="t">&lt;section</span> <span class="a">class=</span><span class="s">"ozet"</span><span class="t">&gt;</span></div>
                <div>  <span class="t">&lt;div&gt;</span>Toplam Gelir: 15.000 ₺<span class="t">&lt;/div&gt;</span></div>
                <div class="add">  <span class="t">&lt;div&gt;</span>Toplam Gider: 5.450 ₺<span class="t">&lt;/div&gt;</span></div>
                <div class="add">  <span class="t">&lt;div&gt;</span>Bakiye: 9.550 ₺<span class="t">&lt;/div&gt;</span></div>
                <div><span class="t">&lt;/section&gt;</span></div>
              </div>
              <div class="m-agent" aria-label="Ajan paneli">
                <span class="ttl">Ajan Sohbeti</span>
                <div class="m-bubble u">Bakiye kartını ekle, negatif olursa kırmızı görünsün.</div>
                <div class="m-tool">edit_file → index.html</div>
                <div class="m-tool">edit_file → app.js</div>
                <div class="m-bubble">Bakiye kartı eklendi ve negatif bakiye için kırmızı uyarı rengi tanımlandı.</div>
                <div class="m-input">Doğal dille yeni bir istek yazın…</div>
              </div>
            </div>
          `, { caption: '<b>Temsili Editor görünümü:</b> Solda dosyalar, ortada yeşil vurgulu değişiklikler (diff), sağda ajan sohbeti. Gerçek Antigravity arayüzü değildir; konsepti göstermek için çizilmiştir.' })}

          ${H.mock('Antigravity · Manager Görünümü', `
            <div class="m-manager">
              <div class="m-side">
                <div class="h">Projeler</div>
                <div class="it on">butce-takipcisi</div>
                <div class="it">pomodoro-app</div>
                <div class="h">Görünüm</div>
                <div class="it on">Görev Akışı</div>
                <div class="it">Artifacts (3)</div>
                <div class="it">Tarayıcı Önizleme</div>
              </div>
              <div class="m-tasks">
                <div class="m-task"><span class="d wait"></span><div><b>Bütçe Uygulaması — Uygulama Planı</b><small>Onayınız bekleniyor · Implementation Plan hazır</small></div><span class="st wait">Onay bekliyor</span></div>
                <div class="m-task"><span class="d run"></span><div><b>Mobil görünüm testi (375px)</b><small>Tarayıcı ajanı ekran görüntüsü alıyor…</small></div><span class="st">Çalışıyor</span></div>
                <div class="m-task"><span class="d ok"></span><div><b>Gelir/gider hesaplama düzeltmesi</b><small>Walkthrough hazır · 3 dosya güncellendi</small></div><span class="st">Tamamlandı</span></div>
              </div>
            </div>
          `, { caption: '<b>Temsili Manager görünümü:</b> Kod satırlarına dalmadan birden fazla görevi, onay bekleyen planları ve tamamlanan işleri takip etme yaklaşımı.' })}

          ${H.table(
            ['Durum', 'Hangi görünüm daha uygun?'],
            [
              ['İlk kez küçük bir proje yapıyorsunuz, dosya yapısını da merak ediyorsunuz', '<strong>Editor</strong> — hem sohbeti hem oluşan dosyaları yan yana görürsünüz.'],
              ['Kodla hiç uğraşmadan yalnızca görev verip plan/sonuç incelemek istiyorsunuz', '<strong>Manager</strong> (veya Antigravity App sohbet ekranı) — odak tamamen görev ve sonuçtadır.'],
              ['Aynı anda birden fazla görevi veya arka plan ajanını takip ediyorsunuz', '<strong>Manager</strong> — hangi görevin onay beklediğini tek bakışta görürsünüz.']
            ]
          )}
        `
      },
      {
        id: 'artifacts',
        title: '6.2 Artifacts (Çalışma Çıktıları)',
        tocLabel: 'Artifacts',
        lead: 'Ajanın yalnızca sohbet balonunda değil, düzenli belgeler hâlinde sunduğu üç temel çalışma çıktısı.',
        body: `
          <div class="prose">
            <p>${H.term('Artifact (Çalışma Çıktısı)', 'Ajanın çalışma sürecini şeffaf hâle getirmek için ürettiği, sohbet akışından ayrı olarak açılıp incelenebilen yapılandırılmış belgelerdir.')}</p>
            <p>Özellikle <strong>Planlama Modu (Planning Mode)</strong> kullanılırken üç temel artifact ile karşılaşırsınız:</p>
          </div>
          <div class="artifacts">
            <article class="artifact">
              <div class="artifact-head"><b>Task List</b><span>Görev listesi</span></div>
              <div class="artifact-body">
                <ul>
                  <li class="done"><i>[✓]</i><span>Klasör yapısını oluştur</span></li>
                  <li class="done"><i>[✓]</i><span>Gelir ve gider formunu ekle</span></li>
                  <li class="now"><i>[→]</i><span>Kategori grafiğini çiz</span></li>
                  <li class="todo"><i>[ ]</i><span>Tarayıcıda test et</span></li>
                </ul>
              </div>
              <div class="artifact-foot">Ajanın şu an hangi adımda olduğunu canlı takip etmenizi sağlar.</div>
            </article>
            <article class="artifact">
              <div class="artifact-head"><b>Implementation Plan</b><span>Uygulama planı</span></div>
              <div class="artifact-body">
                <h6>Hedef</h6>
                <p>Tarayıcıda çalışan Türkçe bütçe uygulaması.</p>
                <h6>Oluşturulacak dosyalar</h6>
                <p><code>index.html</code>, <code>style.css</code>, <code>app.js</code></p>
                <h6>Test adımları</h6>
                <p>Gelir/gider ekleme, silme, yenileme sonrası kalıcılık.</p>
              </div>
              <div class="artifact-foot">Kod yazılmadan önce onayınıza sunulur; satır içi yorum bırakabilirsiniz.</div>
            </article>
            <article class="artifact">
              <div class="artifact-head"><b>Walkthrough</b><span>Sonuç özeti</span></div>
              <div class="artifact-body">
                <h6>Ne yapıldı?</h6>
                <p>Bütçe takipçisi oluşturuldu, grafik eklendi.</p>
                <h6>Neler test edildi?</h6>
                <p>15.000 ₺ gelir − 5.450 ₺ gider = 9.550 ₺ bakiye doğrulandı. Mobil görünüm (375px) taşmasız.</p>
              </div>
              <div class="artifact-foot">İş bitince kanıtlarla (test sonucu, ekran görüntüsü) sunulan özet.</div>
            </article>
          </div>

          <div class="sub">
            <h3><span class="k">ETKİLEŞİM</span>Implementation Plan nasıl incelenir ve yönlendirilir?</h3>
            <p class="prose">Antigravity\'de ajan bir Implementation Plan sunduğunda, onu körü körüne onaylamak zorunda değilsiniz. Google Docs\'taki gibi belirli bir satıra yorum ekleyip düzeltme isteyebilir, her şey içinize sinince <strong>Proceed (Devam Et)</strong> diyebilirsiniz. Aşağıda deneyin:</p>
            <div class="plan-sim">
              <div class="plan-sim-head"><b>Implementation Plan · Kişisel Bütçe Takipçisi</b><span>Temsili plan inceleme simülasyonu</span></div>
              <div class="plan-line"><span class="n">01</span><div><strong>Dosya yapısı:</strong> <code>index.html</code>, <code>style.css</code> ve <code>app.js</code> oluşturulacak.</div><button class="cmt-btn" type="button" data-action="plan-comment" data-text="Harika, kurulum gerektirmeyen sade yapı olsun.">+ Yorum</button></div>
              <div class="plan-line"><span class="n">02</span><div><strong>Para birimi ve dil:</strong> Varsayılan para birimi USD ($) ve arayüz İngilizce olarak hazırlanacak.</div><button class="cmt-btn" type="button" data-action="plan-comment" data-text="Hayır! Arayüz tamamen Türkçe ve para birimi Türk lirası (₺) olmalı.">+ Yorum</button></div>
              <div class="plan-line"><span class="n">03</span><div><strong>Kullanıcı girişi:</strong> E-posta ve şifre ile kayıt ekranı ile harici bir veritabanı kurulacak.</div><button class="cmt-btn" type="button" data-action="plan-comment" data-text="Kullanıcı girişi ve veritabanı istemiyorum; sadece tarayıcımda (localStorage) saklansın.">+ Yorum</button></div>
              <div class="plan-line"><span class="n">04</span><div><strong>Test:</strong> Uygulama tarayıcıda açılıp masaüstü ve mobil boyutlarda kontrol edilecek.</div><button class="cmt-btn" type="button" data-action="plan-comment" data-text="Kuruşlu hesaplamaları da mutlaka test et.">+ Yorum</button></div>
              <div class="plan-sim-foot">
                <p>İpucu: 02 ve 03 numaralı satırlarda istemediğiniz varsayımlar var. <strong>+ Yorum</strong> butonlarıyla düzeltme ekleyip ardından onaylayın.</p>
                <button class="btn btn-primary btn-sm" type="button" data-action="plan-proceed">Geri bildirimi gönder / Proceed</button>
              </div>
            </div>
          </div>
        `
      },
      {
        id: 'araclar',
        title: '6.3 Yerleşik Araçlar (Tools)',
        tocLabel: 'Araçlar',
        lead: 'Ajanın görevi tamamlamak için arka planda kullandığı temel araçlar.',
        body: `
          ${H.tabs('m6-tools', [
            {
              label: 'Dosya Okuma / Yazma',
              html: `<div class="prose"><p>Ajan proje klasöründeki dosyaları okuyabilir, yeni dosyalar oluşturabilir ve mevcut dosyalarda hedefe yönelik değişiklikler yapabilir. Yapılan değişiklikler genelde kırmızı (silinen) ve yeşil (eklenen) satırlar hâlinde görünür.</p></div>
              ${H.duo(['Değişen dosya listesine göz atmak; beklemediğiniz bir dosyanın değişip değişmediğini kontrol etmek.'], ['Doğru dosyaları oluşturmak, kod yazmak ve yalnızca gerekli satırları güncellemek.'])}`
            },
            {
              label: 'Terminal Kullanımı',
              html: `<div class="prose"><p>Ajan yerel bir web sunucusu başlatmak, test çalıştırmak veya dosya listelemek için terminal komutları kullanabilir. Güvenlik için Antigravity, terminal komutlarını varsayılan olarak izole bir ortamda (<strong>Terminal Sandbox</strong>) çalıştırır ve riskli komutlarda sizden onay ister.</p></div>
              ${H.mock('Terminal · Onay Mekanizması', `
                <div class="m-term">
                  <div><span class="p">$</span> python3 -m http.server 8000</div>
                  <div class="ok">Serving HTTP on 127.0.0.1 port 8000 ...</div>
                  <div><span class="warn">!</span> Ajan dış ağ veya klasör dışı işlem isterse sistem durur ve onay ister.</div>
                </div>
                <div class="m-approve"><span>İzin politikası: <strong>Request Review</strong></span><span class="fake-btn y">Onayla</span><span class="fake-btn">Reddet</span></div>
              `, { caption: '<b>Temsili terminal görünümü:</b> Komutlar görünürdür; anlamadığınız bir komutu onaylamadan önce ajana sorabilirsiniz.' })}`
            },
            {
              label: 'Browser Önizleme ve Test',
              html: `<div class="prose"><p>Antigravity\'nin en güçlü özelliklerinden biri yerleşik tarayıcı otomasyonudur (<code>/browser</code>). Ajan oluşturduğu uygulamayı gerçek bir tarayıcıda açar, butonlara tıklar, form doldurur, ekran görüntüsü alır ve tarayıcı konsolunda hata olup olmadığını kontrol eder.</p></div>
              ${H.mock('Tarayıcı Önizleme · localhost:8000', `
                <div class="m-app">
                  <h5>Kişisel Bütçe Takipçisi</h5>
                  <div class="m-app-cards">
                    <div class="m-app-card inc"><small>Toplam Gelir</small><b>15.000 ₺</b></div>
                    <div class="m-app-card exp"><small>Toplam Gider</small><b>5.450 ₺</b></div>
                    <div class="m-app-card bal"><small>Kalan Bakiye</small><b>9.550 ₺</b></div>
                  </div>
                  <div class="m-app-body">
                    <div class="m-rows">
                      <div class="m-row"><span>Maaş</span><span class="p">+15.000 ₺</span></div>
                      <div class="m-row"><span>Kira (Fatura)</span><span class="m">−4.250 ₺</span></div>
                      <div class="m-row"><span>Market</span><span class="m">−1.200 ₺</span></div>
                    </div>
                    <svg class="m-donut" viewBox="0 0 120 120" aria-label="Temsili gider dağılımı pasta grafiği">
                      <circle cx="60" cy="60" r="44" fill="none" stroke="var(--surface-3)" stroke-width="18"/>
                      <circle cx="60" cy="60" r="44" fill="none" stroke="var(--accent)" stroke-width="18" stroke-dasharray="215 276" transform="rotate(-90 60 60)"/>
                      <circle cx="60" cy="60" r="44" fill="none" stroke="var(--accent-2)" stroke-width="18" stroke-dasharray="61 276" stroke-dashoffset="-215" transform="rotate(-90 60 60)"/>
                      <text x="60" y="64" text-anchor="middle" fill="var(--text)" font-size="13" font-family="var(--font-mono)">%78 Kira</text>
                    </svg>
                  </div>
                </div>
              `, { cls: 'm-browser', bar: '<span class="url">http://localhost:8000/index.html</span>', caption: '<b>Temsili tarayıcı önizlemesi:</b> Ajan hem uygulamayı çalıştırıp test eder hem de size canlı sonucunu gösterir.' })}`
            },
            {
              label: 'Hata Tespiti ve Düzeltme',
              html: `<div class="prose"><p>Eski yöntemde bir buton çalışmadığında hatayı kopyalayıp sohbet botuna anlatmanız gerekirdi. Antigravity\'de ajan tarayıcı konsolundaki veya terminaldeki hatayı kendisi okuyabilir, sorunun hangi dosyada olduğunu bulur, düzeltir ve testi yeniden çalıştırır.</p></div>
              ${H.duo(['Gözle gördüğünüz görsel veya mantıksal bir hatayı günlük dille söylemek ("Sil butonuna basınca toplam güncellenmiyor").'], ['İlgili dosyayı incelemek, hatayı bulup düzeltmek ve yeniden test edip doğrulamak.'])}`
            }
          ])}
        `
      },
      {
        id: 'ozellestirme',
        title: '6.4 Özelleştirme Yapıları: Rules, Workflows, Skills ve MCP',
        tocLabel: 'Özelleştirme',
        lead: 'Dört farklı kavram; her birinin amacı başka. Birbirine karıştırmadan, başlangıç seviyesinde örneklerle inceleyelim.',
        body: `
          <div class="grid-2">
            <div class="tile tile--line">
              <span class="k">RULES (KURALLAR)</span>
              <h4>Ajanın her zaman uyması gereken kalıcı kurallar</h4>
              <p>Projenizin "anayasası" gibidir. Her sohbette aynı şeyi tekrar yazmak yerine bir kez kural dosyasına (ör. <code>GEMINI.md</code>, <code>AGENTS.md</code> veya <code>.agents/rules/</code>) yazarsınız.</p>
              <p class="small muted mt-2"><strong>Örnek:</strong> "Tüm arayüz metinleri Türkçe olsun, para birimi ₺ kullanılsın ve harici kütüphane eklemeden önce bana sor."</p>
            </div>
            <div class="tile tile--line c2">
              <span class="k">SKILLS (YETENEKLER)</span>
              <h4>Belirli görevler için özel, çok adımlı prosedürler</h4>
              <p>Ajanın yalnızca ihtiyaç duyduğunda açıp okuduğu uzmanlık kılavuzlarıdır (<code>SKILL.md</code> klasör paketleri). Açık bir standarttır ve başka araçlarla da paylaşılabilir.</p>
              <p class="small muted mt-2"><strong>Örnek:</strong> "Proje bittiğinde standart bir README.md hazırlama ve kontrol listesi çalıştırma yeteneği."</p>
            </div>
            <div class="tile tile--line c4">
              <span class="k">WORKFLOWS <span class="pill legacy">Eski yaklaşım</span></span>
              <h4>Tekrarlanabilir iş akışları (Bugün Skills ile yapılıyor)</h4>
              <p>Antigravity\'nin önceki sürümlerinde <code>.agents/workflows/*.md</code> dosyalarıyla adım adım komut dizileri (slash komutları) yazılıyordu. Güncel Antigravity dokümantasyonu bu eski tek dosyalık yapıyı <strong>Skills</strong>\'e taşımayı önerir.</p>
              <p class="small muted mt-2"><strong>Not:</strong> Eski eğitimlerde "Workflow" görürseniz, bugün bunun modern karşılığının <strong>Skill</strong> olduğunu bilin.</p>
            </div>
            <div class="tile tile--line c3">
              <span class="k">MCP (MODEL CONTEXT PROTOCOL)</span>
              <h4>Harici araç ve hizmetlerle bağlantı standardı</h4>
              <p>Ajanın yalnızca bilgisayarınızdaki dosyalara değil; izninizle Google Takvim, Notion, veritabanları veya tasarım araçları gibi dış servislere de güvenli şekilde bağlanmasını sağlayan standarttır.</p>
              <p class="small muted mt-2"><strong>Örnek:</strong> "Antigravity\'ye MCP üzerinden Notion hesabını bağlayıp toplantı notlarını doğrudan okumak."</p>
            </div>
          </div>
          ${H.table(
            ['Yapı', 'Ne işe yarar?', 'Ne zaman devreye girer?', 'Başlangıç örneği'],
            [
              ['<strong>Rules</strong>', 'Kalıcı kurallar ve sınırlar', 'Sürekli veya belirlenen dosyalarda otomatik', '"Her zaman Türkçe yaz; silme öncesi sor."'],
              ['<strong>Skills</strong>', 'Tekrarlanabilir çok adımlı uzmanlık prosedürleri', 'Yalnızca ilgili görev geldiğinde (ihtiyaç anında)', '"Uygulamayı yayınlamadan önce 5 adımlı kontrol yap."'],
              ['<strong>Workflows</strong> <span class="pill legacy">Eski</span>', 'Eski tek dosyalık iş akışı dosyaları', 'Slash komutuyla (yerini Skills almıştır)', 'Eski <code>/kontrol-et</code> akışını Skill\'e taşımak'],
              ['<strong>MCP</strong>', 'Dış servis ve araçlara bağlantı köprüsü', 'Ajan dış bir servisten veri okurken/yazarken', 'Takvim, veritabanı veya doküman aracına bağlanmak']
            ]
          )}
          ${H.callout('tip', 'Başlangıç için hangisi gerekli?', '<p>İlk projenizi yaparken bunların <strong>hiçbirini</strong> kurmak zorunda değilsiniz! Önce doğal dille bir proje geliştirmeyi öğrenin (Modül 7); aynı kuralı üçüncü kez yazmaya başladığınızda <strong>Rules</strong> eklemek işinizi çok kolaylaştıracaktır.</p>')}
        `
      }
    ],
    sources: [
      { t: 'Google Antigravity — Getting Started', u: 'https://antigravity.google/docs/getting-started', d: 'Antigravity kurulumu ve temel arayüz kavramları.' },
      { t: 'Google Antigravity — Rules', u: 'https://antigravity.google/docs/rules', d: 'Kalıcı kural dosyalarının kapsamı ve kullanımı.' },
      { t: 'Google Antigravity — Skills', u: 'https://antigravity.google/docs/skills', d: 'Agent Skills yapısı ve eski Workflows yapısından geçiş.' },
      { t: 'Google Antigravity — Model Context Protocol (MCP)', u: 'https://antigravity.google/docs/mcp', d: 'Harici araç ve servis bağlantıları.' },
      { t: 'Google Antigravity — Browser Automation', u: 'https://antigravity.google/docs/ide/browser', d: 'Yerleşik tarayıcı ile önizleme ve test etme.' },
      { t: 'Model Context Protocol — Resmî Site', u: 'https://modelcontextprotocol.io/', d: 'MCP açık standardının teknik özeti.' }
    ],
    verified: 'Son doğrulama: Aralık 2026. Antigravity aktif geliştirilen bir üründür; menü adları ve görünüm ayrıntıları güncellemelerle değişebilir. Güncel bilgiler için yukarıdaki resmî dokümanlara bakın.'
  });
})(window.COURSE);
