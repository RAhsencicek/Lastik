# LastikPoint — Mevcut Durum ve Faz Faz Yol Haritası

> **Son Güncelleme:** 5 Kasım 2026  
> **Sorumlu:** Mimari & Geliştirme Ekibi  
> **Kural:** Her faz tamamlandığında bu belge güncellenir; çalışan gerçek özellikler ile planlananlar açıkça ayrılır.

---

## 🧭 Genel Faz Planı

```text
[FAZ 1: MÜŞTERİ VİTRİNİ VE SİPARİŞ DENEYİMİ (apps/web)] ◄◄ ŞU ANKİ ÖNCELİĞİMİZ
      │
      ▼
[FAZ 2: MERKEZİ VERİTABANI & SİPARİŞ APİ (apps/api - PostgreSQL)]
      │
      ▼
[FAZ 3: ADMİN OPERASYON VE YÖNETİCİ ONAY MASASI (apps/admin)]
      │
      ▼
[FAZ 4: EL TERMİNALİ VE SAHA YÜKLEME / BARKOD ONAYI]
      │
      ▼
[FAZ 5: NETSİM ERP & SANAL POS CANLI ENTEGRASYONU]
```

---

## 📦 FAZ 1: Müşteri Vitrini ve Sipariş Deneyimi (`apps/web`)
> **Durum:** ✅ Tamamlandı / Doğrulandı

* [x] **Monorepo & React Router v7 Altyapısı:** Temiz URL yapısı (`/`, `/katalog`, `/urun/:id`).
* [x] **Hero Arama Motoru:** Ebat bazlı ve araç marka/model bazlı dinamik arama.
* [x] **Petlas Katalog Sayfası:** Segment sekmeleri, alt kategori ve gelişmiş filtre çekmecesi.
* [x] **Ürün Detay & DOT Varyant Motoru:** 2024, 2025, 2026 üretim yılı ayrımı, montaj dahil/hariç fiyatlandırma, AB Lastik Etiketi.
* [x] **Sepet & Çift Kanallı Ödeme:** Sanal POS Kredi Kartı (Taksitli), Havale/EFT ve Atölyede Ödeme & Montaj.
* [x] **3 Peron / Lift Randevu Sistemi:** Lift 1, Lift 2, Lift 3 ve saat dilimi rezervasyonu.
* [x] **Sipariş Takip & Çevrimiçi Revize (`OrderTrackingModal`):** Fiş no (`LP-2026-XXXX`) veya Plaka ile durum sorgulama, randevu günü/saati ve teslimat tercihini değiştirme.
* [x] **Lastik Oteli Plaka & Diş Derinliği Ekranı:** 4 teker milimetre grafiği, raf konumu, değişim randevusu talebi.
* [x] **Fotoğrafla Danışma:** Ruhsat veya lastik yanağı fotoğrafı yükleme / WhatsApp danışma.
* [x] **Admin Bağlantı Uçları:** `contracts/orders.v1.json`, `contracts/tires-catalog.v1.json`, `contracts/hotel-storage.v1.json`.

---

## 📦 FAZ 2: Canlı Veritabanı & Merkezi Sipariş API (`apps/api`)
> **Durum:** 🟡 Kod Yapısı Hazır / Canlı PostgreSQL Testi Planlanıyor

* [x] **.NET 10 ASP.NET Core API Projesi:** `apps/api/Lastik.Api` (0 hata ile derleniyor).
* [x] **EF Core DbContext & PostgreSQL Varlıkları:** `tires`, `tire_variants`, `hotel_records`, `appointments`, `service_logs`, `orders`, `order_items`.
* [x] **REST API Uçları:**
  * `GET /api/tires`: Lastik kataloğu listesi.
  * `POST /api/orders`: Web'den gelen siparişleri kaydetme.
  * `GET /api/orders/{orderNumber}`: Sipariş detayını çekme.
  * `PATCH /api/orders/{orderNumber}/revise`: Sipariş ve randevu revizyonu.
  * `GET /api/hotel/plate/{plate}`: Plakadan lastik oteli sorgulama.
* [ ] **Docker PostgreSQL Veritabanı Ayağa Kaldırma:** `compose.yaml` ile yerel PostgreSQL контейnerini çalıştırma ve tohumlama (`seed-demo.mjs`).
* [ ] **Web Sitemizi Canlı API'ye Bağlama:** `fetch` / Provider katmanı ile mock veriden gerçek API çağrılarına geçiş.

---

## 📦 FAZ 3: Admin Operasyon ve Yönetici Onay Masası (`apps/admin`)
> **Durum:** 📋 Planlandı (Ayrı Proje Olarak Ele Alınacak)

* [ ] **Yönetici Sipariş Havuzu:** Web sitesinden gelen yeni siparişleri anlık bildirimle görme.
* [ ] **Cari Kartlar & Onay Kilidi:** Müşteriye bağlanan iş emrinin kilitlenmesi, yanlış hesaba çıkışın önlenmesi.
* [ ] **Gün Sonu Onay Masası:** Gün içinde açılan tüm iş emirlerini inceleyip tek ekrandan toplu onaylama/kapatma.
* [ ] **3 Peron Canlı Takvim Yönetimi:** Peron doluluk oranları, geciken randevuların yönetimi.
* [ ] **Lastik Oteli Depo Kabul & Raf Atama:** Yeni emanet kabul formu, raf kodu (`RAF-A1`) ve diş derinliği kaydı.

---

## 📦 FAZ 4: El Terminali & Depo Yükleme / Barkod Onayı
> **Durum:** 📋 Planlandı

* [ ] **El Terminali Arayüzü (`/terminal`):** Depo personeli için büyük butonlu mobil/terminal ekranı.
* [ ] **Görev Emri Alma:** Yöneticinin personele atadığı lastik hazırlama işini görme.
* [ ] **Barkod Okutma Doğrulaması:** Raftan indirilen 4 lastiğin barkodunu okutup eşleştirme.
* [ ] **Yöneticiye Sevkiyat Onayı Gönderme:** Yükleme bittiğinde yönetici ekranına onay isteği iletme.
* [ ] **Yönetici Son Onayı ile Kesin Stok Düşüşü.**

---

## 📦 FAZ 5: Netsim ERP & Sanal POS Canlı Entegrasyonu
> **Durum:** 📋 Planlandı (Netsim Entegrasyon Sürecine Bağlı)

* [ ] **Netsim API Servisi:** `INetsimSyncService` ile carilerin, stokların ve irsaliyelerin Netsim'e otomatik aktarımı.
* [ ] **İyzico / PayTR Sanal POS:** Canlı kart çekimi ve 3D Secure doğrulaması.
* [ ] **Netgsm / Twilio SMS:** Randevu onay ve sezonluk değişim hatırlatma SMS'leri.
