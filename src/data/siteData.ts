export interface NavItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
}

export interface HeroPillar {
  id: string;
  serviceId: string;
  title: string;
  description: string;
  iconKey: 'layers' | 'integration' | 'shield' | 'people';
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  iconKey: 'projects' | 'institutions' | 'products' | 'users';
}

export type ServiceIconKey =
  | 'code'
  | 'globe'
  | 'mobile'
  | 'integration'
  | 'shield'
  | 'cloud'
  | 'analytics'
  | 'project'
  | 'governance';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  highlights: string[];
  deliverables: string[];
  impactMetric: string;
  impactContext: string;
  iconKey: ServiceIconKey;
}

export interface DownloadLink {
  platform: 'appstore' | 'googleplay' | 'appgallery' | 'web';
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Dijital Platformlar' | 'Kurumsal Entegrasyon' | 'Mobil Uygulamalar' | 'Veri & Güvenlik';
  year: string;
  metric: string;
  metricDetail: string;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  outcomes: string[];
  visualTheme: 'dedektor' | 'gonulluyuz' | 'yanimda' | 'kys' | 'bys' | 'birakabilirsin';
  imageUrl?: string;
  downloadLinks: DownloadLink[];
}

export type WebsiteCategory =
  | 'Kurumsal & Destek'
  | 'Eğitim & Akademi'
  | 'Gençlik & Spor'
  | 'Yayın & Market';

export interface WebsiteItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  category: WebsiteCategory;
  description: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  shortCode: string;
  sector: string;
  collaboration: string;
}

export interface StakeholderLogo {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  svgCrop?: {
    viewBox: string;
    imgWidth: number;
    imgHeight: number;
    circleClip?: { cx: number; cy: number; r: number };
  };
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export interface CareerItem {
  id: string;
  title: string;
  department: 'Yazılım Geliştirme' | 'Sistem & Güvenlik' | 'Veri & Analitik' | 'Ürün & Tasarım';
  location: string;
  workModel: string;
  level: string;
  summary: string;
  requirements: string[];
  responsibilities: string[];
}

export interface OfficeLocation {
  id: string;
  name: string;
  badge: string;
  address: string;
  district: string;
  phone: string;
  shortCode: string;
  hours: string;
  coordinatesLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'anasayfa', label: 'Anasayfa', href: '#/' },
  { id: 'hakkimizda', label: 'Hakkımızda', href: '#/hakkimizda' },
  { id: 'hizmetlerimiz', label: 'Hizmetlerimiz', href: '#/hizmetler' },
  { id: 'isbirliklerimiz', label: 'İşbirliklerimiz', href: '#/isbirliklerimiz' },
  { id: 'kariyer', label: 'Kariyer', href: 'https://kariyer.yesilay.org.tr/', external: true },
  { id: 'iletisim', label: 'İletişim', href: '#/iletisim' },
];

export const HERO_PILLARS: HeroPillar[] = [
  {
    id: 'dijital-donusum',
    serviceId: 'dijital-platformlar',
    title: 'Dijital Dönüşüm',
    description: 'Kurumların sürdürülebilir geleceği için teknoloji çözümleri.',
    iconKey: 'layers',
  },
  {
    id: 'entegrasyon-cozumleri',
    serviceId: 'sistem-entegrasyonu-ve-destek',
    title: 'Entegrasyon Çözümleri',
    description: 'Farklı sistemleri bir araya getiren güçlü altyapılar.',
    iconKey: 'integration',
  },
  {
    id: 'guvenli-altyapi',
    serviceId: 'siber-guvenlik',
    title: 'Güvenli Altyapı',
    description: 'Yüksek güvenlik standartlarında kesintisiz hizmet.',
    iconKey: 'shield',
  },
  {
    id: 'insan-odakli-teknoloji',
    serviceId: 'mobil-uygulamalar',
    title: 'İnsan Odaklı Teknoloji',
    description: 'Daha sağlıklı bir toplum için dijital imkanlar.',
    iconKey: 'people',
  },
];

export const HERO_STATS: StatItem[] = [
  {
    id: 'projects',
    value: 20,
    suffix: '+',
    label: 'Tamamlanan Proje',
    iconKey: 'projects',
  },
  {
    id: 'institutions',
    value: 10,
    suffix: '+',
    label: 'Kurum Desteği',
    iconKey: 'institutions',
  },
  {
    id: 'products',
    value: 6,
    suffix: '+',
    label: 'Yenilikçi Ürün',
    iconKey: 'products',
  },
  {
    id: 'users',
    value: 1,
    suffix: 'M+',
    label: 'Kullanıcıya Erişim',
    iconKey: 'users',
  },
];

export const ABOUT_TABS = [
  {
    id: 'misyon',
    label: 'Misyonumuz',
    title: 'Toplumsal faydayı sürdürülebilir mühendislikle büyütüyoruz',
    body: 'Yeşilay Teknoloji A.Ş., Türkiye Yeşilay Cemiyeti’nin bir asrı aşan kurumsal birikimini modern yazılım mimarisi, veri analitiği ve güvenli bulut altyapılarıyla geleceğe taşır. Yalnızca yazılım üretmiyor; bağımlılıkla mücadele, koruyucu sağlık, eğitim ve gönüllülük ekosisteminin her halkasını uçtan uca dijitalleştiriyoruz.',
    points: [
      'Kamu ve sivil toplum ölçeğinde yüksek erişilebilirlikli dijital hizmetler sunuyoruz',
      'Kişisel verilerin gizliliğini merkeze alan etik mühendislik ilkeleriyle hareket ediyoruz',
      'Ölçeklenebilir, yerli ve uzun ömürlü kurumsal yazılım ürünleri üretiyoruz',
    ],
  },
  {
    id: 'vizyon',
    label: 'Vizyonumuz',
    title: 'İnsan odaklı sosyal etki teknolojilerine küresel ölçekte yön veriyoruz',
    body: 'Bir asrı aşan kurumsal gücümüzle ulusal ve uluslararası sağlık, eğitim ve sosyal sorumluluk ağlarına öncülük ediyor; kanıta dayalı karar destek sistemleri ve erişilebilir dijital ürünlerle milyonlarca bireyin yaşam kalitesini yükseltiyoruz.',
    points: [
      'Uluslararası Yeşilay ağlarına ölçeklenen çok dilli kurumsal platform mimarisi',
      'Yapay zeka destekli erken önleme ve kişiselleştirilmiş dijital destek sistemleri',
      'Yüksek süreklilik disipliniyle çalışan modern hibrit altyapı standartları',
    ],
  },
  {
    id: 'degerler',
    label: 'Değerlerimiz',
    title: 'Bizi Biz Yapan Temel Değerler',
    body: 'Her projede bize yön veren ilkeler, bağımlılıklardan uzak sağlıklı bir toplum anlayışını merkeze alan teknoloji yaklaşımımızdan doğuyor.',
    points: [
      'İnsan Odaklılık: Her çözümü, bağımlılıkla mücadele eden bireylerin ve ailelerinin ihtiyacından yola çıkarak tasarlıyoruz.',
      'Güvenilirlik: Danışmanlık ve destek süreçlerindeki hassas verileri en yüksek güvenlik ve gizlilik standartlarında koruyoruz.',
      'Yenilikçilik: Yeni teknolojileri toplumsal fayda üretecek şekilde hayata geçiriyoruz.',
      'Sürdürülebilirlik: Bugün kurduğumuz sistemlerin yarın da değer üretmesini önemsiyoruz.',
      'İş Birliği: Kurumlar, uzmanlar ve toplumla birlikte çalışarak daha büyük etki yaratıyoruz.',
      'Şeffaflık: Kararlarımızı veriye dayandırıyor, süreçlerimizi açık şekilde paylaşıyoruz.',
    ],
  },
];

