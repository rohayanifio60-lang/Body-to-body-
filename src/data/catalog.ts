import type { RegionArticle, ServiceItem } from '../types';

export const HERO_IMAGE = './src/assets/images/hero_jakarta_spa_1798235031969.jpg';

export const SERVICES: ServiceItem[] = [
  {
    id: 'body-massage',
    code: '01',
    name: 'Body massage',
    shortLabel: 'Body Massage',
    tagline: 'Relaksasi seluruh tubuh dengan tekanan terukur',
    summary:
      'Pijatan menyeluruh dari bahu, punggung, hingga kaki untuk membantu meredakan ketegangan otot setelah aktivitas harian di Jakarta.',
    description:
      'Layanan Body massage dilakukan oleh terapis profesional dengan teknik usapan lembut dan penekanan teratur mengikuti alur otot tubuh. Menggunakan minyak aromaterapi pilihan agar suasana istirahat lebih tenang, nyaman, dan membantu memulihkan kesegaran tubuh sepanjang hari maupun malam.',
    benefits: [
      'Membantu mengurangi rasa pegal dan kaku di bahu, punggung, serta pinggang',
      'Mendukung relaksasi pikiran dan kualitas istirahat yang lebih nyenyak',
      'Menggunakan minyak pijat alami beraroma lembut dan handuk bersih',
      'Dapat dijadwalkan kapan saja selama layanan 24 jam di seluruh Jakarta',
    ],
    suitableFor: 'Pekerja kantoran, pelancong bisnis, dan siapa pun yang membutuhkan relaksasi menyeluruh',
    availability: 'Tersedia 24 Jam',
    image: './src/assets/images/service_body_massage_1798235033444.jpg',
    imageAlt: 'Minyak pijat botani, batu hangat, dan handuk gulung bersih untuk layanan Body massage',
  },
  {
    id: 'body-massage-scrub',
    code: '02',
    name: 'Body massage Scrub',
    shortLabel: 'Body Scrub',
    tagline: 'Perpaduan pijat relaksasi dan lulur perawatan kulit',
    summary:
      'Kombinasi pijatan tubuh yang menenangkan dengan eksfoliasi lembut untuk membantu mengangkat sel kulit mati dan menjaga kelembutan kulit.',
    description:
      'Body massage Scrub menyatukan dua tahap perawatan dalam satu kunjungan praktis. Tahap pertama memulihkan kenyamanan otot lewat pijatan penuh, dilanjutkan pengaplikasian lulur botani bertekstur halus yang membantu menyegarkan tampilan kulit serta memberi sensasi bersih menyeluruh.',
    benefits: [
      'Menghaluskan permukaan kulit dan membantu mengangkat kotoran menumpuk',
      'Meredakan rasa lelah otot sekaligus memberikan kesegaran aroma alami',
      'Menggunakan bahan lulur lembut yang nyaman untuk penggunaan rutin',
      'Cocok dinikmati di rumah, apartemen, maupun hotel di area Jakarta',
    ],
    suitableFor: 'Pelanggan yang menginginkan relaksasi otot sekaligus perawatan kesegaran kulit',
    availability: 'Tersedia 24 Jam',
    image: './src/assets/images/service_body_scrub_1798235033394.jpg',
    imageAlt: 'Mangkuk keramik lulur botani dan garam laut alami dengan daun pandan untuk layanan Body massage Scrub',
  },
  {
    id: 'massage-vitality',
    code: '03',
    name: 'massage vitality',
    shortLabel: 'Vitality',
    tagline: 'Terapi pemulihan kebugaran dan energi tubuh',
    summary:
      'Fokus pada titik ketegangan utama tubuh dan aliran sirkulasi agar tubuh kembali terasa ringan, bugar, serta siap beraktivitas.',
    description:
      'Layanan massage vitality dirancang bagi Anda yang merasakan penurunan kebugaran akibat jam kerja panjang, perjalanan jauh, atau kurang istirahat. Terapis memadukan teknik penekanan titik refleksi dan pijatan ritmis untuk menghadirkan sensasi hangat dan segar secara menyeluruh.',
    benefits: [
      'Membantu mengurangi rasa lesu dan berat pada area tungkai serta punggung',
      'Mendukung kelancaran sirkulasi dan kenyamanan sendi tubuh',
      'Menggunakan minyak aromaterapi serai dan jahe yang menenangkan',
      'Dilayani terapis berpengalaman dengan pendekatan sopan dan profesional',
    ],
    suitableFor: 'Profesional dengan jadwal padat yang membutuhkan pemulihan kebugaran menyeluruh',
    availability: 'Tersedia 24 Jam',
    image: './src/assets/images/service_vitality_1798235033341.jpg',
    imageAlt: 'Minyak esensial serai, jahe hangat, dan alat kayu refleksi untuk layanan massage vitality',
  },
  {
    id: 'body-to-body-massage',
    code: '04',
    name: 'Massage body to body',
    shortLabel: 'Body to Body',
    tagline: 'Sesi relaksasi privat dengan kenyamanan penuh',
    summary:
      'Layanan unggulan dengan suasana tenang dan privat oleh terapis terlatih untuk pengalaman istirahat yang hangat, halus, dan menyeluruh.',
    description:
      'Massage body to body menjadi pilihan utama bagi pelanggan yang mengutamakan kenyamanan penuh, privasi terjaga, dan ketenangan suasana. Setiap sesi dilaksanakan secara profesional sesuai preferensi pelanggan di seluruh lima wilayah Jakarta, dengan jadwal fleksibel 24 jam penuh.',
    benefits: [
      'Menghadirkan rasa tenang dan relaksasi mendalam di ruang privat Anda',
      'Privasi pelanggan dijaga dengan standar pelayanan ramah dan profesional',
      'Tersedia penjadwalan fleksibel pagi, siang, sore, malam, hingga dini hari',
      'Konfirmasi ketersediaan terapis cepat langsung melalui WhatsApp resmi',
    ],
    suitableFor: 'Pelanggan yang mengutamakan kenyamanan privat dan fleksibilitas jadwal 24 jam',
    availability: 'Tersedia 24 Jam',
    image: './src/assets/images/service_body_to_body_1798235034420.jpg',
    imageAlt: 'Ruang spa privat tenang dengan ranjang berlinen putih bersih untuk layanan Massage body to body',
  },
];

