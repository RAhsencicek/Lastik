# LastikPoint — Master Plan, Mimari ve Faz Faz Yol Haritası

> **Belge Tipi:** Yaşayan Ana Mimari ve Faz Planı  
> **Konum:** `docs/00-devir-rehberi/MASTER_PLAN_VE_YOL_HARITASI.md`  
> **Tarih:** 5 Kasım 2026 (Son Güncelleme: 9 Kasım 2026)  
> **Sorumlu:** Mimari & Geliştirme Ekibi  

---

## ⚠️ KESİN KAPSAM KURALI (MÜŞTERİ EKRANI vs. ADMİN SINIRI)

> [!IMPORTANT]
> **BU PROJEDE ŞU AN YALNIZCA MÜŞTERİ TARAFI (`apps/web`) GELİŞTİRİLMEKTEDİR.**
> 
> * **Admin Sayfası (`apps/admin`) Kapsam Dışıdır:** Şu anki çalışma diliminde admin ekranlarına **başlanmayacak**, admin arayüzü bu projenin içerisinde geliştirilmeyecektir. Admin ve altındaki detaylı operasyon/yetkilendirme sayfaları daha sonra **ayrı bir proje / faz** olarak ele alınacaktır.
> * **Ancak Müşteri Ekranı Admin'den Asla Kopuk Olamaz:** Müşteri web sitesinde üye olduğunda, stok/fiyat sorgusu yaptığında, lastik oteli sorguladığında, fotoğrafla danıştığında veya sipariş/randevu verdiğinde; üretilen tüm veriler **merkezi API ve veri sözleşmeleri** üzerinden veritabanına eksiksiz akacaktır.
> * **Amaç:** İleride Admin projesi başlatıldığında, müşteri sitesinde **tek bir satır kod bile değiştirmeye gerek kalmadan**, tüm müşteri hareketleri, stok sorguları ve siparişler doğrudan admin paneline canlı düşecektir.

---

## 🧭 Büyük Resim ve Uçtan Uca Mimari Akış

```mermaid
flowchart TD
    subgraph WEB["ŞU ANKİ GELİŞTİRME ODAĞI: apps/web (Müşteri Vitrini)"]
        W1["1. Akıllı Ebat & Araç Arama Motoru"]
        W2["2. Petlas Lastik Kataloğu & Filtreler"]
        W3["3. Ürün Detay & DOT Üretim Yılı Varyantları"]
        W4["4. Sepet & Çift Kanallı Ödeme (Kart / Dükkânda Öde)"]
        W5["5. 3 Peron / Lift Randevu Seçimi"]
        W6["6. Sipariş & Randevu Takip / Çevrimiçi Revize"]
        W7["7. Lastik Oteli & Diş Derinliği Sorgulama"]
        W8["8. Ebadımı Bilmiyorum / Fotoğrafla Sor"]
        W9["9. Müşteri Profili & İletişim Formları"]
    end

    subgraph API["ORTAK VERİ VE SÖZLEŞME KATMANI (.NET 10 + PostgreSQL)"]
        E1["POST /api/orders (Siparişler)"]
        E2["POST /api/customers (Müşteri & Üye Kaydı)"]
        E3["POST /api/inquiries (Stok & Fiyat Talepleri)"]
        E4["GET /api/hotel/plate/{plaka} (Otel Sorguları)"]
        E5["PATCH /api/orders/{no}/revise (Randevu Revizyonu)"]
        C1["contracts/*.json Sözleşme Standartları"]
    end

    subgraph ADMIN["GELECEKTEKİ AYRI PROJE: apps/admin (Yönetim Paneli)"]
        A1["Canlı Sipariş & Randevu Havuzu"]
        A2["Stok & Talep Bildirimleri"]
        A3["Cari Kartlar & Onay Masası"]
        A4["3 Lift Atölye Takvimi"]
        A5["El Terminali & Saha Barkod Sevkiyatı"]
        A6["Netsim ERP Entegrasyonu"]
    end

    WEB ==>|Canlı API Çağrıları & Veri Akışı| API
    API -.->|Hazır Bırakılan Bağlantı Uçları| ADMIN
```

---

## 🔌 Müşteriden Admin'e Akan 5 Temel Entegrasyon Ucu

Müşteri ekranı tek başına çalışırken arka planda admin için şu 5 veri kanalını sürekli besler:

1. **Sipariş ve Randevu Akışı (`contracts/orders.v1.json`):**
   * Müşteri web sitesinden sipariş verdiğinde (ister online kartla, ister "Dükkânda Öde" ile), kayıt `POST /api/orders` ile veritabanına yazılır.
   * Admin açıldığında bu kayıtlar **"Onay Bekleyen Yeni Siparişler"** havuzunda hazır bekler.
2. **Sipariş & Randevu Revizyon Akışı (`contracts/orders.v1.json`):**
   * Müşteri web'den randevu saatini veya teslimat tercihini değiştirdiğinde `PATCH /api/orders/{no}/revise` çağrılır.
   * Admin'deki peron takvimi bu revizyonu anında görür.