export type CoreValueIconKey =
  | 'heart'
  | 'shield'
  | 'lightbulb'
  | 'leaf'
  | 'users'
  | 'transparency';

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  iconKey: CoreValueIconKey;
}

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: 'insan-odaklilik',
    title: 'İnsan Odaklılık',
    description:
      'Her çözümü, bağımlılıkla mücadele eden bireylerin ve ailelerinin ihtiyacından yola çıkarak tasarlıyoruz.',
    iconKey: 'heart',
  },
  {
    id: 'guvenilirlik',
    title: 'Güvenilirlik',
    description:
      'Danışmanlık ve destek süreçlerindeki hassas verileri en yüksek güvenlik ve gizlilik standartlarında koruyoruz.',
    iconKey: 'shield',
  },
  {
    id: 'yenilikcilik',
    title: 'Yenilikçilik',
    description:
      'Yeni teknolojileri toplumsal fayda üretecek şekilde hayata geçiriyoruz.',
    iconKey: 'lightbulb',
  },
  {
    id: 'surdurulebilirlik',
    title: 'Sürdürülebilirlik',
    description:
      'Bugün kurduğumuz sistemlerin yarın da değer üretmesini önemsiyoruz.',
    iconKey: 'leaf',
  },
  {
    id: 'is-birligi',
    title: 'İş Birliği',
    description:
      'Kurumlar, uzmanlar ve toplumla birlikte çalışarak daha büyük etki yaratıyoruz.',
    iconKey: 'users',
  },
  {
    id: 'seffaflik',
    title: 'Şeffaflık',
    description:
      'Kararlarımızı veriye dayandırıyor, süreçlerimizi açık şekilde paylaşıyoruz.',
    iconKey: 'transparency',
  },
];

