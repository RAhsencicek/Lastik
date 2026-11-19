import {
  TireProduct,
  ServiceItem,
  TireHotelRecord,
  Appointment,
  ServiceLog,
  AutomationCampaign,
  OrderRecord,
  WarrantyClaim
} from '../shared/types';

// Direct Vite Asset Imports (guarantees images always load without broken links)
import tire1 from '../assets/tires/tire_1.png';
import tire2 from '../assets/tires/tire_2.png';
import tire3 from '../assets/tires/tire_3.png';
import tire4 from '../assets/tires/tire_4.png';
import tire5 from '../assets/tires/tire_5.png';
import tire6 from '../assets/tires/tire_6.png';
import tire7 from '../assets/tires/tire_7.png';

export const MOCK_TIRES: TireProduct[] = [
  {
    id: 'bridgestone-blizzak-6',
    brand: 'Bridgestone',
    patternName: 'Blizzak 6 215/60R17 100V XL M+S 3PMSF Enliten',
    category: 'suv',
    season: 'winter',
    width: 215,
    ratio: 60,
    rimDiameter: 17,
    loadIndex: '100',
    speedRating: 'V',
    loadCapacityKg: '100 (800 kg)',
    speedMaxKmh: 'V (240 km/s)',
    isEVReady: true,
    isRunFlat: false,
    isXL: true,
    has3PMSF: true,
    isDomestic: false,
    fuelEfficiency: 'B',
    wetGrip: 'B',
    noiseDb: 70,
    noiseClass: 2,
    imageUrl: tire1,
    thumbnails: [tire1, tire2],
    eprelCode: 'EPREL-610546',
    warrantyYears: 2,
    stockCode: '610546A26',
    rating: 4.9,
    reviewCount: 94,
    variants: [
      { id: 'v-bs-b6-2026', dotYear: 2026, price: 8591, oldPrice: 9200, stock: 16, sku: '610546A26' },
      { id: 'v-bs-b6-2024', dotYear: 2024, price: 7450, oldPrice: 8800, stock: 6, sku: '610546A24' }
    ],
    description: 'Bridgestone Blizzak 6 Enliten, kış aylarında kar, buz ve ıslak zeminde sınıfının en üst seviye frenleme ve yol tutuş performansını sunar. Hafifletilmiş Enliten teknolojisi ile elektrikli ve SUV araçlarda maksimum menzil ve uzun ömür sağlar.',
    features: [
      'Enliten Teknolojisi: Elektrikli ve Hibrit SUV araçlar için düşük yuvarlanma direnci',
      '3PMSF (3 Tepeli Dağ ve Kar Tanesi) zorunlu kış lastiği yasal sertifikası',
      'Zorlu kış şartlarında karlı ve ıslak zeminde test birincisi fren mesafesi',
      'B Sınıfı yakıt verimliliği ve B Sınıfı ıslak zemin tutuşu'
    ],
    compatibleCars: ['Nissan Qashqai', 'Dacia Duster', 'Peugeot 3008', 'Hyundai Tucson', 'Kia Sportage', 'Toyota C-HR']
  },
  {
    id: 'petlas-snowmaster-w651',
    brand: 'Petlas',
    patternName: 'SnowMaster W651 205/55R16 91H M+S 3PMSF',
    category: 'passenger',
    season: 'winter',
    width: 205,
    ratio: 55,
    rimDiameter: 16,
    loadIndex: '91',
    speedRating: 'H',
    loadCapacityKg: '91 (615 kg)',
    speedMaxKmh: 'H (210 km/s)',
    isEVReady: false,
    isRunFlat: false,
    isXL: false,
    has3PMSF: true,
    isDomestic: true,
    fuelEfficiency: 'C',
    wetGrip: 'B',
    noiseDb: 71,
    noiseClass: 2,
    imageUrl: tire2,
    thumbnails: [tire2, tire1],
    eprelCode: 'EPREL-119402',
    warrantyYears: 2,
    stockCode: 'PET-W651-2055516',
    rating: 4.8,
    reviewCount: 128,
    variants: [
      { id: 'v-pt-w651-2026', dotYear: 2026, price: 2350, oldPrice: 2650, stock: 52, sku: 'PET-W651-2055516-26' },
      { id: 'v-pt-w651-2024', dotYear: 2024, price: 1850, oldPrice: 2300, stock: 15, sku: 'PET-W651-2055516-24' }
    ],
    description: 'Türkiye’nin gururu Petlas’tan yerli üretim SnowMaster W651, zorlu kış şartlarında karlı ve buzlu yollarda üstün çekiş gücü ve kısa fren mesafesi sunar. 3PMSF yasal kış sertifikalıdır.',
    features: [
      'Yerli üretim ve Türkiye yol koşullarına özel güçlendirilmiş karkas yapısı',
      '3PMSF (Kar Tanesi) kış lastiği yasal sertifikası',
      'Geniş yanal oluklar ve yoğun lamel sistemi ile karda kızaklama direnci',
      'Düşük sıcaklıklarda esnekliğini koruyan özel silika hamuru'
    ],
    compatibleCars: ['Fiat Egea', 'Renault Megane', 'Ford Focus', 'Toyota Corolla', 'VW Golf']
  },
  {
    id: 'petlas-imperium-pt515',
    brand: 'Petlas',
    patternName: 'Imperium PT515 205/55R16 91V',
    category: 'passenger',
    season: 'summer',
    width: 205,
    ratio: 55,
    rimDiameter: 16,
    loadIndex: '91',
    speedRating: 'V',
    loadCapacityKg: '91 (615 kg)',
    speedMaxKmh: 'V (240 km/s)',
    isEVReady: false,
    isRunFlat: false,
    isXL: false,
    has3PMSF: false,
    isDomestic: true,
    fuelEfficiency: 'B',
    wetGrip: 'B',
    noiseDb: 70,
    noiseClass: 2,
    imageUrl: tire3,
    thumbnails: [tire3, tire2],
    eprelCode: 'EPREL-109402',
    warrantyYears: 2,
    stockCode: 'PET-PT515-2055516',
    rating: 4.7,
    reviewCount: 76,
    variants: [
      { id: 'v-pt-515-2026', dotYear: 2026, price: 2500, oldPrice: 2800, stock: 45, sku: 'PET-PT515-2055516-26' },
      { id: 'v-pt-515-2024', dotYear: 2024, price: 1950, oldPrice: 2400, stock: 18, sku: 'PET-PT515-2055516-24' }
    ],
    description: 'Petlas Imperium PT515, binek otomobiller için geliştirilen yüksek performanslı yerli yaz lastiğidir. Özel sırt deseni ile kuru ve ıslak zeminde optimum yol tutuşu ve düşük yuvarlanma direnci sunar.',
    features: [
      'Yerli üretim ve Türkiye yol koşullarına özel güçlendirilmiş karkas yapısı',
      'Asimetrik sırt deseni ile virajlarda kararlı tutuş ve sessiz sürüş',
      '4 geniş çevresel kanal ile yüksek su tahliyesi ve kızaklama direnci'
    ],
    compatibleCars: ['Fiat Egea', 'Renault Megane', 'Toyota Corolla', 'VW Golf', 'Ford Focus']
  },
  {
    id: 'petlas-explero-pt431-suv',
    brand: 'Petlas',
    patternName: 'Explero A/S PT431 SUV 235/55R18 104V XL M+S',
    category: 'suv',
    season: 'all_season',
    width: 235,
    ratio: 55,
    rimDiameter: 18,
    loadIndex: '104',
    speedRating: 'V',
    loadCapacityKg: '104 (900 kg)',
    speedMaxKmh: 'V (240 km/s)',
    isEVReady: true,
    isRunFlat: false,
    isXL: true,
    has3PMSF: true,
    isDomestic: true,
    fuelEfficiency: 'C',
    wetGrip: 'B',
    noiseDb: 71,
    noiseClass: 2,
    imageUrl: tire4,
    thumbnails: [tire4, tire3],
    eprelCode: 'EPREL-149201',
    warrantyYears: 2,
    stockCode: 'PET-PT431-2355518',
    rating: 4.8,
    reviewCount: 42,
    variants: [
      { id: 'v-pt-431-2026', dotYear: 2026, price: 3950, oldPrice: 4400, stock: 20, sku: 'PET-PT431-2355518-26' }
    ],
    description: 'SUV ve 4x4 araçlar için 4 mevsim üstün çekiş gücü ve sağlam gövde yapısı sunan Petlas Explero serisi, hem asfalt hem hafif arazi koşullarına uygundur.',
    features: [
      'Geniş temas yüzeyi ile ağır SUV araçlarda dengeli frenleme',
      'EV-Ready: Ağır bataryalı elektrikli SUV araçlara dayanıklı yanak yapısı',
      '3PMSF sertifikalı 4 mevsim sırt yapısı'
    ],
    compatibleCars: ['Togg T10X', 'Tesla Model Y', 'VW Tiguan', 'Peugeot 3008', 'Hyundai Tucson']
  },
  {
    id: 'petlas-velox-sport-pt741',
    brand: 'Petlas',
    patternName: 'Velox Sport PT741 225/45R17 94W XL',
    category: 'passenger',
    season: 'summer',
    width: 225,
    ratio: 45,
    rimDiameter: 17,
    loadIndex: '94',
    speedRating: 'W',
    loadCapacityKg: '94 (670 kg)',
    speedMaxKmh: 'W (270 km/s)',
    isEVReady: false,
    isRunFlat: false,
    isXL: true,
    has3PMSF: false,
    isDomestic: true,
    fuelEfficiency: 'C',
    wetGrip: 'B',
    noiseDb: 71,
    noiseClass: 2,
    imageUrl: tire5,
    thumbnails: [tire5, tire2],
    eprelCode: 'EPREL-130142',
    warrantyYears: 2,
    stockCode: 'PET-PT741-2254517',
    rating: 4.6,
    reviewCount: 51,
    variants: [
      { id: 'v-pt-741-2026', dotYear: 2026, price: 2850, oldPrice: 3200, stock: 30, sku: 'PET-PT741-2254517-26' },
      { id: 'v-pt-741-2025', dotYear: 2025, price: 2500, oldPrice: 2950, stock: 12, sku: 'PET-PT741-2254517-25' }
    ],
    description: 'Ultra yüksek performanslı binek otomobiller için tasarlanan Petlas Velox Sport, yüksek hız kararlılığı, estetik sırt deseni ve sportif yol tutuşu ile öne çıkar.',
    features: [
      'Eksiz spiral sarımlı naylon takviye ile yüksek hızlarda form kararlılığı',
      'Dış omuz blokları ile yüksek viraj kabiliyeti',
      'Estetik sportif yanak tasarımı ve jant koruma çıtası (MFS)'
    ],
    compatibleCars: ['Seat Leon FR', 'BMW 3 Serisi', 'Mercedes C-Serisi', 'Audi A3', 'Golf R-Line']
  },
  {
    id: 'continental-premiumcontact-7',
    brand: 'Continental',
    patternName: 'PremiumContact 7 225/45R17 94Y XL MO',
    category: 'passenger',
    season: 'summer',
    width: 225,
    ratio: 45,
    rimDiameter: 17,
    loadIndex: '94',
    speedRating: 'Y',
    loadCapacityKg: '94 (670 kg)',
    speedMaxKmh: 'Y (300 km/s)',
    isEVReady: true,
    isRunFlat: false,
    isXL: true,
    has3PMSF: false,
    isDomestic: false,
    oemApproval: 'MO',
    fuelEfficiency: 'B',
    wetGrip: 'A',
    noiseDb: 71,
    noiseClass: 2,
    imageUrl: tire6,
    thumbnails: [tire6, tire5],
    eprelCode: 'EPREL-502114',
    warrantyYears: 2,
    stockCode: 'CONT-PC7-2254517',
    rating: 4.9,
    reviewCount: 88,
    variants: [
      { id: 'v-c-pc7-2026', dotYear: 2026, price: 4150, oldPrice: 4600, stock: 24, sku: 'CONT-PC7-2254517-26' },
      { id: 'v-c-pc7-2025', dotYear: 2025, price: 3750, oldPrice: 4300, stock: 12, sku: 'CONT-PC7-2254517-25' }
    ],
    description: 'Continental PremiumContact 7, her türlü hava koşulunda maksimum güvenlik ve dinamik yol tutuş sağlayan RedChili sırt bileşimine sahiptir.',
    features: [
      'RedChili polimer bileşiği ile anında frenleme',
      'Adaptif sırt deseni ile virajlarda kararlı tutuş',
      'Mercedes-Benz (MO) orijinal ekipman mühendisliği onayı'
    ],
    compatibleCars: ['Mercedes C-Serisi', 'BMW 3 Serisi', 'Audi A4', 'Seat Leon FR']
  },
  {
    id: 'michelin-primacy-4-plus',
    brand: 'Michelin',
    patternName: 'Primacy 4+ 205/55R16 91V',
    category: 'passenger',
    season: 'summer',
    width: 205,
    ratio: 55,
    rimDiameter: 16,
    loadIndex: '91',
    speedRating: 'V',
    loadCapacityKg: '91 (615 kg)',
    speedMaxKmh: 'V (240 km/s)',
    isEVReady: true,
    isRunFlat: false,
    isXL: false,
    has3PMSF: false,
    isDomestic: false,
    fuelEfficiency: 'A',
    wetGrip: 'A',
    noiseDb: 69,
    noiseClass: 1,
    imageUrl: tire7,
    thumbnails: [tire7, tire3],
    eprelCode: 'EPREL-412984',
    warrantyYears: 2,
    stockCode: 'MICH-P4-2055516',
    rating: 4.9,
    reviewCount: 112,
    variants: [
      { id: 'v-m-p4-2026', dotYear: 2026, price: 3450, oldPrice: 3800, stock: 32, sku: 'MICH-P4-2055516-26' },
      { id: 'v-m-p4-2024', dotYear: 2024, price: 2850, oldPrice: 3500, stock: 8, sku: 'MICH-P4-2055516-24' }
    ],
    description: 'Michelin Primacy 4+, ilk kilometreden yasal aşınma sınırına (1.6mm) kadar üstün ıslak zemin frenleme performansı sunan premium yaz lastiğidir.',
    features: [
      'EverGrip Teknolojisi ile kendini yenileyen su tahliye kanalları',
      'Elektrikli ve Hibrit araçlar için düşük yuvarlanma direnci (EV-Ready)',
      'A sınıfı yakıt tasarrufu ve A sınıfı ıslak zemin frenleme'
    ],
    compatibleCars: ['VW Golf 7/8', 'Renault Megane IV', 'Fiat Egea', 'Toyota Corolla', 'Ford Focus']
  },
  {
    id: 'lassa-snoways-4',
    brand: 'Lassa',
    patternName: 'Snoways 4 195/65R15 91T',
    category: 'passenger',
    season: 'winter',
    width: 195,
    ratio: 65,
    rimDiameter: 15,
    loadIndex: '91',
    speedRating: 'T',
    loadCapacityKg: '91 (615 kg)',
    speedMaxKmh: 'T (190 km/s)',
    isEVReady: false,
    isRunFlat: false,
    isXL: false,
    has3PMSF: true,
    isDomestic: true,
    fuelEfficiency: 'C',
    wetGrip: 'B',
    noiseDb: 71,
    noiseClass: 2,
    imageUrl: tire1,
    thumbnails: [tire1, tire2],
    eprelCode: 'EPREL-220194',
    warrantyYears: 2,
    stockCode: 'LAS-SW4-1956515',
    rating: 4.7,
    reviewCount: 65,
    variants: [
      { id: 'v-ls-sw4-2026', dotYear: 2026, price: 2150, oldPrice: 2400, stock: 50, sku: 'LAS-SW4-1956515-26' },
      { id: 'v-ls-sw4-2025', dotYear: 2025, price: 1950, oldPrice: 2300, stock: 22, sku: 'LAS-SW4-1956515-25' }
    ],
    description: 'Türkiye yollarına özel olarak tasarlanan Lassa Snoways 4, yüksek kilometre ömrü ve sert kış koşullarında güvenilir çekiş sağlar.',
    features: [
      'Geliştirilmiş V kanallı sırt deseni ile hızlı kar ve sulu kar tahliyesi',
      'Zorlu Türk kış şartları ve çukurlara karşı dayanıklı yanak yapısı',
      'Brisa güvencesiyle 2 yıl garanti'
    ],
    compatibleCars: ['Renault Clio', 'Fiat Fiorino', 'VW Polo', 'Hyundai i20', 'Peugeot 208']
  }
];

