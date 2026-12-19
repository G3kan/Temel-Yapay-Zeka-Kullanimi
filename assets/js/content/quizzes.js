/* Tüm modül sonu hızlı kontrolleri ve Modül 8 final quizi.
   Cevaplar kullanıcı seçim yapmadan gösterilmez (app.js tarafından yönetilir). */
window.COURSE = window.COURSE || { modules: [], prompts: {}, quizzes: {}, widgets: {}, sorters: {} };

(function (C) {
  C.quizzes.m1 = {
    questions: [
      {
        q: 'Bir büyük dil modeli (LLM) emin olmadığı bir konuda kendinden çok emin bir şekilde yanlış tarih ve kaynak uyduruyorsa, bu duruma ne ad verilir?',
        options: [
          'Veri yedekleme (Backup)',
          'Halüsinasyon (Hallucination)',
          'Otomatik tamamlama hatası',
          'Bağlam penceresi taşması'
        ],
        answer: 1,
        explain: 'Halüsinasyon, modelin elinde kesin bilgi olmadığı hâlde dil kalıplarına dayanarak kulağa çok mantıklı gelen ama gerçekte yanlış bilgiler üretmesidir. Bu yüzden kritik bilgileri mutlaka doğrulamalısınız.'
      },
      {
        q: 'Aşağıdaki durumlardan hangisinde yapay zekânın verdiği cevabı mutlaka resmî bir dış kaynaktan doğrulamanız gerekir?',
        options: [
          'Bir arkadaşınıza doğum günü tebrik mesajı yazdırırken',
          'Bir fikri farklı açılardan beyin fırtınası yaparken',
          'Vergi mevzuatı veya ilaç dozu hakkında bilgi alırken',
          'Uzun bir metnin dil bilgisini kontrol ettirirken'
        ],
        answer: 2,
        explain: 'Sağlık, hukuk, finans, resmî mevzuat ve güncel olaylar yüksek riskli alanlardır. Yapay zekâ bu konularda eski veya hatalı bilgi verebilir; karar vermeden önce resmî kaynaklara veya uzmanlara başvurulmalıdır.'
      }
    ]
  };

  C.quizzes.m2 = {
    questions: [
      {
        q: '"Teknik terim kullanma, 200 kelimeyi geçme ve elinde olmayan rakamları uydurma." Bu ifade, 5 unsurlu prompt formülünde hangi bölüme girer?',
        options: [
          'Rol (Role)',
          'Bağlam (Context)',
          'Kısıtlar (Constraints)',
          'Görev (Task)'
        ],
        answer: 2,
        explain: 'Kısıtlar (Constraints), yapay zekânın nelerden kaçınması gerektiğini ve sınırlarını (uzunluk, ton, yasaklı ifadeler vb.) belirler.'
      },
      {
        q: 'Aynı işi yaptırmak için "Bana bir rapor hazırla" yerine rol, bağlam, görev, kısıt ve format eklemek neden sonucu belirgin şekilde iyileştirir?',
        options: [
          'Çünkü uzun promptlar yapay zekâyı daha hızlı çalıştırır',
          'Çünkü modelin tahmin etmek zorunda kaldığı belirsizlikleri ortadan kaldırır',
          'Çünkü yapay zekâ sadece 50 kelimeden uzun mesajları ciddiye alır',
          'Çünkü kısa promptlar internete bağlanmaz'
        ],
        answer: 1,
        explain: 'Belirsizlik azaldıkça model ortalama ve genel geçer cevaplar üretmek yerine, doğrudan sizin durumunuza ve ihtiyacınıza uygun bir çıktı hazırlar.'
      }
    ]
  };

  C.quizzes.m3 = {
    questions: [
      {
        q: 'Markanızın kendine özgü sıcak ve kısa üslubunu yapay zekâya en doğru şekilde aktarmak istiyorsunuz. Hangi teknik en etkilidir?',
        options: [
          'Örnek Verme (Few-Shot Prompting)',
          'JSON formatında çıktı istemek',
          'Tek cümlelik genel bir soru sormak',
          'Aynı promptu üç kez art arda göndermek'
        ],
        answer: 0,
        explain: 'Üslup ve ton, sıfatlarla tarif etmekten çok 2-3 gerçek örnekle gösterildiğinde çok daha isabetli şekilde taklit edilir.'
      },
      {
        q: 'Ne anlatmanız gerektiğinden tam emin olmadığınız bir konuda (ör. kariyer değişikliği planı) hangi teknik eksik bilgileri hızla ortaya çıkarır?',
        options: [
          'Soru Sordurma Tekniği ("Başlamadan önce bana en fazla 5 soru sor")',
          'Sadece tablo formatı istemek',
          'Modelden tek seferde 10 sayfalık metin istemek',
          'Rol vermeden kısa bir başlık yazmak'
        ],
        answer: 0,
        explain: 'Soru sordurma tekniği, sizin aklınıza gelmeyen kritik bağlamı yapay zekânın size sormasını sağlar. Böylece çok daha kişisel ve isabetli bir sonuç alırsınız.'
      }
    ]
  };

  C.quizzes.m4 = {
    questions: [
      {
        q: 'Hazır bir prompt şablonunu (ör. toplantı notlarından görev listesi çıkarma) kullanırken en iyi sonucu almak için ne yapmalısınız?',
        options: [
          'Şablonu hiç değiştirmeden, köşeli parantezlerle birlikte göndermek',
          'Köşeli parantez içindeki yer tutucuları kendi bağlamınızla doldurup, çıkan sonuçtaki tarih ve sorumlu bilgilerini kontrol etmek',
          'Tüm gizli şirket şifrelerini bağlam olsun diye metne eklemek',
          'Çıktıyı okumadan doğrudan tüm ekibe e-posta ile iletmek'
        ],
        answer: 1,
        explain: 'Şablonlardaki [KÖŞELİ PARANTEZ] alanları kendi durumunuzla doldurulmalıdır. Çıktı üretildikten sonra özellikle kişi, tarih ve sayısal detaylar mutlaka gözden geçirilmelidir.'
      }
    ]
  };

  C.quizzes.m5 = {
    questions: [
      {
        q: 'Klasik bir sohbet botu (Chatbot) ile bir Yapay Zekâ Ajanı (AI Agent) arasındaki en temel fark nedir?',
        options: [
          'Chatbot sadece İngilizce konuşur, Agent Türkçe konuşur',
          'Chatbot yalnızca metin yanıtı üretir; Agent ise plan yapabilir, araçlar kullanarak dosya düzenleyebilir, komut çalıştırabilir ve sonucu test edebilir',
          'Agent kullanmak için mutlaka ileri seviye yazılım mühendisi olmak gerekir',
          'Chatbot internete bağlanamaz, Agent her zaman internete bağlıdır'
        ],
        answer: 1,
        explain: 'Yapay zekâ ajanı yalnızca öneri metni yazmakla kalmaz; sizin onayınızla çalışma klasöründeki dosyaları oluşturur, terminal komutlarını çalıştırır ve tarayıcıda test ederek çok adımlı işleri tamamlar.'
      },
      {
        q: 'Bir AI Agent çalışırken insan denetimi ve onay mekanizması neden önemlidir?',
        options: [
          'Çünkü ajanlar bazen yanlış dosyayı değiştirebilir veya istenmeyen bir komut çalıştırabilir; son karar her zaman insanda olmalıdır',
          'Çünkü onay vermeden bilgisayar kapanır',
          'Çünkü ajanlar sadece tek bir dosya okuyabilir',
          'Sadece kurumsal şirketler için gereklidir, bireysel projelerde gerek yoktur'
        ],
        answer: 0,
        explain: 'Ajanlar çok yeteneklidir ama kusursuz değildir. Dosya değişiklikleri, uygulama planları ve terminal komutları üzerinde insan denetimi her ölçekteki projede güvenliğin temelidir.'
      }
    ]
  };

  C.quizzes.m6 = {
    questions: [
      {
        q: 'Antigravity\'de ajanın her zaman uymasını istediğiniz kalıcı bir kural (ör. "Arayüz metinleri her zaman Türkçe olsun") tanımlamak için hangi yapıyı kullanırsınız?',
        options: [
          'Walkthrough',
          'Rules (Kurallar)',
          'MCP (Model Context Protocol)',
          'Browser önizleme'
        ],
        answer: 1,
        explain: 'Rules (Kurallar), projenizde veya genel olarak ajanın uyması gereken kalıcı sınırları ve standartları belirler. Skills çok adımlı prosedürler, MCP ise harici servis bağlantıları içindir.'
      },
      {
        q: 'Ajan bir göreve başlamadan önce hazırladığı Implementation Plan (Uygulama Planı) çıktısı ne işe yarar?',
        options: [
          'Uygulama bittikten sonra kullanıcıya gönderilen faturadır',
          'Kod yazılmadan önce ajanın ne yapacağını görmenizi, eksik/yanlış adımlara yorum bırakıp onaylamanızı sağlar',
          'Sadece hata oluştuğunda açılan bir hata günlüğüdür',
          'Tarayıcı geçmişini kaydeden dosyadır'
        ],
        answer: 1,
        explain: 'Implementation Plan, ajan henüz dosyalara dokunmadan önce rotayı görmenizi ve yönlendirmenizi sağlar. Yanlış bir yaklaşımı plan aşamasında düzeltmek çok daha hızlı ve güvenlidir.'
      }
    ]
  };

  C.quizzes.m7 = {
    questions: [
      {
        q: 'İlk projenizi geliştirirken ajana "Daha güzel yap" demek yerine "Ekle butonu koyu lacivert olsun, 375px mobil ekranda yatay taşma olmasın" demek neden daha iyi sonuç verir?',
        options: [
          'Çünkü somut ve ölçülebilir istekler ajanın neyi değiştireceğini ve nasıl test edeceğini netleştirir',
          'Çünkü ajanlar "güzel" kelimesini anlamaz',
          'Çünkü renk kodu vermeden CSS dosyası oluşturulamaz',
          'Çünkü kısa cümleler hata verir'
        ],
        answer: 0,
        explain: 'Doğal dil ile geliştirme yaparken (Vibe Coding / Agentic Development) ne kadar somut, gözlemlenebilir ve test edilebilir istekler verirseniz, ajan o kadar isabetli değişiklik yapar.'
      },
      {
        q: 'Ajan uygulamanızı bitirdiğini söylediğinde son kontrol aşamasında ne yapmalısınız?',
        options: [
          'Ajan test ettiğini söylediyse açıp bakmaya gerek yoktur',
          'Uygulamayı kendiniz de açıp temel senaryoları (ör. gelir/gider ekleme, silme, mobil görünüm) elle denemelisiniz',
          'Tüm dosyaları silip baştan yazdırmalısınız',
          'Sadece dosya isimlerine bakmanız yeterlidir'
        ],
        answer: 1,
        explain: 'Ajanın otomatik testleri büyük kolaylık sağlar; ancak son kullanıcı gözüyle hesaplamaları, butonları ve mobil görünümü bizzat kontrol etmek her zaman sizin sorumluluğunuzdur.'
      }
    ]
  };

  /* ---------- Modül 8 — Final Mini Quiz (2 LLM/Prompt + 2 Antigravity/Agent) ---------- */
  C.quizzes.final = {
    questions: [
      {
        mod: 1,
        q: '[LLM & Prompt] Bir yapay zekâ sohbet botundan güncel bir yasal düzenleme hakkında cevap aldınız. En doğru davranış hangisidir?',
        options: [
          'Cevap çok akıcı ve profesyonel yazıldığı için doğrudan kullanmak',
          'Cevabı başka bir sohbet botuna kopyalayıp onaylatmak yeterli',
          'Verilen madde numaralarını ve bilgileri ilgili resmî kurum kaynağından doğrulamak',
          'Promptu İngilizce yazıp tekrar sormak; İngilizce cevaplar her zaman doğrudur'
        ],
        answer: 2,
        explain: 'Büyük dil modelleri dil fark etmeksizin kendinden emin bir üslupla yanlış bilgi (halüsinasyon) üretebilir. Hukuk, sağlık ve finans gibi kritik bilgiler mutlaka resmî kaynaklardan doğrulanmalıdır.'
      },
      {
        mod: 2,
        q: '[LLM & Prompt] Aşağıdaki promptlardan hangisi 5 unsurlu etkili prompt yaklaşımına en yakındır?',
        options: [
          '"Satış raporu yaz."',
          '"Bana çok iyi, profesyonel ve harika bir satış raporu hazırla lütfen."',
          '"Deneyimli bir satış analisti gibi davran. Ekteki 3 aylık bölge verilerini genel müdür için özetle. Veri uydurma, 1 sayfayı geçme. Yönetici özeti, tablo ve 3 aksiyon önerisi başlıklarını kullan."',
          '"Satış raporu nasıl yazılır, uzun uzun anlat."'
        ],
        answer: 2,
        explain: 'Üçüncü seçenek Rol (satış analisti), Bağlam (3 aylık veri, genel müdür), Görev (özetle), Kısıtlar (veri uydurma, 1 sayfa) ve Çıktı Formatı (başlıklar ve tablo) unsurlarının tamamını içerir.'
      },
      {
        mod: 6,
        q: '[Antigravity & Agent] Antigravity\'de bir ajan size kod yazmaya başlamadan önce bir Implementation Plan sundu ve planda istemediğiniz bir özellik fark ettiniz. Ne yapmalısınız?',
        options: [
          'Önce onaylayıp bitmesini beklemek, sonra dosyaları elle silmek',
          'Plan üzerinde ilgili noktaya yorum bırakarak veya mesajla değişikliği isteyerek planı güncelletip ondan sonra onaylamak',
          'Uygulamayı kapatıp yeni bir bilgisayar kullanmak',
          'Planı dikkate almadan başka bir sohbet açmak'
        ],
        answer: 1,
        explain: 'Implementation Plan\'ın amacı tam olarak budur: kod yazılmadan önce ajanın yaklaşımını görmek, eksik veya fazla adımları düzeltmek ve ancak plan içinize sindiğinde onay (Proceed) vermektir.'
      },
      {
        mod: 8,
        q: '[Antigravity & Agent] Ajan terminalde ne yaptığını anlamadığınız ve klasör dışındaki dosyalara dokunan bir komut çalıştırmak için sizden onay istedi. Ne yapmalısınız?',
        options: [
          'Zaman kaybetmemek için hemen onaylamak; ajan en iyisini bilir',
          'Onaylamadan önce ajandan komutun ne yaptığını, hangi dosyaları etkilediğini ve geri alınıp alınamayacağını açıklamasını istemek; emin değilseniz reddetmek',
          'Tüm güvenlik izinlerini kapatıp otomatik moda geçmek',
          'API anahtarlarınızı ve parolalarınızı sohbete yazarak ajana yardım etmek'
        ],
        answer: 1,
        explain: 'Anlamadığınız hiçbir terminal komutunu körü körüne onaylamayın. Ajandan sade bir açıklama isteyin; gerekirse reddedin ve daha güvenli bir alternatif isteyin. İnsan denetimi asla tamamen devre dışı bırakılmamalıdır.'
      }
    ]
  };
})(window.COURSE);
