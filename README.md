# QA Portfolyo

Yazılım test / Junior QA pozisyonlarına yönelik hazırlanmış, **çalıştırılabilir API testleri**, manuel test planı, 30 test senaryosu ve gerçek gözlemlere dayalı hata raporlarından oluşan portfolyo projesi.

> Bu proje öğrenme ve portfolyo amaçlıdır; gerçek bir iş deneyimini temsil etmez. Testler herkese açık demo servisler üzerinde çalışır, kişisel veri içermez.

## Ne gösteriyor?

- Test planı ve kapsam belirleme
- 30 manuel test senaryosu tasarlama (pozitif, negatif, regresyon, UI)
- Node.js ile bağımlılık gerektirmeyen otomatik API testleri yazma
- Hata raporu yazma: adımlar, beklenen/gerçekleşen sonuç, ortam, kanıt, etki ve öneri
- Postman koleksiyonu hazırlama
- Karşılaştırmalı keşifsel test yapma (`standard_user` vs `problem_user`)

## Proje yapısı

```text
qa-portfolyo/
├── README.md
├── package.json
├── tests/
│   └── api.test.mjs                              # 16 otomatik API testi (Node.js)
├── postman/
│   └── QA_Portfolyo_API_Koleksiyonu.json        # Postman koleksiyonu (CRUD + negatif)
└── docs/
    ├── test-plani.md                             # Amaç, kapsam, ortam, riskler, çıkış kriterleri
    ├── test-senaryolari.csv                      # 30 manuel test senaryosu
    └── hata-raporlari/
        ├── _sablon.md
        ├── BUG-001-problem-user-urun-gorselleri.md
        └── BUG-002-problem-user-siralama.md
```

## Otomatik API testleri

**Hedef servis:** [JSONPlaceholder](https://jsonplaceholder.typicode.com) (herkese açık sahte REST API)  
**Gereksinim:** Node.js 20 veya üzeri (ek paket gerekmez, `npm install` gerekmez)

```bash
node --test tests/api.test.mjs
# veya
npm test
```

Test kapsamı (16 test):

| Alan | Testler |
|---|---|
| Posts | Tek kayıt, 100 kayıtlık liste ve alan kontrolleri, `userId` filtresi, POST 201, PUT, PATCH, DELETE, 404 |
| Users | Tek kullanıcı, 10 benzersiz kullanıcı, e-posta formatı, kullanıcı adı filtresi |
| Comments | `postId` filtresi ve e-posta/body kontrolleri |
| Todos | `userId` filtresi, 20 kayıt, `completed` boolean kontrolü |
| Negatif | Olmayan kayıt 404, bilinmeyen uç nokta 404 |

**Bu makinede doğrulama sonucu (18.12.2026):** 16 test / 16 başarılı, 0 başarısız (Node.js 26.15.0, ~2,9 sn).

Not: JSONPlaceholder yazma işlemlerini gerçekten kalıcı hâle getirmez; POST/PUT/PATCH/DELETE yanıtları simüle eder. Bu nedenle testler durum kodu ve yanıt gövdesi sözleşmesini doğrular.

## Manuel test çalışması

**Hedef uygulama:** [Swag Labs / saucedemo.com](https://www.saucedemo.com) (QA pratiği için herkese açık demo e-ticaret sitesi)  
**Ortam:** Windows 10, Chrome 158, 800×600, 18.12.2026

- 30 manuel senaryo: `docs/test-senaryolari.csv`
- Test planı: `docs/test-plani.md`
- Gerçek gözlemler:
  - **BUG-001 (Orta):** `problem_user` hesabında tüm ürün görselleri aynı 404 görselini (`/assets/sl-404-Cq1a9k9X.jpg`) gösteriyor; `standard_user` hesabında her ürün kendi görseline sahip.
  - **BUG-002 (Yüksek):** `problem_user` hesabında `Name (Z to A)` seçimi uygulanmıyor; açılır liste `Name (A to Z)` değerine dönüyor ve ürün sırası değişmiyor. `standard_user` hesabında sıralama doğru çalışıyor.

## Postman koleksiyonu

`postman/QA_Portfolyo_API_Koleksiyonu.json` dosyasını Postman'de **Import** ile açabilirsiniz. Koleksiyon `baseUrl` değişkenini kullanır ve 9 istek içerir (Posts CRUD + 404, Users, Comments, Todos). Her istekte durum kodu ve temel yanıt kontrolleri vardır.

## Bu projede kullanılan beceriler

- Test senaryosu tasarımı, önceliklendirme, regresyon düşüncesi
- HTTP durum kodları, REST API sözleşmeleri, JSON doğrulama
- JavaScript / Node.js test koşucusu (`node:test`, `node:assert`, `fetch`)
- Postman koleksiyon yapısı ve test scriptleri
- Hata raporlama, karşılaştırmalı keşifsel test, kanıt toplama

## Geliştirme fikirleri

- Playwright ile manuel senaryoların bir kısmını uçtan uca otomasyona çevirme
- `problem_user` ve `standard_user` davranışlarını karşılaştıran görsel regresyon testi
- SQL ile veri doğrulama sorgularını bu projeye bağlama
- GitHub Actions ile her push'ta API testlerini çalıştırma
