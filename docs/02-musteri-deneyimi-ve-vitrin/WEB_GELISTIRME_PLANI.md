# LastikPoint — Müşteri Vitrini (`apps/web`) Adım Adım Geliştirme Planı

> **Belge Tipi:** Yaşayan Operasyonel Geliştirme Reçetesi ve Sprint Planı  
> **Modül:** `apps/web` (Petlas Müşteri Vitrini, E-Ticaret ve Randevu Platformu)  
> **Son Güncelleme:** 9 Kasım 2026  
> **Sorumlu:** Mimari & Web Geliştirme Ekibi  
> **Referans Şartname:** [MUSTERI_WEB_SARTNAMESI.md](MUSTERI_WEB_SARTNAMESI.md)  

---

## ⚠️ Kapsam Disiplini Hatırlatması
Bu geliştirme planı **yalnızca ve yalnızca müşteri görünümü (`apps/web`)** üzerindeki kullanıcı deneyimi, veri akışı ve arayüz pürüzsüzleştirmelerini kapsar. Admin tarafı (`apps/admin`) bu planın dışındadır. Ancak geliştirilen tüm formlar ve veri yapıları, merkezi API (`apps/api`) ve ortak sözleşmeler (`contracts/`) ile tam uyumlu kalacaktır.

---

## 🧭 Adım Adım Geliştirme Aşamaları

```text
[Adım 1: Canlı API & Hibrit Veri İstemci Katmanı (Client/Service Layer)]  --> [x] TAMAMLANDI
      │
      ▼
[Adım 2: Form Validasyonları ve Akıllı Maskeleme (Plaka & Telefon)]       --> [x] TAMAMLANDI
      │
      ▼
[Adım 3: Akıllı Arama & Boş Sonuç (Empty State) ve Alternatif Lastik]     --> [x] TAMAMLANDI
      │
      ▼
[Adım 4: Mobil Öncelikli Satın Alma Akışı (Sticky Bottom Bar)]           --> [x] TAMAMLANDI
      │
      ▼
[Adım 5: Sipariş Fişi, Randevu Takvimi (.ics/Google Calendar) & WhatsApp] --> [x] TAMAMLANDI
      │
      ▼
[Adım 6: Hero Search Ebat & Araç Kilitleme ve URL Deep-Linking]           --> [x] TAMAMLANDI
      │
      ▼
[Adım 7: Bağımsız Atölye Servis Randevuları]                              --> [x] TAMAMLANDI
      │
      ▼
[Adım 8: Akıllı Tarayıcı Hafızası (LocalStorage)]                         --> [x] TAMAMLANDI
      │
      ▼
[FAZ 1: Satın Alma & Randevu Zenginleştirmesi (PDF Brifing Karşılıkları)] --> [x] TAMAMLANDI
  ├── 1.1 Kurumsal / Şirket Faturası Seçeneği (VKN & Vergi Dairesi)
  ├── 1.2 Bekleme Salonu vs. Aracı Bırakma Tercihi
  ├── 1.3 Müşteri Araç Şikayet / Usta Notu (Direksiyon titremesi, rot)
  ├── 1.4 Sepet Tamamlayıcı Ek Hizmetler (Sibop Takımı & Nitrojen Dolumu)
  └── 1.5 İletişim İzinleri (KVKK / SMS / WhatsApp Randevu Hatırlatma)
      │
      ▼
[FAZ 2: Satış Sonrası, Dijital Servis Karnesi & Garanti Yönetimi]          --> [x] TAMAMLANDI
  ├── 2.1 Dinamik QR Kodlu Ekspres Servis Giriş Fişi (Peron Şefi Kabulü)
  ├── 2.2 Plaka Odaklı Araç Servis Karnesi & Bakım Zaman Tüneli (CRM)
  ├── 2.3 Garanti Sorgulama & Fotoğraflı Arıza/İade Talep Formu
  └── 2.4 Navigasyon & Hızlı Erişim Menüsü Entegrasyonu
      │
      ▼
[FAZ 3: Dönüşüm Artırıcı Satın Alma & Otel Entegrasyonu (Conversion)]     --> [x] TAMAMLANDI
  ├── 3.1 Aşınmış Otel Lastiğine Akıllı Öneri & Tek Tıkla Sepete Ekleme
  ├── 3.2 Çıkan Lastikler İçin Sepette Emanet & Geri Dönüşüm Seçenekleri
  └── 3.3 Hızlı Takım Seçici (2'li / 4'lü Butonlar) & Avantaj Rozeti
      │
      ▼
[FAZ 4: Güven, Karar Destek & Lokasyon Entegrasyonu (Trust & Location)]    --> [x] TAMAMLANDI
  ├── 4.1 İki Lastiği Yan Yana Karşılaştırma Modülü (Katalog & Detay)
  ├── 4.2 Gerçekçi Kullanıcı Yorumları & Araç Bazlı Sosyal Kanıt
  └── 4.3 Canlı Harita & Navigasyon Yol Tarifi Entegrasyonu (Google/Apple/Yandex)
```

