# LastikPoint — Müşteri Deneyimi ve Web Sitesi Şartnamesi (A'dan Z'ye)

> **Belge Tipi:** Canlı Fonksiyonel & Teknik Şartname  
> **Modül:** `apps/web` (Müşteri Vitrini & E-Ticaret / Randevu Ekranı)  
> **Sürüm:** 1.0.0  
> **Tarih:** 5 Kasım 2026  
> **Hedef:** Bu şartnamedeki tüm maddeler eksiksiz uygulandığında, müşteri sitesi sıfır hata ile yayına hazır hale gelir ve gelecekteki Admin/Netsim entegrasyonu için gereken tüm veri bağlantılarını hazır bulundurur.

---

## 1. Genel Mimari ve Kullanıcı Deneyimi İlkeleri

1. **Marka ve Görsel Dil:**
   * Petlas kurumsal kırmızı (`#e30613` / `bg-red-600`), siyah ve temiz antrasit tonları.
   * Yazı tipi: Google Fonts *Plus Jakarta Sans* (okunaklı, modern, kurumsal) ve teknik değerler için *JetBrains Mono*.
   * Mobil uyumluluk: %100 responsive; dokunmatik ekranlar ve küçük telefonlarda tek elle sipariş ve randevu alma kolaylığı.
2. **Yönlendirme (Routing):**
   * React Router v7 deklaratif yönlendirme (`/`, `/katalog`, `/urun/:id`).
   * Hash bazlı ilkel yönlendirme yerine temiz URL yapısı ve tarayıcı geri/ileri tuş desteği.
3. **Bilgi Kaybını Önleme Kuralı:**
   * Müşteri sipariş verdiğinde veya randevu aldığında hiçbir veri oturum kapandığında kaybolmaz.
   * Çift yönlü veri akışı: Hem yerel bellek/state hem de merkezi API (`Lastik.Api`) ile eşzamanlı kayıt.

---

## 2. Modül 1: Akıllı Arama & Araç Seçici Motoru (`HeroSearchWidget`)

### 2.1 Ebat Bazlı Arama (Tab 1)
* **Girdiler:**
  1. *Taban Genişliği (Width):* 175, 185, 195, 205, 215, 225, 235, 245... (mm cinsinden).
  2. *Kesit Oranı (Ratio):* 45, 50, 55, 60, 65, 70... (% cinsinden yanak yüksekliği).
  3. *Jant Çapı (Rim):* 15, 16, 17, 18, 19, 20... (inç cinsinden).
  4. *Mevsim Filtresi:* Tümü, Kış (❄️), Yaz (☀️), 4 Mevsim (⛅).
* **Davranış:**
  * Kullanıcı seçimleri tamamlayıp "Lastikleri Bul" butonuna bastığında sistem `/katalog` sayfasına yönlendirir.
  * Seçilen ebat kriterleri katalog filtresine otomatik kilitlenir ve tam eşleşen lastikler anında listelenir.

### 2.2 Araç Marka / Model Bazlı Arama (Tab 2)
* **Girdiler:**
  1. *Araç Markası:* Volkswagen, Renault, Fiat, BMW, Mercedes-Benz, Toyota, Ford, Hyundai, vb.
  2. *Araç Modeli:* Seçilen markaya bağlı dinamik model listesi (Örn: Golf 7/8, Passat B8, Megane IV, Egea Sedan).
  3. *Model Yılı:* 2018 - 2026.
  4. *Fabrika Ebadı:* Seçilen aracın orijinal OEM fabrika lastik ebatları (Örn: 205/55 R16, 225/45 R17).
* **Davranış:**
  * Müşteri lastik ebadını ezbere bilmese dahi ruhsattaki araç markasıyla doğru ebada tek tıkla ulaşır.
  * Arama sonucunda araç için tavsiye edilen OEM onaylı modeller öncelikli gösterilir.

---

## 3. Modül 2: Petlas Lastik Kataloğu & Filtreleme (`PetlasCatalogPage`)

### 3.1 Üst Segment Sekmeleri
Petlas kurumsal web sitesi standardında üst kategori ayrımı:
1. *OTO - SUV - HAFİF TİCARİ* (Varsayılan aktif segment).
2. *KAMYON - OTOBÜS* (Ağır vasıta bilgilendirme).
3. *ZİRAİ / TRAKTÖR* (Tarımsal lastikler).
4. *İŞ MAKİNESİ & FORKLİFT*.

### 3.2 Gelişmiş Filtre Çekmecesi (`FilterSidebar`)
* **Alt Araç Tipi:** Tümü, Binek Otomobil, SUV / 4x4, Hafif Ticari (Van/Kamyonet).
* **Mevsim:** Kış (3PMSF Kar Tanesi), Yaz, Dört Mevsim (All Season).
* **DOT Üretim Yılı:** 2026 (En Yeni), 2025, 2024 (Ekonomik Fiyatlı).
* **Özel Nitelikler:**
  * *EV-Ready:* Ağır bataryalı elektrikli/hibrit araçlara dayanıklı düşük yuvarlanma dirençli karkas.
  * *Run-Flat:* Patlasa da 80 km gidebilen güçlendirilmiş yanak.
  * *XL (Extra Load):* Yüksek yük indeksli takviyeli yapı.
  * *Yerli Üretim:* Petlas ve Lassa için özel yerli üretim filtre rozeti.