export const MOCK_SERVICES: ServiceItem[] = [
  {
    id: 'srv-mount-balance',
    title: '4 Lastik Sökme - Takma & Balans',
    shortDesc: 'Jant temizliği, sibop kontrolü ve hassas dijital balans ayarı dahil peron montajı.',
    pricePerUnit: 600,
    unit: '4 Adet Lastik',
    durationMinutes: 30,
    iconName: 'Wrench',
    popular: true
  },
  {
    id: 'srv-wheel-alignment',
    title: '3D Bilgisayarlı Ön Düzen (Rot) Ayarı',
    shortDesc: 'Lazerli kamera sistemi ile fabrika toleranslarında direksiyon ve rot/kamber açısı ayarı.',
    pricePerUnit: 800,
    unit: 'Araç Başı',
    durationMinutes: 35,
    iconName: 'Crosshair',
    popular: true
  },
  {
    id: 'srv-tire-hotel',
    title: 'Lastik Oteli (6 Aylık Sezonluk Emanet)',
    shortDesc: 'Güneş, nem ve yağdan korunan iklimlendirmeli depoda barkodlu sigortalı saklama.',
    pricePerUnit: 950,
    unit: 'Takım (6 Ay)',
    durationMinutes: 15,
    iconName: 'Warehouse',
    popular: true
  },
  {
    id: 'srv-tpms-valve',
    title: 'Metal Sibop & TPMS Sensör Değişimi',
    shortDesc: 'Yüksek basınca dayanıklı krom sibop takımı ve TPMS basınç sensörü tanıtımı.',
    pricePerUnit: 350,
    unit: '4 Adet',
    durationMinutes: 20,
    iconName: 'Activity'
  },
  {
    id: 'srv-puncture-repair',
    title: 'Mantar / Soğuk Lastik Yara Tamiri',
    shortDesc: 'İçeriden yama ve mantar fitil uygulamasıyla fabrikasyon mukavemet onarımı.',
    pricePerUnit: 250,
    unit: 'Lastik Başı',
    durationMinutes: 25,
    iconName: 'ShieldCheck'
  },
  {
    id: 'srv-rim-straightening',
    title: 'Presli Jant Düzeltme & Balanslama',
    shortDesc: 'Çukur ve kaldırım çarpmalarından kaynaklanan jant eğriliklerinin hidrolik preste onarımı.',
    pricePerUnit: 500,
    unit: 'Jant Başı',
    durationMinutes: 40,
    iconName: 'Disc'
  }
];