---

### 📦 Adım 1: Canlı API & Hibrit Veri İstemci Katmanı
* **Amaç:** Web sitesinin mock veriye bağımlılığını esnekleştirmek. Arka planda .NET 10 API (`http://localhost:5180`) aktif olduğunda doğrudan veritabanından veri çekmek; API kapalı olduğunda ise kullanıcıya hissettirmeden yerel sözleşme/mock veriden çalışmaya devam etmek (Graceful Fallback).
* **Uygulanan:**
  - [x] `apps/web/src/services/apiService.ts` oluşturuldu.
  - [x] `fetchTires()`, `lookupOrder()`, `saveOrderToApi()`, `reviseOrderInApi()`, `lookupHotelRecord()`, `sendInquiry()` servis fonksiyonları timeout ve fallback korumalı olarak yazıldı.
  - [x] `App.tsx` ve modal bileşenleri bu servis katmanına bağlandı; API açık olduğunda canlı veritabanı, kapalı olduğunda yerel sözleşme verisiyle kesintisiz çalışması sağlandı.

---

### 📦 Adım 2: Form Validasyonları ve Akıllı Maskeleme
* **Amaç:** Kullanıcının plaka, telefon veya fiş numarası girerken yanlış format girmesini önlemek; gerçek oto servis standartlarında giriş deneyimi sunmak.
* **Uygulanan:**
  - [x] `apps/web/src/shared/utils/formatters.ts` oluşturuldu:
    * `formatPlate`: "34lp2026" → "34 LP 2026" (Türk plaka standardı: 2 hane il kodu + 1-3 harf + 2-5 rakam otomatik boşluklama).
    * `formatPhone`: "05329998877" → "0532 999 88 77" (11 haneli standart telefon maskesi).
    * `formatOrderNumber`: "9812" → "LP-2026-9812".
    * `formatCurrency`: Türk Lirası para birimi formatı.
  - [x] `CartCheckoutModal`, `OrderTrackingModal`, `TireHotelQueryModal` ve `HeroSearchWidget` bileşenlerine maskeler entegre edildi.

---

### 📦 Adım 3: Akıllı Arama & Boş Sonuç (Empty State) Yönetimi
* **Amaç:** Ziyaretçi aradığı ebatta veya mevsimde lastik bulamadığında boş beyaz bir ekranla karşılaşmasını engellemek; alternatif yönlendirme sunmak.
* **Uygulanan:**
  - [x] `PetlasCatalogPage.tsx` içinde filtreleme sonucu 0 olduğunda boş tablo yerine modern ve bilgilendirici bir uyarı kartı eklendi.
  - [x] "Filtreleri Sıfırla" butonu ve tek tıkla WhatsApp üzerinden ruhsat fotoğrafı atarak ustaya danışma ("Fotoğrafla Ustaya Sor") aksiyonları eklendi.
  - [x] Boş ekranın altına "Sık Tercih Edilen Alternatif Lastik Modelleri" galerisi yerleştirilerek müşterinin sayfayı terk etmeden alternatif desenleri incelemesi sağlandı.

---

### 📦 Adım 4: Mobil Öncelikli Satın Alma Akışı (Sticky Bottom Bar)
* **Amaç:** Akıllı telefonlarda uzun ürün detay sayfasında gezinirken kullanıcının her an fiyatı görüp tek tıkla sepete ekleyebilmesini sağlamak.
* **Uygulanan:**
  - [x] `ProductDetailView.tsx` içerisine mobilde (`sm:hidden`) ekranın altında yapışık (fixed bottom bar) eylem çubuğu eklendi.
  - [x] Seçilen adet, montaj dahil/hariç toplam tutar ve yeşil "Sepete Ekle" butonu kullanıcı sayfayı aşağı kaydırsa dahi parmak ucunda tutuldu.

