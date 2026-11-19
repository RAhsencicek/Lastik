# LastikPoint — Mevcut Durum ve Faz Faz Yol Haritası

> **Son Güncelleme:** 9 Kasım 2026  
> **Sorumlu:** Mimari & Geliştirme Ekibi  
> **Kural:** Her faz tamamlandığında bu belge güncellenir; çalışan gerçek özellikler ile planlananlar açıkça ayrılır.  
> **Detaylı Mimari & Yol Haritası:** [MASTER_PLAN_VE_YOL_HARITASI.md](MASTER_PLAN_VE_YOL_HARITASI.md)

---

## ⚠️ KESİN KAPSAM KURALI (MÜŞTERİ EKRANI vs. ADMİN SINIRI)

> [!IMPORTANT]
> **BU PROJEDE ŞU AN YALNIZCA MÜŞTERİ VİTRİNİ (`apps/web`) GELİŞTİRİLMEKTEDİR.**
> 
> * **Admin Paneli (`apps/admin`) Kapsam Dışıdır:** Şu anki çalışma diliminde admin ekranlarına **başlanmayacak**, admin arayüzü bu projenin içerisinde geliştirilmeyecektir. Admin operasyon ve yetkilendirme sayfaları daha sonra **ayrı bir proje / faz** olarak ele alınacaktır.
> * **Ancak Müşteri Ekranı Admin'den Asla Kopuk Olamaz:** Müşteri web sitesinde üye olduğunda, stok/fiyat sorgusu yaptığında, lastik oteli sorguladığında, fotoğrafla danıştığında veya sipariş/randevu verdiğinde; üretilen tüm veriler **merkezi API ve veri sözleşmeleri** üzerinden veritabanına eksiksiz akacaktır.
> * **Amaç:** İleride Admin projesi başlatıldığında, müşteri sitesinde **tek bir satır kod bile değiştirmeye gerek kalmadan**, tüm müşteri hareketleri, stok sorguları ve siparişler doğrudan admin paneline canlı düşecektir.

---

## 🧭 Genel Faz Planı