export const INSTITUTIONAL_STANDARDS = [
  {
    code: 'ISO 27001',
    title: 'Bilgi Güvenliği Yönetimi',
    detail: 'Uçtan uca şifreleme, düzenli sızma testleri ve uluslararası güvenlik uyumluluğu.',
  },
  {
    code: '%99.98',
    title: 'Hizmet Sürekliliği (SLA)',
    detail: 'Yedekli veri merkezi mimarisi ve 7/24 proaktif sistem izleme operasyonları.',
  },
  {
    code: 'KVKK',
    title: 'Tam Veri Mahremiyeti',
    detail: 'Hassas danışmanlık ve sağlık verilerinde anonimleştirme ve rol bazlı yetkilendirme.',
  },
  {
    code: '81 İl',
    title: 'Ulusal Operasyon Ağı',
    detail: 'Türkiye genelindeki şubeler, YEDAM merkezleri ve gönüllü ağlarına kesintisiz erişim.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'yazilim-gelistirme',
    number: '01',
    title: 'Yazılım Geliştirme',
    shortTitle: 'Yazılım Geliştirme',
    tagline: 'Kurumsal ihtiyaçlara özel, ölçeklenebilir ve sürdürülebilir yazılım mühendisliği',
    description:
      'Modern mimari yaklaşımlar, temiz kod disiplini ve otomatik test kültürüyle yüksek trafikli kurumsal yazılımlar geliştiriyoruz. Analizden canlıya alıma kadar tüm yaşam döngüsünü çevik ekiplerle yönetiyoruz.',
    highlights: [
      'Mikroservis ve modüler kurumsal uygulama mimarileri',
      '.NET Core, Node.js, TypeScript ve React tabanlı uçtan uca geliştirme',
      'Otomatik birim, entegrasyon ve yük testleriyle yüksek kalite güvencesi',
      'Uzun vadeli bakım, performans iyileştirme ve sürüm yönetimi',
    ],
    deliverables: ['Özel Kurumsal Uygulamalar', 'API & Servis Katmanı', 'Test Otomasyon Paketi', 'Teknik Dokümantasyon'],
    impactMetric: '20+',
    impactContext: 'Canlıda kesintisiz çalışan kurumsal yazılım projesi',
    iconKey: 'code',
  },
  {
    id: 'dijital-platformlar',
    number: '02',
    title: 'Dijital Platformlar',
    shortTitle: 'Dijital Platformlar',
    tagline: 'Milyonlarca kullanıcıyı ve kurumsal ekosistemi buluşturan web platformları',
    description:
      'Gönüllülük, danışmanlık, eğitim ve kurumsal hizmet süreçlerini tek çatı altında birleştiren, yüksek erişilebilirlikli ve çok kanallı dijital platformlar tasarlayıp hayata geçiriyoruz.',
    highlights: [
      'Yüksek eşzamanlı trafiğe dayanıklı portal ve akademi altyapıları',
      'Kullanıcı deneyimi (UX) araştırması ve kapsayıcı arayüz tasarımı',
      'Rol bazlı yetkilendirme, şube ve saha koordinasyon modülleri',
      'WCAG 2.1 AA erişilebilirlik standartlarına uygun tasarım sistemleri',
    ],
    deliverables: ['Kurumsal Portallar', 'E-Eğitim & Akademi Sistemleri', 'Gönüllü Ekosistemleri', 'Tasarım Sistemi'],
    impactMetric: '%64',
    impactContext: 'Kurumsal süreç tamamlama sürelerinde ortalama hızlanma',
    iconKey: 'globe',
  },
  {
    id: 'mobil-uygulamalar',
    number: '03',
    title: 'Mobil Uygulamalar',
    shortTitle: 'Mobil Uygulamalar',
    tagline: 'Daha sağlıklı ve bilinçli bir toplum için insan odaklı iOS ve Android deneyimleri',
    description:
      'Yeşil Dedektör, Bırakabilirsin ve Yeşilay Yanımda gibi milyonlara ulaşan mobil ürünlerde olduğu gibi, davranış bilimi ve yüksek mühendisliği buluşturan yerel ve çapraz platform mobil uygulamalar geliştiriyoruz.',
    highlights: [
      'iOS ve Android için yüksek performanslı yerel ve hibrit geliştirme',
      'Konum tabanlı bildirim, çevrimdışı çalışma ve anlık uyarı altyapısı',
      'Kişiselleştirilmiş takip, rehberlik ve etkileşimli sağlık modülleri',
      'Mağaza yayın, telemetri, performans izleme ve düzenli güncelleme',
    ],
    deliverables: ['iOS & Android Uygulamaları', 'Anlık Bildirim Altyapısı', 'Kullanıcı Yolculuğu Analitiği', 'Mobil SDK Entegrasyonu'],
    impactMetric: '1M+',
    impactContext: 'Mobil uygulamalarımızla buluşan aktif kullanıcı sayısı',
    iconKey: 'mobile',
  },
  {
    id: 'sistem-entegrasyonu-ve-destek',
    number: '04',
    title: 'Sistem Entegrasyonu ve Destek',
    shortTitle: 'Sistem Entegrasyonu',
    tagline: 'Farklı sistemleri tek çatı altında buluşturan güçlü veri ve servis köprüleri',
    description:
      'ERP, çağrı merkezi, kimlik doğrulama, e-Devlet servisleri ve saha uygulamaları arasında gerçek zamanlı, güvenli API geçitleri kuruyor; 7/24 teknik destek ile kesintisiz operasyon sağlıyoruz.',
    highlights: [
      'Merkezi API Gateway ve olay güdümlü (event-driven) servis orkestrasyonu',
      'e-Devlet, MERNİS, çağrı merkezi ve kurumsal ERP entegrasyonları',
      'Tek oturum açma (SSO) ve merkezi kimlik yönetimi birleştirmeleri',
      'SLA taahhütlü 7/24 bakım, izleme ve kurumsal operasyon desteği',
    ],
    deliverables: ['Kurumsal API Geçidi', 'Kamu & ERP Bağlayıcıları', 'Merkezi SSO Altyapısı', '7/24 Operasyon Desteği'],
    impactMetric: '14M+',
    impactContext: 'Aylık güvenli ve kesintisiz işlenen entegrasyon çağrısı',
    iconKey: 'integration',
  },
  {
    id: 'siber-guvenlik',
    number: '05',
    title: 'Siber Güvenlik',
    shortTitle: 'Siber Güvenlik',
    tagline: 'Kritik verileri Sıfır Güven (Zero Trust) ve ISO 27001 standartlarında koruma',
    description:
      'Sağlık, danışmanlık ve kurumsal veriler için proaktif tehdit önleme, sızma testleri, SIEM/WAF yapılandırması ve DevSecOps pratikleriyle uçtan uca siber dayanıklılık sağlıyoruz.',
    highlights: [
      'Zero Trust ağ mimarisi, mikro segmentasyon ve çok faktörlü doğrulama',
      'WAF, DDoS koruması, SIEM izleme ve olay müdahale (SOC) süreçleri',
      'Düzenli sızma (pentest) ve kod güvenliği zafiyet taramaları',
      'KVKK ve ISO 27001 bilgi güvenliği standartlarına tam uyumluluk',
    ],
    deliverables: ['Zero Trust Güvenlik Mimarisi', 'Zafiyet & Sızma Raporları', 'SIEM & WAF Operasyonu', 'KVKK Teknik Tedbirleri'],
    impactMetric: 'ISO 27001',
    impactContext: 'Uluslararası standartlarda tam uyumlu güvenlik operasyonları',
    iconKey: 'shield',
  },
  {
    id: 'bulut-hizmetleri',
    number: '06',
    title: 'Bulut Hizmetleri',
    shortTitle: 'Bulut Hizmetleri',
    tagline: 'Yüksek erişilebilirlikli hibrit bulut, konteyner ve felaket kurtarma mimarisi',
    description:
      'Değişen kullanıcı yüklerine otomatik ölçeklenen modern bulut ortamları, Kubernetes kümeleri ve coğrafi yedekli felaket kurtarma altyapıları kurarak kesintisiz dijital hizmet sunuyoruz.',
    highlights: [
      'Hibrit bulut geçiş stratejisi ve maliyet-performans optimizasyonu',
      'Kubernetes orkestrasyonu, Docker konteynerizasyon ve IaC (Terraform)',
      'Otomatik CI/CD dağıtım boru hatları ve kesintisiz sürüm geçişleri',
      'Coğrafi yedekli felaket kurtarma (DR) ve düzenli süreklilik tatbikatları',
    ],
    deliverables: ['Hibrit Bulut Mimarisi', 'Kubernetes & CI/CD Hattı', 'Felaket Kurtarma Planı', 'Performans İzleme Paneli'],
    impactMetric: '%99.98',
    impactContext: 'Yıllık kesintisiz sistem erişilebilirlik oranı',
    iconKey: 'cloud',
  },
  {
    id: 'veri-ve-analitik',
    number: '07',
    title: 'Veri ve Analitik',
    shortTitle: 'Veri ve Analitik',
    tagline: 'Kurumsal kararları kanıta dayalı içgörülerle güçlendiren veri platformları',
    description:
      'Dağınık operasyonel verileri güvenli veri ambarlarında toplayarak üst yönetim ve saha ekipleri için gerçek zamanlı iş zekası panelleri, coğrafi etki analizleri ve öngörücü modeller oluşturuyoruz.',
    highlights: [
      'Merkezi veri ambarı (Data Warehouse) ve otomatik ETL veri akışları',
      'Bölgesel saha etkisi, şube performansı ve kaynak planlama panelleri',
      'Anonimleştirilmiş toplumsal eğilim ve erken uyarı analitik modelleri',
      'Otomatik mevzuat, yönetim kurulu ve faaliyet raporlama altyapısı',
    ],
    deliverables: ['Merkezi Veri Ambarı', 'İş Zekası Panelleri', 'Öngörücü Analiz Modelleri', 'Otomatik Rapor Motoru'],
    impactMetric: '4x',
    impactContext: 'Yönetim ve saha raporlamasında karar alma hız artışı',
    iconKey: 'analytics',
  },
  {
    id: 'proje-yonetimi',
    number: '08',
    title: 'Proje Yönetimi',
    shortTitle: 'Proje Yönetimi',
    tagline: 'Karmaşık teknoloji dönüşümlerinde öngörülebilir, şeffaf ve zamanında teslimat',
    description:
      'PMI ve Agile/Scrum metodolojilerini harmanlayarak çok paydaşlı kamu, vakıf ve kurumsal teknoloji projelerini kapsam, bütçe, kalite ve risk ekseninde uçtan uca yönetiyoruz.',
    highlights: [
      'Çevik (Agile/Scrum) ve hibrit proje yönetim ofisi (PMO) liderliği',
      'Kapsam, zaman planı, kaynak ve risk yönetiminin şeffaf takibi',
      'Paydaş iletişimi, kabul testleri ve canlıya geçiş (cutover) yönetimi',
      'Ölçülebilir KPI ve kilometre taşı tabanlı yürütme raporlaması',
    ],
    deliverables: ['Proje Yol Haritası', 'Sprint & İlerleme Raporları', 'Risk & Kalite Matrisi', 'Canlıya Geçiş Planı'],
    impactMetric: '%96',
    impactContext: 'Planlanan takvim ve kapsam içinde teslim edilen proje oranı',
    iconKey: 'project',
  },
  {
    id: 'bt-yonetisimi-ve-danismanlik',
    number: '09',
    title: 'BT Yönetişimi ve Danışmanlık',
    shortTitle: 'BT Yönetişimi',
    tagline: 'Teknoloji yatırımlarını kurumsal strateji ve uluslararası standartlarla hizalama',
    description:
      'Kurumların dijital olgunluğunu ölçüyor; COBIT, ITIL ve KVKK ekseninde BT yönetişim çerçeveleri, teknoloji stratejisi ve kurumsal mimari danışmanlığı sunuyoruz.',
    highlights: [
      'Kurumsal dijital olgunluk değerlendirmesi ve 3-5 yıllık BT stratejisi',
      'ITIL tabanlı BT hizmet yönetimi süreç tasarımı ve olgunlaştırma',
      'COBIT ve regülasyon uyumlu iç kontrol ve denetim hazırlığı',
      'Teknoloji seçimi, mimari değerlendirme ve yatırım optimizasyonu',
    ],
    deliverables: ['BT Strateji Yol Haritası', 'ITIL / COBIT Süreç Rehberi', 'Mimari Değerlendirme Raporu', 'Uyumluluk Denetim Dosyası'],
    impactMetric: '10+',
    impactContext: 'Stratejik BT danışmanlığı ve yönetişim desteği sağlanan kurum',
    iconKey: 'governance',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'yesil-dedektor',
    title: 'Yeşil Dedektör',
    category: 'Mobil Uygulamalar',
    year: '2025',
    metric: 'Ulusal Mobil Uygulama',
    metricDetail: 'Dumansız hava sahası ihlal bildirimi ve toplumsal farkındalık',
    summary:
      'Kapalı alanlarda tütün ürünü kullanım ihlallerinin konum doğrulamalı olarak hızlıca bildirilmesini sağlayan, Sağlık Bakanlığı sistemleriyle entegre mobil uygulama.',
    problem:
      'Vatandaşların dumansız hava sahası hakkını koruyabilmesi için kapalı alan ihlallerini doğru konum verisiyle hızlı, anonim ve güvenilir şekilde yetkililere iletebileceği bir kanal gerekiyordu.',
    solution:
      'GPS konum doğrulaması, anlık bildirim takibi ve kamu denetim sistemleriyle doğrudan entegre çalışan yüksek erişilebilirlikli iOS ve Android uygulaması geliştirildi.',
    technologies: ['React Native', 'TypeScript', 'Coğrafi Konum API', 'Kamu Servis Entegrasyonu', 'KVKK Anonimleştirme'],
    outcomes: [
      'Türkiye genelinde vatandaşların dumansız hava sahası bildirimlerini kolayca iletmesini sağladı',
      'İhlal bildirimlerinin ilgili denetim ekiplerine hızlı ve güvenilir şekilde ulaşması sağlandı',
      'Dumansız hava sahası konusunda toplumsal farkındalığı güçlendiren dijital kanal oluşturuldu',
    ],
    visualTheme: 'dedektor',
    imageUrl: '/assets/aistudio/image_c928f1cf.png',
    downloadLinks: [
      {
        platform: 'web',
        label: 'yesildedektor.org',
        url: 'https://yesildedektor.org/',
      },
      {
        platform: 'appstore',
        label: 'App Store',
        url: 'https://apps.apple.com/tr/search?term=Ye%C5%9Fil%20Dedekt%C3%B6r',
      },
      {
        platform: 'googleplay',
        label: 'Google Play',
        url: 'https://play.google.com/store/search?q=Ye%C5%9Fil%20Dedekt%C3%B6r&c=apps',
      },
      {
        platform: 'appgallery',
        label: 'AppGallery',
        url: 'https://appgallery.huawei.com/search/Ye%C5%9Fil%20Dedekt%C3%B6r',
      },
    ],
  },
  {
    id: 'yesilay-gonulluyuz',
    title: 'Yeşilay Gönüllüyüz',
    category: 'Dijital Platformlar',
    year: '2025',
    metric: 'Gönüllülük Ekosistemi',
    metricDetail: 'Ulusal gönüllü ekosistemi ve etkinlik yönetim platformu',
    summary:
      'Türkiye’nin dört bir yanındaki Yeşilay gönüllülerini tek dijital çatıda buluşturan; eğitim, şube etkinlikleri, görev takibi ve gönüllülük gelişim süreçlerini yöneten platform.',
    problem:
      'Büyüyen gönüllü ağı ile şube bazlı saha etkinliklerinin eşleştirilmesi, eğitim tamamlama takibi ve toplumsal etkinin merkezi yönetimi için bütüncül bir dijital platform gerekiyordu.',
    solution:
      'Kimlik doğrulama, akıllı etkinlik eşleştirme, dijital gönüllü karnesi ve şube koordinasyon panellerini içeren ölçeklenebilir web ve mobil uyumlu platform hayata geçirildi.',
    technologies: ['React', 'Next.js', '.NET Core', 'PostgreSQL', 'SSO / e-Devlet'],
    outcomes: [
      'Şube bazlı gönüllü etkinlik planlama ve koordinasyon süreçleri tek platformda toplandı',
      'Gönüllülerin eğitim, görev ve saha katılım kayıtları uçtan uca dijitalleştirildi',
      'Gençlik ve saha faaliyetlerinin şeffaf ve merkezi takibi sağlandı',
    ],
    visualTheme: 'gonulluyuz',
    imageUrl: '/assets/aistudio/image_b1655f46.png',
    downloadLinks: [
      {
        platform: 'appstore',
        label: 'App Store',
        url: 'https://apps.apple.com/tr/search?term=Ye%C5%9Filay%20G%C3%B6n%C3%BCll%C3%BCy%C3%BCz',
      },
      {
        platform: 'googleplay',
        label: 'Google Play',
        url: 'https://play.google.com/store/search?q=Ye%C5%9Filay%20G%C3%B6n%C3%BCll%C3%BCy%C3%BCz&c=apps',
      },
      {
        platform: 'web',
        label: 'Web Portal',
        url: 'https://gonulluyuz.yesilay.org.tr',
      },
    ],
  },
  {
    id: 'birakabilirsin',
    title: 'Bırakabilirsin',
    category: 'Mobil Uygulamalar',
    year: '2025',
    metric: 'Mobil Sağlık Uygulaması',
    metricDetail: 'Kişiselleştirilmiş tütün bırakma ve sağlık kazanımı uygulaması',
    summary:
      'Tütün bağımlılığından kurtulmak isteyen bireyler için bilimsel temelli bırakma planı, kriz anı destek egzersizleri, sağlık ve maddi kazanım takibi sunan mobil sağlık uygulaması.',
    problem:
      'Sigarayı bırakma sürecindeki bireylerin günlük tetikleyicilerle başa çıkarken her an yanlarında olacak, bilimsel ve motive edici bir dijital yol arkadaşına ihtiyacı vardı.',
    solution:
      'Uzman klinik psikologlarla birlikte tasarlanan kişiselleştirilmiş bırakma takvimi, anlık nefes/dikkat egzersizleri ve günlük ilerleme takibi tek mobil deneyimde sunuldu.',
    technologies: ['React Native', 'TypeScript', 'Node.js', 'Push Bildirim Altyapısı', 'Analitik'],
    outcomes: [
      'Tütün bırakma sürecindeki bireylere kişiselleştirilmiş günlük rehberlik desteği sunuldu',
      'Kriz anı egzersizleri ve sağlık kazanımı takibiyle bırakma motivasyonu güçlendirildi',
      'Bilimsel temelli ve kullanıcı dostu mobil sağlık deneyimi hayata geçirildi',
    ],
    visualTheme: 'birakabilirsin',
    imageUrl: '/assets/aistudio/image_6a929101.png',
    downloadLinks: [
      {
        platform: 'appstore',
        label: 'App Store',
        url: 'https://apps.apple.com/tr/search?term=B%C4%B1rakabilirsin',
      },
      {
        platform: 'googleplay',
        label: 'Google Play',
        url: 'https://play.google.com/store/search?q=B%C4%B1rakabilirsin&c=apps',
      },
      {
        platform: 'appgallery',
        label: 'AppGallery',
        url: 'https://appgallery.huawei.com/search/B%C4%B1rakabilirsin',
      },
    ],
  },
  {
    id: 'kamp-yonetim-sistemi',
    title: 'Kamp Yönetim Sistemi (KYS)',
    category: 'Kurumsal Entegrasyon',
    year: '2024',
    metric: 'Uçtan Uca Kamp Operasyonu',
    metricDetail: 'Başvuru, yerleştirme, program ve katılımcı operasyon platformu',
    summary:
      'Yeşilay gençlik, spor ve gönüllü kamplarının başvuru kabul, değerlendirme, konaklama yerleşimi, etkinlik takvimi ve yoklama süreçlerini uçtan uca yöneten kurumsal sistem.',
    problem:
      'Farklı şehirlerde eşzamanlı düzenlenen kamplarda başvuru eleme, ulaşım, oda planlaması ve acil durum iletişiminin dağınık dosyalar yerine merkezi yönetilmesi gerekiyordu.',
    solution:
      'Otomatik kontenjan kuralları, QR tabanlı giriş/yoklama, kamp programı takibi ve katılımcı bildirim modülleriyle bütüncül Kamp Yönetim Sistemi (KYS) geliştirildi.',
    technologies: ['TypeScript', 'React', '.NET Core', 'QR Doğrulama', 'SMS/E-posta Servisleri'],
    outcomes: [
      'Kamp başvuru, değerlendirme ve yerleştirme operasyonları uçtan uca dijitalleştirildi',
      'Saha koordinatörleri için anlık katılım ve güvenlik görünürlüğü sağlandı',
      'Tüm kamp dönemlerinin program ve memnuniyet yönetimi tek sistemde birleşti',
    ],
    visualTheme: 'kys',
    imageUrl: '/assets/aistudio/image_34130655.png',
    downloadLinks: [
      {
        platform: 'appstore',
        label: 'App Store',
        url: 'https://apps.apple.com/tr/search?term=Ye%C5%9Filay',
      },
      {
        platform: 'googleplay',
        label: 'Google Play',
        url: 'https://play.google.com/store/search?q=Ye%C5%9Filay&c=apps',
      },
      {
        platform: 'web',
        label: 'Web Portal',
        url: 'https://www.yesilay.org.tr',
      },
    ],
  },
  {
    id: 'bilgi-yonetim-sistemi',
    title: 'Bilgi Yönetim Sistemi (BYS)',
    category: 'Veri & Güvenlik',
    year: '2025',
    metric: 'Kurumsal Bilgi Mimarisi',
    metricDetail: 'Merkezi kurumsal süreç, veri ve karar destek altyapısı',
    summary:
      'Yeşilay ekosistemindeki şube, birim ve proje operasyonlarını tek veri mimarisinde toplayan; iş akışı, doküman, performans izleme ve üst yönetim raporlama sistemi.',
    problem:
      'Çok sayıda birim ve şubenin faaliyet verilerinin, süreç ve göstergelerinin tutarlı standartlarla konsolide edilmesi ve anlık karar desteğine dönüştürülmesi gerekiyordu.',
    solution:
      'Modüler kurumsal veri modeli, rol bazlı onay akışları, ERP entegrasyonları ve dinamik iş zekası panelleriyle yüksek güvenlikli Bilgi Yönetim Sistemi (BYS) devreye alındı.',
    technologies: ['Microservices', 'PostgreSQL', 'Apache Airflow', 'API Gateway', 'Zero Trust'],
    outcomes: [
      'Kurumsal veri kaynakları güvenli ve merkezi bilgi mimarisinde birleştirildi',
      'Yönetim raporlama ve karar destek süreçleri gerçek zamanlı hale getirildi',
      'ISO 27001 denetim gereksinimleriyle tam uyumlu izlenebilirlik sağlandı',
    ],
    visualTheme: 'bys',
    imageUrl: '/assets/aistudio/image_bdd8abfe.png',
    downloadLinks: [
      {
        platform: 'appstore',
        label: 'App Store',
        url: 'https://apps.apple.com/tr/search?term=Ye%C5%9Filay',
      },
      {
        platform: 'googleplay',
        label: 'Google Play',
        url: 'https://play.google.com/store/search?q=Ye%C5%9Filay&c=apps',
      },
      {
        platform: 'web',
        label: 'Web Portal',
        url: 'https://www.yesilay.org.tr',
      },
    ],
  },
  {
    id: 'yesilay-yanimda',
    title: 'Yeşilay Yanımda',
    category: 'Dijital Platformlar',
    year: '2025',
    metric: 'Dijital Danışmanlık Rehberi',
    metricDetail: 'Erişilebilir dijital danışmanlık ve destek rehberi',
    summary:
      'Bağımlılıkla mücadelede bireylerin ve yakınlarının YEDAM uzmanlarına, bilgilendirici içeriklere ve destek adımlarına gizlilik içinde hızla ulaşmasını sağlayan dijital destek platformu.',
    problem:
      'Destek arayan bireylerin ve ailelerinin doğru bilgiye, yakınlarındaki danışmanlık merkezlerine ve randevu/yönlendirme kanallarına çekinmeden ve güvenle erişebilmesi kritik önem taşıyordu.',
    solution:
      'Yüksek gizlilik standartları, yalın yönlendirme akışı, 115 Danışma Hattı bağlantısı ve uzman içerik kütüphanesiyle insan odaklı dijital destek deneyimi tasarlandı.',
    technologies: ['TypeScript', 'React', 'Node.js', 'Uçtan Uca Şifreleme', 'WCAG AA'],
    outcomes: [
      'Danışmanlık merkezlerine ve rehberlik içeriklerine tek ekrandan kesintisiz erişim sağlandı',
      'Danışan ön bilgilendirme ve yönlendirme adımları yalın ve erişilebilir hale getirildi',
      'Yüksek gizlilik ve KVKK uyumluluğu ile tam güvenli dijital deneyim sunuldu',
    ],
    visualTheme: 'yanimda',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_16.43.45_1c4b2b91.jpeg',
    downloadLinks: [
      {
        platform: 'appstore',
        label: 'App Store',
        url: 'https://apps.apple.com/tr/search?term=Ye%C5%9Filay%20Yan%C4%B1mda',
      },
      {
        platform: 'googleplay',
        label: 'Google Play',
        url: 'https://play.google.com/store/search?q=Ye%C5%9Filay%20Yan%C4%B1mda&c=apps',
      },
      {
        platform: 'web',
        label: 'Web Portal',
        url: 'https://www.yedam.org.tr',
      },
    ],
  },
];

