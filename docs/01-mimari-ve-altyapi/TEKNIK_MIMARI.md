# LastikPoint — Teknik Mimari Kararları

---

## 1. Mimari Prensipler (HIPOS Standardı ile Uyum)

| Alan | Seçim | Gerekçe |
| :--- | :--- | :--- |
| **Monorepo** | npm workspaces (`apps/*`) | Vitrin (`apps/web`), Yönetim (`apps/admin`) ve API (`apps/api`) bağımsız geliştirilebilir ve derlenebilir. |
| **Frontend** | React 19 + TypeScript + Vite | En güncel React motoru, sıfır derleme gecikmesi. |
| **Yönlendirme** | React Router v7 | Hash routing yerine deklaratif iç içe yönlendirme. |
| **Tasarım** | Tailwind CSS v4 + Lucide React | Petlas kurumsal renkleri, esnek bileşen stilleri. |
| **Backend** | .NET 10 (ASP.NET Core Minimal API) | Şirket standartlarına tam uyum, strongly-typed domain modelleri, yüksek performans. |
| **Veritabanı** | PostgreSQL (EF Core 9/10 + Npgsql) | ACID uyumluluğu, ilişkisel veri yönetimi, migrations. |
| **Sözleşmeler** | `contracts/*.json` | Frontend ve Backend arasında ortak sözleşme disiplini. |

---

## 2. Veritabanı Tabloları (PostgreSQL)

1. `tires`: Lastik ana modelleri, ebatlar, yakıt/ıslak zemin/ses AB etiket değerleri.
2. `tire_variants`: DOT üretim yılına göre fiyat ve stok bilgileri.
3. `hotel_records`: Lastik oteli emanet kayıtları, raf lokasyonu, 4 teker diş derinliği (mm).
4. `appointments`: 3 peron bazlı saatlik montaj ve servis randevuları.
5. `service_logs`: Plakaya bağlı araç servis geçmişi ve teknisyen işlemleri.