---

### 📦 Adım 5: Sipariş Fişi, Randevu Takvim Desteği ve Paylaşım
* **Amaç:** Sipariş veren müşterinin güvenini pekiştirmek; randevuyu unutmasını engellemek.
* **Uygulanan:**
  - [x] `CartCheckoutModal` (Adım 3 Başarı Ekranı) ve `OrderTrackingModal` içerisine:
    * "Fişi Yazdır / PDF" butonu (`window.print()`).
    * "Google Takvime Ekle" butonu (randevu tarihi, peron, fiş no ve plaka bilgisiyle takvim etkinliği açma).
    * "WhatsApp ile Paylaş" butonu (müşterinin sipariş özetini ve fiş numarasını tek tıkla mesaj atabilmesi).

---

### 📦 Adım 6: Hero Search Ebat & Araç Kilitleme ve URL Deep-Linking
* **Amaç:** Anasayfadaki akıllı ebat ve araç aramasının katalog sayfasına doğrudan kilitlenmesi, aktif filtre rozetinin gösterilmesi ve paylaşılabilir URL desteği.
* **Uygulanan:**
  - [x] `heroSearchActive` prop'u `PetlasCatalogPage`'e bağlandı; `width`, `ratio`, `rim` kriterleri doğrudan katalog listelemesine kilitlendi.
  - [x] Kataloğun üstüne kırmızı Petlas stilinde "Aktif Arama: 205/55 R16 (Volkswagen Golf 8) [Filtreyi Kaldır ✕]" rozet çubuğu eklendi.
  - [x] `useSearchParams` ile `/katalog?width=205&ratio=55&rim=16&season=winter` paylaşılabilir ve yenilenebilir deep-link desteği sağlandı.

---

### 📦 Adım 7: Bağımsız Atölye Servis Randevuları
* **Amaç:** Yeni lastik almadan yalnızca rot ayarı, balans veya nitrojen dolumu yaptırmak isteyen müşterilerin doğrudan randevu alabilmesi.
* **Uygulanan:**
  - [x] `CartItem` ve `OrderItemRecord` modelleri hem lastik hem de atölye hizmeti (`itemType: 'service'`) destekleyecek şekilde genişletildi.
  - [x] `ServicesSection` içindeki "Hemen Randevu Al" butonu ilgili atölye hizmetini doğrudan sepete/randevu formuna bağladı.
  - [x] Sepette servis kalemleri ayrı simgeleri, süreleri ve birim ücretleriyle şık bir şekilde listelendi.

---

### 📦 Adım 8: Akıllı Tarayıcı Hafızası (LocalStorage)
* **Amaç:** Müşterinin her defasında ad, soyad, telefon ve plakasını baştan girmek zorunda kalmaması.
* **Uygulanan:**
  - [x] Sipariş verildiğinde plaka, telefon ve müşteri adı `localStorage`'da güvenle saklandı.
  - [x] Lastik oteli sorgulaması ve sipariş takibinde kayıtlı plaka ve son fiş numarası tek tıkla hızlı sorgulama butonlarına dönüştürüldü.

---

## 🚀 FAZ 1: Satın Alma & Randevu Zenginleştirmesi (PDF Brifing Karşılıkları)

5 Kasım 2026 tarihli "Lastikçi Projesi Admin Paneli ve CRM" brifing belgesinden müşteri vitrinine (`apps/web`) yansıyan eksikliklerin giderilmesi adımıdır.

### 1.1 Kurumsal / Şirket Faturası Desteği
* **İhtiyaç:** Kurumsal filolar, şirket araçları veya serbest meslek sahipleri satın aldıkları lastik ve servis hizmetlerini gider gösterebilmek için şirket faturası talep etmektedir.
* **Tasarım:**
  - Fatura Türü İkili Seçimi (Radio toggle): `Bireysel (Şahıs)` / `Kurumsal (Şirket)`.
  - Kurumsal seçildiğinde:
    * `Firma / Şirket Tam Ünvanı` (Zorunlu)
    * `Vergi Dairesi` (Zorunlu)
    * `Vergi Kimlik Numarası (VKN)` (10 hane maskeli & zorunlu)
  - Bireysel seçildiğinde: Standart ad/soyad ve opsiyonel TCKN alanı.