export const MOCK_TIRE_HOTEL_RECORDS: TireHotelRecord[] = [
  {
    id: 'HOTEL-1001',
    plateNumber: '34 ABC 789',
    customerName: 'Ahmet Yılmaz',
    customerPhone: '0532 555 45 67',
    vehicleBrandModel: 'Volkswagen Passat B8 (2020)',
    storageLocation: 'RAF-B2-14 (Depo 2)',
    seasonType: 'winter',
    tireBrandModel: 'Petlas SnowMaster W651',
    tireSize: '205/55 R16',
    dotYear: 2024,
    hasRims: true,
    treadDepthMm: {
      frontLeft: 6.8,
      frontRight: 6.5,
      rearLeft: 7.1,
      rearRight: 7.0
    },
    intakeDate: '15.04.2026',
    estimatedReturnDate: '15.11.2026',
    status: 'stored',
    conditionNotes: 'Lastiklerde balon veya yara yok. Diş derinliği kondisyonu mükemmel seviyede.',
    qrCode: 'LP-HOTEL-34ABC789'
  },
  {
    id: 'HOTEL-1002',
    plateNumber: '06 ANK 202',
    customerName: 'Murat Kaya',
    customerPhone: '0544 333 11 22',
    vehicleBrandModel: 'BMW 320i Sedan (2022)',
    storageLocation: 'RAF-A1-08 (Depo 1)',
    seasonType: 'winter',
    tireBrandModel: 'Petlas Velox Sport Run-Flat',
    tireSize: '225/45 R17',
    dotYear: 2024,
    hasRims: false,
    treadDepthMm: {
      frontLeft: 5.2,
      frontRight: 5.0,
      rearLeft: 4.8,
      rearRight: 4.9
    },
    intakeDate: '20.04.2026',
    estimatedReturnDate: '01.11.2026',
    status: 'stored',
    conditionNotes: 'Ön lastiklerde düzenli aşınma var. Bir sonraki montajda ön-arka rotasyon önerilir.',
    qrCode: 'LP-HOTEL-06ANK202'
  },
  {
    id: 'HOTEL-1003',
    plateNumber: '35 IZM 450',
    customerName: 'Selin Demir',
    customerPhone: '0505 888 99 00',
    vehicleBrandModel: 'Renault Megane Icon (2021)',
    storageLocation: 'RAF-C3-22 (Depo 3)',
    seasonType: 'winter',
    tireBrandModel: 'Lassa Snoways 4',
    tireSize: '205/55 R16',
    dotYear: 2023,
    hasRims: true,
    treadDepthMm: {
      frontLeft: 3.8,
      frontRight: 3.6,
      rearLeft: 4.2,
      rearRight: 4.0
    },
    intakeDate: '10.05.2026',
    estimatedReturnDate: '25.10.2026',
    status: 'stored',
    conditionNotes: 'Ön lastikler tavsiye edilen kışlık güvenlik sınırı olan 4.0 mm altına inmiştir. Müşteriye yeni lastik tavsiyesi verilmelidir.',
    qrCode: 'LP-HOTEL-35IZM450'
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-801',
    plateNumber: '34 ABC 789',
    customerName: 'Ahmet Yılmaz',
    customerPhone: '0532 555 45 67',
    serviceType: 'Lastik Oteli Çıkış & Sezonluk Montaj',
    appointmentDate: '2026-11-04',
    timeSlot: '11:30 - 12:15',
    bayLift: 'Lift 1 (Hızlı Montaj)',
    technicianName: 'Mehmet Usta',
    status: 'in_progress',
    notes: 'Oteldeki Petlas kışlıklar hazırlandı. Balans yapılıp araca takılacak.',
    totalAmount: 600,
    isHotelCustomer: true
  }
];