export const YESILAY_WEBSITES: WebsiteItem[] = [
  {
    id: 'yesilay-ana',
    name: 'Türkiye Yeşilay Cemiyeti',
    domain: 'yesilay.org.tr',
    url: 'https://www.yesilay.org.tr',
    category: 'Kurumsal & Destek',
    description: 'Yeşilay’ın ana kurumsal web sitesi, bağımlılıkla mücadele çalışmaları, duyurular ve kampanya kaynakları.',
  },
  {
    id: 'yedam-web',
    name: 'YEDAM (Yeşilay Danışmanlık Merkezi)',
    domain: 'yedam.org.tr',
    url: 'https://www.yedam.org.tr',
    category: 'Kurumsal & Destek',
    description: '81 ilde ücretsiz psikolojik ve sosyal destek hizmeti sunan Yeşilay Danışmanlık Merkezleri resmi platformu.',
  },
  {
    id: 'yesil-dedektor-web',
    name: 'Yeşil Dedektör',
    domain: 'yesildedektor.org',
    url: 'https://yesildedektor.org/',
    category: 'Kurumsal & Destek',
    description: 'Dumansız hava sahası ihlal bildirimi ve toplumsal farkındalık uygulaması Yeşil Dedektör resmi web sitesi.',
  },
  {
    id: 'yesilay-rehab',
    name: 'Yeşilay Rehabilitasyon Merkezleri',
    domain: 'rehab.yesilay.org.tr',
    url: 'https://rehab.yesilay.org.tr',
    category: 'Kurumsal & Destek',
    description: 'Yatılı rehabilitasyon, iyileşme ve topluma yeniden kazandırma süreçlerine dair kurumsal bilgilendirme portalı.',
  },
  {
    id: 'bagimsizlik-seferberligi',
    name: 'Bağımsızlık Seferberliği',
    domain: 'bagimsizlikseferberligi.yesilay.org.tr',
    url: 'https://bagimsizlikseferberligi.yesilay.org.tr',
    category: 'Kurumsal & Destek',
    description: 'Bağımsızlık bilincini toplumun her kesimine yaymayı amaçlayan ulusal seferberlik ve katılım platformu.',
  },
  {
    id: 'ifgc-web',
    name: 'Uluslararası Yeşilay Federasyonu',
    domain: 'ifgc.org',
    url: 'https://www.ifgc.org',
    category: 'Kurumsal & Destek',
    description: 'Dünya genelindeki ülke Yeşilay cemiyetlerini ortak vizyon altında birleştiren uluslararası federasyon sitesi.',
  },
  {
    id: 'yesilay-kariyer',
    name: 'Yeşilay Kariyer',
    domain: 'kariyer.yesilay.org.tr',
    url: 'https://kariyer.yesilay.org.tr',
    category: 'Kurumsal & Destek',
    description: 'Yeşilay ekosistemi genelindeki açık pozisyonlar, staj programları ve insan kaynakları başvuru portalı.',
  },
  {
    id: 'tbm-web',
    name: 'Türkiye Bağımlılıkla Mücadele (TBM)',
    domain: 'tbm.org.tr',
    url: 'https://www.tbm.org.tr',
    category: 'Eğitim & Akademi',
    description: 'Okul öncesinden yetişkinliğe kadar toplumun tüm kesimleri için hazırlanan kapsamlı önleme eğitim programı.',
  },
  {
    id: 'yesilay-akademi',
    name: 'Yeşilay Akademi',
    domain: 'akademim.yesilay.org.tr',
    url: 'https://akademim.yesilay.org.tr',
    category: 'Eğitim & Akademi',
    description: 'Gönüllüler, öğretmenler ve uzmanlar için çevrimiçi eğitimler ve dijital sertifikasyon portalı.',
  },
  {
    id: 'addicta-web',
    name: 'Addicta Akademik Dergi',
    domain: 'addicta.com.tr',
    url: 'https://www.addicta.com.tr',
    category: 'Eğitim & Akademi',
    description: 'Bağımlılık bilimleri alanında bilimsel araştırmaların yayımlandığı uluslararası hakemli dergi platformu.',
  },
  {
    id: 'snsg-web',
    name: 'Sağlıklı Nesil Sağlıklı Gelecek',
    domain: 'snsg.yesilay.org.tr',
    url: 'https://snsg.yesilay.org.tr',
    category: 'Eğitim & Akademi',
    description: 'Öğrencilerin edebi ve görsel eserlerle sağlıklı yaşam bilincini paylaştığı ulusal yarışma web sitesi.',
  },
  {
    id: 'yesilay-spor',
    name: 'Yeşilay Spor Kulübü',
    domain: 'yesilayspor.org.tr',
    url: 'https://www.yesilayspor.org.tr',
    category: 'Gençlik & Spor',
    description: 'Çocukları ve gençleri sporla buluşturan branşlar, turnuvalar ve kulüp faaliyetleri platformu.',
  },
  {
    id: 'ysly-club',
    name: 'YSLY Club',
    domain: 'yslyclub.yesilay.org.tr',
    url: 'https://www.yesilay.org.tr/medya/web-siteleri/',
    category: 'Gençlik & Spor',
    description: 'Gençlere yönelik sağlıklı yaşam kültürü, etkinlikler ve topluluk etkileşimi sunan dijital kulüp.',
  },
  {
    id: 'yesilay-yayinlari',
    name: 'Yeşilay Yayınları',
    domain: 'yesilayyayinlari.com',
    url: 'https://www.yesilayyayinlari.com',
    category: 'Yayın & Market',
    description: 'Çocuk kitapları, önleyici rehberler ve akademik kaynakların yayımlandığı resmi yayınevi platformu.',
  },
  {
    id: 'yesilay-market',
    name: 'Yeşilay Market',
    domain: 'yesilaymarket.com',
    url: 'https://www.yesilaymarket.com',
    category: 'Yayın & Market',
    description: 'Geliriyle bağımlılıkla mücadeleye destek sağlayan lisanslı Yeşilay ürünlerinin e-ticaret mağazası.',
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    id: 'yesilay-cemiyeti',
    name: 'Türkiye Yeşilay Cemiyeti',
    shortCode: 'TYC',
    sector: 'Ana Kurumsal Ekosistem',
    collaboration: 'Uçtan uca dijital dönüşüm, kurumsal yazılım ve altyapı operasyonları',
  },
  {
    id: 'yedam',
    name: 'YEDAM Danışmanlık Merkezleri',
    shortCode: 'YDM',
    sector: 'Sağlık & Sosyal Hizmet',
    collaboration: '115 hattı entegrasyonu ve 81 ilde vaka yönetim platformu',
  },
  {
    id: 'yesilay-vakfi',
    name: 'Türkiye Yeşilay Vakfı',
    shortCode: 'TYV',
    sector: 'Vakıf & Kaynak Yönetimi',
    collaboration: 'Bağış, finansal entegrasyon ve şeffaf raporlama altyapısı',
  },
  {
    id: 'yesilay-spor',
    name: 'Yeşilay Spor Kulübü',
    shortCode: 'YSK',
    sector: 'Spor & Gençlik',
    collaboration: 'Sporcu kayıt, etkinlik yönetimi ve dijital katılım platformları',
  },
  {
    id: 'yesilay-yayinlari',
    name: 'Yeşilay Yayınları & Akademi',
    shortCode: 'YYA',
    sector: 'Yayıncılık & Eğitim',
    collaboration: 'E-ticaret, dijital kütüphane ve çevrimiçi öğrenme sistemleri',
  },
  {
    id: 'yesilay-rehabilitasyon',
    name: 'Yeşilay Rehabilitasyon Merkezleri',
    shortCode: 'YRM',
    sector: 'Klinik Rehabilitasyon',
    collaboration: 'Güvenli klinik süreç takibi ve veri mahremiyeti çözümleri',
  },
  {
    id: 'uluslararasi-yesilay',
    name: 'Uluslararası Yeşilay Federasyonu',
    shortCode: 'UYF',
    sector: 'Küresel İş Birliği',
    collaboration: '90+ ülke Yeşilay ağına yönelik çok dilli dijital bilgi sistemleri',
  },
  {
    id: 'arge-universiteler',
    name: 'Teknopark & Üniversite Ar-Ge Ağı',
    shortCode: 'ARGE',
    sector: 'Akademik & İnovasyon',
    collaboration: 'Yapay zeka, davranış analitiği ve açık kaynak Ar-Ge projeleri',
  },
];