* **AB Lastik Etiketi Filtresi:**
  * Yakıt Tasarrufu Sınıfı (A, B, C, D).
  * Islak Zemin Yol Tutuşu (A, B, C).
* **Fiyat Aralığı:** Minimum - Maksimum kaydırıcı (Slider).

---

## 4. Modül 3: Ürün Detay Sayfası & DOT Varyant Motoru (`ProductDetailView`)

### 4.1 DOT Yılına Göre Dinamik Fiyat & Stok (Sektörel Standart)
* Her lastik deseninin altında farklı üretim yıllarına (DOT) ait varyantlar listelenir (Örn: 2026 Üretim: 2.350 ₺, 2024 Üretim: 1.850 ₺).
* Müşteri DOT yılını değiştirdiği anda:
  * Birim fiyat ve toplam tutar anlık güncellenir.
  * İlgili DOT yılına ait gerçek stok miktarı kontrol edilir.

### 4.2 Montaj Dahil / Hariç Şeffaf İşçilik Hesabı
* Varsayılan olarak *"Montaj & Balans Dahil (+150 ₺/lastik)"* seçilidir.
* Müşteri kutucuğun işaretini kaldırdığında montaj bedeli düşer, sadece lastik fiyatı gösterilir.

### 4.3 AB Lastik Etiketi Görseli
* Avrupa Birliği standart etiket göstergesi:
  * ⛽ Yakıt Verimliliği: Renkli A-E sklası.
  * 🌧️ Islak Zemin Frenleme: Renkli A-E sklası.
  * 🔊 Dış Yuvarlanma Gürültüsü: Sayısal dB değeri ve ses dalgası sınıfı (1, 2, 3 dalga).
* EPREL kayıt kodu, 2 yıl distribütör garanti rozeti.

### 4.4 Uyumlu Araçlar & WhatsApp Danışma
* Lastik ebadının orijinal olarak uyduğu araç modelleri etiketler halinde listelenir.
* Tek tıkla ürünün adını, ebadını, DOT yılını ve seçilen adedi otomatik mesaja dönüştüren WhatsApp sipariş butonu.

---

## 5. Modül 4: Sepet, Teslimat Tercihi & Çift Kanallı Ödeme (`CartCheckoutModal`)

### 5.1 Çok Adımlı Satın Alma Akışı
* **Adım 1 (Sepet İnceleme):** Ürün adedi artırma/azaltma, montaj işçiliği toggle, ara toplam ve genel toplam.
* **Adım 2 (Teslimat, Randevu ve Ödeme Formu):** Müşteri ve araç bilgileri, montaj tarihi, ödeme seçimi.
* **Adım 3 (Başarılı Sipariş & Dijital Fiş):** Rezervasyon onay fişi, sipariş numarası ve takip yönlendirmesi.

