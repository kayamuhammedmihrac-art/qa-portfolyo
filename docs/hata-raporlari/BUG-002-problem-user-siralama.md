# BUG-002 — problem_user hesabında ürün sıralama çalışmıyor

| Alan | Değer |
|---|---|
| Hata ID | BUG-002 |
| Başlık | problem_user hesabında ürün sıralama seçimi uygulanmıyor ve varsayılana dönüyor |
| Modül | Ürün listesi / Sıralama |
| Önem derecesi | Yüksek (temel ürün listeleme işlevi çalışmıyor) |
| Öncelik | Yüksek |
| Durum | Açık |
| Tarih | 18.12.2026 |
| Ortam | Windows 10, Chrome 158, 800×600, `https://www.saucedemo.com` |
| Hesap | `problem_user` |

## Ön koşul

Kullanıcı `problem_user` hesabıyla oturum açmış ve envanter sayfasındadır.

## Adımlar

1. `https://www.saucedemo.com` adresini aç.
2. `problem_user` / `secret_sauce` ile giriş yap.
3. Ürün sıralama açılır listesinden `Name (Z to A)` seçeneğini seç.
4. Listeyi ve seçili sıralama değerini kontrol et.
5. Karşılaştırma için aynı adımı `standard_user` hesabıyla tekrarla.

## Gerçekleşen sonuç

- Seçim `Name (Z to A)` yapıldıktan sonra açılır liste tekrar `Name (A to Z)` değerine dönüyor.
- Ürün sırası değişmiyor; liste ilk yüklendiği hâliyle kalıyor:

```text
Sauce Labs Backpack
Sauce Labs Bike Light
Sauce Labs Bolt T-Shirt
Sauce Labs Fleece Jacket
Sauce Labs Onesie
Test.allTheThings() T-Shirt (Red)
```

- `standard_user` hesabında aynı seçim doğru çalışıyor ve liste tersine dönüyor:

```text
Test.allTheThings() T-Shirt (Red)
Sauce Labs Onesie
Sauce Labs Fleece Jacket
Sauce Labs Bolt T-Shirt
Sauce Labs Bike Light
Sauce Labs Backpack
```

## Beklenen sonuç

`Name (Z to A)` seçildiğinde seçim korunmalı ve ürünler Z-A sıralanmalıdır. `Price (low to high)` ve `Price (high to low)` seçenekleri de fiyata göre doğru sıralama yapmalıdır.

## Kanıt

`problem_user` hesabında `change` olayı sonrası ölçüm:

```text
Önce:  ["Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Bolt T-Shirt",
        "Sauce Labs Fleece Jacket", "Sauce Labs Onesie", "Test.allTheThings() T-Shirt (Red)"]
Sonra: ["Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Bolt T-Shirt",
        "Sauce Labs Fleece Jacket", "Sauce Labs Onesie", "Test.allTheThings() T-Shirt (Red)"]
Seçili değer: "az" (beklenen: "za")
```

Karşılaştırma — `standard_user` hesabında aynı işlem sonrası seçili değer `za` olarak kaldı ve liste Z-A sıralandı.

## Etki ve öneri

Kullanıcı ürünleri isim veya fiyata göre sıralayamıyor; bu durum özellikle çok ürünlü katalogda alışveriş deneyimini bozar. Sıralama durumunun kullanıcı profiline göre yanlış başlatılması veya `onChange` işleyicisinin seçimi sıfırlaması olası nedenler arasındadır. Seçim değeri kalıcı state'e yazılmalı ve sıralama fonksiyonu tüm kullanıcı profillerinde aynı çalışmalıdır; gerileme için otomatik test eklenmelidir.

> Not: Bu gözlem herkese açık bir demo uygulamasında, hata raporlama pratiği amacıyla yapılmıştır; gerçek bir müşteri sistemi veya kişisel veri içermez.