export const STAKEHOLDER_LOGOS: StakeholderLogo[] = [
  {
    id: 'tesfed',
    name: 'Türkiye E-Spor Federasyonu (TESFED)',
    category: 'Spor Federasyonu',
    imageUrl: '/assets/aistudio/image_4eb9a008.png',
  },
  {
    id: 'tusf',
    name: 'Türkiye Üniversite Sporları Federasyonu',
    category: 'Spor Federasyonu',
    imageUrl: '/assets/aistudio/image_2acc418d.png',
  },
  {
    id: 'herkes-icin-spor',
    name: 'Herkes İçin Spor Federasyonu',
    category: 'Spor Federasyonu',
    imageUrl: '/assets/aistudio/image_7e7e5d51.png',
  },
  {
    id: 'turkiye-atletizm-federasyonu',
    name: 'Türkiye Atletizm Federasyonu',
    category: 'Spor Federasyonu',
    imageUrl: '/assets/aistudio/image_cbf2033f.png',
    svgCrop: {
      viewBox: '19 149 297 297',
      imgWidth: 335,
      imgHeight: 597,
      circleClip: { cx: 167.5, cy: 297.5, r: 147 },
    },
  },
  {
    id: 'saglik-bilimleri-universitesi',
    name: 'Sağlık Bilimleri Üniversitesi',
    category: 'Üniversite & Akademi',
    imageUrl: '/assets/aistudio/image_3c212ad6.png',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      '81 ildeki danışmanlık merkezlerimizin vaka ve randevu süreçleri Yeşilay Teknoloji’nin geliştirdiği merkezi platform sayesinde tek çatı altında toplandı. Saha ekiplerimiz idari işler yerine danışanlara çok daha fazla zaman ayırabiliyor.',
    author: 'Dr. Selim Karahan',
    role: 'Dijital Operasyonlar Direktörü',
    organization: 'YEDAM Süreç Koordinasyon Birimi',
    outcome: 'Randevu yönlendirme süresinde %58 iyileşme',
  },
  {
    id: 't2',
    quote:
      'Farklı kurumsal uygulamalarımız arasındaki veri kopukluğu, devreye alınan Bilgi Yönetim Sistemi (BYS) ve entegrasyon altyapısı ile tamamen sona erdi. Yönetim raporlarımız artık günler değil saniyeler içinde güncel verilerle hazırlanıyor.',
    author: 'Merve Aydınlı',
    role: 'Kurumsal Dönüşüm Yöneticisi',
    organization: 'Sivil Toplum & Vakıf Ekosistemi',
    outcome: '14 sistemin tek veri mimarisinde birleşimi',
  },
  {
    id: 't3',
    quote:
      'Yeşilay Gönüllüyüz ve Kamp Yönetim Sistemi sayesinde yurt genelindeki yüz binlerce gönüllümüzle etkinlik ve eğitim koordinasyonumuz çok daha şeffaf, hızlı ve ölçülebilir hale geldi.',
    author: 'Prof. Dr. Hakan Demirci',
    role: 'Eğitim Programları Danışmanı',
    organization: 'Önleme Akademisi Kurulu',
    outcome: '100B+ gönüllü ve 50+ ulusal kampın dijital yönetimi',
  },
];

