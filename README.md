# YZ Atölyesi — Sıfırdan Yapay Zekâ Kullanımı ve Google Antigravity Eğitimi

ChatGPT, Google Gemini ve Claude gibi yapay zekâ sohbet botlarını günlük hayatta daha verimli kullanmayı ve **Google Antigravity** ortamında yapay zekâ ajanlarıyla ilk web projesini geliştirmeyi öğreten, tamamen Türkçe ve etkileşimli statik web eğitim platformu.

## Özellikler

- **2 Ana Bölüm, 8 Kapsamlı Modül:**
  - **Bölüm 01 — Prompt & LLM:** Yapay zekâ nasıl çalışır, 5 unsurlu prompt formülü, 4 temel teknik ve 8 gerçek hayat senaryosu.
  - **Bölüm 02 — Agentic Development:** Chatbot'tan AI Agent'a geçiş, Google Antigravity arayüzü ve özellikleri, sıfırdan proje geliştirme (Kişisel Bütçe Takipçisi / Pomodoro) ve güvenlik + final quizi.
- **İnteraktif Öğrenme Bileşenleri:** Kelime tahmini demosu, 5 unsurlu canlı Prompt Builder, kendi promptunu oluşturma formu, Prompt Lab (filtre + arama + tek tıkla kopyalama), plan inceleme simülasyonu, animasyonlu akış diyagramları, sınıflandırma alıştırmaları, kaydedilen kontrol listeleri ve puanlamalı quiz motoru.
- **Sıfır Kurulum & GitHub Pages Uyumlu:** Saf HTML5, CSS3 ve Vanilla JavaScript ile geliştirilmiştir; derleme (build) veya sunucu gerektirmez. Koyu (varsayılan) ve açık tema desteği vardır; ilerleme tarayıcıda (`localStorage`) saklanır.

## Yerelde Çalıştırma

Doğrudan `index.html` dosyasına çift tıklayarak tarayıcıda açabilir veya yerel bir sunucu başlatabilirsiniz:

```bash
python3 -m http.server 8000
```

Ardından tarayıcınızda `http://localhost:8000` adresini açın.

## GitHub Pages Üzerinde Yayınlama

1. GitHub'da yeni bir depo (repository) oluşturun (ör. `yapay-zeka-egitimi`).
2. Proje klasöründe şu komutları çalıştırın:

```bash
git init
git add .
git commit -m "İlk eğitim materyali"
git branch -M main
git remote add origin REPOSITORY_URL
git push -u origin main
```

3. GitHub deponuzda **Settings → Pages** bölümüne gidin.
4. **Source** olarak **Deploy from a branch**, dal olarak **main** ve klasör olarak **/ (root)** seçip **Save** butonuna basın.
5. Birkaç dakika içinde siteniz `https://<kullanici-adiniz>.github.io/<depo-adiniz>/` adresinde yayında olacaktır.
