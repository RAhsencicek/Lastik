# LastikPoint Dokümantasyon Dizini ve Bilgi Haritası

> **Durum:** Yaşayan Belge  
> **Son Güncelleme:** 9 Kasım 2026  
> **Sorumlu:** Mimari & Geliştirme Ekibi  

Bu dizin, LastikPoint lastik seçim, randevu ve servis platformunun tüm mimari kararlarını, iş alanı sözleşmelerini ve devir rehberlerini barındırır.

---

## ⚠️ KESİN KAPSAM KURALI (MÜŞTERİ EKRANI vs. ADMİN SINIRI)

> [!IMPORTANT]
> **BU PROJEDE ŞU AN YALNIZCA MÜŞTERİ VİTRİNİ (`apps/web`) GELİŞTİRİLMEKTEDİR.**
> 
> * **Admin Paneli (`apps/admin`) Kapsam Dışıdır:** Şu anki çalışma diliminde admin ekranlarına **başlanmayacak**, admin arayüzü bu projenin içerisinde geliştirilmeyecektir. Admin ve altındaki detaylı operasyon/yetkilendirme sayfaları daha sonra **ayrı bir proje / faz** olarak ele alınacaktır.
> * **Ancak Müşteri Ekranı Admin'den Asla Kopuk Olamaz:** Müşteri web sitesinde üye olduğunda, stok/fiyat sorgusu yaptığında, lastik oteli sorguladığında, fotoğrafla danıştığında veya sipariş/randevu verdiğinde; üretilen tüm veriler **merkezi API ve veri sözleşmeleri** üzerinden veritabanına eksiksiz akar.
> * **Amaç:** İleride Admin projesi başlatıldığında, müşteri sitesinde **tek bir satır kod bile değiştirmeye gerek kalmadan**, tüm müşteri hareketleri, stok sorguları ve siparişler doğrudan admin paneline canlı düşecektir.

---

## 📌 Doküman Rolleri ve Tek Kaynak Disiplini

* 🧭 **[docs/README.md](README.md) = "Belgeleri Nerede Bulurum?"** (Dizin ve Belge Envanter Haritası)
* 🗺️ **[00-devir-rehberi/MASTER_PLAN_VE_YOL_HARITASI.md](00-devir-rehberi/MASTER_PLAN_VE_YOL_HARITASI.md) = "Master Plan, Mimari ve Faz Faz Yol Haritası"** (Ana Mimari Vizyon ve Kapsam Kuralı)
* 🚀 **[00-devir-rehberi/DEVIR_REHBERI.md](00-devir-rehberi/DEVIR_REHBERI.md) = "Proje Bugün Ne Durumda ve Nasıl Devralınır?"** (Ana Devir Merkezi)
* 📊 **[00-devir-rehberi/DURUM_VE_YOL_HARITASI.md](00-devir-rehberi/DURUM_VE_YOL_HARITASI.md) = "Faz Faz Yol Haritası & Canlı Durum"** (Neler Yapıldı, Sırada Ne Var?)
* 🌐 **[02-musteri-deneyimi-ve-vitrin/MUSTERI_WEB_SARTNAMESI.md](02-musteri-deneyimi-ve-vitrin/MUSTERI_WEB_SARTNAMESI.md) = "Müşteri Web Sitesi Şartnamesi (A'dan Z'ye)"** (Vitrinin tüm kural ve ekran şartnamesi)
* 📋 **[02-musteri-deneyimi-ve-vitrin/WEB_GELISTIRME_PLANI.md](02-musteri-deneyimi-ve-vitrin/WEB_GELISTIRME_PLANI.md) = "Müşteri Vitrini Adım Adım Geliştirme Planı"** (Web vitrini operasyonel geliştirme reçetesi)
* 🏛️ **[01-mimari-ve-altyapi/TEKNIK_MIMARI.md](01-mimari-ve-altyapi/TEKNIK_MIMARI.md) = "Teknik Mimari ve Şemalar"** (Monorepo, .NET 10 API, PostgreSQL şemaları ve React Router yapısı)

---

## 📂 Dizin Yapısı

```text
apps/
  web/                  # [ŞU ANKİ GELİŞTİRME ODAĞI] Müşteri vitrini (React 19, Petlas kimliği, akıllı arama, katalog, randevu, takip)
  admin/                # [GELECEKTEKİ AYRI PROJE] Servis ve atölye operasyon CRM paneli (Plaka kartı, 3 Lift takvimi, Otel depo)
  api/                  # .NET 10 ASP.NET Core Web API & PostgreSQL EF Core veri katmanı
contracts/              # Ortak veri sözleşmeleri (.json)
  orders.v1.json        # Sipariş ve randevu kayıtları
  customers.v1.json     # Müşteri ve araç profilleri
  inquiries.v1.json     # Stok uyarısı ve fotoğraflı danışma talepleri
  tires-catalog.v1.json # Petlas lastik modelleri ve DOT varyantları
  hotel-storage.v1.json # Lastik oteli emanet kayıtları ve 4 teker diş ölçümleri
  appointments.v1.json  # 3 peron montaj randevuları
docs/                   # Mimari, sözleşme ve devir belgeleri
compose.yaml            # Docker Compose yerel geliştirme ortamı (PostgreSQL + API)
scripts/seed-demo.mjs   # Sözleşme ve tohum doğrulama betiği (npm run demo:check)
```
