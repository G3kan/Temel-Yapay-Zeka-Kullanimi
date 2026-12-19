/* Tüm promptların tek kaynağı.
   - [KÖŞELİ PARANTEZ] içindeki alanlar kullanıcının dolduracağı yerlerdir (sarı vurgulanır).
   - Satır başındaki [[role]] / [[context]] / [[task]] / [[constraint]] / [[format]] etiketleri
     yalnızca renklendirme içindir; kopyalanan metne dahil edilmez. */
window.COURSE = window.COURSE || { modules: [], prompts: {}, quizzes: {}, widgets: {}, sorters: {} };

(function (C) {
  const P = (id, o) => { C.prompts[id] = Object.assign({ id }, o); };

  /* ---------- Modül 1 — Temeller ---------- */
  P('m1-ask-1', {
    cat: 'Temeller', mod: 1, title: 'Deneme 1 · Kısa soru', file: 'soru-v1.txt',
    purpose: 'En kısa hâliyle soru sormanın ne tür bir cevap getirdiğini görmek.',
    tip: 'Cevabın ne kadar genel olduğuna dikkat edin. Sizin durumunuzu bilmeden yazılmıştır.',
    text: 'Verimli çalışmak için ne yapmalıyım?'
  });
  P('m1-ask-2', {
    cat: 'Temeller', mod: 1, title: 'Deneme 2 · Bağlam eklenmiş soru', file: 'soru-v2.txt',
    purpose: 'Aynı soruya kendi durumunuzu eklediğinizde cevabın nasıl değiştiğini görmek.',
    tip: 'İlk cevapla karşılaştırın: öneriler artık size mi özel?',
    text: 'Bir bankada müşteri temsilcisi olarak çalışıyorum. Gün içinde sürekli telefon ve e-posta geliyor, bu yüzden raporlarımı yazmaya odaklanamıyorum. Verimli çalışmak için ne yapmalıyım?'
  });
  P('m1-ask-3', {
    cat: 'Temeller', mod: 1, title: 'Deneme 3 · Bağlam + net çıktı', file: 'soru-v3.txt',
    purpose: 'Bağlamın yanına net bir çıktı beklentisi eklemenin etkisini görmek.',
    tip: 'Üç cevabı yan yana koyun. Fark, modelin "zekâsından" değil sizin verdiğiniz bilgiden geliyor.',
    text: 'Bir bankada müşteri temsilcisi olarak çalışıyorum. Gün içinde sürekli telefon ve e-posta geliyor, bu yüzden raporlarımı yazmaya odaklanamıyorum.\nBana yarın sabahtan itibaren uygulayabileceğim, 5 maddelik somut bir plan hazırla. Her madde en fazla 2 cümle olsun ve mesai saatleri içinde uygulanabilir olsun.'
  });
  P('m1-verify', {
    cat: 'Temeller', mod: 1, title: 'Doğrulama yardımcısı', file: 'dogrula.txt',
    purpose: 'Yapay zekânın verdiği bir cevabı kontrol ederken onu kendi cevabını sorgulamaya yönlendirmek.',
    tip: 'Bu prompt doğrulamanın yerini tutmaz; neyi kontrol etmeniz gerektiğini gösterir. Asıl kontrolü resmî kaynaktan yapın.',
    text: 'Az önce verdiğin cevabı gözden geçir:\n1. Hangi bilgilerden emin olduğunu, hangilerinden emin olmadığını ayrı ayrı belirt.\n2. Rakam, tarih, isim veya kanun maddesi içeren her ifadeyi listele.\n3. Bu ifadeleri hangi tür resmî kaynaktan doğrulamam gerektiğini yaz.\nBilmediğin bir şeyi uydurma; emin değilsen "emin değilim" de.'
  });

  /* ---------- Modül 2 — Prompt formülü ---------- */
  P('m2-bad', {
    cat: 'Prompt Formülü', mod: 2, title: 'Zayıf prompt', file: 'rapor-v1.txt',
    purpose: 'Bilgi eksikliği olan bir talebin nasıl göründüğünü hatırlamak için örnek.',
    tip: 'Yapay zekâ bu promptla hangi raporu, kime, ne uzunlukta yazacağını tahmin etmek zorunda kalır.',
    text: 'Bana bir rapor hazırla.'
  });
  P('m2-good', {
    cat: 'Prompt Formülü', mod: 2, title: 'Güçlü prompt · 5 unsurlu', file: 'rapor-v2.txt',
    purpose: 'Rol, bağlam, görev, kısıt ve çıktı formatının bir arada kullanıldığı şablon.',
    tip: 'Renkli satırlar formülün beş unsurunu gösterir. Kendi işinize uyarlarken sırasını korumak zorunda değilsiniz; önemli olan beşinin de bulunması.',
    text: '[[role]]Sen deneyimli bir satış analisti ve iş raporu yazarısın.\n[[context]]Bir kırtasiye zincirinde bölge müdürüyüm. Ekte ilk çeyreğin satış özetini paylaşıyorum: İstanbul şubeleri %12 büyüdü, Ankara %3 geriledi, online satışlar %25 arttı. Raporu genel müdürümüz okuyacak; vakti kısıtlı ve detaydan çok sonuç görmek istiyor.\n[[task]]Bu verilerle ilk çeyrek satış performansını değerlendiren bir rapor hazırla. Ankara\'daki gerilemenin olası nedenleri için 3 hipotez ve her biri için bir aksiyon önerisi ekle.\n[[constraint]]Tek sayfayı geçme. Elimde olmayan rakam uydurma; tahmin yaptığın yerleri "tahmin" diye işaretle. Teknik pazarlama jargonu kullanma.\n[[format]]Şu başlıkları kullan: Yönetici Özeti (3 madde), Bölge Karşılaştırması (tablo), Ankara İçin Hipotezler ve Aksiyonlar, Sonraki Adımlar.'
  });

  /* ---------- Modül 3 — Teknikler ---------- */
  P('m3-fewshot', {
    cat: 'Teknikler', mod: 3, title: 'Few-shot · Ürün açıklaması', file: 'ornekle-ogret.txt',
    purpose: 'İstediğiniz üslubu ve uzunluğu, tarif etmek yerine örnekle göstermek.',
    tip: 'İki-üç örnek genellikle yeterlidir. Örnekleriniz birbirine çok benzerse model de hep aynı kalıbı tekrar eder; biraz çeşitlilik bırakın.',
    text: 'Online mağazam için ürün açıklamaları yazıyorum. Aşağıdaki örneklerle aynı üslup, aynı uzunluk ve aynı yapıda yaz.\n\nÖrnek 1\nÜrün: Seramik kupa\nAçıklama: Sabah kahveniz artık daha keyifli. El yapımı seramik gövdesi ısıyı uzun süre korur, mat dokusu elinize rahatça oturur. Bulaşık makinesinde güvenle yıkanabilir.\n\nÖrnek 2\nÜrün: Keten masa örtüsü\nAçıklama: Sofranıza doğal bir dokunuş. Yüzde yüz keten kumaşı nefes alır, yıkandıkça yumuşar. Kırışık görünümü bilinçli bir tercih; ütü gerektirmez.\n\nŞimdi yaz:\nÜrün: [ÜRÜN ADI VE KISA ÖZELLİKLERİ]\nAçıklama:'
  });
  P('m3-steps', {
    cat: 'Teknikler', mod: 3, title: 'Önce plan, sonra uygulama', file: 'adim-adim.txt',
    purpose: 'Büyük bir işi tek seferde değil, kontrol edebileceğiniz parçalar hâlinde yaptırmak.',
    tip: 'Plan geldiğinde hemen "devam" demeyin. Eksik ya da gereksiz adımları belirtmek, sonraki her adımın kalitesini artırır.',
    text: 'Şirket içi bir eğitim sunumu hazırlamam gerekiyor. Konu: [SUNUM KONUSU]. Dinleyiciler: [KİMLER]. Süre: [DAKİKA].\n\nBu işi adım adım yapalım:\n1. Önce yalnızca sunumun ana akışını 5-7 başlık hâlinde öner. Başka bir şey yazma.\n2. Ben onay verdikten sonra her başlık için slayt içeriğini tek tek yazacağız.\n3. En sonda konuşmacı notlarını hazırlayacağız.\n\nŞimdi sadece 1. adımı yap ve onayımı bekle.'
  });
  P('m3-questions', {
    cat: 'Teknikler', mod: 3, title: 'Bana soru sorarak netleştir', file: 'soru-sordur.txt',
    purpose: 'Neyi anlatmanız gerektiğinden emin olmadığınızda, eksik bilgiyi yapay zekânın sormasını sağlamak.',
    tip: 'Soru sayısına sınır koyun. Sınır yoksa model bazen gereğinden fazla soru sorar.',
    text: 'Yeni bir iş için özgeçmişimi güncellemek istiyorum.\nBaşlamadan önce, sana en iyi sonucu verebilmem için ihtiyaç duyduğun bilgileri bana sor. En fazla 5 soru sor ve soruları tek tek değil, numaralı bir liste hâlinde bir kerede sor.\nBen cevapladıktan sonra özgeçmiş önerini hazırla.'
  });
  P('m3-format-table', {
    cat: 'Teknikler', mod: 3, title: 'Format · Karşılaştırma tablosu', file: 'format-tablo.txt',
    purpose: 'Birden fazla seçeneği aynı ölçütlerle yan yana görmek.',
    tip: 'Sütun başlıklarını siz belirleyin; model kendi seçtiği ölçütlere göre değil, sizin önemsediklerinize göre karşılaştırsın.',
    text: 'Telefonum için üç farklı mobil hat tarifesini karşılaştırmak istiyorum: [TARİFE 1], [TARİFE 2], [TARİFE 3].\nSonucu şu sütunlara sahip bir tablo olarak ver: Tarife | Aylık ücret | İnternet (GB) | Taahhüt süresi | Kimler için uygun?\nTablonun altına tek cümlelik bir öneri ekle. Bilmediğin değerleri boş bırak ve "kontrol edin" yaz.'
  });
  P('m3-format-exec', {
    cat: 'Teknikler', mod: 3, title: 'Format · Yönetici özeti', file: 'format-ozet.txt',
    purpose: 'Uzun bir metni, vakti kısıtlı bir yöneticinin 30 saniyede okuyacağı hâle getirmek.',
    tip: '"Yönetici özeti" ifadesi tek başına yeterince net değildir; uzunluğu ve başlıkları siz tanımlayın.',
    text: 'Aşağıdaki metinden bir yönetici özeti hazırla.\nKurallar:\n- En fazla 120 kelime.\n- İlk cümle ana sonucu söylesin.\n- Ardından "Neden önemli?" ve "Ne yapmalıyız?" başlıkları altında ikişer madde yaz.\n- Metinde olmayan bilgi ekleme.\n\nMetin:\n[METNİ BURAYA YAPIŞTIRIN]'
  });
  P('m3-format-email', {
    cat: 'Teknikler', mod: 3, title: 'Format · E-posta taslağı', file: 'format-eposta.txt',
    purpose: 'Konusu, hitabı ve kapanışı hazır, göndermeye yakın bir e-posta taslağı almak.',
    tip: 'Alıcıyla ilişkinizi (müşteri, yönetici, iş arkadaşı) belirtmek, hitap dilini doğru ayarlamanın en kolay yoludur.',
    text: 'Bir müşterimize, siparişinin 3 gün gecikeceğini bildiren bir e-posta yaz.\nÇıktıyı şu formatta ver:\nKonu: (en fazla 8 kelime)\nHitap:\nGövde: (en fazla 3 kısa paragraf: özür, neden, telafi önerisi)\nKapanış:\nÜslup: kibar, samimi ama resmî. Suçu başkasına atma.'
  });
  P('m3-format-json', {
    cat: 'Teknikler', mod: 3, title: 'Format · JSON (yapılandırılmış veri)', file: 'format-json.txt',
    purpose: 'Bir metinden bilgileri, Excel\'e veya başka bir programa aktarılabilecek düzenli bir yapıda çıkarmak.',
    tip: 'Alan adlarını ve boş değerlerin nasıl yazılacağını önceden söyleyin. Böylece her seferinde aynı yapıda çıktı alırsınız.',
    text: 'Aşağıdaki iş ilanı metninden bilgileri çıkar ve yalnızca JSON formatında ver. Açıklama ekleme.\nAlanlar: "pozisyon", "sirket", "sehir", "calisma_sekli", "deneyim_yili", "beklenen_beceriler" (liste).\nMetinde olmayan bilgi için null yaz.\n\nİlan metni:\n[İLAN METNİNİ BURAYA YAPIŞTIRIN]'
  });

  /* ---------- Modül 4 — Gerçek hayat senaryoları ---------- */
  P('s-summary', {
    cat: 'İş', mod: 4, title: 'Uzun dokümanı özetle', file: 'senaryo-01.txt',
    purpose: 'Onlarca sayfalık bir PDF\'i, raporu veya sözleşmeyi dakikalar içinde anlamak.',
    how: 'Önce kimin için ve hangi amaçla özet istediğinizi söylersiniz; model önemli olanı buna göre seçer. Sayfa numarası istemek, özetin doğruluğunu kontrol etmenizi kolaylaştırır.',
    tip: 'Belgeyi sohbete dosya olarak yükleyebiliyorsanız yükleyin. Kişisel veya gizli bilgi içeren belgeleri kurum politikanıza aykırı şekilde paylaşmayın.',
    text: 'Ekteki dokümanı [KİM İÇİN, ör. ekibime sunum yapacak bir proje yöneticisi] için özetle.\nAmacım: [NE İÇİN KULLANACAĞIM].\n\nŞu yapıyı kullan:\n1. Tek cümlelik ana fikir\n2. En önemli 5 nokta (her biri en fazla 2 cümle, ilgili sayfa numarasıyla)\n3. Dikkat edilmesi gereken riskler veya belirsizlikler\n4. Bana sorulabilecek 3 olası soru ve kısa cevapları\n\nDokümanda olmayan bilgi ekleme. Emin olmadığın yerleri belirt.',
    expected: 'Ana fikir: Rapor, şirketin 2027 yılında maliyetleri %8 azaltmayı hedeflediğini ve bunun için üç ana adım önerdiğini anlatıyor.\n\nEn önemli 5 nokta:\n1. Enerji giderleri toplam maliyetin %22\'sini oluşturuyor (s. 4).\n2. ...\n\nRiskler: Tedarikçi sözleşmelerinin yenilenme tarihi belirtilmemiş (s. 11).\n\nOlası sorular:\n- "Bu hedef hangi varsayıma dayanıyor?" → ...'
  });
  P('s-simplify', {
    cat: 'Öğrenme', mod: 4, title: 'Karmaşık metni sadeleştir', file: 'senaryo-02.txt',
    purpose: 'Hukuki, tıbbi veya teknik bir metni günlük dile çevirmek.',
    how: 'Hedef okuyucuyu tanımlamak (ör. "lise öğrencisi") sadeleştirme seviyesini belirler. Terimleri koruyup açıklamasını istemek, anlamın kaybolmasını önler.',
    tip: 'Sağlık, hukuk ve finans metinlerinde sadeleştirilmiş versiyon bilgi amaçlıdır; karar vermeden önce mutlaka bir uzmana danışın.',
    text: 'Aşağıdaki metni, konu hakkında hiçbir bilgisi olmayan bir yetişkinin anlayacağı şekilde sadeleştir.\n- Kısa cümleler kullan.\n- Teknik terimleri silme; ilk geçtikleri yerde parantez içinde açıkla.\n- Anlamı değiştirme, yorum katma.\n- Sonuna "Bu metinde benim için en önemli 3 şey" başlıklı bir bölüm ekle.\n\nMetin:\n[METNİ BURAYA YAPIŞTIRIN]',
    expected: 'Bu metin, kiracının kira sözleşmesini erken bitirmek isterse ne yapması gerektiğini anlatıyor.\n\nKiracı, sözleşmeyi bitirmeden en az 1 ay önce ev sahibine yazılı bildirim (imzalı bir mektup veya noter yoluyla gönderilen resmî bir yazı) yapmalı...\n\nBu metinde benim için en önemli 3 şey:\n1. Bildirim yazılı olmalı.\n2. ...'
  });
  P('s-email', {
    cat: 'İş', mod: 4, title: 'Zor e-postayı profesyonelleştir', file: 'senaryo-03.txt',
    purpose: 'Sinirli, aceleyle ya da çekinerek yazdığınız bir e-postayı net ve profesyonel hâle getirmek.',
    how: 'Kendi taslağınızı vermek, modelin sizin söylemek istediğinizi korumasını sağlar. İlişkiyi ve hedefi belirtmek tonu ayarlar. İki farklı ton istemek size seçenek sunar.',
    tip: 'Taslağa müşteri adı, sözleşme numarası gibi bilgiler koymanız gerekmiyorsa [MÜŞTERİ] gibi yer tutucular kullanın.',
    text: 'Aşağıdaki e-posta taslağımı daha profesyonel hâle getir.\nAlıcı: [ALICI, ör. ödemesi geciken bir müşteri]\nAmacım: [ör. ilişkiyi bozmadan ödemenin bu hafta yapılmasını sağlamak]\n\nKurallar:\n- Söylemek istediğim hiçbir bilgiyi çıkarma.\n- Suçlayıcı ifadeleri yumuşat ama net ol.\n- En fazla 150 kelime.\n- İki versiyon yaz: A) Daha resmî, B) Daha samimi.\n- Sonunda hangi ifadeleri neden değiştirdiğini 3 maddede açıkla.\n\nTaslağım:\n[TASLAĞINIZI BURAYA YAPIŞTIRIN]',
    expected: 'Versiyon A (Resmî)\nKonu: 2041 No\'lu Fatura Hakkında\nSayın [Müşteri],\n15 Kasım vadeli faturamızın ödemesinin henüz tarafımıza ulaşmadığını görüyoruz...\n\nVersiyon B (Samimi)\n...\n\nDeğişiklikler:\n1. "Hâlâ ödemediniz" → "henüz ulaşmadığını görüyoruz": suçlayıcı tonu kaldırdım.\n2. ...'
  });
  P('s-english', {
    cat: 'Öğrenme', mod: 4, title: 'İngilizce konuşma pratiği', file: 'senaryo-04.txt',
    purpose: 'Seviyenize uygun, hatalarınızı düzelten sabırlı bir İngilizce pratik partneri edinmek.',
    how: 'Rol yapma (role-play) ile gerçekçi bir senaryo kurarsınız. Düzeltmeleri her mesajın sonunda istemek, sohbetin akışını bozmadan öğrenmenizi sağlar.',
    tip: 'Sesli sohbet özelliği olan uygulamalarda aynı promptu sesli modda kullanarak konuşma pratiği de yapabilirsiniz.',
    text: 'You are a friendly English conversation partner. My level is [A2 / B1 / B2].\nLet\'s role-play: [SENARYO, ör. I am checking in at a hotel in London and there is a problem with my reservation].\n\nRules:\n- Use simple language suitable for my level.\n- Ask me one question at a time and wait for my answer.\n- After each of my messages, add a short "Correction" section: show my mistakes, the corrected sentence, and a one-line explanation in Turkish.\n- After 10 messages, give me a summary of my most common mistakes.\n\nStart the conversation.',
    expected: 'Receptionist: Good evening! Welcome to the Riverside Hotel. How can I help you?\n\n(Sen yazarsın: "I have reservation for two night.")\n\nReceptionist: Of course! May I have your name, please?\n\nCorrection:\n✗ I have reservation for two night.\n✓ I have a reservation for two nights.\nAçıklama: "reservation" sayılabilir isim olduğu için önüne "a" gelir; "two" çoğul olduğu için "nights" olmalı.'
  });
  P('s-learn', {
    cat: 'Öğrenme', mod: 4, title: 'Yeni bir konuyu sıfırdan öğren', file: 'senaryo-05.txt',
    purpose: 'Hiç bilmediğiniz bir konuyu (ör. bütçe yönetimi, Excel, yatırım temelleri) kişisel bir öğretmenle öğrenmek.',
    how: 'Mevcut seviyenizi ve hedefinizi söylemek, anlatımın derinliğini belirler. "Her bölümden sonra soru sor" talebi, okuduğunuzu anlayıp anlamadığınızı test eder.',
    tip: 'Anlamadığınız bir yerde "bunu 10 yaşındaki birine anlatır gibi tekrar anlat" demekten çekinmeyin.',
    text: 'Sen sabırlı ve iyi bir öğretmensin. [KONU] hakkında hiçbir şey bilmiyorum.\nHedefim: [ör. 2 hafta içinde kendi aylık bütçemi Excel\'de takip edebilmek].\nGünde [SÜRE] ayırabiliyorum.\n\n1. Önce konuyu 5-6 aşamalık bir öğrenme yol haritasına böl.\n2. Ardından ilk aşamayı günlük hayattan bir benzetmeyle anlat.\n3. Anlatımın sonunda anladığımı ölçmek için bana 2 soru sor ve cevabımı bekle.\nBen "devam" dedikçe bir sonraki aşamaya geç.',
    expected: 'Yol haritası:\n1. Bütçe nedir, neden tutulur?\n2. Gelir ve giderleri sınıflandırma\n3. Excel\'de ilk tablo\n4. Formüllerle toplam alma\n5. Grafikle görselleştirme\n6. Aylık değerlendirme alışkanlığı\n\nAşama 1: Bütçeyi bir su deposu gibi düşünün...\n\nSoru 1: Kira, sabit bir gider midir yoksa değişken mi? Neden?'
  });
  P('s-plan', {
    cat: 'Kişisel', mod: 4, title: 'Haftalık çalışma planı', file: 'senaryo-06.txt',
    purpose: 'Sınav, proje veya yoğun bir iş haftası için gerçekçi ve uygulanabilir bir plan çıkarmak.',
    how: 'Sabit meşguliyetlerinizi (iş, ders, aile) vermek, planın gerçek hayatınıza oturmasını sağlar. Tampon zaman istemek planın ilk aksilikte çökmesini önler.',
    tip: 'Planı aldıktan sonra "Çarşamba akşamım doldu, planı buna göre güncelle" gibi düzeltmelerle aynı sohbette ilerleyin.',
    text: 'Bana gelecek hafta için gerçekçi bir çalışma planı hazırla.\nHedefim: [ör. KPSS matematik konularından üçünü bitirmek]\nSabit meşguliyetlerim: [ör. Hafta içi 09:00-18:00 iş, Salı akşamı spor]\nGünlük en fazla [SAAT] saat çalışabilirim.\nEn verimli olduğum zaman: [SABAH / AKŞAM]\n\nKurallar:\n- Her gün için en az 1 saat boş tampon bırak.\n- 50 dakika çalışma + 10 dakika mola düzeninde planla.\n- Pazar gününü haftalık tekrar ve dinlenmeye ayır.\n\nÇıktıyı Gün | Saat | Konu | Hedef sütunlarından oluşan bir tablo olarak ver.',
    expected: '| Gün | Saat | Konu | Hedef |\n|---|---|---|---|\n| Pazartesi | 19:30-21:20 | Problemler | 20 soru çöz |\n| Salı | — | Spor günü | Dinlenme |\n| Çarşamba | 19:30-21:20 | Oran-orantı | Konu anlatımı + 15 soru |\n...\n| Pazar | 11:00-12:50 | Haftalık tekrar | Yanlış yapılan soruları gözden geçir |'
  });
  P('s-ideas', {
    cat: 'Kişisel', mod: 4, title: 'Fikir üret ve karşılaştır', file: 'senaryo-07.txt',
    purpose: 'Bir sorun için çok sayıda fikir üretip en uygun olanı ölçütlere göre seçmek.',
    how: 'Önce yargılamadan çok sayıda fikir istenir, ardından belirlediğiniz ölçütlerle puanlama yapılır. Bu, beyin fırtınası ile karar verme aşamasını birbirinden ayırır.',
    tip: 'Ölçütleri siz belirleyin. "Bütçe" sizin için en önemli ölçütse bunu açıkça söyleyin ya da ağırlık verin.',
    text: 'Çözmek istediğim durum: [ör. Küçük kafemize hafta içi öğleden sonra daha fazla müşteri çekmek]\nBütçem: [BÜTÇE]\n\n1. Önce birbirinden farklı 10 fikir üret. Bu aşamada fikirleri eleme.\n2. Sonra bu fikirleri şu ölçütlere göre 1-5 arasında puanla: Maliyet, Uygulama kolaylığı, Beklenen etki, Ne kadar sürede sonuç verir.\n3. Puanları bir tabloda göster ve toplam puana göre sırala.\n4. En yüksek puanlı 2 fikir için ilk hafta yapılacak 3 somut adımı yaz.',
    expected: '10 fikir:\n1. Öğle sonrası "kahve + tatlı" sabit fiyat menüsü\n2. Yakındaki ofislere sadakat kartı\n...\n\n| Fikir | Maliyet | Kolaylık | Etki | Süre | Toplam |\n|---|---|---|---|---|---|\n| Kahve + tatlı menüsü | 5 | 5 | 4 | 5 | 19 |\n...\n\nİlk hafta adımları (Kahve + tatlı menüsü):\n1. ...'
  });
  P('s-meeting', {
    cat: 'İş', mod: 4, title: 'Toplantı notlarından görev listesi', file: 'senaryo-08.txt',
    purpose: 'Dağınık toplantı notlarını, kimin neyi ne zamana kadar yapacağını gösteren net bir listeye çevirmek.',
    how: 'Notlardaki karar ve görev cümleleri ayıklanır, her görev bir kişiye ve tarihe bağlanır. Belirsiz kalanların ayrıca listelenmesi, takip edilmesi gereken soruları ortaya çıkarır.',
    tip: 'Çıktıyı ekibinize göndermeden önce kişi ve tarihleri mutlaka kontrol edin; notlarda açık olmayan bir şeyi model yanlış eşleştirmiş olabilir.',
    text: 'Aşağıdaki toplantı notlarını incele ve bir görev listesine dönüştür.\n\n1. Alınan kararları madde madde yaz.\n2. Görevleri şu tabloyla ver: Görev | Sorumlu | Son tarih | Öncelik (Yüksek/Orta/Düşük)\n3. Sorumlusu veya tarihi belirsiz görevleri ayrı bir "Netleştirilmesi gerekenler" listesinde göster. Bunlar için tahmin yapma.\n4. Ekibe gönderebileceğim 4-5 cümlelik bir toplantı özeti e-postası yaz.\n\nToplantı notları:\n[NOTLARI BURAYA YAPIŞTIRIN]',
    expected: 'Kararlar:\n- Yeni web sitesi lansmanı 15 Ocak\'a ertelendi.\n- ...\n\n| Görev | Sorumlu | Son tarih | Öncelik |\n|---|---|---|---|\n| Ana sayfa metinlerini tamamla | Elif | 5 Ocak | Yüksek |\n...\n\nNetleştirilmesi gerekenler:\n- Basın bülteni kim tarafından yazılacak? (sorumlu belirtilmemiş)'
  });

  /* ---------- Modül 7 — Antigravity proje promptları ---------- */
  P('m7-start-budget', {
    cat: 'Antigravity', mod: 7, title: 'Başlangıç promptu · Bütçe Takipçisi', file: 'baslangic-butce.md',
    purpose: 'Antigravity ajanına, Kişisel Bütçe Takipçisi uygulamasını sıfırdan geliştirme görevini vermek.',
    tip: 'Ajanın kod yazmadan önce plan sunmasını istemek (son satır), kontrolü sizde tutar.',
    text: '[[role]]Sen, yeni başlayanlara yardım eden deneyimli bir web geliştiricisisin.\n[[context]]Ben kod bilmiyorum. Kendi harcamalarımı takip etmek için basit bir "Kişisel Bütçe Takipçisi" web uygulaması istiyorum. Uygulama yalnızca benim bilgisayarımda, tarayıcıda çalışacak.\n[[task]]Bu klasörde aşağıdaki özelliklere sahip bir web uygulaması geliştir:\n[[task]]1. Gelir ekleme: tutar, açıklama ve tarih girilebilmeli.\n[[task]]2. Gider ekleme: tutar, açıklama, tarih ve kategori (Market, Fatura, Ulaşım, Eğlence, Diğer).\n[[task]]3. Toplam gelir, toplam gider ve kalan bakiye ekranın üstünde görünmeli.\n[[task]]4. Eklenen kayıtlar bir listede görünmeli ve silinebilmeli.\n[[task]]5. Giderlerin kategorilere göre dağılımını gösteren bir grafik olmalı.\n[[task]]6. Veriler tarayıcıda saklansın; sayfayı yenileyince kaybolmasın.\n[[constraint]]Sadece HTML, CSS ve JavaScript kullan; kurulum gerektiren bir araç kullanma. Tutar alanına negatif veya boş değer girilmesini engelle. Para birimi Türk lirası (₺) olsun ve arayüz tamamen Türkçe olsun.\n[[format]]Arayüz sade ve modern olsun, telefonda da düzgün görünsün. Gelirler yeşil, giderler kırmızı tonlarda gösterilsin.\n[[format]]Kod yazmaya başlamadan önce bana bir uygulama planı (Implementation Plan) sun ve onayımı bekle. İş bitince uygulamayı tarayıcıda açıp test et ve neyi test ettiğini bana özetle.'
  });
  P('m7-start-pomodoro', {
    cat: 'Antigravity', mod: 7, title: 'Başlangıç promptu · Pomodoro Zamanlayıcı', file: 'baslangic-pomodoro.md',
    purpose: 'Alternatif proje: odaklanarak çalışmaya yardım eden bir Pomodoro zamanlayıcısı geliştirmek.',
    tip: 'Pomodoro, 25 dakika odaklanıp 5 dakika mola vermeye dayanan bir çalışma yöntemidir. Süreleri kendinize göre değiştirebilirsiniz.',
    text: '[[role]]Sen, yeni başlayanlara yardım eden deneyimli bir web geliştiricisisin.\n[[context]]Ben kod bilmiyorum. Ders çalışırken odaklanmak için bir Pomodoro zamanlayıcısı istiyorum. Uygulama yalnızca tarayıcıda çalışacak.\n[[task]]Bu klasörde aşağıdaki özelliklere sahip bir web uygulaması geliştir:\n[[task]]1. 25 dakikalık odak ve 5 dakikalık mola süresi; her 4 odaktan sonra 15 dakikalık uzun mola.\n[[task]]2. Başlat, duraklat ve sıfırla butonları.\n[[task]]3. Kalan süreyi büyük rakamlarla ve dairesel bir ilerleme çubuğuyla göster.\n[[task]]4. Süre bitince sesli bir uyarı çal ve sekme başlığında kalan süreyi göster.\n[[task]]5. Bugün tamamlanan odak sayısını göster; sayfa yenilenince kaybolmasın.\n[[task]]6. Süreler ayarlar bölümünden değiştirilebilsin.\n[[constraint]]Sadece HTML, CSS ve JavaScript kullan; kurulum gerektiren bir araç kullanma. Arayüz tamamen Türkçe olsun.\n[[format]]Sade, dikkat dağıtmayan bir tasarım olsun; odak ve mola modları farklı renklerle ayrılsın; telefonda da düzgün görünsün.\n[[format]]Kod yazmaya başlamadan önce bana bir uygulama planı (Implementation Plan) sun ve onayımı bekle. İş bitince uygulamayı tarayıcıda açıp test et ve neyi test ettiğini bana özetle.'
  });
  P('m7-fix-color', {
    cat: 'Antigravity', mod: 7, title: 'İyileştirme · Buton renkleri', file: 'iterasyon-1.txt',
    purpose: 'Görsel bir değişikliği net tarif ederek istemek.',
    tip: '"Daha güzel yap" yerine neyi, nasıl değiştirmek istediğinizi söyleyin.',
    text: 'Butonların rengini değiştir: "Ekle" butonları koyu lacivert (#1e3a8a) olsun, üzerine gelince biraz açılsın. "Sil" butonları kırmızı çerçeveli ve içi boş olsun. Diğer hiçbir şeyi değiştirme.'
  });
  P('m7-fix-mobile', {
    cat: 'Antigravity', mod: 7, title: 'İyileştirme · Mobil görünüm', file: 'iterasyon-2.txt',
    purpose: 'Uygulamanın telefon ekranında düzgün görünmesini sağlamak.',
    tip: 'Ajandan değişiklik sonrası farklı ekran genişliklerinde ekran görüntüsü almasını isteyerek sonucu kendiniz de görün.',
    text: 'Uygulamanın mobil ekranlarda düzgün görünmesini sağla. 375 piksel genişliğinde yatay kaydırma olmasın, butonlar parmakla rahat basılacak büyüklükte olsun, özet kartları alt alta dizilsin. Değişiklikten sonra uygulamayı tarayıcıda telefon boyutunda açıp kontrol et.'
  });
  P('m7-fix-colors', {
    cat: 'Antigravity', mod: 7, title: 'İyileştirme · Gelir/gider renkleri', file: 'iterasyon-3.txt',
    purpose: 'Bilgiyi renkle daha okunur hâle getirmek.',
    tip: 'Renk körlüğü olan kullanıcılar için renge ek olarak + / − işareti istemek iyi bir alışkanlıktır.',
    text: 'Listede gelir ve giderleri farklı renklerle göster: gelirler yeşil ve başında "+", giderler kırmızı ve başında "−" işaretiyle görünsün. Bakiye negatife düşerse bakiye kartı da kırmızı olsun.'
  });
  P('m7-fix-chart', {
    cat: 'Antigravity', mod: 7, title: 'İyileştirme · Grafik ekle', file: 'iterasyon-4.txt',
    purpose: 'Verileri görselleştirmek için yeni bir özellik eklemek.',
    tip: 'Yeni bir özellik isterken, mevcut özelliklerin bozulmamasını da açıkça isteyin.',
    text: 'Grafik ekle: Son 6 ayın toplam gelir ve giderlerini ay ay karşılaştıran bir sütun grafiği istiyorum. Grafik mevcut kategori grafiğinin altında yer alsın. Mevcut özelliklerin hiçbirini bozma ve iş bitince grafiğin doğru verilerle çizildiğini test et.'
  });
  P('m7-fix-calc', {
    cat: 'Antigravity', mod: 7, title: 'İyileştirme · Hesaplama kontrolü', file: 'iterasyon-5.txt',
    purpose: 'Ajanın hesaplamaları sistematik olarak test etmesini sağlamak.',
    tip: 'Test senaryosunu kendiniz vermek, ajanın "çalışıyor" demesini somut bir kanıta bağlar.',
    text: 'Hesaplama hatalarını kontrol et. Şu senaryoyu uygulamada adım adım dene ve sonuçları bana tablo olarak raporla:\n1. 15.000 ₺ maaş geliri ekle.\n2. 4.250,50 ₺ kira (Fatura) ve 1.200 ₺ market gideri ekle.\n3. Beklenen bakiye: 9.549,50 ₺.\n4. Market giderini sil; beklenen bakiye: 10.749,50 ₺.\nKuruşlu tutarlarda yuvarlama hatası olup olmadığını özellikle kontrol et. Hata bulursan düzelt ve testi tekrarla.'
  });
  P('m7-plan-review', {
    cat: 'Antigravity', mod: 7, title: 'Plan geri bildirimi', file: 'plan-yorumu.txt',
    purpose: 'Ajanın sunduğu planda eksik veya istemediğiniz noktaları düzeltmek.',
    tip: 'Plan aşamasında yapılan bir düzeltme, kod yazıldıktan sonra yapılan düzeltmeden çok daha ucuzdur.',
    text: 'Planı inceledim. Şu değişikliklerle devam et:\n1. [EKSİK ÖZELLİK, ör. Kayıtları aya göre filtreleme] planda yok, ekle.\n2. [İSTEMEDİĞİN ŞEY, ör. Kullanıcı girişi] gerekmiyor, çıkar.\n3. Harici bir kütüphane kullanacaksan neden gerektiğini açıkla.\nGüncellenmiş planı göster; onay vermeden kod yazma.'
  });

  /* ---------- Modül 8 — Güvenlik ---------- */
  P('m8-explain-cmd', {
    cat: 'Antigravity', mod: 8, title: 'Komutu çalıştırmadan önce açıkla', file: 'guvenlik.txt',
    purpose: 'Anlamadığınız bir terminal komutunu onaylamadan önce ajandan sade bir açıklama istemek.',
    tip: 'Açıklama sizi ikna etmiyorsa komutu reddedin. Reddetmek hiçbir şeyi bozmaz; ajan başka bir yol önerir.',
    text: 'Çalıştırmak istediğin bu komutu onaylamadan önce bana açıkla:\n1. Bu komut tam olarak ne yapıyor? (Teknik olmayan bir dille)\n2. Hangi dosya veya klasörleri değiştiriyor ya da siliyor?\n3. İnternetten bir şey indiriyor mu?\n4. Geri alınabilir mi?\n5. Bu komut olmadan aynı işi daha güvenli bir yolla yapabilir miyiz?'
  });
})(window.COURSE);
