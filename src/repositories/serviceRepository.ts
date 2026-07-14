import { Service } from '../types';

export class ServiceRepository {
  private services: Service[] = [
    {
      id: 'digital-consultant',
      title: 'Digital Consultant Partner',
      description: 'Mitra digital yang siap mendengarkan dan membantu memecahkan masalah dengan saran taktis terbaik. Kami mengambil posisi sebagai partner strategis Anda.',
      icon: 'help',
      price: 'Rp 2.000.000',
      pricePeriod: '/ Bulan',
      approach: 'Mengevaluasi performa agensi/mitra eksternal dan menganalisis performa brand menggunakan sistem dashboard Big Data internal kami.',
      features: [
        'E-Commerce Performance Evaluation',
        'Social Media Performance Tracking',
        'Brand Performance Analysis',
        'ROAS Evaluation & Budget Audits',
        'Campaign Effectiveness Evaluation',
        'Control and Evaluation of Team/Agency',
        'Performance Evaluation Scorecard Creation',
        'Metode: Konsultasi Online via Call/Text (Working Hours)',
        'Metode: Tatap Muka Resmi 1x / Bulan (Reguler)',
        'Metode: Tatap Muka Tambahan (On-demand/Tentatif)',
        'Metode: DASHBOARD BIG DATA REPORT'
      ],
      longDescription: 'Menghadapi tantangan dunia digital tanpa bimbingan objektif sering kali memicu salah langkah yang membuang-buang anggaran. Layanan ini dirancang khusus untuk para pemilik bisnis/brand owner agar memiliki kontrol penuh terhadap agensi atau tim internal mereka. Kami menyediakan performance evaluation score serta dashboard Big Data yang memvisualisasikan data secara akurat guna mendukung pengambilan keputusan bebas spekulasi.'
    },
    {
      id: 'marketing-strategy',
      title: 'Marketing Strategy',
      description: 'Membantu merancang strategi pemasaran digital yang jitu, taktis, dan sesuai dengan target pasar unik brand Anda.',
      icon: 'trending_up',
      price: 'Rp 25.000.000',
      pricePeriod: '/ 6 Bulan',
      approach: 'Menganalisis performa brand menggunakan sistem Big Data Dashboard dan merumuskan strategi pemasaran komprehensif dari hulu ke hilir.',
      features: [
        'Comprehensive Performance Analysis',
        'Marketing Strategy & Blueprinting',
        'Clear Goals & KPIs Alignment',
        'Structured Marketing Journey Planning',
        'Content Marketing Creative References',
        'Influencer Marketing Curations & References',
        'Campaign Ideation & Creative Activation',
        'Ongoing Consultation & Strategy Controls'
      ],
      longDescription: 'Kami tidak sekadar membuat materi presentasi strategi di atas kertas. Kami mendampingi bisnis Anda mengevaluasi, mengontrol, dan memantau setiap langkah eksekusi. Tim kami memberikan kurasi influencer yang paling cocok, konsep ideasi kampanye yang memukau, serta konsultasi berkelanjutan agar performa bisnis Anda terus meningkat tanpa jeda.'
    },
    {
      id: 'digital-ads',
      title: 'Digital Ads Optimization',
      description: 'Optimasi performa iklan digital untuk memaksimalkan ROI dan memperkecil biaya per akuisisi (CPA) di berbagai platform utama.',
      icon: 'campaign',
      price: 'Rp 8.000.000',
      pricePeriod: '/ Bulan / Platform',
      approach: 'Menganalisis dan menyetel kampanye iklan digital Anda secara real-time guna mencapai konversi dan profitabilitas yang optimal.',
      features: [
        'Digital Ads Strategy Formulation',
        'Google Ads & Search Engine Marketing (SEM)',
        'TikTok Ads Creative Strategy',
        'Meta (Facebook & Instagram) Advertising',
        'E-Commerce Platform Product Ads',
        'CPAS (Collaborative Performance Ads) Setup',
        'Search Engine Optimization (SEO) & Audits',
        'High-Impact Ad Copywriting & Content Plan',
        'Skema Paket: Rp 8jt (1 platform), Rp 14jt (2 platform), Rp 16jt (3 platform)'
      ],
      longDescription: 'Pemasangan iklan tanpa analisis pixel, tracking audiens, dan optimasi terus-menerus hanyalah pemborosan. Kami membantu mengelola serta menyetel kampanye iklan di platform digital utama agar iklan muncul hanya pada audiens yang tepat di waktu yang pas. Dilengkapi rancangan Konten Plan Ads beserta referensi visual untuk mendorong laju penjualan secara optimal.'
    },
    {
      id: 'social-strategy',
      title: 'Social Media Strategy',
      description: 'Membangun kehadiran media sosial yang konsisten, menarik perhatian audiens, serta memicu pertumbuhan interaksi (engagement) yang kuat.',
      icon: 'share',
      price: 'Rp 6.000.000',
      pricePeriod: '/ Bulan / Platform',
      approach: 'Menghadirkan arah komunikasi kreatif, editorial planning, serta referensi konten yang sedang tren dan relevan.',
      features: [
        'Social Media Style Guidelines & Brand Identity',
        'Comprehensive Editorial Planning & Scheduling',
        'Tailored Content Plan & Copywriting',
        'Trending & Relevant Content References',
        'Skema Paket: Rp 6jt (1 platform), Rp 11jt (2 platform)'
      ],
      longDescription: 'Kesulitan menonjol di tengah kebisingan media sosial? Layanan Social Media Optimization dari WAASI membantu brand Anda bersinar. Kami merancang panduan gaya visual media sosial Anda agar konsisten, merumuskan editorial plan mingguan yang terstruktur, serta membagikan referensi konten kreatif yang disukai audiens sasaran.'
    },
    {
      id: 'marketplace-opt',
      title: 'Marketplace Optimization',
      description: 'Optimasi menyeluruh toko e-commerce Anda untuk meningkatkan traffic, pencarian organik, dan volume penjualan harian.',
      icon: 'shopping_cart',
      price: 'Rp 4.000.000',
      pricePeriod: '/ Bulan / Platform',
      approach: 'Menganalisis, merencanakan, serta mengeksekusi kampanye promo dan optimasi kata kunci agar produk Anda selalu mendominasi pencarian.',
      features: [
        'Campaign Promo Program Setup & Scheduling',
        'Keyword Optimization & SEO Marketplace',
        'Broadcast Messages Delivery & Audits',
        'Affiliator Recruitment & Program Management',
        'LSA & VSA Reference Strategy',
        'Comprehensive Product Performance Analysis',
        'Skema Paket: Rp 4jt (1 platform), Rp 6jt (2 platform), Rp 8jt (3 platform)'
      ],
      longDescription: 'Kesulitan memanfaatkan program promo, flash sale, voucher, atau fitur afiliasi e-commerce? Tim kami siap mengelola toko Shopee, Tokopedia, atau TikTok Shop Anda secara profesional. Kami melakukan optimasi kata kunci pencarian produk, merancang program kampanye terstruktur, hingga melakukan evaluasi performa produk demi mendongkrak penjualan toko online Anda.'
    },
    {
      id: 'web-dev',
      title: 'Web Development & IT Support',
      description: 'Pembuatan website profesional kelas dunia serta dukungan infrastruktur IT yang kokoh untuk mencegah downtime operasional.',
      icon: 'code',
      price: 'Mulai Rp 5.000.000',
      pricePeriod: '/ Proyek',
      approach: 'Merancang arsitektur web responsif berskala global dengan jaminan keamanan data tingkat tinggi dan performa handal.',
      features: [
        'Corporate Web Development (B2B & B2C)',
        'Heavy-duty Cloud & Domain Management',
        'Cloudflare Security & DNS Optimization',
        'Search Engine Indexation (Sitemap & Google SEO)',
        'Routine IT Infrastructure & Server Maintenance',
        'Helpdesk & Technical Troubleshooting Support',
        'Paket Basic: IT Maintenance & Support',
        'Paket Pro: Web Dev + Cloud Management',
        'Paket Enterprise: Full IT Infrastructure'
      ],
      longDescription: 'Website korporat yang sering mengalami kendala teknis atau lemot dapat merusak reputasi premium Anda. Kami tidak hanya membuat website, tetapi bertindak sebagai departemen IT andalan Anda. Mulai dari perancangan arsitektur, konfigurasi server berkecepatan tinggi, optimasi perlindungan keamanan data, hingga bantuan teknis responsif harian.'
    }
  ];

  public getAllServices(): Service[] {
    return [...this.services];
  }

  public getServiceById(id: string): Service | undefined {
    return this.services.find(s => s.id === id);
  }
}

export const serviceRepository = new ServiceRepository();
