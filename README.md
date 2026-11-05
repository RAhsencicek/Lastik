# LastikPoint — Akıllı Lastik Seçici, Montaj Randevusu & Servis CRM

Bu depo, Petlas kurumsal kimliği ile çalışan **LastikPoint** platformunun monorepo kaynak kodlarını içerir. Proje mimarisi şirketin **HIPOS** standartları (React 19, React Router v7, .NET 10, PostgreSQL ve npm workspaces) esas alınarak yapılandırılmıştır.

---

## 🏗️ Depo Mimarisi

```text
├── apps/
│   ├── web/           # Müşteri Vitrini (E-ticaret, akıllı ebat/araç arama, sepet, randevu) -> Port 5173
│   ├── admin/         # Servis & Atölye Yönetim Paneli (CRM, 3 Lift takvimi, Lastik Oteli) -> Port 5174
│   └── api/           # .NET 10 ASP.NET Core Web API & PostgreSQL EF Core -> Port 5180
│
├── contracts/         # Ortak Veri Sözleşmeleri (JSON)
├── docs/              # Mühendis Devir Rehberi ve Teknik Mimari
├── scripts/           # Veritabanı ve demo tohumlama (seed) scriptleri
├── compose.yaml       # PostgreSQL & API Docker orkestrasyonu
└── AGENTS.md          # Proje geliştirme ve sözleşme disiplini talimatları
```

---

## 🚀 Hızlı Başlangıç

### 1. Bağımlılıkları Yükleme
```bash
npm install
```

### 2. Müşteri Vitrinini Başlatma (Storefront - Port 5173)
```bash
npm run dev
```
Tarayıcıda açın: `http://localhost:5173`

### 3. Servis Yönetim Panelini Başlatma (Backoffice - Port 5174)
```bash
npm run dev:admin
```
Tarayıcıda açın: `http://localhost:5174`

### 4. .NET 10 API'yi Başlatma (Port 5180)
```bash
cd apps/api/Lastik.Api
dotnet run
```
Sağlık kontrolü: `http://localhost:5180/api/health`

### 5. PostgreSQL Veritabanını Başlatma (Docker)
```bash
docker compose up -d db
```

---

## 🧪 Test ve Derleme

```bash
# Tüm ön yüz uygulamalarını derleme (TypeScript + Vite)
npm run build

# Tip denetimi
npm run typecheck

# Demo sözleşmelerini doğrulama
npm run demo:check
```

Detaylı mimari kararlar ve modül şartnameleri için [docs/README.md](docs/README.md) dosyasını inceleyiniz.