export const MOCK_SERVICE_LOGS: ServiceLog[] = [
  {
    id: 'LOG-301',
    date: '05.11.2026',
    plateNumber: '34 LP 2026',
    operationsPerformed: [
      '4 Adet Petlas SnowMaster W651 Montajı',
      '4 Tekerlek Dinamik Balans Ayarı',
      '4x Yeni Kauçuk Sibop Yenileme',
      'Rot Kontrolü ve Ön Düzen Testi'
    ],
    tiresMounted: 'Petlas SnowMaster W651 205/55 R16',
    dotYear: 2026,
    mileage: 42150,
    technician: 'Selim Usta (Baş Teknisyen)',
    totalAmount: 10000,
    notes: 'Kullanıcının 110 km/s hızdaki hafif direksiyon titremesi giderildi. Balans değerleri 0/0 sıfırlandı.'
  },
  {
    id: 'LOG-240',
    date: '15.04.2026',
    plateNumber: '34 LP 2026',
    operationsPerformed: [
      'Ön - Arka Çapraz Lastik Rotasyonu',
      'Hava Basınç Kalibrasyonu',
      '4 Tekerlek Nitrojen Gazı Basılması'
    ],
    mileage: 35800,
    technician: 'Selim Usta (Baş Teknisyen)',
    totalAmount: 350,
    notes: 'Mevsim geçişi ön-arka aşınma dengelemesi yapıldı.'
  },
  {
    id: 'LOG-182',
    date: '10.11.2025',
    plateNumber: '34 LP 2026',
    operationsPerformed: [
      'Yazlık Lastiklerin Sökümü',
      'Lastik Oteline Kabul (Raf: RAF-B2-14)',
      '4 Teker Diş Derinliği Ölçümü (Ortalama: 6.9 mm)'
    ],
    mileage: 28400,
    technician: 'Mehmet Usta',
    totalAmount: 600,
    notes: 'Kışlık lastikler takıldı, yazlık lastikler temizlenip iklimlendirmeli otele kaldırıldı.'
  },
  {
    id: 'LOG-102',
    date: '04.11.2026',
    plateNumber: '34 ABC 789',
    operationsPerformed: [
      'Lastik Oteli Çıkış ve Barkod Doğrulama',
      'Sezonluk Kışlık Montajı',
      'Hassas Balans'
    ],
    mileage: 68200,
    technician: 'Mehmet Usta',
    totalAmount: 600,
    notes: 'Ön lastiklerin diş derinliği 3.8 mm ölçülmüş olup değişim tavsiye edildi.'
  }
];