### 5.2 Teslimat ve Montaj Seçenekleri
1. **Serviste Randevulu Montaj:**
   * Atölyedeki 3 perondan biri (Lift 1: Hızlı Montaj, Lift 2: Rot & Balans, Lift 3: SUV/Ağır Vasıta) seçilir.
   * Gün ve saat aralığı (09:00 - 16:45 arası 45'er dakikalık dilimler) rezerve edilir.
2. **Adrese Kargo:**
   * Montajsız teslimat; anlaşmalı kargo ile müşterinin adresine sigortalı gönderim.

### 5.3 Çift Kanallı Ödeme Yöntemleri
1. **Kredi Kartı (Sanal POS):**
   * Peşin fiyatına 1, 3 veya 6 taksit seçeneği.
   * Ödeme durumu: `Tahsil Edildi (Sanal POS)`.
2. **Dükkânda / Montajda Öde:**
   * İnternetten kart bilgisi girmek istemeyen veya atölyede nakit/kartla ödemek isteyen müşteriler için.
   * Ödeme durumu: `Atölyede Tahsil Edilecek`.
3. **Havale / EFT:**
   * %3 anında nakit indirimi; sipariş onayında IBAN ve açıklama kodu gösterilir.

---

## 6. Modül 5: Müşteri Sipariş & Randevu Takip / Revize Sistemi (`OrderTrackingModal`)

### 6.1 Sorgulama Kanalları
* Müşteri elindeki **Rezervasyon Fiş Numarası** (`LP-2026-XXXX`) veya **Araç Plakası** ya da telefon numarasının son 4 hanesiyle siparişini anında sorgulayabilir.

### 6.2 Canlı Durum Göstergesi
* 4 adımlı görsel durum çizgisi:
  1. *Sipariş Alındı* (Web'den kaydedildi).
  2. *Hazırlanıyor* (Depodan ilgili raf konumundan çıkarılıyor).
  3. *Montaja / Kargoya Hazır* (Peronda bekliyor).
  4. *Tamamlandı* (Montaj yapıldı, teslim edildi).

### 6.3 Çevrimiçi Revize Etme İmkânı
* Müşteri *"Bilgileri Revize Et"* butonuna tıklayarak işletmeyi aramaya gerek kalmadan:
  * Randevu gününü değiştirebilir.
  * Saat dilimini ve peron tercihini güncelleyebilir.
  * Teslimat şeklini *"Serviste Montaj"* ile *"Adrese Kargo"* arasında revize edebilir.
* Değişiklik kaydedildiği anda `revisedAt` zaman damgasıyla sisteme işlenir ve atölye randevu takvimi otomatik güncellenir.

---

## 7. Modül 6: İklimlendirmeli Lastik Oteli & Diş Derinliği Sorgulama (`TireHotelQueryModal`)

### 7.1 Plaka ile Güvenli Sorgulama
* Müşteri plakasını ve telefonunun son 4 hanesini girerek emanetteki lastiklerine ulaşır.

### 7.2 Milimetrik Diş Derinliği Grafiği
* 4 teker için bağımsız renk kodlu aşınma çubuğu:
  * *Ön Sol (FL)*, *Ön Sağ (FR)*, *Arka Sol (RL)*, *Arka Sağ (RR)*.
  * 6.0 mm üzeri: Yeşil (Mükemmel Kondisyon).
  * 4.0 - 5.9 mm: Sarı (Orta Kondisyon / Ön-Arka Rotasyon Önerilir).
  * 4.0 mm altı: Kırmızı (Kritik Aşınma / Yeni Lastik Değişimi Zorunlu).

### 7.3 Saklama Bilgileri & Değişim Randevusu
* Saklandığı depo ve raf kodu (Örn: `RAF-B2-14 (Depo 2)`).
* Lastik markası, ebadı, jantlı/jantsız durumu.
* *"Sezonluk Değişim Randevusu Al"* butonu ile doğrudan peron takvimine bağlanma.

---

## 8. Modül 7: "Ebadımı Bilmiyorum / Fotoğrafla Sor" (`PhotoConsultModal`)

### 8.1 3 Adımlı Usta Danışma Süreci
1. Fotoğraf çek (Ruhsat veya lastik yanağı).
2. WhatsApp hattına gönder.
3. 5 dakika içinde uzman ustadan en uygun 3 fiyat teklifini al.

### 8.2 Fotoğraf Türü Seçimi
* *Araç Ruhsatı:* Fabrika lastik ebatları ve yük/hız endeksini içerir.
* *Lastik Yanağı:* Halihazırda araçta takılı olan lastiğin ölçüsünü doğrular.

---

## 9. Gelecekteki Admin ve Netsim İçin Bırakılan Bağlantı Uçları

Müşteri ekranının ürettiği tüm veriler, yarın açılacak Admin ve Netsim projeleriyle %100 uyumlu sözleşmelere bağlanmıştır:

| Veri Alanı | Sözleşme Dosyası | API Uç Noktası | Netsim Karşılığı |
| :--- | :--- | :--- | :--- |
| **Siparişler** | `contracts/orders.v1.json` | `POST /api/orders` | `Netsim Sipariş / İrsaliye` |
| **Sipariş Revizesi** | `contracts/orders.v1.json` | `PATCH /api/orders/{no}/revise` | `Netsim Revize Kaydı` |
| **Randevular** | `contracts/appointments.v1.json` | `POST /api/appointments` | `Servis İş Emri` |
| **Lastik Oteli** | `contracts/hotel-storage.v1.json` | `GET /api/hotel/plate/{plaka}` | `Emanet Depo Kartı` |
| **Ürün & DOT** | `contracts/tires-catalog.v1.json` | `GET /api/tires` | `Netsim Stok Kartı & Varyant` |

---

## 10. Kabul ve Doğrulama Kriterleri (Definition of Done)

* [x] Tüm ebat ve araç aramaları doğru filtreyle kataloğu açar.
* [x] DOT yılı değiştiğinde fiyat ve stok anlık güncellenir.
* [x] Hem online kartla hem atölyede ödeme seçeneğiyle sipariş tamamlanabilir.
* [x] Sipariş tamamlandığında dinamik fiş numarası üretilir ve sipariş listesine işlenir.
* [x] Müşteri fiş numarası veya plakayla siparişini takip edebilir ve randevusunu revize edebilir.
* [x] Lastik otelinde 4 teker diş derinliği grafiği doğru renklerle gösterilir.
* [x] Fotoğrafla danışma WhatsApp hattına parametrik mesaj üretir.
* [x] `npm run build` komutu 0 hata ile çalışır.
