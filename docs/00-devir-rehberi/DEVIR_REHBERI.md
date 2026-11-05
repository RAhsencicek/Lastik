# LastikPoint — Mühendis ve Ekip Devir Teslim Rehberi

> **Durum:** Canlı / Aktif  
> **Tarih:** 5 Kasım 2026  
> **Referans Standart:** HIPOS Monorepo & .NET 10 + PostgreSQL Mimari Standardı  

---

## 1. Proje Nedir?
LastikPoint; Petlas kurumsal kimliği ve yetkili bayilik standartlarıyla çalışan, lastik e-ticareti, montaj randevusu ve kapsamlı servis operasyon yönetim (CRM, Lastik Oteli, Lift Takvimi) platformudur.

---

## 2. Depo Mimarisi (Monorepo)

* **`apps/web` (Port 5173):** Müşteriye açık vitrin uygulaması (React 19 + React Router v7 + Tailwind CSS + Lucide).
  - Akıllı Ebat Arama & Araç Marka/Model Eşleme.
  - Petlas Katalog Sayfası & Gelişmiş Filtreleme (DOT Yılı, EV-Ready, Run-Flat, XL).
  - Ürün Detay Sayfası (AB Lastik Etiketi, montaj dahil/hariç fiyatlandırma, WhatsApp entegrasyonu).
  - Sepet & 3 Peron Montaj Randevusu Alma.
  - Lastik Oteli Plaka & Telefon ile Diş Derinliği Sorgulama.
  - "Ebadımı Bilmiyorum / Fotoğrafla Sor" Usta Danışma Hattı.

* **`apps/admin` (Port 5174):** Servis ve Atölye Operasyon Yönetim Paneli (Backoffice).
  - **Plaka Servis Kartı (CRM):** Araç geçmişi, takılan lastik DOT yılları, usta notları.
  - **3 Peron / Lift Takvimi:** Saatlik randevu akışı ve peron yönetimi.
  - **Lastik Oteli Depo:** 4 teker milimetrik diş derinliği ölçümü, raf kodları (`RAF-A1`, `RAF-B2`), doluluk oranı.
  - **Sezonluk SMS Otomasyonu:** Kış/yaz lastik değişim çağrısı motoru.
  - **DOT & Stok/Fiyat Yönetimi:** Üretim yılına göre dinamik fiyat ve stok güncelleme.

* **`apps/api` (Port 5180):** .NET 10 (ASP.NET Core) Web API.
  - PostgreSQL EF Core veritabanı bağlantısı.
  - REST uçları: `/api/tires`, `/api/hotel`, `/api/appointments`, `/api/crm`.

* **`contracts/`:** Ortak JSON şemaları (`tires-catalog.v1.json`, `hotel-storage.v1.json`, `appointments.v1.json`).

* **`compose.yaml`:** Yerel geliştirme için PostgreSQL (Port 5432) ve API servisleri.

---

## 3. Çalıştırma Komutları

```bash
# Bağımlılıkları yükleme
npm install

# Müşteri Vitrinini Başlatma (Port 5173)
npm run dev

# Servis Yönetim Panelini Başlatma (Port 5174)
npm run dev:admin

# API'yi Başlatma (Port 5180)
cd apps/api/Lastik.Api && dotnet run

# Docker ile PostgreSQL Başlatma
docker compose up -d db

# Tüm Frontend Projelerini Derleme
npm run build
```