### 1.2 Bekleme Salonu vs. Aracı Bırakma Tercihi
* **İhtiyaç:** Atölye peron planlamasında müşterinin serviste bekleyip beklemeyeceği lift kuyruk yönetimini doğrudan etkiler (Brifing Bölüm 3).
* **Tasarım:**
  - ☕ **Bekleme Salonunda Bekleyeceğim:** Hızlı montaj peronuna yönlendirilir, ekspres işlem hedeflenir.
  - 🔑 **Aracı Bırakıp Gün İçinde Alacağım:** Müşteri işine/evine döner, montaj tamamlanınca SMS/WhatsApp bildirimi gider.

### 1.3 Müşteri Araç Şikayet / Usta Notu
* **İhtiyaç:** Müşterinin sadece lastik taktırmakla kalmayıp aracındaki sürüş problemini (100 km/s üzerinde direksiyon titremesi, sağa çekme, frende vuruntu vb.) randevu öncesinde ustaya bildirebilmesi.
* **Tasarım:**
  - Opsiyonel metin alanı: *"Aracınızda direksiyon titremesi, sağa çekme veya rot şikayetiniz var mı? Ustamıza iletmek istediğiniz not..."*
  - Sipariş sözleşmesine ve dijital fişe aktarılır.

### 1.4 Sepet Tamamlayıcı Ek Hizmetleri (Cross-Sell / Upsell)
* **İhtiyaç:** Yeni lastik takılırken eski subapların yenilenmesi ve nitrojen gazı basılması lastik ömrünü ve sürüş güvenliğini artırır.
* **Tasarım:**
  - Sepet listesinin altına iki şık opsiyon kutusu:
    * `[ ] 4 Tekerlek Yeni Çelik / Kauçuk Sibop Takımı (+100 ₺)`
    * `[ ] 4 Tekerlek Nitrojen Gazı Dolumu (+200 ₺)`
  - Seçildiğinde anında ara toplama ve genel toplama dahil edilir.

### 1.5 İletişim İzinleri (KVKK & Randevu Bildirim Onayı)
* **İhtiyaç:** Randevu teyidi, atölye aşama bildirimi ve 6 ay sonraki mevsimlik lastik değişim hatırlatmasının yasal mevzuata uygun şekilde gönderilebilmesi (Brifing Bölüm 4).
* **Tasarım:**
  - *"Randevu teyidi, servis aşama bildirimleri ve sezonluk lastik değişim zamanımın WhatsApp / SMS ile iletilmesini onaylıyorum."* onay kutusu.

---

## 🛡️ FAZ 2: Satış Sonrası, Dijital Servis Karnesi & Garanti Yönetimi

5 Kasım 2026 tarihli Brifing Belgesi Bölüm 3, 4 ve 6'daki satış sonrası müşteri deneyimini kapsar.

### 2.1 Dinamik QR Kodlu Ekspres Servis Giriş Fişi (Brifing Bölüm 3)
* **İhtiyaç:** Müşteri randevu saatinde atölyeye ulaştığında resepsiyon kuyruğunda vakit kaybetmeden doğrudan lift peronuna yanaşabilmeli; peron şefi veya teknisyen cep telefonu/el terminali ile müşterinin fişini anında okutabilmelidir.
* **Tasarım:**
  - `CartCheckoutModal` (Başarı adımı) ve `OrderTrackingModal` içerisine dinamik SVG/Canvas QR Kod bileşeni.
  - QR İçeriği: `LP-ORD:{OrderNumber}:{Plate}:{BayLift}`.
  - Altında net yönlendirme: *"Atölyeye geldiğinizde bu kodu peron şefine göstererek sıraya girmeden ekspres montaja başlayabilirsiniz."*

