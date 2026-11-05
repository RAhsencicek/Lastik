# LastikPoint Dokümantasyon Dizini ve Bilgi Haritası

> **Durum:** Yaşayan Belge  
> **Son Güncelleme:** 5 Kasım 2026  
> **Sorumlu:** Mimari & Geliştirme Ekibi  

Bu dizin, LastikPoint lastik seçim, randevu ve servis yönetim platformunun tüm mimari kararlarını, iş alanı sözleşmelerini ve devir rehberlerini barındırır.

---

## 📌 Doküman Rolleri ve Tek Kaynak Disiplini

* 🧭 **[docs/README.md](README.md) = "Belgeleri Nerede Bulurum?"** (Dizin ve Belge Envanter Haritası)
* 🚀 **[00-devir-rehberi/DEVIR_REHBERI.md](00-devir-rehberi/DEVIR_REHBERI.md) = "Proje Bugün Ne Durumda ve Nasıl Devralınır?"** (Ana Devir Merkezi)
* 🗺️ **[00-devir-rehberi/DURUM_VE_YOL_HARITASI.md](00-devir-rehberi/DURUM_VE_YOL_HARITASI.md) = "Faz Faz Yol Haritası & Canlı Durum"** (Neler Yapıldı, Sırada Ne Var?)
* 🌐 **[02-musteri-deneyimi-ve-vitrin/MUSTERI_WEB_SARTNAMESI.md](02-musteri-deneyimi-ve-vitrin/MUSTERI_WEB_SARTNAMESI.md) = "Müşteri Web Sitesi Şartnamesi (A'dan Z'ye)"** (Vitrinin tüm kural ve ekran şartnamesi)
* 🏛️ **[01-mimari-ve-altyapi/TEKNIK_MIMARI.md](01-mimari-ve-altyapi/TEKNIK_MIMARI.md) = "Teknik Mimari ve Şemalar"** (Monorepo, .NET 10 API, PostgreSQL şemaları ve React Router yapısı)

---

## 📂 Dizin Yapısı

```text
apps/
  web/                  # Müşteri vitrini (Petlas marka kimliği, akıllı arama, katalog, randevu)
  admin/                # Servis ve atölye operasyon CRM paneli (Plaka kartı, 3 Lift takvimi, Otel depo)
  api/                  # .NET 10 ASP.NET Core Web API
contracts/              # Ortak veri sözleşmeleri (.json)
docs/                   # Mimari ve devir belgeleri
compose.yaml            # Docker Compose yerel geliştirme ortamı (PostgreSQL + API)
```
