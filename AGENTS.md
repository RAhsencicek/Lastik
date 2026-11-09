# LASTIKPOINT — Kalıcı Proje Talimatları

Bu talimatlar bu depodaki bütün sohbetler, açıklamalar ve kod değişiklikleri için geçerlidir.

## Sözleşmelere Bağlılık
- Yanıt veya kod hazırlamadan önce ilgili proje sözleşmelerini oku. Belgelerde olmayan bir davranışı kesinleşmiş gereksinim gibi sunma veya kendiliğinden uygulama.
- Belge haritası: `docs/README.md`. Ana Plan ve Yol Haritası: `docs/00-devir-rehberi/MASTER_PLAN_VE_YOL_HARITASI.md`. Mimari ve şemalar: `docs/01-mimari-ve-altyapi/TEKNIK_MIMARI.md`. Güncel durum: `docs/00-devir-rehberi/DURUM_VE_YOL_HARITASI.md`. Müşteri şartnamesi: `docs/02-musteri-deneyimi-ve-vitrin/MUSTERI_WEB_SARTNAMESI.md`.
- `contracts/` altındaki ortak veri sözleşmelerini (`orders.v1.json`, `tires-catalog.v1.json`, `hotel-storage.v1.json`, `appointments.v1.json`, `customers.v1.json`, `inquiries.v1.json`) koru.

## Kesin Kapsam Sınırı (Müşteri Vitrini vs. Admin)
- **ŞU AN YALNIZCA MÜŞTERİ TARAFI (`apps/web`) GELİŞTİRİLİR.**
- Admin sayfası (`apps/admin`) şu anki projenin kapsamı dışındadır; admin ekranları üzerinde geliştirme YAPILMAZ ve admin sayfalarına başlanmaz.
- **ANCAK MÜŞTERİ TARAFI ADMİNDEN KOPUK OLAMAZ:** Müşteri üye olduğunda, stok/fiyat sorgusu yaptığında, randevu aldığında veya sipariş verdiğinde bu hareketler merkezi backend'e (`apps/api`) ve ortak sözleşmelere (`contracts/`) eksiksiz kaydedilir.
- Böylece ileride admin projesi açıldığında tüm müşteri ve sipariş hareketleri doğrudan admin paneline yansır.

## Kapsam ve Dosya Disiplini
- Gereksiz dosya oluşturma. Önce mevcut dosyaları kullan; yeni dosyayı yalnızca istenen iş için gerekli olduğunda oluştur.
- İstenmeyen yeniden düzenleme, bağımlılık, özellik veya alternatif mimari ekleme. Kullanıcının mevcut değişikliklerini koru.
- Depo yapısı npm workspaces (`apps/*`) monoreposudur:
  - `apps/web`: Petlas / LastikPoint müşteri vitrini (E-ticaret, akıllı ebat/araç arama, montaj randevusu alma, sepet).
  - `apps/admin`: Atölye operasyon ve servis yönetim paneli (Plaka CRM, 3 Peron/Lift takvimi, Lastik Oteli raf takibi, SMS otomasyonu).
  - `apps/api`: .NET 10 ASP.NET Core Web API ve PostgreSQL EF Core veri katmanı.

## Ürün Bağlamı ve Anlatım
- Projenin ana modülleri:
  1. Lastik Kataloğu ve DOT Varyantları (Yıla göre fiyat & stok ayrımı)
  2. Akıllı Arama Motoru (Ebat bazlı ve Araç marka/model bazlı)
  3. Atölye Servisleri & 3 Peron Randevu Yönetimi
  4. İklimlendirmeli Lastik Oteli & Diş Derinliği Takip Sistemi
  5. Plaka Odaklı Servis Kartları (CRM)
  6. Sezonluk SMS ve Değişim Otomasyonu
- Çalışan kalıcı özellikleri, prototipleri ve planlanan özellikleri açıkça ayır (`availability: real | prototype | planned`).
- Türkçe ve sade anlat. Teknik terimleri gerektiğinde kısa ve oto servis işleyişinden örneklerle açıkla.