export const REGION_ARTICLES: RegionArticle[] = [
  {
    id: 'jakarta-pusat',
    regionName: 'Jakarta Pusat',
    shortCode: 'JP',
    title: 'Layanan Massage Jakarta Pusat 24 Jam Terpercaya untuk Aktivitas Padat',
    excerpt:
      'Akses cepat terapis profesional ke area Menteng, Thamrin, Sudirman, Senen, dan Kemayoran untuk relaksasi di hotel maupun apartemen.',
    readTime: '3 menit baca',
    neighborhoods: ['Menteng', 'Thamrin', 'Tanah Abang', 'Kemayoran', 'Cempaka Putih', 'Senen'],
    serviceFocus: 'Body massage & Massage body to body',
    availabilityNote: 'Jangkauan aktif 24 jam',
    paragraphs: [
      'Sebagai pusat pemerintahan, perkantoran, dan perhotelan ibu kota, ritme harian di Jakarta Pusat hampir tidak pernah benar-benar berhenti. Kemacetan sepanjang Jalan Sudirman, Thamrin, hingga kawasan bisnis Tanah Abang kerap membuat otot bahu, leher, dan punggung bawah terasa kaku sebelum hari berakhir.',
      'Layanan Body to Body massage hadir untuk memenuhi kebutuhan istirahat Anda langsung di lokasi yang paling nyaman—baik kamar hotel, apartemen residensial, maupun hunian pribadi di sekitar Menteng, Cikini, Kemayoran, dan Cempaka Putih. Anda tidak perlu lagi keluar menghadapi lalu lintas malam untuk mendapatkan perawatan relaksasi yang tenang.',
      'Seluruh sesi dilakukan oleh terapis profesional berpengalaman dengan perlengkapan higienis dan minyak aromaterapi pilihan. Baik Anda memilih Body massage klasik, Body massage Scrub untuk menyegarkan kulit, massage vitality untuk memulihkan stamina, maupun Massage body to body yang mengutamakan ketenangan privat, pemesanan cukup dilakukan langsung melalui WhatsApp.',
    ],
    highlights: [
      'Melayani hotel bintang, apartemen pusat kota, dan area perumahan Jakarta Pusat',
      'Jadwal fleksibel 24 jam termasuk malam hari dan akhir pekan',
      'Pemesanan praktis tanpa proses rumit langsung terhubung ke admin WhatsApp',
    ],
    closingNote:
      'Untuk memastikan jadwal terapis di wilayah Jakarta Pusat, langsung hubungi kami melalui WhatsApp 081401610376.',
  },
  {
    id: 'jakarta-selatan',
    regionName: 'Jakarta Selatan',
    shortCode: 'JS',
    title: 'Massage Jakarta Selatan 24 Jam dengan Terapis Profesional Pilihan',
    excerpt:
      'Melayani Kemang, SCBD, Pondok Indah, Senopati, Kuningan, hingga Tebet dengan pilihan layanan relaksasi lengkap kapan saja.',
    readTime: '3 menit baca',
    neighborhoods: ['Kemang', 'SCBD', 'Senopati', 'Kuningan', 'Pondok Indah', 'Tebet'],
    serviceFocus: 'Body massage Scrub & Massage body to body',
    availabilityNote: 'Jangkauan aktif 24 jam',
    paragraphs: [
      'Jakarta Selatan dikenal dengan gaya hidup dinamis, kawasan kuliner, pusat bisnis SCBD dan Kuningan, serta deretan apartemen modern di Kemang hingga Pondok Indah. Padatnya pertemuan kerja dan aktivitas sosial sering membuat tubuh membutuhkan ruang tenang untuk memulihkan energi secara menyeluruh.',
      'Dengan layanan massage 24 jam di Jakarta Selatan, Anda dapat menikmati perawatan berkualitas tanpa harus menunggu jam operasional klinik spa. Terapis kami siap dijadwalkan menuju hunian atau tempat menginap Anda di kawasan Senopati, Gandaria, Kebayoran Baru, Tebet, Cilandak, hingga Ragunan.',
      'Keempat layanan unggulan kami—Body massage, Body massage Scrub, massage vitality, dan Massage body to body—dirancang agar mudah disesuaikan dengan kebutuhan kondisi tubuh Anda hari itu. Semua komunikasi dilakukan secara pribadi dan ramah melalui WhatsApp sehingga konfirmasi waktu kedatangan menjadi jauh lebih jelas.',
    ],
    highlights: [
      'Menjangkau koridor bisnis Kuningan–SCBD hingga residensial Kemang & Pondok Indah',
      'Pelayanan sopan, menjaga privasi pelanggan, dan tepat waktu',
      'Pilihan aromaterapi hangat untuk membantu relaksasi setelah jam kerja panjang',
    ],
    closingNote:
      'Hubungi WhatsApp 081401610376 untuk informasi jadwal dan booking terapis wilayah Jakarta Selatan.',
  },
  {
    id: 'jakarta-timur',
    regionName: 'Jakarta Timur',
    shortCode: 'JT',
    title: 'Massage Jakarta Timur 24 Jam Praktis Langsung ke Lokasi Anda',
    excerpt:
      'Solusi relaksasi profesional untuk area Rawamangun, Cakung, Pulo Gadung, Jatinegara, Duren Sawit, dan Cibubur.',
    readTime: '3 menit baca',
    neighborhoods: ['Rawamangun', 'Duren Sawit', 'Jatinegara', 'Cakung', 'Pasar Rebo', 'Cibubur'],
    serviceFocus: 'Body massage & massage vitality',
    availabilityNote: 'Jangkauan aktif 24 jam',
    paragraphs: [
      'Jakarta Timur memiliki cakupan kawasan hunian dan koridor perjalanan yang luas, mulai dari Rawamangun, Pulo Gadung, Duren Sawit, hingga Cibubur dan Pasar Rebo. Waktu tempuh panjang menuju pusat kota maupun kawasan industri di Cakung membuat kelelahan tubuh mudah menumpuk.',
      'Hadirnya layanan Body to Body massage 24 jam di wilayah Jakarta Timur memberi kemudahan bagi Anda yang ingin tetap beristirahat di rumah tanpa harus berkendara jauh. Cukup kirimkan nama wilayah dan layanan pilihan melalui WhatsApp, tim kami akan membantu mencocokkan jadwal terapis terdekat.',
      'Untuk pegal menahun pada punggung dan kaki, massage vitality dan Body massage menjadi pilihan favorit banyak pelanggan Jakarta Timur. Sementara itu, Body massage Scrub dan Massage body to body cocok saat Anda menginginkan sesi istirahat yang lebih menyeluruh dan tenang pada akhir pekan maupun malam hari.',
    ],
    highlights: [
      'Cakupan menyeluruh dari Jakarta Timur bagian dalam hingga koridor Cibubur',
      'Fleksibel untuk booking mendadak maupun terjadwal sebelumnya',
      'Layanan terapis profesional dengan peralatan bersih dan rapi',
    ],
    closingNote:
      'Konsultasikan ketersediaan terapis di wilayah Jakarta Timur lewat WhatsApp 081401610376.',
  },
  {
    id: 'jakarta-utara',
    regionName: 'Jakarta Utara',
    shortCode: 'JU',
    title: 'Massage Jakarta Utara 24 Jam untuk Area Kelapa Gading hingga PIK',
    excerpt:
      'Layanan pijat terpercaya menjangkau Kelapa Gading, Sunter, Pluit, Pantai Indah Kapuk, Ancol, dan Tanjung Priok.',
    readTime: '3 menit baca',
    neighborhoods: ['Kelapa Gading', 'Sunter', 'Pluit', 'PIK', 'Ancol', 'Tanjung Priok'],
    serviceFocus: 'Body massage Scrub & massage vitality',
    availabilityNote: 'Jangkauan aktif 24 jam',
    paragraphs: [
      'Wilayah Jakarta Utara memadukan kawasan residensial premium seperti Kelapa Gading, Pluit, dan Pantai Indah Kapuk dengan aktivitas maritim serta logistik di Tanjung Priok dan Sunter. Udara pesisir yang hangat serta mobilitas harian yang tinggi membuat kebutuhan akan relaksasi tubuh semakin terasa penting.',
      'Layanan massage 24 jam kami menjangkau seluruh area utama Jakarta Utara dengan terapis profesional yang ramah dan mengutamakan kenyamanan pelanggan. Baik setelah penerbangan panjang, perjalanan laut, maupun aktivitas kerja sepanjang pekan, Anda bisa memesan sesi relaksasi langsung ke apartemen, hotel, atau rumah Anda.',
      'Layanan Body massage Scrub menjadi salah satu perawatan yang sering dipilih pelanggan pesisir utara untuk menyegarkan kulit sekaligus mengendurkan otot. Jika Anda mencari pemulihan stamina atau suasana istirahat privat, massage vitality dan Massage body to body tersedia setiap saat melalui pemesanan WhatsApp resmi.',
    ],
    highlights: [
      'Siap melayani kawasan Kelapa Gading, Sunter, Pluit, PIK, dan Ancol',
      'Cocok untuk tamu hotel, penghuni apartemen, maupun keluarga di rumah',
      'Informasi jadwal dan pemesanan langsung ditangani admin WhatsApp 24 jam',
    ],
    closingNote:
      'Pesan terapis profesional untuk wilayah Jakarta Utara melalui WhatsApp 081401610376.',
  },
  {
    id: 'jakarta-barat',
    regionName: 'Jakarta Barat',
    shortCode: 'JB',
    title: 'Massage Jakarta Barat 24 Jam Profesional & Nyaman di Hunian',
    excerpt:
      'Tersedia untuk wilayah Puri Indah, Tomang, Grogol, Kebon Jeruk, Palmerah, hingga Cengkareng kapan saja Anda butuhkan.',
    readTime: '3 menit baca',
    neighborhoods: ['Puri Indah', 'Kebon Jeruk', 'Tomang', 'Grogol', 'Palmerah', 'Cengkareng'],
    serviceFocus: 'Body massage & Massage body to body',
    availabilityNote: 'Jangkauan aktif 24 jam',
    paragraphs: [
      'Jakarta Barat menjadi penghubung strategis antara pusat kota dan akses bandara melalui kawasan Tomang, Grogol, Kebon Jeruk, Puri Indah, hingga Cengkareng. Banyak pekerja, keluarga, serta tamu transit memilih beristirahat di wilayah ini sambil memulihkan energi setelah perjalanan jauh.',
      'Layanan Body to Body massage hadir selama 24 jam untuk memastikan Anda mendapatkan perawatan relaksasi profesional kapan pun dibutuhkan. Tidak perlu bingung mencari tempat spa yang masih buka larut malam karena terapis kami dapat dijadwalkan menuju hotel atau hunian Anda di Jakarta Barat.',
      'Pilih jenis perawatan yang paling sesuai dengan kondisi tubuh—mulai dari Body massage untuk relaksasi dasar, Body massage Scrub untuk kesegaran kulit, massage vitality untuk kebugaran tubuh, hingga Massage body to body untuk pengalaman tenang yang privat. Semua informasi dan pemesanan terhubung langsung melalui WhatsApp resmi.',
    ],
    highlights: [
      'Menjangkau koridor Tomang–Grogol, Kebon Jeruk, Puri Indah, hingga Cengkareng',
      'Sangat membantu bagi pelancong yang baru tiba atau hendak bepergian via bandara',
      'Booking cepat dan langsung berkomunikasi dengan admin terpercaya',
    ],
    closingNote:
      'Untuk pemesanan layanan di Jakarta Barat, silakan hubungi WhatsApp 081401610376.',
  },
];

export const PREFERRED_TIME_OPTIONS = [
  'Secepatnya (Tersedia 24 Jam)',
  'Pagi (06.00 – 11.00)',
  'Siang (11.00 – 15.00)',
  'Sore (15.00 – 18.00)',
  'Malam (18.00 – 23.00)',
  'Dini Hari (23.00 – 06.00)',
];
