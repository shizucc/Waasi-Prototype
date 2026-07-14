import { Project } from '../types';

export interface CaseStudyDetail extends Project {
  challenge: string;
  solution: string;
  impact: string;
  link?: string;
}

export class ProjectRepository {
  private projects: CaseStudyDetail[] = [
    {
      id: 'rockmaker-denim',
      title: 'Rockmaker Denim',
      client: 'ROCKMAKER DENIM',
      description: 'Optimasi e-commerce premium dan manajemen kampanye PPC agresif untuk memperkuat eksistensi di industri fashion lokal dan internasional.',
      challenge: 'Sebagai brand lokal yang menawarkan produk denim berkualitas premium dengan sentuhan desain modern, ROCKMAKER DENIM berambisi memperluas jangkauan mereka secara signifikan di pasar digital nasional dan global.',
      solution: 'WAASI Digital merancang dan mengembangkan platform e-commerce yang tidak hanya memiliki tampilan menarik dan premium, namun juga sangat mudah digunakan. Kami mengiringinya dengan manajemen kampanye PPC (pay-per-click) tertarget untuk memastikan brand menonjol di pasar yang kompetitif.',
      impact: 'Dalam waktu singkat, yaitu 3 bulan pertama sejak peluncuran, kami berhasil meningkatkan total penjualan online hingga 300% dan memantapkan posisi brand di kancah fashion denim.',
      category: 'digital-ads',
      metric: '300%',
      metricLabel: 'Peningkatan Penjualan',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800',
      year: '2024',
      region: 'Jakarta, Indonesia',
      link: 'https://diglink.id/rockmaker'
    },
    {
      id: 'loccitane-indonesia',
      title: "L'Occitane Indonesia",
      client: "L'OCCITANE EN PROVENCE",
      description: 'Redesain website modern, optimasi SEO organik, dan pengembangan strategi kreatif media sosial yang berfokus penuh pada customer experience.',
      challenge: "L'OCCITANE dikenal secara global sebagai pelopor produk kecantikan premium berbahan alami dari Provence, Prancis. Menghadapi kompetisi era digital, brand membutuhkan transformasi visual online dan optimasi pencarian guna memperkuat loyalitas pelanggan di Indonesia.",
      solution: 'Kami melakukan total redesain website dengan struktur UI/UX modern yang responsif dan elegan. Kami mengintegrasikan strategi optimasi SEO menyeluruh serta menyusun konsep konten media sosial premium yang berpusat pada kenyamanan interaksi pengguna.',
      impact: 'Hasil kolaborasi mencatat peningkatan lalu lintas (trafik) website hingga 40%, sementara tingkat keterlibatan (user engagement) melonjak sebesar 50%, memperkokoh citra prestisius brand di ruang digital.',
      category: 'localization',
      metric: '+40%',
      metricLabel: 'Kenaikan Trafik Web',
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800',
      year: '2024',
      region: 'Jakarta, Indonesia',
      link: 'https://linktr.ee/loccitane.id'
    },
    {
      id: 'infinix-indonesia',
      title: 'Infinix Indonesia',
      client: 'INFINIX MOBILE',
      description: 'Desain platform e-commerce user-friendly serta kampanye periklanan digital PPC berkinerja tinggi (conversion-focused).',
      challenge: 'Sebagai salah satu produsen smartphone terkemuka dunia dengan inovasi berharga kompetitif, INFINIX membutuhkan platform penjualan e-commerce yang ramah pengguna serta konversi iklan tinggi untuk mengawal peluncuran lini smartphone terbaru mereka.',
      solution: 'Kami merancang arsitektur penjualan digital yang mulus dan memprioritaskan kemudahan check-out. Kami mendampinginya dengan peluncuran kampanye iklan PPC agresif yang ditargetkan pada peningkatan konversi penjualan langsung.',
      impact: 'Angka penjualan online melonjak tajam hingga 200% hanya dalam kurun waktu 3 bulan setelah peluncuran produk baru, menciptakan momentum pertumbuhan pangsa pasar yang kuat.',
      category: 'web-dev',
      metric: '200%',
      metricLabel: 'Lonjakan Penjualan',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800',
      year: '2024',
      region: 'Jakarta, Indonesia',
      link: 'https://linktr.ee/InfinixIndo'
    },
    {
      id: 'prolog-kopi',
      title: 'Prolog Kopi',
      client: 'PROLOG KOPI BOGOR',
      description: 'Penyusunan konsep kampanye kreatif interaktif #TOSPROLOG di media sosial dengan pendekatan soft selling guna membangun ikatan komunitas.',
      challenge: 'PROLOG KOPI adalah kedai kopi lokal populer yang ingin memperkuat kedekatan emosional dengan komunitas pencinta kopi melalui konten kreatif yang autentik, bukan sekadar promosi komersil kaku.',
      solution: 'Kami meluncurkan kampanye kreatif bertajuk #TOSPROLOG melalui media sosial. Kampanye ini mengedepankan konten bernarasi humanis, seperti cerita inspiratif di balik racikan produk, testimoni pelanggan, dan interaksi komunitas santai dengan konsep soft selling.',
      impact: 'Memicu tingkat keterlibatan audiens yang sangat signifikan secara organik, memperluas kesadaran merek (brand awareness), dan membangun hubungan pelanggan yang loyal tanpa terkesan terlalu komersil.',
      category: 'social-strategy',
      metric: '5.0k+',
      metricLabel: 'Pengikut Aktif Baru',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800',
      year: '2024',
      region: 'Bogor, Indonesia',
      link: 'https://www.instagram.com/prologkopi.bogor/?hl=en'
    }
  ];

  public getAllProjects(): CaseStudyDetail[] {
    return [...this.projects];
  }

  public getProjectsByCategory(category: string): CaseStudyDetail[] {
    if (category === 'all') return this.getAllProjects();
    return this.projects.filter(p => p.category === category);
  }

  public getProjectByTitle(title: string): CaseStudyDetail | undefined {
    return this.projects.find(p => p.title.toLowerCase() === title.toLowerCase() || p.client.toLowerCase() === title.toLowerCase());
  }
}

export const projectRepository = new ProjectRepository();
