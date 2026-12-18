# BUG-001 — problem_user hesabında tüm ürün görselleri aynı 404 görselini gösteriyor

| Alan | Değer |
|---|---|
| Hata ID | BUG-001 |
| Başlık | problem_user hesabında tüm ürün görselleri aynı 404 görselini gösteriyor |
| Modül | Ürün listesi (Inventory) |
| Önem derecesi | Orta (kozmetik / UI, ürünlerin görselden ayırt edilmesini engelliyor) |
| Öncelik | Orta |
| Durum | Açık |
| Tarih | 18.12.2026 |
| Ortam | Windows 10, Chrome 158, 800×600, `https://www.saucedemo.com` |
| Hesap | `problem_user` |

## Ön koşul

Kullanıcı `problem_user` hesabıyla oturum açmış ve envanter sayfasındadır.

## Adımlar

1. `https://www.saucedemo.com` adresini aç.
2. Kullanıcı adı `problem_user`, şifre `secret_sauce` ile giriş yap.
3. Envanter sayfasındaki altı ürün kartının görsellerini incele.
4. `standard_user` hesabıyla aynı adımı tekrarla ve görselleri karşılaştır.

## Gerçekleşen sonuç

- Altı ürünün tamamında aynı görsel dosyası kullanılıyor: `/assets/sl-404-Cq1a9k9X.jpg`.
- Tüm görseller yükleniyor (`complete: true`, `naturalWidth: 600`), yani kırık görsel simgesi görünmüyor; ancak ürünlerin hepsi aynı 404 yer tutucu görselini gösteriyor.
- `standard_user` hesabında her ürün farklı ve doğru görsele sahip (ör. Backpack için `sauce-backpack-1200x1500-CjRW-Djj.jpg`, Bike Light için `bike-light-1200x1500-DxcZRFOA.jpg`).

## Beklenen sonuç

Her ürün kartı, ilgili ürünün kendi görselini göstermelidir.

## Kanıt

`problem_user` envanter sayfasından alınan DOM gözlemi:

```text
Sauce Labs Backpack            -> /assets/sl-404-Cq1a9k9X.jpg
Sauce Labs Bike Light          -> /assets/sl-404-Cq1a9k9X.jpg
Sauce Labs Bolt T-Shirt        -> /assets/sl-404-Cq1a9k9X.jpg
Sauce Labs Fleece Jacket       -> /assets/sl-404-Cq1a9k9X.jpg
Sauce Labs Onesie              -> /assets/sl-404-Cq1a9k9X.jpg
Test.allTheThings() T-Shirt    -> /assets/sl-404-Cq1a9k9X.jpg
```

Karşılaştırma — `standard_user` hesabı:

```text
Test.allTheThings() T-Shirt (Red) -> /assets/red-tatt-1200x1500-E-qp6aYf.jpg
Sauce Labs Onesie                 -> /assets/red-onesie-1200x1500-BrSuq0ic.jpg
Sauce Labs Fleece Jacket          -> /assets/sauce-pullover-1200x1500-BfbI-PSd.jpg
Sauce Labs Bolt T-Shirt           -> /assets/bolt-shirt-1200x1500-mR0ldpVS.jpg
Sauce Labs Bike Light             -> /assets/bike-light-1200x1500-DxcZRFOA.jpg
Sauce Labs Backpack               -> /assets/sauce-backpack-1200x1500-CjRW-Djj.jpg
```

## Etki ve öneri

Kullanıcı ürünleri görselden ayırt edemez; ürün seçimi yavaşlar ve yanlış ürün seçme riski artar. Ürün kartı görsel kaynağı kullanıcı/oturum bazlı yanlış eşleniyorsa asset eşlemesi düzeltilmeli, gerileme için otomatik görsel kontrolü eklenmelidir.

> Not: Bu gözlem herkese açık bir demo uygulamasında, hata raporlama pratiği amacıyla yapılmıştır; gerçek bir müşteri sistemi veya kişisel veri içermez.
