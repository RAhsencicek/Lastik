# LastikPoint — Mühendis ve Ekip Devir Teslim Rehberi

> **Durum:** Canlı / Aktif  
> **Tarih:** 5 Kasım 2026 (Son Güncelleme: 9 Kasım 2026)  
> **Referans Standart:** HIPOS Monorepo & .NET 10 + PostgreSQL Mimari Standardı  

---

## 1. Proje Özeti ve Kapsam Sınırı

LastikPoint; Petlas kurumsal kimliği ve yetkili bayilik standartlarıyla çalışan, lastik e-ticareti, montaj randevusu ve kapsamlı servis operasyon yönetim platformudur.

### ⚠️ KESİN KAPSAM KURALI (MÜŞTERİ EKRANI vs. ADMİN SINIRI)

> [!IMPORTANT]
> **BU PROJEDE ŞU AN YALNIZCA MÜŞTERİ TARAFI (`apps/web`) GELİŞTİRİLMEKTEDİR.**
> 
> * **Admin Sayfası (`apps/admin`) Kapsam Dışıdır:** Şu anki çalışma diliminde admin ekranlarına **başlanmayacak**, admin arayüzü bu projenin içerisinde geliştirilmeyecektir. Admin ve altındaki detaylı operasyon/yetkilendirme sayfaları daha sonra **ayrı bir proje / faz** olarak ele alınacaktır.
> * **Ancak Müşteri Ekranı Admin'den Asla Kopuk Olamaz:** Müşteri web sitesinde üye olduğunda, stok/fiyat sorgusu yaptığında, lastik oteli sorguladığında, fotoğrafla danıştığında veya sipariş/randevu verdiğinde; üretilen tüm veriler **merkezi API ve veri sözleşmeleri** üzerinden veritabanına eksiksiz akacaktır.
> * **Amaç:** İleride Admin projesi başlatıldığında, müşteri sitesinde **tek bir satır kod bile değiştirmeye gerek kalmadan**, tüm müşteri hareketleri, stok sorguları ve siparişler doğrudan admin paneline canlı düşecektir.

---

## 2. Depo Mimarisi (Monorepo)

* **`apps/web` (Port 5173) — [ŞU ANKİ GELİŞTİRME ODAĞI]:**
  - React 19 + React Router v7 + Vite 8 + Tailwind CSS v4 + Lucide React.
  - **Akıllı Arama Motoru:** Ebat (Taban/Yanak/Jant) ve Araç (Marka/Yıl/Model/Kasa) bazlı akıllı filtreleme.
  - **Petlas Katalog Sayfası:** Segment sekmeleri (Oto, SUV/4x4, Hafif Ticari), alt kategoriler (Yaz, Kış, Dört Mevsim) ve gelişmiş filtreleme (DOT yılı, EV-Ready, Run-Flat, XL, 3PMSF).
  - **Ürün Detay Sayfası:** DOT üretim yılı seçimi (2024, 2025, 2026), montaj dahil/hariç dinamik fiyatlama, AB Lastik Etiketi ve WhatsApp usta danışma.
  - **Sepet & Çift Kanallı Ödeme (`CartCheckoutModal`):**
    1. Sanal POS Kredi Kartı / Taksitli Ödeme.
    2. Havale / EFT.
    3. **"Atölyede Öde & Montaj Yapılsın"** (Web'den randevuyu bağlayıp ödemeyi dükkânda tamamlama).
  - **3 Peron Montaj Randevusu:** Lift 1 (Hızlı Montaj), Lift 2 (Balans & Rot), Lift 3 (Ağır Bakım) peron ve saat seçimi.
  - **Sipariş & Randevu Takip / Revizyon (`OrderTrackingModal`):** Fiş no (`LP-2026-XXXX`) veya Plaka ile anında durum sorgulama, randevu günü/saatini ve teslimat tipini online değiştirme.
  - **Lastik Oteli Ekranı:** Plaka ve telefon ile emanetteki lastiklerin 4 teker milimetrik diş derinliğini, saklama rafını (`RAF-A1`) ve yasal sınır (1.6 mm) uyarısını görme; değişim randevusu isteme.
  - **Fotoğrafla Danışma:** Ruhsat veya lastik yanağı fotoğrafı yükleme / WhatsApp hattı.

* **`apps/admin` (Port 5174) — [GELECEKTEKİ AYRI PROJE]:**
  - Servis ve Atölye Operasyon Yönetim Paneli (Backoffice).
  - Web sitesinden gelen canlı siparişler, Plaka CRM kartları, 3 Lift takvimi, Lastik Oteli depo raf yönetimi ve sezonluk SMS bildirimleri bu panelde yönetilecektir.

* **`apps/api` (Port 5180):**
  - .NET 10 (ASP.NET Core Minimal API) + PostgreSQL EF Core veri katmanı.
  - REST uçları:
    - `/api/tires`: Lastik modelleri ve DOT varyantları.
    - `/api/orders`: Web'den gelen siparişler ve takip lookup.
    - `/api/orders/{orderNumber}/revise`: Çevrimiçi sipariş/randevu revizyonu.
    - `/api/hotel`: Lastik oteli emanet kayıtları ve plaka sorgusu.
    - `/api/appointments`: 3 peron servis randevuları.
    - `/api/crm`: Plakaya bağlı servis geçmişi.
    - `/api/customers`: Müşteri ve araç profilleri.
    - `/api/inquiries`: Fotoğraflı danışma ve stok bildirim talepleri.

* **`contracts/` (Ortak JSON Veri Sözleşmeleri):**
  - `orders.v1.json`: Sipariş ve randevu kayıtları.
  - `customers.v1.json`: Müşteri ve araç eşlemeleri.
  - `inquiries.v1.json`: Stok alarmı ve usta inceleme talepleri.
  - `tires-catalog.v1.json`: Petlas lastik kataloğu ve varyantları.
  - `hotel-storage.v1.json`: Lastik oteli kayıtları.
  - `appointments.v1.json`: Peron randevuları.

* **`compose.yaml`:** Yerel geliştirme için PostgreSQL (Port 5432) ve API servisleri.

---

## 3. Çalıştırma Komutları

```bash
# 1. Bağımlılıkları yükleme
npm install

# 2. Sözleşme & tohum verilerini doğrulama
npm run demo:check

# 3. Müşteri Vitrinini Başlatma (Port 5173)
npm run dev

# 4. API'yi Başlatma (Port 5180)
cd apps/api/Lastik.Api && dotnet run

# 5. Docker ile PostgreSQL Başlatma (İsteğe bağlı)
docker compose up -d db

# 6. Proje Derleme & Doğrulama
npm run build
cd apps/api/Lastik.Api && dotnet build
```

---

## 4. İlgili Belgeler

* 🗺️ [Master Plan ve Faz Faz Yol Haritası](MASTER_PLAN_VE_YOL_HARITASI.md)
* 📊 [Mevcut Durum ve Yol Haritası](DURUM_VE_YOL_HARITASI.md)
* 🌐 [Müşteri Web Sitesi Şartnamesi](../02-musteri-deneyimi-ve-vitrin/MUSTERI_WEB_SARTNAMESI.md)
* 🏛️ [Teknik Mimari ve Şemalar](../01-mimari-ve-altyapi/TEKNIK_MIMARI.md)
