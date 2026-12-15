# Geliştirme Süreci ve Prompt Günlüğü (`prompts.md`)

Bu belge, **Neon Refleks** mobil oyununun yapay zekâ destekli geliştirme sürecini, kullanılan ana promptu, alınan teknik/tasarım kararlarını ve test aşamalarını özetlemektedir.

---

## 1. Ana Prompt (Başlangıç İsteği)

Projeyi başlatmak için verilen temel gereksinim promptu:

> "Expo Snack (snack.expo.dev) üzerinde Expo Go ile çalışacak bir mobil oyun yapmanı istiyorum.
> Kurallar ve gereksinimler:
> - Tüm uygulama tek bir `App.js` dosyasında olmalı.
> - Oyun arayüzü ve mantığı HTML, CSS ve JavaScript olarak yazılıp `react-native-webview` bileşeni içinde `source={{ html: ... }}` şeklinde gömülmeli. (Dışarıdan lokal dosya import edilmemeli).
> - Oyun fikri: 'Neon Refleks' adında 20 saniyelik bir refleks oyunu. Ekranda rastgele konumlarda çıkan neon hedeflere dokunarak puan kazanılıyor, yanlış yere basınca süre 1 saniye azalıyor. Süre bitince oyuncu adını yazıp skorunu kaydedebiliyor ve ekranda 'En İyi 10 Skor' listesi görünüyor. Tasarım mobil uyumlu, modern ve karanlık temalı olsun.
> - Veritabanı: HTML içinde `@supabase/supabase-js` CDN (`https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`) kullanarak Supabase'e bağlan. Tablo adı `skorlar`, sütunlar `oyuncu_adi` (`text`) ve `puan` (`int4`). Sadece `select` ve `insert` işlemleri yapılsın.
> - Kodun en üstünde `const SUPABASE_URL = 'BURAYA_URL';` ve `const SUPABASE_KEY = 'BURAYA_KEY';` değişkenleri yer tutucu olarak dursun.
> - Ayrıca proje klasörüne ödev teslimi için `README.md` (oyun açıklaması, kurulum ve Snack linki alanı) ve `prompts.md` (bu süreci anlatan taslak) dosyalarını da oluştur."

---

## 2. Mimari ve Tasarım Kararları

Gereksinimler doğrultusunda geliştirme sırasında şu kararlar alındı:

1. **Tek Dosyada Expo Go Uyumluluğu:**
   - Yalnızca `react`, `react-native` ve `react-native-webview` kullanıldı; yerel görsel veya ses dosyası eklenmeden her şey `App.js` içindeki `GAME_HTML` şablonuna yerleştirildi.
   - Android durum çubuğu (StatusBar) ve iOS çentik (SafeAreaView) uyumu için koyu arka plan (`#05070e`) ve üst boşluk koruması eklendi.

2. **Karanlık Tema ve Neon Arcade Arayüzü:**
   - Derin koyu arka plan üzerinde ince siber ızgara (grid), parlak cam görünümlü üst HUD (Skor, Kalan Süre, Ses Aç/Kapa, azalan süre çubuğu) ve dönen nişangâhlı neon hedefler tasarlandı.
   - Mobilde anlık tepki için `click` yerine `pointerdown` kullanıldı; yanlış basışlarda kırmızı kenar parlaması, hafif ekran titreşimi ve `-1.0 sn` yüzen etiketi eklendi.
   - Harici dosya gerektirmemesi için ses efektleri Web Audio API ile tarayıcı içinde sentezlendi.

3. **Güvenli ve Erişilebilir Form + Liderlik Tablosu:**
   - Oyuncu adı formu mobilde iOS otomatik yakınlaştırmasını engellemek için en az `16px` (`max(1rem, 1em)`) yazı tipi boyutuyla ve `48px+` dokunma hedefiyle yapılandırıldı.
   - Supabase'ten gelen oyuncu adları `innerHTML` yerine `document.createElement` ve `textContent` ile DOM'a yazılarak XSS riski önlendi.
   - Supabase anahtarları henüz girilmediğinde uygulamanın bozulmaması için otomatik **Yerel Demo** modu eklendi; geçerli URL ve Key girildiğinde doğrudan Supabase `skorlar` tablosuna `select` ve `insert` sorguları çalışır.

---

## 3. Doğrulama ve İterasyon Adımları

- `App.js` dosyasının sözdizimi ve gömülü HTML/JS bloğunun çalışma hatasızlığı kontrol edildi.
- Mobil viewport yüksekliği için `100vh` geri dönüşlü `100dvh` düzenlemesi yapıldı.
- iOS WKWebView `about:blank` ortamında `localStorage` kısıtlaması olasılığına karşı bellek içi (in-memory) demo yedeği eklendi.
- Teslim dosyaları (`README.md` ve `prompts.md`) Supabase SQL/RLS kurulum adımlarıyla birlikte tamamlandı.

---

## 4. Öğrenci Notları / Eklenen İterasyonlar *(İsteğe Bağlı)*

*(Expo Snack ve Supabase bağlantısını kendi hesabınızda test ettikten sonra yaşadığınız adımları veya eklediğiniz düzenlemeleri buraya not edebilirsiniz.)*

- [ ] Supabase projesi oluşturuldu ve `skorlar` tablosu kuruldu.
- [ ] `SUPABASE_URL` ve `SUPABASE_KEY` bilgileri `App.js` içine girildi.
- [ ] Expo Snack linki oluşturuldu ve Expo Go ile fiziksel cihazda test edildi.
- [ ] Liderlik tablosuna test skoru kaydedilerek `En İyi 10 Skor` sıralaması doğrulandı.