export const MOCK_WARRANTY_CLAIMS: WarrantyClaim[] = [
  {
    id: 'LP-GAR-8412',
    createdAt: '08.11.2026 16:00',
    plateNumber: '34 LP 2026',
    orderNumber: 'LP-2026-9812',
    customerName: 'Mehmet Akın',
    customerPhone: '0532 999 88 77',
    tireBrand: 'Petlas',
    tirePattern: 'SnowMaster W651',
    tireSize: '205/55 R16',
    dotYear: 2026,
    issueType: 'sidewall_bubble',
    description: 'Ön sağ lastik yanağında çukura girmeden sonra hafif kabarma fark edildi.',
    status: 'pending_review',
    technicianNotes: 'Talep alındı. Yetkili eksper usta incelemesi için randevu planlanıyor.'
  }
];

export const MOCK_CAMPAIGNS: AutomationCampaign[] = [];

export const VEHICLE_MAKES_DATA: Record<string, { models: string[]; commonSizes: string[] }> = {
  'Volkswagen': {
    models: ['Golf 7/8', 'Passat B8', 'Polo', 'Tiguan', 'T-Roc', 'Caddy'],
    commonSizes: ['205/55 R16', '225/45 R17', '215/55 R17', '235/55 R18']
  },
  'Renault': {
    models: ['Megane IV', 'Clio V', 'Captur', 'Austral', 'Taliant'],
    commonSizes: ['205/55 R16', '195/65 R15', '205/60 R16', '215/60 R17']
  },
  'Fiat': {
    models: ['Egea Sedan', 'Egea Cross', 'Fiorino', 'Doblo', '500'],
    commonSizes: ['205/55 R16', '195/65 R15', '215/55 R17', '185/65 R15']
  },
  'BMW': {
    models: ['3 Serisi (G20)', '5 Serisi (G30)', '1 Serisi (F40)', 'X3'],
    commonSizes: ['225/45 R17', '225/50 R17', '245/45 R18', '245/50 R19']
  },
  'Mercedes-Benz': {
    models: ['C-Serisi (W206)', 'E-Serisi (W213)', 'A-Serisi (W177)', 'GLA'],
    commonSizes: ['225/45 R17', '225/50 R17', '245/45 R18', '235/50 R18']
  },
  'Toyota': {
    models: ['Corolla', 'Yaris', 'C-HR', 'RAV4'],
    commonSizes: ['205/55 R16', '225/45 R17', '185/65 R15', '225/50 R18']
  },
  'Ford': {
    models: ['Focus', 'Puma', 'Kuga', 'Tourneo Courier'],
    commonSizes: ['205/55 R16', '215/50 R17', '225/60 R18', '195/60 R16']
  },
  'Hyundai': {
    models: ['i20', 'Elantra', 'Tucson', 'Bayon'],
    commonSizes: ['185/65 R15', '205/55 R16', '235/50 R19', '195/55 R16']
  }
};

