# Büyükada vapurları

Bostancı, Maltepe ve Kartal'dan Büyükada'ya sıradaki kalkışları animasyonlu sahnelerle gösteren, ana ekrana eklenebilen web uygulaması. İşletmelerin resmî uygulaması değildir.

## iPhone'a kurulum
Uygulamanın adresini Safari'de aç, Paylaş düğmesine, sonra "Ana Ekrana Ekle"ye dokun.

## Neyi nerede değiştiririm?
| Dosya | İçinde ne var |
| --- | --- |
| `src/data.js` | Gidiş (`LINES`) ve dönüş (`BACK`) saatleri, tatiller, yolculuk süreleri, kaynaklar |
| `src/ops.js` | Kurum renkleri (gündüz, akşam, gece) |
| `src/art.js` | Gemiler ve ortak çizim parçaları |
| `src/piers.js` | İskeleler |
| `src/engine.js` | Saat, güneş ve sahne: dalga, bulut, martı, gemi konumu |
| `src/weather.js` | Hava kaynağı, rüzgâr ve lodos uyarısı eşikleri (`LIMIT`) |
| `src/seabed.js` | En alttaki deniz dibi (balıklar, yosun, kum) |
| `src/app.js` | Ana ekran, gidiş/dönüş düğmesi ve ayrıntı ekranı |
| `src/style.css`, `src/pwa.css` | Görünüm ve hareketler |

`main` dalına yüklenen sürümü telefonlardaki uygulama kendisi alır: öne geldiğinde bakar, yenilenir ve "Uygulama güncellendi" yazar. Yeniden kurmak gerekmez.

Değişiklikten sonra:

    node tools/test.js && node tools/build.js

`docs/` üretilen çıktıdır, elle düzenlenmez. GitHub Pages `main` dalındaki `/docs` klasörünü yayınlar. Simgeler `node tools/build-artifact.js` (DEV=1 ile) ve ardından `node tools/make-icons.js` ile yenilenir.

## Sırada
- İskele çizimlerini gerçek fotoğraflara göre yenilemek (`src/piers.js`)

Hava ve lodos uyarısı Open-Meteo tahminidir, sefer iptali bilgisi yerine geçmez.

Yazı tipi: Fredoka, SIL Open Font License 1.1.