### 2.2 Plaka Odaklı Araç Servis Karnesi (Brifing Bölüm 4)
* **İhtiyaç:** Müşterinin plakasını girerek aracına daha önce yapılan tüm işlemleri (lastik montajı, balans, rot, sibop değişimi, lastik oteli giriş-çıkışları) dijital bakım karnesi (pasaport) olarak inceleyebilmesi.
* **Tasarım:**
  - `VehiclePassportModal` / `ServiceHistoryView`:
    * Plaka bazlı sorgulama.
    * Kronolojik işlem zaman tüneli (Tarih, Kilometre, Yapılan İşlem, Takılan Lastik DOT, Teknisyen Usta).
    * İndirilebilir / Yazdırılabilir "Araç Servis Karnesi".

### 2.3 Garanti Sorgulama & Fotoğraflı Arıza/İade Talep Formu (Brifing Bölüm 6)
* **İhtiyaç:** Petlas lastiklerinin 2 yıllık distribütör garantisi süresince müşterinin garanti durumunu sorgulayabilmesi; balon yapma, aşırı titreme veya taban ayrılması gibi şikayetlerde fotoğraflı garanti inceleme talebi açabilmesi.
* **Tasarım:**
  - `WarrantyClaimModal`:
    * Plaka ve Fatura/Fiş No ile garanti süresi ve bitiş tarihi sorgulama.
    * Arıza/Şikayet Türü: `Balon Yapma / Yanak Hasarı`, `Taban Ayrılması / Çatlak`, `Yüksek Hızda Aşırı Titreme`, `Hava Kaçağı / Sibop`, `Diğer`.
    * Fotoğraf Yükleme / WhatsApp ile doğrudan eksper ustaya iletme.
    * Talep Takip Numarası (`LP-GAR-XXXX`) üretme ve `contracts/inquiries.v1.json` sözleşmesine kayıt.

### 2.4 Navigasyon ve Menü Erişimi
* **İhtiyaç:** Müşterinin bu satış sonrası araçlara (Sipariş Takip, Lastik Oteli, Servis Karnesi, Garanti Talebi) hem masaüstü hem mobilde header ve footer üzerinden rahatça ulaşabilmesi.

---

## 🛒 FAZ 3: Dönüşüm Artırıcı Satın Alma & Otel Entegrasyonu (Conversion & Cross-sell)

Müşterinin satın alma tereddütlerini yok eden, kaçan lastik satışlarını kurtaran ve çıkan eski lastiklerin saklanma derdini çözen adımdır.

### 3.1 Aşınmış Otel Lastiğine Akıllı Lastik Önerisi & Tek Tıkla Satış (`Smart Hotel Cross-sell`)
* **Problem:** Plakasını sorgulayan müşterinin lastiği 4.0 mm altındaysa (kritik aşınma) şu an sadece "Değişim Randevusu Al" çıkıyor; müşteri siteden lastik almadan ayrılabiliyor.
* **Tasarım:**
  - `TireHotelQueryModal` sonucunda diş derinliği 4.0 mm altındaysa veya usta notunda değişim önerilmişse özel bir **"Tavsiye Edilen Yeni Lastikler"** kutusu belirir.
  - Oteldeki lastiğin orijinal ebadında (örn: `205/55 R16`) tam eşleşen Petlas lastik deseni mini kart olarak listelenir.
  - Üzerinde: Fiyatı, DOT yılı, AB etiketi ve **"Tek Tıkla Sepete Ekle & Montaj Randevusu Al"** butonu bulunur.
  - Tıklandığında doğrudan sepete ilgili ebat eklenir ve randevu ekranına geçirilir.

### 3.2 Çıkan Lastikler İçin Sepette Emanet & Geri Dönüşüm Seçenekleri
* **Problem:** Yeni lastik alan müşterinin aklındaki en büyük soru: *"Aracımdan çıkacak yazlık lastiklerimi nereye koyacağım?"* veya *"Eski bitmiş lastikleri ne yapacağım?"*
* **Tasarım:**
  - `CartCheckoutModal` (Adım 1) ek hizmetler alanına iki yeni seçenek eklenir:
    * `[ ] Çıkan Lastiklerimi Lastik Otelinde 1 Sezon Sakla (+500 ₺ / 6 Ay)`
    * `[ ] Eski/Ömrü Bitmiş Lastiklerimin Çevreye Duyarlı Geri Dönüşümü (Ücretsiz Bertaraf)`
  - Müşteri işaretlediğinde sipariş sözleşmesine (`additionalServices.hotelStorage` & `additionalServices.ecoDisposal`) kaydedilir.