export const CAREERS: CareerItem[] = [
  {
    id: 'senior-fullstack',
    title: 'Kıdemli Full-Stack Yazılım Mühendisi',
    department: 'Yazılım Geliştirme',
    location: 'İstanbul (Sepetçiler Kasrı & Teknopark)',
    workModel: 'Hibrit',
    level: 'Kıdemli · 5+ Yıl',
    summary:
      'Milyonlarca kullanıcıya ulaşan sosyal etki platformlarımızın yüksek performanslı TypeScript, React ve .NET / Node.js mimarilerini tasarlayacak ve geliştirecek ekip arkadaşı arıyoruz.',
    requirements: [
      'TypeScript, React / Next.js ve modern API geliştirme (.NET Core veya Node.js) konusunda 5+ yıl deneyim',
      'İlişkisel veritabanları (PostgreSQL) ve önbellekleme (Redis) optimizasyonunda yetkinlik',
      'Mikroservis mimarisi, temiz kod ilkeleri ve otomatik test kültürüne hakimiyet',
    ],
    responsibilities: [
      'Kurumsal dijital dönüşüm ve toplumsal etki uygulamalarının uçtan uca geliştirilmesi',
      'Mimari tasarım değerlendirmelerine ve kod inceleme (code review) süreçlerine liderlik',
      'Erişilebilirlik, performans ve güvenlik standartlarının sürdürülebilir şekilde uygulanması',
    ],
  },
  {
    id: 'devops-sec',
    title: 'DevSecOps & Bulut Altyapı Mühendisi',
    department: 'Sistem & Güvenlik',
    location: 'İstanbul',
    workModel: 'Hibrit',
    level: 'Orta / Kıdemli · 3+ Yıl',
    summary:
      'Yüksek erişilebilirlikli Kubernetes kümelerimizin, CI/CD boru hatlarımızın ve Zero Trust güvenlik standartlarımızın yönetiminde rol alacak altyapı mühendisi arıyoruz.',
    requirements: [
      'Docker, Kubernetes, Terraform ve Linux sistem yönetiminde güçlü üretim deneyimi',
      'CI/CD otomasyonu, WAF/SIEM entegrasyonları ve ISO 27001 güvenlik pratiklerine aşinalık',
      'Prometheus, Grafana ve merkezi loglama araçlarıyla proaktif izleme tecrübesi',
    ],
    responsibilities: [
      '%99.98 süreklilik standardıyla çalışan hibrit bulut altyapılarının ölçeklenmesi',
      'Otomatik güvenlik taramalarının ve felaket kurtarma senaryolarının yönetimi',
      'Geliştirme ekiplerine güvenli ve hızlı dağıtım ortamları sunulması',
    ],
  },
  {
    id: 'data-engineer',
    title: 'Veri Mühendisi & İş Zekası Uzmanı',
    department: 'Veri & Analitik',
    location: 'İstanbul',
    workModel: 'Hibrit',
    level: 'Orta / Kıdemli · 3+ Yıl',
    summary:
      'Kurumsal veri ambarı, ETL veri akışları ve Bilgi Yönetim Sistemi (BYS) analitik panellerimizin mimarisini güçlendirecek veri mühendisi arıyoruz.',
    requirements: [
      'İleri düzey SQL, Python ve modern veri boru hattı araçlarında (Airflow, dbt) deneyim',
      'Veri modelleme, anonimleştirme ve KVKK uyumlu veri yönetişimi bilgisi',
      'Yönetici panelleri ve karar destek görselleştirmelerinde güçlü analitik bakış açısı',
    ],
    responsibilities: [
      'Çoklu kurumsal sistemlerden güvenli ve düşük gecikmeli veri akışlarının kurulması',
      'Saha operasyonları ve önleme programları için etki ölçüm modellerinin geliştirilmesi',
      'Veri kalitesi, kataloglama ve performans optimizasyonunun sağlanması',
    ],
  },
  {
    id: 'product-designer',
    title: 'Kıdemli Ürün Tasarımcısı (UI/UX)',
    department: 'Ürün & Tasarım',
    location: 'İstanbul',
    workModel: 'Hibrit',
    level: 'Kıdemli · 4+ Yıl',
    summary:
      'Yeşil Dedektör, Bırakabilirsin, Yeşilay Yanımda ve kurumsal portal ürünlerimizin tasarım sistemini ve kullanıcı araştırmalarını yönetecek ürün tasarımcısı arıyoruz.',
    requirements: [
      'Web ve mobil ürün tasarımında, Figma tasarım sistemleri yönetiminde 4+ yıl deneyim',
      'Kullanıcı araştırması, kullanılabilirlik testleri ve WCAG erişilebilirlik bilgisi',
      'Yazılım ekipleriyle yakın iş birliği içinde tasarım-kod tutarlılığı sağlama yetkinliği',
    ],
    responsibilities: [
      'Yeşilay Teknoloji tasarım sisteminin bileşen ve dokümantasyonunun geliştirilmesi',
      'Karmaşık kurumsal iş akışlarının yalın, anlaşılır arayüzlere dönüştürülmesi',
      'Kullanıcı geri bildirimleriyle ürün deneyiminin ölçülebilir biçimde iyileştirilmesi',
    ],
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    id: 'genel-merkez',
    name: 'TÜRKİYE YEŞİLAY CEMİYETİ GENEL MERKEZİ',
    badge: 'Genel Merkez',
    address:
      'Türkiye Yeşilay Cemiyeti Sepetçiler Kasrı Kennedy Cad. No: 3 Sarayburnu PK: 34110',
    district: 'Fatih / İSTANBUL',
    phone: '444 1920',
    shortCode: '192',
    hours: 'Pazartesi – Cuma · 08:00 – 17:00',
    coordinatesLabel: '41.0168° K, 28.9834° D',
  },
];
