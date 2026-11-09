# LastikPoint — Teknik Mimari Kararları ve Sistem Tasarımı

> **Durum:** Canlı Mimari Belgesi  
> **Son Güncelleme:** 9 Kasım 2026  
> **Sorumlu:** Mimari & Geliştirme Ekibi  
> **Referans Standart:** HIPOS Monorepo & .NET 10 + PostgreSQL Mimari Standardı  

---

## 1. Mimari Prensipler ve Kapsam Disiplini

| Alan | Seçim | Gerekçe |
| :--- | :--- | :--- |
| **Monorepo** | npm workspaces (`apps/*`) | Vitrin (`apps/web`), Yönetim (`apps/admin`) ve API (`apps/api`) bağımsız geliştirilebilir ve derlenebilir. |
| **Frontend (Vitrin)** | React 19 + TypeScript + Vite | En güncel React motoru, sıfır derleme gecikmesi, modern hooks. |
| **Yönlendirme** | React Router v7 | Hash routing yerine deklaratif iç içe yönlendirme (`/`, `/katalog`, `/urun/:id`). |
| **Tasarım Dili** | Tailwind CSS v4 + Lucide React | Petlas kurumsal renkleri, esnek duyarlı bileşen stilleri. |
| **Backend** | .NET 10 (ASP.NET Core Minimal API) | Şirket standartlarına tam uyum, strongly-typed domain modelleri, yüksek performans. |
| **Veritabanı** | PostgreSQL (EF Core + Npgsql) | ACID uyumluluğu, ilişkisel veri yönetimi, migrations, JSON indeksleme. |
| **Sözleşmeler** | `contracts/*.json` | Frontend ve Backend arasında ortak sözleşme disiplini. |

### ⚠️ Kesin Kapsam Kuralı (Müşteri Vitrini vs. Admin)

> [!IMPORTANT]
> **ŞU AN YALNIZCA MÜŞTERİ TARAFI (`apps/web`) GELİŞTİRİLMEKTEDİR.**
> 
> * **Admin Paneli (`apps/admin`) Kapsam Dışıdır:** Şu anki çalışma diliminde admin ekranlarına başlanmayacak, admin arayüzü bu projenin içerisinde geliştirilmeyecektir.
> * **Sıfır Kopukluk:** Müşteri web sitesinde üye olduğunda, stok/fiyat sorgusu yaptığında, lastik oteli sorguladığında veya sipariş/randevu verdiğinde tüm veriler backend'e (`apps/api`) ve veri sözleşmelerine (`contracts/`) eksiksiz akar.
> * **Geleceğe Hazır:** İleride Admin projesi başlatıldığında, müşteri sitesinde hiçbir kod değişikliği yapmadan tüm veriler admin ekranlarına canlı düşecektir.

---

## 2. Sistem Mimarisi ve Veri Akışı

```mermaid
flowchart TD
    subgraph WEB["MÜŞTERİ VİTRİNİ: apps/web (React 19 + React Router v7)"]
        W1["Akıllı Ebat & Araç Arama"]
        W2["Petlas Kataloğu & Filtreler"]
        W3["Ürün Detay & DOT Motoru"]
        W4["Sepet & Çift Kanallı Ödeme"]
        W5["3 Peron / Lift Randevu Seçimi"]
        W6["Sipariş Takip & Online Revizyon"]
        W7["Lastik Oteli Plaka & Diş Sorgusu"]
        W8["Fotoğrafla Danışma & Stok Alarmı"]
    end

    subgraph API["MERKEZİ SERVİS: apps/api (.NET 10 Minimal API)"]
        R1["GET /api/tires & /api/tires/{id}"]
        R2["POST /api/orders & GET /api/orders/lookup"]
        R3["PATCH /api/orders/{orderNumber}/revise"]
        R4["GET /api/hotel/plate/{plate}"]
        R5["POST /api/appointments"]
        R6["POST /api/customers"]
        R7["POST /api/inquiries"]
    end

    subgraph DB["VERİTABANI: PostgreSQL (EF Core)"]
        T1[("tires & tire_variants")]
        T2[("orders & order_items")]
        T3[("hotel_records")]
        T4[("appointments & service_logs")]
        T5[("customers & inquiries")]
    end

    subgraph ADMIN["GELECEKTEKİ PROJE: apps/admin (Yönetim Paneli)"]
        A1["Canlı Sipariş Havuzu"]
        A2["3 Lift Takvim Yönetimi"]
        A3["Depo Raf & Otel Kabul"]
        A4["El Terminali Barkod Onayı"]
        A5["Netsim ERP Entegrasyonu"]
    end

    WEB ==>|JSON REST API Çağrıları| API
    API <==>|EF Core Npgsql| DB
    ADMIN -.->|Hazır Uçlar Üzerinden Okuma/Yazma| API
```