3. **Müşteri & Üye Kayıtları (`contracts/customers.v1.json`):**
   * Müşterinin adı, telefonu, araç plakası ve işlem geçmişi `POST /api/customers` ile kaydedilir.
   * Admin tarafındaki Plaka CRM kartı otomatik olarak dolmuş olur.
4. **Stok & Fiyat Talepleri / İletişim (`contracts/inquiries.v1.json`):**
   * Müşteri bulunamayan bir ebat sorduğunda veya "Fotoğrafla Sor" üzerinden talep bıraktığında `POST /api/inquiries` kaydı oluşur.
   * Admin paneline usta inceleme görevi olarak düşer.
5. **Lastik Oteli Sorgu Logları:**
   * Müşterinin plaka sorgulayıp diş derinliği baktığı ve değişim randevusu istediği her an admin otel modülü için hazır hale gelir.

---

## 📋 Aşamalı Faz Yol Haritası

### 🎯 FAZ 1: Müşteri Vitrini (`apps/web`) — [ŞU ANKİ TEK GÖREV]
> **Hedef:** Ziyaretçinin lastik aradığı, sepete attığı, ödeme/randevu seçtiği, siparişini sorgulayıp revize edebildiği eksiksiz son kullanıcı platformu.

* [x] **Monorepo & React Router v7 Altyapısı:** Temiz URL yapısı (`/`, `/katalog`, `/urun/:id`).
* [x] **Akıllı Arama Motoru:** Ebat ve araç marka/model bazlı anlık filtreleme.
* [x] **Petlas Katalog Sayfası:** Segment sekmeleri, alt kategori ve gelişmiş filtre çekmecesi.
* [x] **Ürün Detay & DOT Motoru:** 2024, 2025, 2026 üretim yılı ayrımı, montaj dahil/hariç fiyat hesabı, AB Lastik Etiketi.
* [x] **Sepet & Çift Kanallı Ödeme:** Sanal POS Kredi Kartı (Taksitli), Havale/EFT ve Atölyede Ödeme & Montaj.
* [x] **3 Peron Montaj Randevusu:** Lift 1, Lift 2, Lift 3 ve saat dilimi rezervasyonu.
* [x] **Sipariş Takip & Çevrimiçi Revize (`OrderTrackingModal`):** Fiş no (`LP-2026-XXXX`) veya Plaka ile durum sorgulama, randevu günü/saati ve teslimat tercihini değiştirme.
* [x] **Lastik Oteli Ekranı:** 4 teker milimetre grafiği, raf konumu, değişim randevusu talebi.
* [x] **Fotoğrafla Danışma:** Ruhsat veya lastik yanağı fotoğrafı ile WhatsApp usta danışma hattı.
* [x] **Admin Bağlantı Uçları:** Tüm veri sözleşmeleri ve API uçları hazırlandı.

---

### 🗄️ FAZ 2: Merkezi API & Veritabanı Testi (`apps/api` - PostgreSQL)
> **Hedef:** Web sitesinden gelen canlı sipariş ve müşteri taleplerinin PostgreSQL üzerinde kalıcılaşması.

* [x] .NET 10 ASP.NET Core Minimal API ve EF Core modelleri hazırlandı.
* [x] `tires`, `orders`, `appointments`, `hotel_records`, `customers`, `inquiries` tabloları modellendi.
* [ ] Docker PostgreSQL veritabanı testi (`compose.yaml`) ve demo seed kontrolü.
* [ ] Web sitesinin API uçlarına canlı bağlanarak mock veriden kalıcı veritabanı moduna geçirilmesi.

---

### 🏢 FAZ 3: Admin Operasyon Paneli (`apps/admin`) — [AYRI BİR PROJE OLARAK YAPILACAK]
> **Önemli Not:** Bu faz şu anki projenin kapsamı dışındadır. Müşteri tarafı başarıyla bittikten sonra ayrı bir aşama olarak başlatılacaktır.

* [ ] Web sitesinden gelen siparişleri listeleyen canlı sipariş havuzu.
* [ ] Cari kartlar ve onay kilidi.
* [ ] Gün sonu yönetici onay masası.
* [ ] 3 Peron canlı atölye takvimi.
* [ ] Lastik oteli depo kabul ve raf atama ekranı.

---

### 📱 FAZ 4: El Terminali & Saha Barkod Okutma
* [ ] Depo personeli el terminali modu (`/terminal`).
* [ ] Raftan lastik indirirken barkod okutma ve patron onayına gönderme.
* [ ] Patronun kesin onayı ile stok düşüşü.

---

### 🔄 FAZ 5: Netsim ERP & Sanal POS
* [ ] Netsim API servisi ile cari, stok ve faturaların çift yönlü aktarımı.
* [ ] İyzico / PayTR canlı kart çekimi ve 3D Secure.
* [ ] SMS bildirim otomasyonu.