### 3.3 Hızlı Takım Seçici (2'li / 4'lü Butonlar) & Avantaj Rozeti
* **Problem:** Sürücüler nadiren tek lastik alır. Ya 2 adet (önler) ya da 4 adet (tam takım) alırlar.
* **Tasarım:**
  - `ProductDetailView` sayfasında select dropdown yanında hızlı butonlar:
    * `[ 2 Adet (Ön veya Arka) ]`
    * `[ 4 Adet (Tam Takım - En Çok Tercih Edilen) ]`
  - 4 adet seçildiğinde otomatik beliren güven rozeti:
    * *"🎁 4 Adet Alımda Ücretsiz Rot Kontrolü & Lazerli Balans"*

---

## 🔍 FAZ 4: Güven, Karar Destek & Lokasyon Entegrasyonu (Trust & Location)

Müşterinin karar vermesini hızlandıran, şüphelerini gideren ve fiziksel mağazaya kolayca ulaşmasını sağlayan adımdır.

### 4.1 İki Lastiği Yan Yana Karşılaştırma Modülü (`TireComparisonModal`)
* **Problem:** Müşteri iki desen arasında (örn. Petlas SnowMaster W651 vs Petlas Glacier W661) kararsız kaldığında farkları net göremiyor.
* **Uygulanan:**
  - [x] `apps/web/src/features/comparison/TireComparisonModal.tsx` bileşeni oluşturuldu.
  - [x] İki lastiği yan yana getiren kıyaslama tablosu:
    * 2026 / 2025 DOT birim fiyat karşılaştırması
    * AB Lastik Etiketi (Yakıt Verimliliği, Islak Zemin Fren Sınıfı, Yuvarlanma Sesi dB)
    * 3PMSF Ağır Kış Şartları Sertifikası
    * EV-Ready (Elektrikli Araç Uyumu) & XL Ekstra Yük Takviyesi
    * Taban genişliği, yanak oranı, jant çapı ve desen yapısı
  - [x] `ProductDetailView.tsx` içerisine "Başka Bir Lastikle Karşılaştır" butonu eklendi.
  - [x] `App.tsx` üzerinden modal tetiklemesi ve tıklandığında seçilen modele geçiş rotası bağlandı.

### 4.2 Gerçekçi Kullanıcı Yorumları & Araç Bazlı Sosyal Kanıt (`Verified Reviews`)
* **Problem:** 10.000 ₺ harcayacak müşteri soyut puanın (4.9) altında gerçek sürücü deneyimlerini görmek ister.
* **Uygulanan:**
  - [x] `ProductDetailView.tsx` içerisine "Doğrulanmış Müşteri Deneyimleri" bölümü eklendi.
  - [x] Gerçek araç modelleri ile eşleştirilmiş yorum kartları (Örn: *Mehmet Akın - Volkswagen Golf 8 (2023)*, *Can Kaya - Seat Leon FR*, *Serdar Bilgin - Fiat Egea Cross*).
  - [x] Islak zemin performansı, ses seviyesi, montaj hızı ve peron deneyimi üzerine gerçekçi kullanıcı geri bildirimleri ve "Faydalı Buldum" oylaması simüle edildi.

### 4.3 Canlı Harita & Navigasyon Yol Tarifi Entegrasyonu (`Live Maps & Direction`)
* **Problem:** Randevu alan müşteri navigasyonla dükkanın önüne gelmek için tek tıkla yol tarifi ister.
* **Uygulanan:**
  - [x] `CartCheckoutModal` (Adım 3 Başarı Ekranı) ve `OrderTrackingModal` içerisine canlı navigasyon paneli yerleştirildi.
  - [x] Gerçek koordinatlarla (`40.9855, 29.1120` LastikPoint Ataşehir/Kadıköy Atölyesi):
    * `Google Haritalar ile Yol Tarifi`
    * `Apple Maps ile Başlat`
    * `Yandex Navigasyon ile Git`
  - [x] Atölye lift peronuna giriş yönlendirmesi ve randevu saatinden 10 dakika önce gelme uyarısı eklendi.