```text
[FAZ 1: MÜŞTERİ VİTRİNİ VE SİPARİŞ DENEYİMİ (apps/web)] ◄◄ ŞU ANKİ TEK GÖREVİMİZ
      │
      ▼
[FAZ 2: MERKEZİ VERİTABANI & SİPARİŞ APİ (apps/api - PostgreSQL)]
      │
      ▼
[FAZ 3: ADMİN OPERASYON VE YÖNETİCİ ONAY MASASI (apps/admin)] ◄◄ AYRI BİR PROJE OLARAK ELE ALINACAK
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
* [x] **Sepet Tamamlayıcı Ek Hizmetler (Cross-sell/Upsell):** 4x Yeni çelik/kauçuk sibop takımı (+100 ₺) ve 4x nitrojen gazı dolumu (+200 ₺).
* [x] **Kurumsal / Şirket Faturası Desteği:** Bireysel (TCKN) vs Kurumsal (Firma Ünvanı, Vergi Dairesi, VKN) seçimi.
* [x] **3 Peron / Lift Randevu Sistemi & Servis Bekleme Tercihi:** Lift 1, Lift 2, Lift 3 seçimi, bekleme salonunda bekleme veya aracı bırakıp gitme tercihi.
* [x] **Müşteri Araç Şikayet / Usta Notu:** Direksiyon titremesi, sağa çekme vb. şikayetlerin randevu anında ustaya iletilmesi.
* [x] **İletişim İzinleri (KVKK):** WhatsApp / SMS randevu teyidi ve sezonluk hatırlatma onayı.
* [x] **Sipariş Takip & Çevrimiçi Revize (`OrderTrackingModal`):** Fiş no (`LP-2026-XXXX`) veya Plaka ile durum sorgulama, randevu günü/saati ve teslimat tercihini değiştirme, kurumsal fatura ve usta notu gösterimi.
* [x] **Dinamik QR Kodlu Peron Giriş Fişi:** Atölye lift girişinde peron şefine okutulmak üzere SVG QR kod.
* [x] **Araç Dijital Servis Karnesi (`VehicleServiceHistoryModal`):** Plaka bazlı geçmiş montaj, rot, balans, kilometre zaman tüneli ve resmi karnesi yazdırma.
* [x] **Garanti Sorgulama & Kusur/Arıza Talep Formu (`WarrantyClaimModal`):** Petlas 2 yıl distribütör garantisi sorgulama ve fotoğraflı talep inceleme (`LP-GAR-XXXX`).
* [x] **Lastik Oteli Plaka & Diş Derinliği Ekranı:** 4 teker milimetre grafiği, raf konumu, değişim randevusu talebi.
* [x] **Aşınmış Otel Lastiğine Akıllı Öneri & Tek Tıkla Satış:** 4.0 mm altı kritik aşınmada ebatla eşleşen yeni Petlas lastik kartı ve doğrudan sepete/randevuya aktarma.
* [x] **Sepette Çıkan Lastikler İçin Emanet & Geri Dönüşüm:** Çıkan lastikleri 1 sezon otele alma (+500 ₺) ve hurda lastik geri dönüşümü (Ücretsiz).
* [x] **Hızlı Takım Seçici & Avantaj Rozeti:** Ürün detayında 2'li ve 4'lü hızlı seçim butonları ile 4 adette ücretsiz rot/balans hediye rozeti.
* [x] **İki Lastiği Yan Yana Karşılaştırma Modülü (`TireComparisonModal`):** 2 modeli yan yana koyarak AB Etiketi (yakıt/ıslak zemin/ses dB), DOT fiyatları, EV-Ready, XL ve 3PMSF kıyaslaması.
* [x] **Doğrulanmış Araç Bazlı Müşteri Deneyimleri:** Ürün detayında gerçek araç modelleriyle (Golf 8, Leon FR, Egea Cross) eşleştirilmiş sürücü yorumları ve faydalı oylaması.
* [x] **Canlı Navigasyon & Yol Tarifi Entegrasyonu:** Sipariş başarı fişinde ve takip ekranında Google Haritalar, Apple Maps ve Yandex Navigasyon ile tek tıkla peron kapısına rota oluşturma.
* [x] **Fotoğrafla Danışma:** Ruhsat veya lastik yanağı fotoğrafı yükleme / WhatsApp danışma.
* [x] **Admin Bağlantı Uçları:** `contracts/orders.v1.json`, `contracts/customers.v1.json`, `contracts/inquiries.v1.json`, `contracts/tires-catalog.v1.json`, `contracts/hotel-storage.v1.json`, `contracts/appointments.v1.json`.

---

## 📦 FAZ 2: Canlı Veritabanı & Merkezi Sipariş API (`apps/api`)
> **Durum:** 🟡 Kod Yapısı ve Uçlar Hazır / Canlı PostgreSQL Testi Planlanıyor

* [x] **.NET 10 ASP.NET Core API Projesi:** `apps/api/Lastik.Api` (0 hata ile derleniyor).
* [x] **EF Core DbContext & PostgreSQL Varlıkları:**
  * `tires` & `tire_variants` (Katalog ve DOT stok/fiyat)
  * `orders` & `order_items` (Siparişler ve detay satırları)
  * `hotel_records` (Lastik oteli emanet kayıtları ve 4 teker diş derinliği)
  * `appointments` (3 Peron montaj randevuları)
  * `service_logs` (Plaka CRM servis geçmişi)
  * `customers` (Müşteri ve araç eşleme kayıtları)
  * `inquiries` (Stok uyarıları ve fotoğraflı talep kayıtları)
* [x] **REST API Uçları:**
  * `GET /api/tires`: Lastik kataloğu listesi.
  * `POST /api/orders`: Web'den gelen siparişleri kaydetme.
  * `GET /api/orders/{orderNumber}`: Sipariş detayını çekme.
  * `GET /api/orders/lookup`: Fiş no / Plaka / Telefon ile sipariş arama.
  * `PATCH /api/orders/{orderNumber}/revise`: Sipariş ve randevu revizyonu.
  * `GET /api/hotel/plate/{plate}`: Plakadan lastik oteli sorgulama.
  * `POST /api/customers`: Müşteri ve araç kaydı.
  * `POST /api/inquiries`: Fotoğraflı talep ve stok uyarısı kaydı.
* [ ] **Docker PostgreSQL Veritabanı Ayağa Kaldırma:** `compose.yaml` ile yerel PostgreSQL контейnerini çalıştırma ve tohumlama (`seed-demo.mjs`).
* [ ] **Web Sitemizi Canlı API'ye Bağlama:** `fetch` / Provider katmanı ile mock veriden gerçek API çağrılarına geçiş.

---

## 📦 FAZ 3: Admin Operasyon ve Yönetici Onay Masası (`apps/admin`)
> **Durum:** 📋 Planlandı (Ayrı Bir Proje Olarak Ele Alınacak)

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
