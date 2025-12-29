export interface LessonSection {
  id: string;
  title: string;
  titleEn: string;
  icon: string;
  level: number;
  xpReward: number;
  content: {
    description: string;
    keyPoints: string[];
    example?: string;
    steps?: string[];
  };
}

export const lessonSections: LessonSection[] = [
  {
    id: "intro",
    title: "Pengertian Berpikir Komputasional",
    titleEn: "What is Computational Thinking?",
    icon: "🧠",
    level: 1,
    xpReward: 50,
    content: {
      description: "Berpikir Komputasional (Computational Thinking) adalah cara berpikir untuk memecahkan masalah secara sistematis, logis, dan terstruktur. Pendekatan ini membantu manusia menyelesaikan persoalan kompleks secara lebih mudah, terarah, dan efisien.",
      keyPoints: [
        "Sistematis - Mengikuti langkah yang teratur",
        "Logis - Berdasarkan penalaran yang masuk akal",
        "Efisien - Mengoptimalkan sumber daya",
        "Terstruktur - Memiliki kerangka yang jelas"
      ]
    }
  },
  {
    id: "benefits",
    title: "Manfaat Berpikir Komputasional",
    titleEn: "Benefits of Computational Thinking",
    icon: "✨",
    level: 1,
    xpReward: 40,
    content: {
      description: "Berpikir komputasional memberikan banyak keuntungan dalam kehidupan sehari-hari dan dunia profesional.",
      keyPoints: [
        "Mempermudah penyelesaian masalah",
        "Digunakan di semua bidang",
        "Membangun cara berpikir analitis",
        "Membantu merancang solusi hingga dapat diprogram komputer"
      ]
    }
  },
  {
    id: "decomposition",
    title: "Dekomposisi",
    titleEn: "Decomposition",
    icon: "🧩",
    level: 2,
    xpReward: 60,
    content: {
      description: "Dekomposisi adalah proses memecah masalah besar menjadi bagian-bagian kecil yang lebih mudah ditangani.",
      keyPoints: [
        "Memecah masalah kompleks",
        "Setiap bagian dapat diselesaikan sendiri",
        "Mempermudah pemahaman masalah"
      ],
      example: "Saat mengurutkan angka, setiap angka dianggap sebagai elemen terpisah yang perlu diposisikan dengan benar."
    }
  },
  {
    id: "pattern",
    title: "Pencarian Pola",
    titleEn: "Pattern Recognition",
    icon: "🔍",
    level: 2,
    xpReward: 60,
    content: {
      description: "Pencarian pola adalah kemampuan menemukan kesamaan atau tren antar data/masalah yang berbeda.",
      keyPoints: [
        "Menemukan kesamaan antar data",
        "Mengenali tren yang berulang",
        "Menggunakan pengalaman sebelumnya"
      ],
      example: "Dalam pengurutan, polanya adalah: angka yang lebih kecil harus berada di depan angka yang lebih besar."
    }
  },
  {
    id: "abstraction",
    title: "Abstraksi",
    titleEn: "Abstraction",
    icon: "🎯",
    level: 3,
    xpReward: 70,
    content: {
      description: "Abstraksi adalah proses mengambil inti permasalahan dan mengabaikan detail yang tidak relevan.",
      keyPoints: [
        "Fokus pada informasi penting",
        "Mengabaikan detail tidak perlu",
        "Menyederhanakan masalah"
      ],
      example: "Saat mengurutkan, hanya nilai angka yang diperhatikan - warna, bentuk, atau ukuran font tidak penting."
    }
  },
  {
    id: "algorithm",
    title: "Algoritma",
    titleEn: "Algorithm",
    icon: "📝",
    level: 3,
    xpReward: 80,
    content: {
      description: "Algoritma adalah langkah-langkah berurutan dan sistematis untuk menyelesaikan masalah.",
      keyPoints: [
        "Langkah yang berurutan",
        "Dapat diikuti siapa saja",
        "Menghasilkan output yang konsisten"
      ],
      example: "Resep masakan adalah contoh algoritma dalam kehidupan sehari-hari."
    }
  },
  {
    id: "insertion-sort",
    title: "Insertion Sort",
    titleEn: "Insertion Sort Algorithm",
    icon: "🎴",
    level: 4,
    xpReward: 100,
    content: {
      description: "Insertion Sort adalah metode pengurutan dengan cara memasukkan setiap elemen ke posisi yang benar, seperti menyusun kartu di tangan.",
      keyPoints: [
        "Sederhana dan mudah dipahami",
        "Efisien untuk data kecil",
        "Seperti menyortir kartu"
      ],
      steps: [
        "Ambil elemen ke-2, bandingkan dengan elemen sebelumnya",
        "Jika lebih kecil, tukar posisi",
        "Lanjutkan hingga semua elemen berada di posisi benar"
      ],
      example: "Array {5, 2, 4, 6}: \n• Bandingkan 2 dengan 5 → tukar → {2, 5, 4, 6}\n• Bandingkan 4 dengan 5 → tukar → {2, 4, 5, 6}\n• 6 sudah lebih besar dari 5 → selesai!"
    }
  },
  {
    id: "simulation",
    title: "Simulasi Sorting",
    titleEn: "Sorting Simulation",
    icon: "🎮",
    level: 5,
    xpReward: 120,
    content: {
      description: "Mari praktikkan Insertion Sort dengan simulasi interaktif! Kamu bisa menggunakan berbagai alat untuk berlatih.",
      keyPoints: [
        "Kartu angka",
        "Sticky notes",
        "Papan tulis",
        "Animasi digital"
      ],
      steps: [
        "Siapkan angka acak",
        "Bandingkan satu per satu dari kiri",
        "Sisipkan angka ke posisi benar",
        "Ulangi hingga semua angka urut"
      ]
    }
  }
];

export const getTotalXP = () => lessonSections.reduce((sum, s) => sum + s.xpReward, 0);
export const getMaxLevel = () => Math.max(...lessonSections.map(s => s.level));