---

## 3. PostgreSQL Veritabanı Tablo Şeması

Platform, .NET 10 EF Core üzerinden PostgreSQL üzerinde aşağıdaki tabloları yönetir:

1. **`tires`:** Lastik ana modelleri, ebat bilgileri (taban, yanak, jant), AB etiket değerleri (yakıt, ıslak zemin, ses dB), EV-Ready, Run-Flat, XL özellikleri.
2. **`tire_variants`:** DOT üretim yılı (2024, 2025, 2026), dinamik birim fiyat, eski fiyat ve mevcut stok adedi.
3. **`orders`:** Müşterinin verdiği siparişler. Sipariş numarası (`LP-2026-XXXX`), müşteri adı, telefonu, plakası, teslimat türü (`workshop` / `shipping`), randevu tarihi ve saati, ödeme yöntemi (`cc`, `eft`, `workshop_pay`), ödeme durumu, toplam tutar ve revizyon zamanı.
4. **`order_items`:** Siparişe bağlı ürün satırları, DOT yılı, montaj tercihi ve montaj ücreti.
5. **`hotel_records`:** Lastik oteli emanet kayıtları. Plaka, müşteri telefonu, araç marka/model, raf kodu (`RAF-A1`), 4 teker milimetrik diş derinlikleri (`front_left_mm`, `rear_right_mm` vb.), teslim alış tarihi ve tahmini teslim tarihi.
6. **`appointments`:** 3 peron bazlı montaj randevuları. Peron lift adı (`Lift 1`, `Lift 2`, `Lift 3`), saat dilimi (`09:00 - 10:00`), araç plakası, randevu durumu.
7. **`service_logs`:** Plakaya bağlı araç servis geçmişi, yapılan işlemler JSON dizisi, usta notları.
8. **`customers`:** Müşteri profili, telefon, e-posta, kayıt tarihi ve müşteriye bağlı araçlar (`vehicles_json`).
9. **`inquiries`:** Stok talepleri, bulunamayan ebat alarmları ve "Fotoğrafla Sor" usta inceleme kayıtları.

---

## 4. Kritik İş Mantıkları ve Akışlar

### 4.1. Çift Kanallı Ödeme Mimarisi
* **Kredi Kartı / Taksit:** Müşteri siparişi web üzerinden doğrudan sanal POS ile öder; sipariş `PaymentStatus: "paid"` olarak kaydedilir.
* **Atölyede Öde & Montaj Yapılsın:** Müşteri hiçbir kart bilgisi girmeden web'den montaj randevusunu oluşturur; sipariş `PaymentStatus: "pending_at_workshop"`, `PaymentMethod: "workshop_pay"` olarak kaydedilir. Dükkâna geldiğinde ödeme kasadan veya POS'tan alınır.

### 4.2. Sipariş Takip ve Çevrimiçi Revizyon
* Müşteri sipariş numarasını (`LP-2026-XXXX`) veya araç plakasını girdiğinde `GET /api/orders/lookup?query={q}` ile sipariş detayını görüntüler.
* Müşteri randevu tarihini, saatini, seçtiği peronu veya teslimat türünü değiştirmek istediğinde `PATCH /api/orders/{orderNumber}/revise` uç noktasını çağırır.
* Sistem revizyon tarihini (`revised_at`) günceller; gelecekteki admin paneli bu değişikliği gecikmesiz görür.

---

## 5. Sözleşme Kataloğu (`contracts/*.json`)

| Dosya | Amaç | İlgili API Ucu |
| :--- | :--- | :--- |
| `orders.v1.json` | Sipariş ve revizyon veri sözleşmesi | `/api/orders`, `/api/orders/{no}/revise` |
| `customers.v1.json` | Müşteri & üye veri sözleşmesi | `/api/customers` |
| `inquiries.v1.json` | Fotoğrafla danışma ve stok talepleri sözleşmesi | `/api/inquiries` |
| `tires-catalog.v1.json` | Lastik ve DOT varyantları sözleşmesi | `/api/tires` |
| `hotel-storage.v1.json` | Lastik oteli ve diş derinliği sözleşmesi | `/api/hotel` |
| `appointments.v1.json` | 3 lift montaj randevuları sözleşmesi | `/api/appointments` |