export const MOCK_ORDERS: OrderRecord[] = [
  {
    orderNumber: 'LP-2026-9812',
    createdAt: '05.11.2026 11:30',
    customerName: 'Mehmet Akın',
    customerPhone: '0532 999 88 77',
    plateNumber: '34 LP 2026',
    carModel: 'Volkswagen Golf 8 (2023)',
    deliveryType: 'workshop',
    waitingPreference: 'waiting_at_lounge',
    customerComplaintNotes: '110 km/s hızda hafif direksiyon titremesi var, balans kontrolü rica edildi.',
    invoiceType: 'individual',
    additionalServices: {
      newValves: true,
      nitrogenFill: false
    },
    communicationConsent: true,
    appointmentDate: '2026-11-05',
    timeSlot: '11:00 - 11:45',
    bayLift: 'Lift 1 (Hızlı Montaj Peronu)',
    items: [
      {
        productId: 'petlas-snowmaster-w651',
        brand: 'Petlas',
        patternName: 'SnowMaster W651 205/55R16 91H M+S 3PMSF',
        dotYear: 2026,
        size: '205/55 R16',
        quantity: 4,
        unitPrice: 2350,
        withAssembly: true,
        assemblyPricePerTire: 150
      }
    ],
    paymentMethod: 'workshop_pay',
    paymentStatus: 'pending_at_workshop',
    totalAmount: 10000,
    installment: 1,
    orderStatus: 'received',
    notes: 'Müşteri atölyede montaj sırasında ödeme yapacak.'
  }
];
