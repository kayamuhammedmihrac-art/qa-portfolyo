# QA Test Planı — Swag Labs (saucedemo.com)

## 1. Amaç ve kapsam

Bu test planı, herkese açık **Swag Labs** demo alışveriş sitesinde (https://www.saucedemo.com) manuel test yaklaşımını ve bulguların nasıl raporlandığını göstermek amacıyla hazırlanmıştır. Amaç, gerçek bir müşteri projesini değil; test tasarımı, uygulama ve hata raporlama becerisini sergilemektir.

**Kapsam içi:**

- Giriş / oturum açma (standart, kilitli ve problemli kullanıcı profilleri)
- Ürün listesi ve sıralama
- Sepet işlemleri
- Checkout akışı ve sipariş tamamlama
- Menü, çıkış ve durum sıfırlama

**Kapsam dışı:**

- Performans ve yük testleri
- Güvenlik / sızma testleri
- Farklı tarayıcı ve mobil cihaz matrisi (bu turda yalnızca masaüstü Chrome)
- API testleri (bu proje kapsamında ayrı bir test dosyasında yürütülür)

## 2. Test ortamı

| Bileşen | Değer |
|---|---|
| Uygulama | Swag Labs demo e-ticaret sitesi — `https://www.saucedemo.com` |
| Tarayıcı | Chrome 158 (Windows 10, 64-bit) |
| Görünüm | 800 × 600 piksel |
| Dil | Türkçe arayüz dili / İngilizce uygulama metinleri |
| Tarih | 18.12.2026 |

## 3. Test yaklaşımı

- **Manuel fonksiyonel testler:** 30 senaryo `test-senaryolari.csv` dosyasında; pozitif, negatif, regresyon ve UI türlerine ayrıldı.
- **Keşifsel test:** `standard_user` ile beklenen davranış doğrulandı; ardından `problem_user` profili ile karşılaştırmalı test yapıldı.
- **API testleri:** `tests/api.test.mjs` dosyasında Node.js yerleşik test koşucusu ile JSONPlaceholder üzerinde 16 otomatik test çalıştırılır. Bu testler manuel senaryolardan bağımsızdır.
- **Önceliklendirme:** Giriş, sepet ve ödeme adımları Yüksek; sıralama ve form doğrulamaları Orta; kozmetik/menü adımları Düşük önceliklidir.

## 4. Giriş ve çıkış kriterleri

**Giriş kriterleri:**

- Site erişilebilir durumda.
- Test hesapları (`standard_user`, `problem_user`, `locked_out_user`) kullanılabilir.
- Test ortamı ve tarayıcı sürümü kaydedildi.

**Çıkış kriterleri:**

- Planlanan 30 manuel senaryo çalıştırıldı ve sonuçları kaydedildi.
- Bulunan hatalar tekrar üretilebilir adımlar, beklenen/gerçekleşen sonuç ve kanıtla raporlandı.
- Yüksek öncelikli bulgular için etki ve öneri yazıldı.

## 5. Riskler

| Risk | Etki | Önlem |
|---|---|---|
| Demo sitesinin bakımda olması veya erişilememesi | Testler yürütülemez | Test öncesi erişim kontrolü; ekran görüntüsü ve DOM notu |
| Demo hesap davranışlarının zamanla değişmesi | Bulguların tekrar üretilememesi | Gözlem tarihi ve ortam bilgisini rapora yazma |
| Ağ gecikmesi | Yanlış zamanlama hatası algısı | Sayfa yüklenmesini bekleyerek test etme |
| API testlerinde dış servis kesintisi | Otomatik testlerin hata vermesi | Hata mesajını ve zamanı kaydetme; testleri tekrar çalıştırma |

## 6. Bulgular

Bu turda iki gerçek gözlem raporlandı. İkisi de `problem_user` hesabında gözlemlendi; `standard_user` ile karşılaştırıldı.

| Hata ID | Başlık | Önem | Öncelik | Durum |
|---|---|---|---|---|
| BUG-001 | problem_user hesabında tüm ürün görselleri aynı 404 görselini gösteriyor | Orta | Orta | Açık |
| BUG-002 | problem_user hesabında ürün sıralama çalışmıyor | Yüksek | Yüksek | Açık |

Ayrıntılı raporlar: `docs/hata-raporlari/`

## 7. Teslimatlar

- `docs/test-senaryolari.csv` — 30 manuel test senaryosu
- `docs/test-plani.md` — bu plan
- `docs/hata-raporlari/BUG-001-*.md`, `BUG-002-*.md` — hata raporları
- `tests/api.test.mjs` — 16 otomatik API testi
- `postman/QA_Portfolyo_API_Koleksiyonu.json` — Postman koleksiyonu
