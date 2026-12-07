import { Question } from '../types/exam';

export const PDF_CLASS_X_QUESTIONS: Question[] = [
  {
    id: 'x-1',
    sourceClass: 'X',
    sourceNumber: 1,
    topicId: 'konsep-dasar',
    topicName: 'Konsep Dasar Ilmu Ekonomi & Kelangkaan',
    type: 'pg',
    contextTitle: 'Kasus Desa Makmur (Soal Nomor 1–2)',
    contextBody:
      'Desa Makmur, yang dikenal subur, memiliki dana desa terbatas sebesar Rp 500 juta tahun ini. Ada tiga proyek pembangunan mendesak yang diajukan oleh warga:\n1. Pembangunan Jalan Baru yang sangat dibutuhkan untuk mengangkut hasil pertanian biaya Rp 300 juta\n2. Perluasan Irigasi untuk meningkatkan hasil panen biaya Rp 250 juta\n3. Pembangunan Balai Desa yang modern untuk kegiatan sosial biaya Rp 200 juta\nKepala desa dan perangkat harus memilih kombinasi proyek yang total biayanya tidak melebihi Rp 500 juta. Mereka memutuskan untuk memprioritaskan Jalan Baru dan Perluasan Irigasi.',
    prompt:
      'Jika Kepala Desa Makmur memutuskan untuk membangun Jalan Baru sebesar Rp 300 juta dan Balai Desa sebesar Rp 200 Juta, manakah yang menjadi Biaya Peluangnya … .',
    options: [
      { id: 'A', text: 'Biaya pembangunan Balai Desa' },
      { id: 'B', text: 'Total dana yang dihabiskan Rp 500 juta' },
      { id: 'C', text: 'Peluang membangun Jalan Baru' },
      { id: 'D', text: 'Peluang meningkatkan hasil panen melalui Perluasan Irigasi' },
      { id: 'E', text: 'Semua salah' },
    ],
    correctAnswers: ['D'],
    rubricWeight: 3,
    explanation:
      'Biaya peluang (opportunity cost) adalah nilai manfaat terbaik yang dikorbankan akibat memilih alternatif lain. Karena anggaran Rp 500 juta dipakai untuk Jalan Baru + Balai Desa, manfaat dari Perluasan Irigasi untuk meningkatkan hasil panen menjadi peluang yang dikorbankan.',
  },
  {
    id: 'x-2',
    sourceClass: 'X',
    sourceNumber: 2,
    topicId: 'konsep-dasar',
    topicName: 'Konsep Dasar Ilmu Ekonomi & Kelangkaan',
    type: 'pg',
    contextTitle: 'Kasus Desa Makmur (Soal Nomor 1–2)',
    contextBody:
      'Desa Makmur memiliki dana desa terbatas sebesar Rp 500 juta tahun ini untuk membiayai tiga usulan proyek warga: Jalan Baru (Rp 300 juta), Perluasan Irigasi (Rp 250 juta), dan Balai Desa (Rp 200 juta).',
    prompt:
      'Dalam kasus Desa Makmur, faktor yang berperan sebagai alat pemuas kebutuhan yang terbatas adalah … .',
    options: [
      { id: 'A', text: 'Hasil pertanian desa' },
      { id: 'B', text: 'Kebutuhan warga desa' },
      { id: 'C', text: 'Dana desa (Rp 500 juta)' },
      { id: 'D', text: 'Tenaga kerja yang tersedia' },
      { id: 'E', text: 'Pembangunan jalan raya' },
    ],
    correctAnswers: ['C'],
    rubricWeight: 3,
    explanation:
      'Kebutuhan proyek warga melampaui dana yang tersedia (Rp 300 jt + 250 jt + 200 jt = Rp 750 jt), sehingga dana desa sebesar Rp 500 juta merupakan sumber daya/alat pemuas kebutuhan yang terbatas.',
  },
  {
    id: 'x-3',
    sourceClass: 'X',
    sourceNumber: 3,
    topicId: 'masalah-sistem',
    topicName: 'Masalah & Sistem Ekonomi',
    type: 'pg',
    prompt:
      'Masalah pokok ekonomi klasik mencakup apa yang harus diproduksi, bagaimana cara memproduksi dan untuk siapa barang tersebut diproduksi. Dalam konteks perubahan iklim, perusahaan manufaktur harus mempertimbangkan dampak lingkungannya saat menentukan cara produksi. Jika sebuah perusahaan memutuskan untuk beralih menggunakan energi terbarukan yang lebih mahal, tetapi ramah lingkungan dalam proses produksinya, dampak apa yang kemungkinan besar akan terjadi pada jangka panjang terhadap perusahaan dan konsumen … .',
    options: [
      { id: 'A', text: 'Peningkatan kesadaran konsumen terhadap produk ramah lingkungan dan loyalitas merek' },
      { id: 'B', text: 'Pengurangan jumlah tenaga kerja karena otomatisasi proses produksi' },
      { id: 'C', text: 'Peningkatan harga produk dan berkurangnya daya beli konsumen' },
      { id: 'D', text: 'Penurunan biaya produksi dan peningkatan laba perusahaan' },
      { id: 'E', text: 'Penurunan kualitas produk karena bahan baku alternatif' },
    ],
    correctAnswers: ['A'],
    rubricWeight: 3,
    explanation:
      'Dalam jangka panjang, transisi ke produksi ramah lingkungan membangun citra positif perusahaan, meningkatkan kesadaran hijau konsumen, dan memperkuat loyalitas merek.',
  },
  {
    id: 'x-4',
    sourceClass: 'X',
    sourceNumber: 4,
    topicId: 'masalah-sistem',
    topicName: 'Masalah & Sistem Ekonomi',
    type: 'pg',
    prompt:
      "A diagram used to illustrate the relationships between economic actors, while also explaining the roles of economic actors in a country's economy, is called a … .",
    options: [
      { id: 'A', text: 'Indifference curve' },
      { id: 'B', text: 'Cash flow diagram' },
      { id: 'C', text: 'Circular flow diagram' },
      { id: 'D', text: 'Supply and demand curve' },
      { id: 'E', text: 'Supply and demand equlibrium' },
    ],
    correctAnswers: ['C'],
    rubricWeight: 3,
    explanation:
      'Circular flow diagram (diagram interaksi pelaku ekonomi) menggambarkan arus barang/jasa, faktor produksi, dan uang antar rumah tangga, perusahaan, pemerintah, dan masyarakat luar negeri.',
  },
  {
    id: 'x-5',
    sourceClass: 'X',
    sourceNumber: 5,
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'pg',
    prompt:
      'At a price of Rp 20, the quantity of goods offered is 50 units, and when the price of goods is Rp 40, the quantity of goods offered is 90 units. The supply function is … .',
    visual: {
      type: 'supply-curve-x5',
      title: 'Visualisasi Titik Penawaran (P₁=20, Q₁=50) dan (P₂=40, Q₂=90)',
    },
    options: [
      { id: 'A', text: 'P = -Q + 5' },
      { id: 'B', text: 'P = -0.5 Q - 5' },
      { id: 'C', text: 'P = -0.5 Q + 5' },
      { id: 'D', text: 'P = 0.5 Q - 5' },
      { id: 'E', text: 'P = 0.5 Q + 5' },
    ],
    correctAnswers: ['D'],
    rubricWeight: 3,
    explanation:
      'Rumus fungsi linear: (P - P₁)/(P₂ - P₁) = (Q - Q₁)/(Q₂ - Q₁) → (P - 20)/(40 - 20) = (Q - 50)/(90 - 50) → (P - 20)/20 = (Q - 50)/40 → P - 20 = 0,5Q - 25 → P = 0,5Q - 5.',
  },
  {
    id: 'x-6',
    sourceClass: 'X',
    sourceNumber: 6,
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'pg',
    prompt:
      'If the demand function for a good is P = -1/2 Q + 15 and the supply function is P = 1/2 Q - 5, then determine the quantity and price at market equilibrium:\n1. the quantity of goods at market equilibrium is 20\n2. the quantity of goods at market equilibrium is 10\n3. the price of goods at market equilibrium is 5\n4. the price of goods at market equilibrium is 20\nWhich the correct statement below is … .',
    visual: {
      type: 'equilibrium-x6',
      title: 'Kurva Permintaan (Pd) & Penawaran (Ps) pada Keseimbangan Pasar',
    },
    options: [
      { id: 'A', text: '(1) and (3)' },
      { id: 'B', text: '(1) and (4)' },
      { id: 'C', text: '(2) and (3)' },
      { id: 'D', text: '(2) and (4)' },
      { id: 'E', text: '(3) and (1)' },
    ],
    correctAnswers: ['A'],
    rubricWeight: 3,
    explanation:
      'Keseimbangan Pd = Ps → -0,5Q + 15 = 0,5Q - 5 → Q = 20 (pernyataan 1 benar). Substitusi ke P = 0,5(20) - 5 = 5 (pernyataan 3 benar). Sesuai rubrik, jawaban adalah A.',
  },
  {
    id: 'x-7',
    sourceClass: 'X',
    sourceNumber: 7,
    topicId: 'konsep-dasar',
    topicName: 'Konsep Dasar Ilmu Ekonomi & Kelangkaan',
    type: 'pg',
    prompt:
      'Sejarah perkembangan pemikiran ekonomi mengalami pergeseran paradigma dari mazhab Klasik menuju mazhab Neo-Klasik pada akhir abad ke-19. Mazhab Klasik yang dipelopori oleh tokoh-tokoh awal berfokus pada teori nilai tenaga kerja dan penawaran barang. Sementara itu, mazhab Neo-Klasik lahir melalui revolusi marjinal yang menekankan analisis kepuasan marjinal dan keseimbangan pasar mikro. Tiga tokoh utama yang secara independen mempelopori pendekatan marjinal dalam mazhab Neo-Klasik ini berasal dari Inggris, Austria, dan Prancis. Perkembangan sejarah pemikiran ekonomi dikelompokkan berdasarkan mazhab atau aliran antara lain mazhab klasik dan neo klasik. Tokoh utama pelopor mazhab Neo-Klasik adalah … .',
    options: [
      { id: 'A', text: 'Frederich List' },
      { id: 'B', text: 'David Ricardo' },
      { id: 'C', text: 'William Staley Jevons' },
      { id: 'D', text: 'Karl Manger' },
      { id: 'E', text: 'Leon Wairas' },
    ],
    correctAnswers: ['C'],
    rubricWeight: 3,
    explanation:
      'Sesuai rubrik penilaian PSAS Kelas X, tokoh pelopor revolusi marjinal mazhab Neo-Klasik yang dipilih sebagai kunci adalah William Stanley Jevons (tertulis William Staley Jevons pada naskah).',
  },
  {
    id: 'x-8',
    sourceClass: 'X',
    sourceNumber: 8,
    topicId: 'masalah-sistem',
    topicName: 'Masalah & Sistem Ekonomi',
    type: 'pg',
    prompt:
      'Pandangan ekonomi klasik menekankan bahwa kelangsungan hidup suatu masyarakat sangat bergantung pada pemenuhan kebutuhan dasar melalui tiga pilar kegiatan ekonomi utama. Pemikir klasik berargumen bahwa fokus utama perekonomian adalah memastikan barang dan jasa diciptakan, disalurkan hingga sampai ke tangan pemakai, dan akhirnya dimanfaatkan untuk memenuhi kebutuhan hidup sehari-hari.\nThe main issue in classical economics focuses on the most fundamental economic activities that must be carried out by society in order to survive, namely … .',
    options: [
      { id: 'A', text: 'What' },
      { id: 'B', text: 'Productions' },
      { id: 'C', text: 'For Whom' },
      { id: 'D', text: 'Consumption' },
      { id: 'E', text: 'Distribution' },
    ],
    correctAnswers: ['B'],
    rubricWeight: 3,
    explanation:
      'Kegiatan ekonomi klasik terdiri atas Produksi, Distribusi, dan Konsumsi. Sesuai rubrik PSAS Kelas X, kunci jawaban nomor 8 adalah B (Productions), yaitu penciptaan barang/jasa sebagai titik awal pemenuhan kebutuhan.',
  },
  {
    id: 'x-9',
    sourceClass: 'X',
    sourceNumber: 9,
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'pg',
    prompt:
      'Di sebuah pusat perbelanjaan, volume penjualan barang konsumsi mengalami perubahan setiap periodenya. Manajer pemasaran mencatat bahwa jumlah barang yang ingin dibeli oleh konsumen tidak hanya dipengaruhi oleh tingkat harga barang itu sendiri. Besarnya pendapatan bulanan masyarakat dan perubahan tren atau minat konsumen sangat menentukan daya beli. Selain itu, naik turunnya harga barang substitusi maupun komplementer turut mempengaruhi keputusan konsumen dalam membeli produk tersebut. Permintaan adalah sejumlah barang dan atau jasa yang dibutuhkan atau diinginkan pada tingkat harga tertentu dan pada waktu tertentu. Permintaan dipengaruhi oleh … .',
    options: [
      { id: 'A', text: 'Pendapatan' },
      { id: 'B', text: 'Teknologi' },
      { id: 'C', text: 'Biaya produksi' },
      { id: 'D', text: 'Harga barang itu sendiri' },
      { id: 'E', text: 'Ekspektasi produsen' },
    ],
    correctAnswers: ['A'],
    rubricWeight: 3,
    explanation:
      'Sesuai narasi soal dan rubrik penilaian resmi PSAS Kelas X, faktor penentu permintaan (selain harga barang) yang disorot utama sebagai penentu daya beli konsumen adalah Pendapatan (A).',
  },
  {
    id: 'x-10',
    sourceClass: 'X',
    sourceNumber: 10,
    topicId: 'konsep-dasar',
    topicName: 'Konsep Dasar Ilmu Ekonomi & Kelangkaan',
    type: 'pgk',
    prompt:
      'Sebuah usaha kecil memiliki modal terbatas untuk memproduksi beberapa jenis makanan ringan. Pemilik usaha harus menentukan cara penggunaan bahan baku dan tenaga kerja agar memperoleh keuntungan yang optimal. Apa keputusan yang mencerminkan penerapan prinsip ekonomi dalam kegiatan produksi … .',
    options: [
      { id: 'A', text: 'Memilih bahan baku berkualitas dengan harga terjangkau agar biaya produksi tetap efisien.' },
      { id: 'B', text: 'Meningkatkan jumlah produksi secara bertahap agar usaha dapat berkembang lebih cepat.' },
      { id: 'C', text: 'Mengatur penggunaan tenaga kerja secara efektif agar proses produksi berjalan lebih optimal.' },
      { id: 'D', text: 'Menambah variasi produk baru untuk menarik konsumen tanpa melakukan analisis biaya produksi.' },
      { id: 'E', text: 'Menentukan jumlah produksi yang sesuai dengan permintaan pasar agar barang tidak terbuang.' },
    ],
    correctAnswers: ['A', 'C', 'E'],
    rubricWeight: 3,
    explanation:
      'Prinsip ekonomi produsen menekankan efisiensi biaya bahan baku (A), efektivitas penggunaan tenaga kerja (C), dan penyesuaian output dengan permintaan agar tidak mubazir (E).',
  },
  {
    id: 'x-11',
    sourceClass: 'X',
    sourceNumber: 11,
    topicId: 'konsep-dasar',
    topicName: 'Konsep Dasar Ilmu Ekonomi & Kelangkaan',
    type: 'pgk',
    prompt:
      'Jagung sebagai bahan baku pakan ternak mengalami kelangkaan sehingga mempengaruhi produksi pakan ternak. Kelangkaan jagung juga berpengaruh pada harga pokok produksi hingga harga jual kepada konsumen. Berdasarkan ilustrasi tersebut, apa akibat kelangkaan … .',
    options: [
      { id: 'A', text: 'Harga jual ayam di pasar cenderung meningkat akibat naiknya biaya produksi.' },
      { id: 'B', text: 'Seluruh peternak ayam memperoleh keuntungan besar akibat kelangkaan jagung.' },
      { id: 'C', text: 'Biaya produksi peternak ayam menurun karena pasokan pakan menjadi lebih banyak.' },
      { id: 'D', text: 'Jumlah produksi ayam dari peternak berpotensi menurun karena biaya pakan meningkat.' },
      { id: 'E', text: 'Biaya produksi peternak ayam meningkat karena harga pakan ternak menjadi lebih mahal.' },
    ],
    correctAnswers: ['A', 'D', 'E'],
    rubricWeight: 3,
    explanation:
      'Kelangkaan bahan baku menaikkan harga pakan (biaya produksi naik: E), sehingga pasokan/produksi ayam berpotensi turun (D) dan harga jual ayam ikut terdorong naik (A).',
  },
  {
    id: 'x-12',
    sourceClass: 'X',
    sourceNumber: 12,
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'pgk',
    prompt:
      'Di kompleks Perumahan Taman Anggrek hanya terdapat satu toko bangunan yang menyediakan kebutuhan warga sekitar. Pemilik toko menetapkan harga barang sesuai keinginannya tanpa memperhatikan kualitas barang dan pelayanan. Apa dampak negatif kondisi tersebut bagi konsumen … .',
    options: [
      { id: 'A', text: 'Konsumen memperoleh banyak pilihan produk karena persaingan usaha makin tinggi.' },
      { id: 'B', text: 'Konsumen dapat dengan mudah membandingkan harga barang dengan toko lain di sekitar.' },
      { id: 'C', text: 'Konsumen tidak memiliki kebebasan memilih toko lain yang menawarkan harga lebih murah.' },
      { id: 'D', text: 'Konsumen harus membeli barang dengan harga lebih tinggi karena tidak memiliki pilihan lain.' },
      { id: 'E', text: 'Konsumen berpotensi memperoleh barang berkualitas rendah dan pelayanan kurang baik.' },
    ],
    correctAnswers: ['C', 'D', 'E'],
    rubricWeight: 3,
    explanation:
      'Kondisi pasar monopoli lokal tanpa pesaing membuat konsumen kehilangan kebebasan memilih (C), harus membayar harga lebih mahal (D), dan rentan mendapat kualitas/layanan rendah (E).',
  },
  {
    id: 'x-13',
    sourceClass: 'X',
    sourceNumber: 13,
    topicId: 'literasi-keuangan',
    topicName: 'Literasi Keuangan, OJK & Pasar Modal',
    type: 'pgk',
    prompt:
      'Sekelompok murid merancang program literasi keuangan sederhana di sekolah. Program tersebut bertujuan membantu murid memahami cara mengelola uang saku secara lebih bijak. Apa program yang paling tepat untuk mendukung peningkatan literasi keuangan murid … .',
    options: [
      { id: 'A', text: 'Menyusun panduan sederhana tentang cara membuat anggaran keuangan bagi murid sekolah.' },
      { id: 'B', text: 'Mengadakan kegiatan bazar sekolah untuk memperkenalkan berbagai produk konsumsi murid.' },
      { id: 'C', text: 'Mengadakan kegiatan simulasi pengelolaan uang saku agar murid belajar mengambil keputusan.' },
      { id: 'D', text: 'Memuat kampanye pentingnya menabung sejak dini melalui media poster dan presentasi kelas.' },
      { id: 'E', text: 'Mengajak murid mengenal berbagai jenis produk keuangan yang ditawarkan lembaga keuangan.' },
    ],
    correctAnswers: ['A', 'C', 'D'],
    rubricWeight: 3,
    explanation:
      'Program yang fokus langsung pada pengelolaan uang saku pelajar meliputi penyusunan panduan anggaran (A), simulasi pengelolaan uang saku (C), serta kampanye menabung sejak dini (D).',
  },
  {
    id: 'x-14',
    sourceClass: 'X',
    sourceNumber: 14,
    topicId: 'literasi-keuangan',
    topicName: 'Literasi Keuangan, OJK & Pasar Modal',
    type: 'pgk',
    prompt:
      'Negara berkomitmen untuk meningkatkan literasi keuangan di kalangan pelajar dengan menerapkan strategi yang efektif. Kondisi ini dilakukan untuk menanamkan pemahaman tentang pengelolaan keuangan sejak usia dini. Berdasarkan ilustrasi tersebut, apa langkah yang tepat untuk menanamkan pemahaman literasi keuangan pada pelajar … .',
    options: [
      { id: 'A', text: 'Menerapkan kurikulum sekolah yang memuat materi pengelolaan keuangan dalam kegiatan pembelajaran.' },
      { id: 'B', text: 'Menyediakan kegiatan praktik menabung di sekolah melalui kerja sama dengan lembaga keuangan.' },
      { id: 'C', text: 'Memperbanyak kegiatan promosi produk keuangan agar murid mengenal berbagai layanan perbankan.' },
      { id: 'D', text: 'Menyelenggarakan program edukasi pengelolaan uang saku bagi murid melalui kegiatan sekolah.' },
      { id: 'E', text: 'Memberikan bantuan dana pendidikan kepada murid agar kebutuhan belajar dapat terpenuhi.' },
    ],
    correctAnswers: ['A', 'B', 'D'],
    rubricWeight: 3,
    explanation:
      'Strategi edukasi terstruktur bagi pelajar mencakup integrasi materi ke kurikulum (A), praktik menabung di sekolah bersama lembaga keuangan (B), dan edukasi pengelolaan uang saku (D).',
  },
  {
    id: 'x-15',
    sourceClass: 'X',
    sourceNumber: 15,
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'pgk',
    prompt:
      'Impor baju bekas ke Indonesia mengalami peningkatan signifikan dalam beberapa tahun terakhir. Pada 2021 jumlah impor baju bekas hanya sekitar 7 ton, kemudian meningkat menjadi 12 ton pada 2022 dan 2023. Akan tetapi, pada 2024 terjadi lonjakan hingga mencapai 3.600 ton. Sementara itu, hingga Agustus 2025 jumlah impor baju bekas yang masuk ke Indonesia mencapai sekitar 1.800 ton.\nApa dampak peningkatan impor tersebut dari segi penawaran dan permintaan dalam negeri … .',
    visual: {
      type: 'import-bar-x15',
      title: 'Grafik Lonjakan Impor Baju Bekas (Ton) 2021–2025',
    },
    options: [
      { id: 'A', text: 'Menurunnya kualitas produk dalam negeri' },
      { id: 'B', text: 'Menurunnya penawaran produk dalam negeri' },
      { id: 'C', text: 'Menurunnya permintaan konsumen dalam negeri' },
      { id: 'D', text: 'Menurunnya harga pakaian di pasar dalam negeri' },
      { id: 'E', text: 'Menurunnya jumlah pengangguran dan lapangan kerja' },
    ],
    correctAnswers: ['B', 'C', 'D'],
    rubricWeight: 3,
    explanation:
      'Banjirnya barang impor murah menekan harga pakaian di pasar domestik (D), mengurangi permintaan produk lokal (C), dan membuat produsen lokal mengurangi penawarannya (B).',
  },
  {
    id: 'x-16',
    sourceClass: 'X',
    sourceNumber: 16,
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'pgk',
    prompt:
      'Penjualan sepeda motor domestik negara A pada Desember 2025 mencapai 534.379 unit. Perolehan ini naik 12,39% secara bulanan dibandingkan November 2025 dan naik 1,8% dibandingkan Desember 2024. Secara lebih terperinci, sepeda motor automotik masih mendominasi penjualan pada Desember 2025 dengan komposisi 89,64%. Sementara itu, underbone atau sepeda motor bebek berkontribusi sebesar 5,16%. Berdasarkan wacana tersebut, manakah kesimpulan yang tepat … .',
    options: [
      { id: 'A', text: 'Pendapatan masyarakat meningkat pada Desember 2025' },
      { id: 'B', text: 'Promosi sepeda motor automatik sangat gencar di media sosial' },
      { id: 'C', text: 'Masyarakat lebih memilih membeli sepeda motor dengan harga termurah' },
      { id: 'D', text: 'Sepeda motor automatik lebih diminati oleh masyarakat dibandingkan jenis lainnya' },
      { id: 'E', text: 'Penjualan sepeda motor pada Desember 2025 meningkat dibandingkan bulan sebelumnya' },
    ],
    correctAnswers: ['D', 'E'],
    rubricWeight: 3,
    explanation:
      'Data secara eksplisit menunjukkan dominasi komposisi 89,64% untuk motor automatik (D) dan kenaikan 12,39% dibanding bulan November 2025 (E).',
  },
  {
    id: 'x-17',
    sourceClass: 'X',
    sourceNumber: 17,
    topicId: 'literasi-keuangan',
    topicName: 'Literasi Keuangan, OJK & Pasar Modal',
    type: 'pgk',
    prompt:
      'Perhatikan ilustrasi berikut!\nMaya ingin berinvestasi di pasar modal. Dia memiliki dua pilihan investasi utama, yaitu saham dan obligasi. Maya tidak ingin mengambil risiko yang terlalu tinggi. Pilihan investasi Maya sebagai berikut:\n1) Investasi dalam saham perusahaan teknologi terkemuka yang telah tumbuh pesat dalam beberapa tahun terakhir. Akan tetapi, berisiko karena fluktuasi pasar yang tinggi.\n2) Investasi dalam obligasi pemerintah dengan tingkat bunga tetap yang relatif rendah. Akan tetapi potensi pertumbuhannya tidak sebesar saham.\nPertimbangan yang paling relevan bagi Maya untuk memilih investasi yang sesuai dengan profilnya adalah … .',
    options: [
      { id: 'A', text: 'Tingkat risiko yang siap ditanggung sesuai profil investasinya' },
      { id: 'B', text: 'Saran teman atau influencer mengenai investasi yang sedang naik' },
      { id: 'C', text: 'Tren saham perusahaan populer yang banyak dibicarakan di media' },
      { id: 'D', text: 'Potensi imbal hasil atau keuntungan dari masing-masing jenis investasi' },
      { id: 'E', text: 'Jangka waktu investasi yang sesuai dengan kebutuhan keuangan' },
    ],
    correctAnswers: ['A', 'D', 'E'],
    rubricWeight: 3,
    explanation:
      'Keputusan investasi yang rasional mempertimbangkan profil risiko (A), potensi imbal hasil (D), dan horizon/jangka waktu kebutuhan keuangan (E), bukan ikut-ikutan tren.',
  },
  {
    id: 'x-18',
    sourceClass: 'X',
    sourceNumber: 18,
    topicId: 'konsep-dasar',
    topicName: 'Konsep Dasar Ilmu Ekonomi & Kelangkaan',
    type: 'bs',
    contextTitle: 'Kebutuhan Manusia (Soal Nomor 18–21)',
    contextBody:
      'Kebutuhan manusia terus berkembang sehingga menjadi tidak terbatas, karena manusia memiliki sifat tidak puas atas pemenuhan kebutuhan hidupnya. Perkembangan kebutuhan dipengaruhi usia, pendidikan, kemajuan ilmu pengetahuan dan teknologi, tingkat pendapatan, jumlah penduduk, kondisi geografis, lingkungan sosial budaya, dan promosi (iklan). Sementara itu sumber daya terbatas sehingga timbul kelangkaan.',
    prompt:
      'Kebutuhan manusia tidak terbatas karena manusia memiliki sifat tidak pernah puas atas pemenuhan kebutuhan hidupnya.',
    correctAnswers: ['Benar'],
    rubricWeight: 3,
    explanation: 'Sesuai teks dan konsep dasar ekonomi, sifat manusia yang terus menginginkan lebih membuat kebutuhan tidak terbatas (Benar).',
  },
  {
    id: 'x-19',
    sourceClass: 'X',
    sourceNumber: 19,
    topicId: 'konsep-dasar',
    topicName: 'Konsep Dasar Ilmu Ekonomi & Kelangkaan',
    type: 'bs',
    contextTitle: 'Kebutuhan Manusia (Soal Nomor 18–21)',
    contextBody:
      'Perkembangan kebutuhan dipengaruhi usia, pendidikan, kemajuan ilmu pengetahuan dan teknologi, tingkat pendapatan, jumlah penduduk, kondisi geografis, lingkungan sosial budaya, dan promosi (iklan).',
    prompt:
      'Usia tidak memengaruhi kebutuhan sehingga anak-anak dan lansia pasti memerlukan jenis makanan yang sama.',
    correctAnswers: ['Salah'],
    rubricWeight: 3,
    explanation: 'Usia sangat memengaruhi kebutuhan barang dan jasa, termasuk kebutuhan nutrisi anak-anak dan lansia yang berbeda (Salah).',
  },
  {
    id: 'x-20',
    sourceClass: 'X',
    sourceNumber: 20,
    topicId: 'konsep-dasar',
    topicName: 'Konsep Dasar Ilmu Ekonomi & Kelangkaan',
    type: 'bs',
    contextTitle: 'Kebutuhan Manusia (Soal Nomor 18–21)',
    contextBody:
      'Perkembangan kebutuhan dipengaruhi usia, pendidikan, kemajuan ilmu pengetahuan dan teknologi, tingkat pendapatan, jumlah penduduk, kondisi geografis, lingkungan sosial budaya, dan promosi (iklan).',
    prompt:
      'Orang yang lebih terdidik berpeluang memiliki pengetahuan yang lebih baik tentang barang dan jasa sehingga lebih baik dalam membuat keputusan konsumsi.',
    correctAnswers: ['Benar'],
    rubricWeight: 3,
    explanation: 'Tingkat pendidikan memengaruhi wawasan dan literasi konsumen dalam mengevaluasi kualitas dan manfaat barang/jasa (Benar).',
  },
  {
    id: 'x-21',
    sourceClass: 'X',
    sourceNumber: 21,
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'bs',
    contextTitle: 'Kebutuhan Manusia (Soal Nomor 18–21)',
    contextBody:
      'Perkembangan kebutuhan dipengaruhi jumlah penduduk, kondisi geografis, serta keterbatasan sumber daya yang menimbulkan kelangkaan.',
    prompt:
      'Di daerah yang padat penduduk, persaingan memperoleh sumber daya dan barang menurun sehingga harga cenderung turun.',
    correctAnswers: ['Salah'],
    rubricWeight: 3,
    explanation: 'Pada daerah padat penduduk, permintaan meningkat sehingga persaingan memperoleh sumber daya makin tinggi dan harga cenderung naik (Salah).',
  },
  {
    id: 'x-22',
    sourceClass: 'X',
    sourceNumber: 22,
    topicId: 'masalah-sistem',
    topicName: 'Masalah & Sistem Ekonomi',
    type: 'bs',
    contextTitle: 'Tindakan Ekonomi dan Kebutuhan Primer (Soal Nomor 22–23)',
    contextBody:
      'Tindakan ekonomi adalah segala tindakan atau keputusan yang diambil individu, rumah tangga, perusahaan, atau pemerintah dalam upaya memenuhi kebutuhan atau keinginan melalui alokasi sumber daya yang terbatas. Kebutuhan primer adalah kebutuhan yang harus dipenuhi agar hidup layak; menurut ILO, kebutuhan primer adalah kebutuhan fisik minimal setiap masyarakat, baik masyarakat kaya maupun miskin. Kondisi geografis seperti iklim memengaruhi jenis kebutuhan, misalnya masyarakat di daerah panas membangun rumah dengan ventilasi banyak dan jendela besar.',
    prompt:
      'Masyarakat di daerah panas membangun rumah dengan ventilasi banyak dan jendela besar; hal ini contoh pengaruh kondisi geografis terhadap kebutuhan.',
    correctAnswers: ['Benar'],
    rubricWeight: 3,
    explanation: 'Kondisi iklim dan geografis menentukan jenis barang yang dibutuhkan masyarakat, seperti desain rumah berventilasi di daerah panas (Benar).',
  },
  {
    id: 'x-23',
    sourceClass: 'X',
    sourceNumber: 23,
    topicId: 'masalah-sistem',
    topicName: 'Masalah & Sistem Ekonomi',
    type: 'bs',
    contextTitle: 'Tindakan Ekonomi dan Kebutuhan Primer (Soal Nomor 22–23)',
    contextBody:
      'Tindakan ekonomi adalah segala tindakan atau keputusan yang diambil individu, rumah tangga, perusahaan, atau pemerintah dalam upaya memenuhi kebutuhan atau keinginan melalui alokasi sumber daya yang terbatas.',
    prompt:
      'Economic activities are carried out only by companies, not by individuals or households.',
    correctAnswers: ['Salah'],
    rubricWeight: 3,
    explanation: 'Kegiatan ekonomi dilakukan oleh seluruh pelaku ekonomi: individu, rumah tangga konsumen, perusahaan, pemerintah, dan masyarakat luar negeri (Salah).',
  },
  {
    id: 'x-24',
    sourceClass: 'X',
    sourceNumber: 24,
    topicId: 'literasi-keuangan',
    topicName: 'Literasi Keuangan, OJK & Pasar Modal',
    type: 'bs',
    contextTitle: 'Inflasi dan Stabilitas Mata Uang (Soal Nomor 24–25)',
    contextBody:
      'Inflasi muncul ketika terjadi kelebihan permintaan agregat di pasar makro. Nilai mata uang dalam negeri yang menguat terhadap mata uang asing menandakan perekonomian yang stabil. Data IMF: inflasi Venezuela sebesar 682% dan inflasi Sudan sebesar 54,6%.',
    prompt:
      'Inflation is characterized by a general and sustained rise in the prices of goods.',
    correctAnswers: ['Benar'],
    rubricWeight: 3,
    explanation: 'Inflasi didefinisikan sebagai kenaikan harga barang dan jasa secara umum dan berlangsung terus-menerus (Benar).',
  },
  {
    id: 'x-25',
    sourceClass: 'X',
    sourceNumber: 25,
    topicId: 'literasi-keuangan',
    topicName: 'Literasi Keuangan, OJK & Pasar Modal',
    type: 'bs',
    contextTitle: 'Inflasi dan Stabilitas Mata Uang (Soal Nomor 24–25)',
    contextBody:
      'Nilai mata uang dalam negeri yang menguat terhadap mata uang asing menandakan perekonomian yang stabil.',
    prompt:
      'Menguatnya nilai mata uang dalam negeri terhadap mata uang asing menandakan keadaan ekonomi yang tidak stabil.',
    correctAnswers: ['Salah'],
    rubricWeight: 3,
    explanation: 'Sesuai teks, menguatnya nilai mata uang domestik terhadap mata uang asing menandakan perekonomian yang stabil (Salah).',
  },
  {
    id: 'x-26',
    sourceClass: 'X',
    sourceNumber: 26,
    topicId: 'konsep-dasar',
    topicName: 'Konsep Dasar Ilmu Ekonomi & Kelangkaan',
    type: 'isian',
    contextTitle: 'Isian Singkat — Kasus Usaha Rani (Soal Nomor 26–27)',
    contextBody:
      'Rani membuka usaha katering karena dorongan dari dalam dirinya untuk mencapai kepuasan. Setiap bulan ia lebih dahulu memenuhi kebutuhan yang harus dipenuhi agar hidupnya layak, seperti pangan, lalu menyusun daftar belanja berdasarkan tingkat kepentingannya. Ia juga menyusun anggaran belanja keluarga dengan memanfaatkan teori ekonomi dalam kehidupan sehari-hari. (Aturan: isi satu kata/angka dengan huruf kecil).',
    prompt:
      'Dalam kegiatan konsumsi, Rani menerapkan prinsip ekonomi dengan membuat daftar belanja berdasarkan tingkat kepentingannya, yaitu menyusun … . (Isi satu kata: skala ________)',
    correctAnswers: ['prioritas', 'skala prioritas'],
    rubricWeight: 5,
    explanation:
      'Menyusun daftar kebutuhan dari yang paling mendesak hingga bisa ditunda disebut menyusun skala prioritas (kunci rubrik: "prioritas").',
  },
  {
    id: 'x-27',
    sourceClass: 'X',
    sourceNumber: 27,
    topicId: 'konsep-dasar',
    topicName: 'Konsep Dasar Ilmu Ekonomi & Kelangkaan',
    type: 'isian',
    contextTitle: 'Isian Singkat — Kasus Usaha Rani (Soal Nomor 26–27)',
    contextBody:
      'Setiap bulan Rani lebih dahulu memenuhi kebutuhan yang harus dipenuhi agar hidupnya layak, seperti pangan, lalu menyusun daftar belanja berdasarkan tingkat kepentingannya.',
    prompt:
      'Kebutuhan yang harus dipenuhi manusia agar hidup layak, seperti pangan yang lebih dahulu dipenuhi Rani, disebut kebutuhan … .',
    correctAnswers: ['primer'],
    rubricWeight: 5,
    explanation:
      'Kebutuhan pokok yang wajib dipenuhi demi kelangsungan hidup layak (sandang, pangan, papan) disebut kebutuhan primer.',
  },
  {
    id: 'x-28',
    sourceClass: 'X',
    sourceNumber: 28,
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'isian',
    prompt:
      'It is known that an orange seller has an orange supply function of Qs = 3 + 2P and an orange consumer has a demand function of Qd = 6 - P. Determine the equilibrium price (Pe) is … . Rupiah (isi angka saja)',
    visual: {
      type: 'equilibrium-x28',
      title: 'Kurva Keseimbangan Pasar Jeruk (Qd = 6 - P dan Qs = 3 + 2P)',
    },
    correctAnswers: ['1'],
    rubricWeight: 5,
    explanation:
      'Keseimbangan tercapai saat Qd = Qs → 6 - P = 3 + 2P → 3 = 3P → Pe = 1 Rupiah.',
  },
  {
    id: 'x-29',
    sourceClass: 'X',
    sourceNumber: 29,
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'isian',
    prompt:
      'It is known that an orange seller has an orange supply function of Qs = 3 + 2P and an orange consumer has a demand function of Qd = 6 - P. Determine the equilibrium quantity (Qe) is … . Units (isi angka saja)',
    visual: {
      type: 'equilibrium-x28',
      title: 'Kurva Keseimbangan Pasar Jeruk (Qd = 6 - P dan Qs = 3 + 2P)',
    },
    correctAnswers: ['5'],
    rubricWeight: 5,
    explanation:
      'Dengan Pe = 1, substitusikan ke salah satu fungsi: Qe = 6 - 1 = 5 Unit (atau Qs = 3 + 2(1) = 5 Unit).',
  },
  {
    id: 'x-30',
    sourceClass: 'X',
    sourceNumber: 30,
    topicId: 'masalah-sistem',
    topicName: 'Masalah & Sistem Ekonomi',
    type: 'isian',
    prompt:
      'Sistem ekonomi ini merupakan gabungan dari dua sistem ekstrem, di mana mekanisme pasar masih berjalan tetapi negara memiliki peran signifikan sebagai regulator dan menguasai cabang-cabang produksi yang penting bagi hajat hidup orang banyak (seperti BUMN di Indonesia). Sistem ekonomi ini menggambarkan sistem ekonomi … . (isi satu kata)',
    correctAnswers: ['campuran', 'ekonomi campuran'],
    rubricWeight: 5,
    explanation:
      'Sistem ekonomi yang memadukan mekanisme pasar (kebebasan individu) dan peran aktif negara sebagai regulator disebut sistem ekonomi campuran.',
  },
];

export const PDF_CLASS_XI_QUESTIONS: Question[] = [
  {
    id: 'xi-1',
    sourceClass: 'XI',
    sourceNumber: 1,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'pg',
    contextTitle: 'Gambaran Ketenagakerjaan Indonesia, Agustus 2025 (Soal Nomor 1–3)',
    contextBody:
      'Menurut Badan Pusat Statistik (BPS), penduduk usia kerja (15 tahun ke atas) pada Agustus 2025 berjumlah 218,17 juta jiwa. Dari jumlah itu, sebanyak 154 juta jiwa termasuk angkatan kerja, yang terdiri atas penduduk yang bekerja dan penganggur. Dalam teori ketenagakerjaan, perekonomian dianggap mencapai tingkat penggunaan tenaga kerja penuh (full employment) apabila penganggur tidak melebihi empat persen.',
    prompt:
      'Berdasarkan Tabel, jumlah penduduk usia kerja yang termasuk bukan angkatan kerja adalah … .',
    visual: {
      type: 'table',
      title: 'Tabel Data Ketenagakerjaan Indonesia Agustus 2025 (sumber: BPS)',
      table: {
        headers: ['Indikator', 'Jumlah (juta jiwa)'],
        rows: [
          ['Penduduk usia kerja', '218,17'],
          ['Angkatan kerja', '154'],
          ['Penduduk yang bekerja', '146,54'],
          ['Penganggur', '7,46'],
        ],
      },
    },
    options: [
      { id: 'A', text: '7, 46 juta jiwa' },
      { id: 'B', text: '64, 17 juta jiwa' },
      { id: 'C', text: '71, 63 juta jiwa' },
      { id: 'D', text: '146, 54 juta jiwa' },
      { id: 'E', text: '210, 71 juta jiwa' },
    ],
    correctAnswers: ['B'],
    rubricWeight: 3,
    explanation:
      'Bukan Angkatan Kerja = Penduduk Usia Kerja - Angkatan Kerja = 218,17 - 154 = 64,17 juta jiwa.',
  },
  {
    id: 'xi-2',
    sourceClass: 'XI',
    sourceNumber: 2,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'pg',
    contextTitle: 'Gambaran Ketenagakerjaan Indonesia, Agustus 2025 (Soal Nomor 1–3)',
    contextBody:
      'Menurut BPS pada Agustus 2025, penduduk usia kerja berjumlah 218,17 juta jiwa dan angkatan kerja berjumlah 154 juta jiwa.',
    prompt:
      "The Labor Force Participation Rate (LFPR) or TPAK is calculated using the formula TPAK = (Angkatan kerja / Penduduk usia kerja) × 100%. Based on the table, Indonesia's LFPR in August 2025 is approximately … .",
    visual: {
      type: 'table',
      title: 'Tabel Data Ketenagakerjaan Indonesia Agustus 2025 (sumber: BPS)',
      table: {
        headers: ['Indikator', 'Jumlah (juta jiwa)'],
        rows: [
          ['Penduduk usia kerja', '218,17'],
          ['Angkatan kerja', '154'],
          ['Penduduk yang bekerja', '146,54'],
          ['Penganggur', '7,46'],
        ],
      },
    },
    options: [
      { id: 'A', text: '4, 84%' },
      { id: 'B', text: '29, 41%' },
      { id: 'C', text: '67, 17%' },
      { id: 'D', text: '70, 59%' },
      { id: 'E', text: '105, 09%' },
    ],
    correctAnswers: ['D'],
    rubricWeight: 3,
    explanation:
      'TPAK = (154 / 218,17) × 100% ≈ 70,587% ≈ 70,59%.',
  },
  {
    id: 'xi-3',
    sourceClass: 'XI',
    sourceNumber: 3,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'pg',
    contextTitle: 'Gambaran Ketenagakerjaan Indonesia, Agustus 2025 (Soal Nomor 1–3)',
    contextBody:
      'Dalam teori ketenagakerjaan, perekonomian dianggap mencapai tingkat penggunaan tenaga kerja penuh (full employment) apabila penganggur tidak melebihi empat persen. Pada Agustus 2025, penganggur berjumlah 7,46 juta dari 154 juta angkatan kerja.',
    prompt:
      'Berdasarkan Teks dan Tabel, kesimpulan yang paling tepat mengenai kondisi ketenagakerjaan Indonesia adalah … .',
    visual: {
      type: 'table',
      title: 'Tabel Data Ketenagakerjaan Indonesia Agustus 2025 (sumber: BPS)',
      table: {
        headers: ['Indikator', 'Jumlah (juta jiwa)'],
        rows: [
          ['Penduduk usia kerja', '218,17'],
          ['Angkatan kerja', '154'],
          ['Penduduk yang bekerja', '146,54'],
          ['Penganggur', '7,46'],
        ],
      },
    },
    options: [
      { id: 'A', text: 'Full employment telah tercapai karena sebagian besar angkatan kerja sudah bekerja' },
      { id: 'B', text: 'Full employment belum tercapai karena persentase penganggur terhadap angkatan kerja masih lebih dari empat persen' },
      { id: 'C', text: 'Full employment telah tercapai karena TPAK berada di atas 70%.' },
      { id: 'D', text: 'Kondisi full employment tidak dapat dinilai karena jumlah penganggur tidak diketahui.' },
      { id: 'E', text: 'Full employment telah tercapai karena jumlah penganggur lebih kecil daripada jumlah penduduk bukan angkatan kerja' },
    ],
    correctAnswers: ['B'],
    rubricWeight: 3,
    explanation:
      'Tingkat Pengangguran Terbuka = (7,46 / 154) × 100% = 4,84% (> 4%), sehingga kondisi full employment belum tercapai.',
  },
  {
    id: 'xi-4',
    sourceClass: 'XI',
    sourceNumber: 4,
    topicId: 'pendapatan-nasional',
    topicName: 'Pendapatan Nasional & Kesenjangan Ekonomi',
    type: 'pg',
    prompt:
      'Look at the following economic data (in billions)! The national income using the income approach is … .',
    visual: {
      type: 'table',
      title: 'Komponen Data Ekonomi (dalam Miliar)',
      table: {
        headers: ['Komponen', 'Nilai'],
        rows: [
          ['Labor wages', 'Rp 2.500,00'],
          ['Land rent', 'Rp 1.200,00'],
          ['Invesment', 'Rp 3.000,00'],
          ['Profit', 'Rp 1.800,00'],
          ['Interest on capital', 'Rp 700,00'],
          ['Consumption', 'Rp 2.800,00'],
        ],
      },
    },
    options: [
      { id: 'A', text: 'Rp 5.500,00 million' },
      { id: 'B', text: 'Rp 6.000,00 million' },
      { id: 'C', text: 'Rp 6.200,00 million' },
      { id: 'D', text: 'Rp 8.200,00 million' },
      { id: 'E', text: 'Rp 12.000,00 million' },
    ],
    correctAnswers: ['C'],
    rubricWeight: 3,
    explanation:
      'Pendekatan pendapatan: Y = Wage + Rent + Interest + Profit = 2.500 + 1.200 + 700 + 1.800 = Rp 6.200,00 (Investment & Consumption merupakan komponen pendekatan pengeluaran).',
  },
  {
    id: 'xi-5',
    sourceClass: 'XI',
    sourceNumber: 5,
    topicId: 'pendapatan-nasional',
    topicName: 'Pendapatan Nasional & Kesenjangan Ekonomi',
    type: 'pg',
    prompt:
      'Examine the following sequence of national income calculations! Based on this data, the amount of Net National Income is … .',
    visual: {
      type: 'table',
      title: 'Data Perhitungan Pendapatan Nasional',
      table: {
        headers: ['Komponen', 'Nominal'],
        rows: [
          ['Gross National Product (GNP)', 'Rp 850.000,00'],
          ['Depreciation', 'Rp 50.000,00'],
          ['Indirect taxes', 'Rp 35.000,00'],
          ['Transfer payments', 'Rp 15.000,00'],
          ['Direct taxes', 'Rp 20.000,00'],
        ],
      },
    },
    options: [
      { id: 'A', text: 'Rp 800.000,00' },
      { id: 'B', text: 'Rp 785.000,00' },
      { id: 'C', text: 'Rp 765.000,00' },
      { id: 'D', text: 'Rp 750.000,00' },
      { id: 'E', text: 'Rp 730.000,00' },
    ],
    correctAnswers: ['C'],
    rubricWeight: 3,
    explanation:
      'NNP = GNP - Depreciation = 850.000 - 50.000 = 800.000. Lalu NNI = NNP - Indirect Taxes = 800.000 - 35.000 = Rp 765.000,00.',
  },
  {
    id: 'xi-6',
    sourceClass: 'XI',
    sourceNumber: 6,
    topicId: 'pendapatan-nasional',
    topicName: 'Pendapatan Nasional & Kesenjangan Ekonomi',
    type: 'pg',
    contextTitle: 'Dua Dunia dalam Satu Kota (Soal Nomor 6)',
    contextBody:
      'Reza tinggal di rumah megah di kawasan elite Jakarta Selatan. Pak Slamet, mantan petani dari Jawa Tengah yang merantau setelah sawahnya gagal panen dua tahun berturut-turut, mengantar pesanan makanan Reza. Uang yang Reza bayarkan untuk satu bungkus makanan hampir sama dengan penghasilan Pak Slamet seharian. Pak Slamet tinggal di kontrakan sempit dan belum mampu membayar uang sekolah anaknya bulan ini.',
    prompt:
      'Berdasarkan Tabel, rata-rata pendapatan rumah tangga di kota adalah sekitar … . pendapatan rumah tangga di desa, sehingga keluarga seperti Pak Slamet berisiko sulit mengakses pendidikan dan kesehatan.',
    visual: {
      type: 'table',
      title: 'Tabel Perbandingan Rata-rata Pendapatan Rumah Tangga (ilustrasi pola BPS)',
      table: {
        headers: ['Wilayah', 'Rata-rata pendapatan rumah tangga per bulan'],
        rows: [
          ['Kota (perkotaan)', 'Rp4,8 juta'],
          ['Desa (pedesaan)', 'Rp2,1 juta'],
        ],
      },
    },
    options: [
      { id: 'A', text: '1, 5 kali lipat' },
      { id: 'B', text: '2, 3 kali lipat' },
      { id: 'C', text: '2, 7 kali lipat' },
      { id: 'D', text: '3, 2 kali lipat' },
      { id: 'E', text: '6, 9 kali lipat' },
    ],
    correctAnswers: ['B'],
    rubricWeight: 3,
    explanation:
      'Rasio pendapatan kota terhadap desa = 4,8 / 2,1 = 2,285 ≈ 2,3 kali lipat.',
  },
  {
    id: 'xi-7',
    sourceClass: 'XI',
    sourceNumber: 7,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'pg',
    prompt:
      'Otomatisasi dan akal imitasi (Artificial Intelligence [AI]) pada sektor perbankan kini mulai mengambil alih tugas-tugas rutin yang sebelumnya dikerjakan oleh manusia. Fenomena ini memicu pemutusan hubungan kerja bagi karyawan yang keterampilannya tidak lagi sesuai dengan tuntutan industri baru yang berbasis literasi data dan teknologi tinggi.\nBerdasarkan teks tersebut, jenis pengangguran yang terjadi adalah pengangguran … .',
    options: [
      { id: 'A', text: 'siklis' },
      { id: 'B', text: 'friksional' },
      { id: 'C', text: 'musiman' },
      { id: 'D', text: 'struktural' },
      { id: 'E', text: 'teknologi' },
    ],
    correctAnswers: ['D'],
    rubricWeight: 3,
    explanation:
      'Sesuai rubrik resmi PSAS XI Soshum, pergeseran struktur kompetensi industri akibat transformasi teknologi dan ketidaksesuaian keterampilan pekerja dikategorikan ke pengangguran struktural (D).',
  },
  {
    id: 'xi-8',
    sourceClass: 'XI',
    sourceNumber: 8,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'pg',
    prompt:
      'Perhatikan pernyataan-pernyataan berikut.\n1). Memindahkan tenaga kerja\n2). Mendirikan industri padat karya\n3). Menggalakkan program transmigrasi\nPernyataan-pernyataan tersebut merupakan kebijakan yang dapat dilakukan untuk mengatasi pengangguran … .',
    options: [
      { id: 'A', text: 'Siklis' },
      { id: 'B', text: 'Musiman' },
      { id: 'C', text: 'Friksional' },
      { id: 'D', text: 'Teknologi' },
      { id: 'E', text: 'Struktural' },
    ],
    correctAnswers: ['E'],
    rubricWeight: 3,
    explanation:
      'Memindahkan tenaga kerja, mendirikan industri padat karya, dan program transmigrasi adalah langkah strategis mengatasi pengangguran struktural.',
  },
  {
    id: 'xi-9',
    sourceClass: 'XI',
    sourceNumber: 9,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'pg',
    prompt:
      'Tingkat pengangguran di Indonesia mengalami peningkatan. Salah satunya disebabkan oleh krisis global yang membuat sistem perekonomian dan kegiatan usaha tidak berjalan dengan maksimal. Namun, tentunya ada berbagai cara yang dapat dilakukan untuk mengurangi jumlah pengangguran.\nCara yang dapat dilakukan sesuai kondisi tersebut adalah … .',
    options: [
      { id: 'A', text: 'membuka usaha berskala mikro dengan pinjaman modal dari bantuan pemerintah' },
      { id: 'B', text: 'meningkatkan keterampilan secara otodidak dengan belajar hal hal baru' },
      { id: 'C', text: 'mengikuti berbagai kegiatan sosial pada organisasi kemasyarakatan' },
      { id: 'D', text: 'melamar pekerjaan di instansi pemerintah dan layanan publik' },
      { id: 'E', text: 'melanjutkan pendidikan ke jenjang yang lebih tinggi' },
    ],
    correctAnswers: ['A'],
    rubricWeight: 3,
    explanation:
      'Saat terjadi perlambatan ekonomi/krisis yang menyulitkan serapan tenaga kerja formal, pembukaan usaha mikro dengan dukungan modal pemerintah menciptakan lapangan kerja mandiri.',
  },
  {
    id: 'xi-10',
    sourceClass: 'XI',
    sourceNumber: 10,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'pgk',
    contextTitle: 'Penduduk dan Angkatan Kerja Indonesia (Soal Nomor 10)',
    contextBody:
      'Jumlah penduduk Indonesia terus bertambah dengan laju rata-rata sekitar 1,3 persen per tahun. Sejalan dengan itu, jumlah angkatan kerja juga meningkat. Umumnya, laju pertumbuhan penduduk lebih besar daripada laju pertumbuhan lapangan kerja sehingga sebagian angkatan kerja tidak bekerja atau menganggur.',
    prompt:
      'Pernyataan yang sesuai dengan Teks dan Tabel serta konsep ketenagakerjaan adalah … .',
    visual: {
      type: 'table',
      title: 'Tabel Penduduk dan Angkatan Kerja Indonesia (sumber: BPS)',
      table: {
        headers: ['Tahun', 'Jumlah penduduk (juta jiwa)', 'Angkatan kerja (juta jiwa)'],
        rows: [
          ['2010', '237,6', '116,5'],
          ['2020', '270,2', '138,2'],
          ['2025 (Agustus)', '284,4', '154'],
        ],
      },
    },
    options: [
      { id: 'A', text: 'Jumlah angkatan kerja Indonesia meningkat seiring bertambahnya jumlah penduduk.' },
      { id: 'B', text: 'Angkatan kerja bertambah sekitar 15,8 juta jiwa dari tahun 2020 ke tahun 2025.' },
      { id: 'C', text: 'Lapangan kerja umumnya tumbuh lebih cepat daripada penduduk sehingga pengangguran selalu menurun.' },
      { id: 'D', text: 'Penduduk usia kerja yang bersekolah atau mengurus rumah tangga termasuk bukan angkatan kerja.' },
      { id: 'E', text: 'Penduduk usia kerja di Indonesia adalah mereka yang berusia 0–14 tahun.' },
    ],
    correctAnswers: ['A', 'B', 'D'],
    rubricWeight: 3,
    explanation:
      'Angkatan kerja naik dari 116,5 → 138,2 → 154 juta (selisih 2020–2025 = 15,8 juta: A & B benar). Sekolah/mengurus rumah tangga termasuk bukan angkatan kerja (D benar).',
  },
  {
    id: 'xi-11',
    sourceClass: 'XI',
    sourceNumber: 11,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'pgk',
    contextTitle: 'Struktur Pekerja Indonesia, Agustus 2025 (Soal Nomor 11)',
    contextBody:
      'Pada Agustus 2025, penduduk bekerja pada kegiatan informal sebanyak 84,70 juta jiwa dan pada kegiatan formal sebanyak 61,84 juta jiwa. Penyerapan tenaga kerja belum sejalan dengan transformasi ekonomi: sektor formal dan modern, seperti manufaktur, jasa profesional, teknologi, dan keuangan, masih menyerap sedikit tenaga kerja meskipun kontribusinya besar terhadap PDB.',
    prompt:
      'Pernyataan yang sesuai dengan Teks dan Tabel adalah … .',
    visual: {
      type: 'table',
      title: 'Tabel Struktur Pekerja Indonesia (sumber: BPS)',
      table: {
        headers: ['Kategori', 'Persentase penduduk bekerja'],
        rows: [
          ['Pekerja informal (84,70 juta jiwa)', '57,80%'],
          ['Pekerja formal (61,84 juta jiwa)', '42,20%'],
          ['Sektor pertanian', '28,15%'],
          ['Perdagangan besar dan eceran', '18,73%'],
          ['Industri manufaktur', '13,86%'],
        ],
      },
    },
    options: [
      { id: 'A', text: 'Pekerja informal lebih banyak daripada pekerja formal.' },
      { id: 'B', text: 'Jumlah pekerja formal dan informal lebih besar daripada jumlah angkatan kerja (154 juta jiwa).' },
      { id: 'C', text: 'Industri manufaktur menyerap tenaga kerja lebih banyak daripada sektor pertanian.' },
      { id: 'D', text: 'Penyerapan tenaga kerja sudah sejalan dengan transformasi ekonomi yang sedang berlangsung.' },
      { id: 'E', text: 'Sektor formal dan modern menyerap sedikit tenaga kerja meskipun kontribusinya besar terhadap PDB.' },
    ],
    correctAnswers: ['A', 'E'],
    rubricWeight: 3,
    explanation:
      'Pekerja informal (57,80%) > pekerja formal (42,20%) (A benar), dan teks menyatakan sektor formal/modern masih menyerap sedikit tenaga kerja meski berkontribusi besar terhadap PDB (E benar).',
  },
  {
    id: 'xi-12',
    sourceClass: 'XI',
    sourceNumber: 12,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'pgk',
    contextTitle: 'Masalah Pengangguran di Kabupaten Sejahtera (Soal Nomor 12)',
    contextBody:
      'Pemerintah Kabupaten Sejahtera menghadapi empat masalah: (1) resesi menurunkan daya beli masyarakat sehingga banyak perusahaan mengurangi pekerja; (2) pabrik tekstil mengganti banyak pekerja dengan mesin; (3) lulusan baru kesulitan memperoleh informasi lowongan kerja yang sesuai; dan (4) petani tidak memiliki pekerjaan setelah panen hingga musim tanam berikutnya.',
    prompt:
      'Pasangan jenis pengangguran dan solusi yang tepat untuk masalah di Kabupaten Sejahtera adalah … .',
    options: [
      { id: 'A', text: 'Siklis – meningkatkan daya beli masyarakat dan membuka proyek padat karya seperti pembangunan jalan dan irigasi.' },
      { id: 'B', text: 'Struktural – menyelenggarakan pendidikan dan pelatihan sebagai persiapan berkarir pada pekerjaan yang baru.' },
      { id: 'C', text: 'Friksional – menyediakan informasi lengkap tentang permintaan dan penawaran tenaga kerja.' },
      { id: 'D', text: 'Musiman – menghentikan seluruh kegiatan pertanian dan menutup lahan.' },
      { id: 'E', text: 'Terselubung – menambah jumlah karyawan agar produktivitas meningkat.' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    rubricWeight: 3,
    explanation:
      'Pasangan tepat: Siklis diatasi stimulasi daya beli/padat karya (A), Struktural diatasi pelatihan/pendidikan keterampilan baru (B), dan Friksional diatasi penyediaan informasi bursa kerja (C).',
  },
  {
    id: 'xi-13',
    sourceClass: 'XI',
    sourceNumber: 13,
    topicId: 'pembangunan-ekonomi',
    topicName: 'Pembangunan Ekonomi, Pertumbuhan & Kemiskinan',
    type: 'pgk',
    contextTitle: 'Rencana Pembangunan Negara Beta (Soal Nomor 13)',
    contextBody:
      'Pemerintah Negara Beta menyusun rencana pembangunan ekonomi jangka panjang. Tim perencana diminta mengidentifikasi faktor-faktor yang memengaruhi keberhasilan pembangunan ekonomi sebelum menetapkan program prioritas.',
    prompt:
      'Factors influencing economic development that the planning team must consider include … .',
    options: [
      { id: 'A', text: 'Human resources' },
      { id: 'B', text: 'Natural resources' },
      { id: 'C', text: 'Community culture' },
      { id: 'D', text: 'Number of national holidays' },
      { id: 'E', text: 'Science and technology' },
    ],
    correctAnswers: ['A', 'B', 'C', 'E'],
    rubricWeight: 3,
    explanation:
      'Faktor yang memengaruhi pembangunan ekonomi meliputi sumber daya manusia (A), sumber daya alam (B), budaya/sikap masyarakat (C), dan ilmu pengetahuan serta teknologi (E).',
  },
  {
    id: 'xi-14',
    sourceClass: 'XI',
    sourceNumber: 14,
    topicId: 'pendapatan-nasional',
    topicName: 'Pendapatan Nasional & Kesenjangan Ekonomi',
    type: 'pgk',
    contextTitle: 'Ketika 1% Menguasai Hampir Separuh Kekayaan Dunia (Soal Nomor 14)',
    contextBody:
      'Dalam sebuah forum diskusi daring, Amara membagikan laporan global yang menyatakan bahwa segelintir orang terkaya di dunia menguasai hampir separuh kekayaan global, sementara separuh penduduk dunia dengan penghasilan terendah hanya memiliki sebagian kecil kekayaan. Amara menjelaskan bahwa fenomena ini terjadi karena kombinasi banyak faktor: warisan kekayaan antargenerasi, akses modal dan teknologi yang tidak merata, sistem perpajakan yang berbeda antarnegara, hingga globalisasi yang tidak selalu memberi manfaat setara bagi semua pihak.',
    prompt:
      'Berdasarkan Teks dan Gambar di atas, pernyataan yang benar adalah … .',
    visual: {
      type: 'inequality-bar-xi14',
      title: 'Perbandingan Kepemilikan Kekayaan Global (World Inequality Report)',
    },
    options: [
      { id: 'A', text: 'Warisan kekayaan antargenerasi merupakan salah satu penyebab kesenjangan global.' },
      { id: 'B', text: 'Akses modal dan teknologi yang tidak merata memperlebar kesenjangan global.' },
      { id: 'C', text: 'Perbedaan sistem perpajakan antarnegara ikut memengaruhi kesenjangan global.' },
      { id: 'D', text: 'Globalisasi selalu memberi manfaat yang setara bagi semua pihak.' },
      { id: 'E', text: 'Kelompok 1% terkaya menguasai proporsi kekayaan jauh lebih besar daripada 50% penduduk berpenghasilan terendah.' },
    ],
    correctAnswers: ['A', 'B', 'C', 'E'],
    rubricWeight: 3,
    explanation:
      'Sesuai teks dan grafik (1% menguasai 45% vs 50% menguasai 8%), pernyataan A, B, C, dan E benar; sedangkan D keliru karena globalisasi tidak selalu memberi manfaat setara.',
  },
  {
    id: 'xi-15',
    sourceClass: 'XI',
    sourceNumber: 15,
    topicId: 'pendapatan-nasional',
    topicName: 'Pendapatan Nasional & Kesenjangan Ekonomi',
    type: 'pgk',
    prompt:
      'Pendekatan pendapatan adalah metode perhitungan pendapatan nasional dengan cara menjumlahkan semua balas jasa yang diterima oleh pemilik faktor-faktor produksi. Komponen-komponen yang diperhitungkan dalam metode tersebut adalah … .',
    options: [
      { id: 'A', text: 'Penanaman modal atau investasi' },
      { id: 'B', text: 'Pendapatan berupa upah atau gaji' },
      { id: 'C', text: 'Pendapatan dari usaha penyewa' },
      { id: 'D', text: 'Belanja yang dilakukan oleh pemerintah' },
      { id: 'E', text: 'Pengeluaran yang dilakukan oleh masyarakat' },
    ],
    correctAnswers: ['B', 'C'],
    rubricWeight: 3,
    explanation:
      'Metode pendapatan menghitung upah/gaji (B), sewa/rent (C), bunga modal, dan laba. Investasi, belanja pemerintah, dan konsumsi rumah tangga termasuk metode pengeluaran.',
  },
  {
    id: 'xi-16',
    sourceClass: 'XI',
    sourceNumber: 16,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'pgk',
    prompt:
      'Angkatan kerja adalah kelompok penduduk yang berusia produktif, aktif secara ekonomi dengan cara bekerja atau sedang mencari pekerjaan. Angkatan kerja mencerminkan sumber daya manusia yang siap berkontribusi dalam kegiatan ekonomi untuk menghasilkan barang dan jasa. Kelompok penduduk yang dikategorikan sebagai angkatan kerja adalah … .',
    options: [
      { id: 'A', text: 'Dewi seorang lulusan SMA dan mendaftarkan pekerjaan di sebuah perusahaan' },
      { id: 'B', text: 'Rafa adalah mahasiswa yang bekerja paruh waktu di sebuah kafe setiap akhir pekan' },
      { id: 'C', text: 'Ibu rumah tangga yang mengurus keluarga tanpa digaji dan tidak mencari pekerjaan' },
      { id: 'D', text: 'Seorang guru sekolah menengah yang mengajar sejak pukul 07.00 hingga 15.00 WIB' },
      { id: 'E', text: 'Kelompok usia produktif hanya terdiri atas orang yang sudah memiliki pekerjaan tetap' },
    ],
    correctAnswers: ['A', 'B', 'D'],
    rubricWeight: 3,
    explanation:
      'Angkatan kerja mencakup orang yang bekerja (guru D, mahasiswa paruh waktu B) maupun yang sedang aktif mencari kerja (Dewi A). Ibu rumah tangga yang tidak mencari kerja termasuk bukan angkatan kerja.',
  },
  {
    id: 'xi-17',
    sourceClass: 'XI',
    sourceNumber: 17,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'pgk',
    prompt:
      'Penyebaran angkatan kerja di Indonesia tidak merata karena konsentrasi penduduk dan peluang kerja yang lebih banyak terdapat di Pulau Jawa dibandingkan dengan daerah lain. Hal ini menyebabkan banyak tenaga kerja yang terkonsentrasi di Jawa, sementara daerah-daerah lain, khususnya di Indonesia bagian timur, mengalami kekurangan tenaga kerja. Beberapa permasalahan yang dapat terjadi berkaitan dengan kondisi tersebut adalah … .',
    options: [
      { id: 'A', text: 'Persaingan kerja yang ketat di daerah dengan konsentrasi pekerja tinggi' },
      { id: 'B', text: 'Kesulitan pengusaha di daerah terpencil mendapatkan tenaga kerja yang terampil' },
      { id: 'C', text: 'Menurunnya angka partisipasi tenaga kerja di wilayah yang menjadi pusat industri' },
      { id: 'D', text: 'Peningkatan investasi asing di daerah asal karena upah tenaga kerja yang sangat rendah' },
      { id: 'E', text: 'Rendahnya mutu dan kualitas sumber daya manusia di daerah yang kekurangan tenaga kerja' },
    ],
    correctAnswers: ['A', 'B', 'E'],
    rubricWeight: 3,
    explanation:
      'Ketimpangan distribusi tenaga kerja menimbulkan persaingan ketat di pusat konsentrasi (A), kesulitan pengusaha daerah terpencil mencari pekerja terampil (B), dan ketertinggalan mutu SDM di daerah kekurangan tenaga kerja (E).',
  },
  {
    id: 'xi-18',
    sourceClass: 'XI',
    sourceNumber: 18,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'bs',
    contextTitle: 'Persebaran Angkatan Kerja (Soal Nomor 18–25)',
    contextBody:
      'Pada Agustus 2025, angkatan kerja di Pulau Jawa mencapai 91,2 juta jiwa atau sekitar 59% dari total angkatan kerja Indonesia (154 juta jiwa), padahal luas Pulau Jawa hanya sekitar 6,7% dari wilayah Indonesia. Banyak penduduk desa bermigrasi ke kota dengan harapan memperoleh pekerjaan formal yang jumlahnya terbatas.',
    prompt:
      'Terkonsentrasinya angkatan kerja di Pulau Jawa menunjukkan adanya ketimpangan regional dalam distribusi tenaga kerja.',
    correctAnswers: ['Benar'],
    rubricWeight: 3,
    explanation: '59% angkatan kerja terkumpul di wilayah yang luasnya hanya 6,7% wilayah Indonesia menunjukkan ketimpangan distribusi regional (Benar).',
  },
  {
    id: 'xi-19',
    sourceClass: 'XI',
    sourceNumber: 19,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'bs',
    prompt:
      'Seorang pengemudi ojek daring bekerja 20 jam per minggu dan masih ingin menambah jam kerjanya. Ia termasuk setengah menganggur (underemployment) karena bekerja kurang dari 35 jam per minggu.',
    correctAnswers: ['Benar'],
    rubricWeight: 3,
    explanation: 'Menurut definisi BPS, pekerja dengan jam kerja di bawah jam kerja normal (< 35 jam/minggu) dan masih bersedia/mencari tambahan pekerjaan disebut setengah menganggur (Benar).',
  },
  {
    id: 'xi-20',
    sourceClass: 'XI',
    sourceNumber: 20,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'bs',
    prompt:
      'Angkatan kerja Kota Makmur berjumlah 2.000.000 orang, dengan 120.000 orang di antaranya penganggur terbuka. Dengan rumus Tingkat pengangguran terbuka = (Penganggur terbuka / Angkatan kerja) × 100%, tingkat pengangguran terbuka Kota Makmur adalah 6%.',
    correctAnswers: ['Benar'],
    rubricWeight: 3,
    explanation: 'TPT = (120.000 / 2.000.000) × 100% = 6% (Benar).',
  },
  {
    id: 'xi-21',
    sourceClass: 'XI',
    sourceNumber: 21,
    topicId: 'pembangunan-ekonomi',
    topicName: 'Pembangunan Ekonomi, Pertumbuhan & Kemiskinan',
    type: 'bs',
    prompt:
      'One module states that economic development planning in Indonesia is part of the National Development Planning System (SPPN), which is governed by UU No. 25 Tahun 2005.',
    correctAnswers: ['Salah'],
    rubricWeight: 3,
    explanation: 'Sistem Perencanaan Pembangunan Nasional (SPPN) diatur oleh UU No. 25 Tahun 2004, bukan Tahun 2005 (Salah).',
  },
  {
    id: 'xi-22',
    sourceClass: 'XI',
    sourceNumber: 22,
    topicId: 'pembangunan-ekonomi',
    topicName: 'Pembangunan Ekonomi, Pertumbuhan & Kemiskinan',
    type: 'bs',
    prompt:
      'The GNP of Country X rises every year, but its economic structure remains traditional and the welfare of its people does not improve. Therefore, Country X is experiencing economic development.',
    correctAnswers: ['Salah'],
    rubricWeight: 3,
    explanation: 'Kenaikan GNP tanpa perubahan struktur ekonomi dan peningkatan kesejahteraan hanyalah pertumbuhan ekonomi (economic growth), bukan pembangunan ekonomi (Salah).',
  },
  {
    id: 'xi-23',
    sourceClass: 'XI',
    sourceNumber: 23,
    topicId: 'pembangunan-ekonomi',
    topicName: 'Pembangunan Ekonomi, Pertumbuhan & Kemiskinan',
    type: 'bs',
    prompt:
      'Kemiskinan yang disebabkan oleh struktur sosial ekonomi yang tidak adil disebut kemiskinan struktural, sedangkan kemiskinan yang disebabkan oleh sikap malas dan rendahnya etos kerja disebut kemiskinan kultural.',
    correctAnswers: ['Benar'],
    rubricWeight: 3,
    explanation: 'Definisi kemiskinan struktural (faktor struktur kebijakan/akses ekonomi) dan kultural (faktor budaya/etos kerja) tersebut tepat (Benar).',
  },
  {
    id: 'xi-24',
    sourceClass: 'XI',
    sourceNumber: 24,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'bs',
    prompt:
      'Unemployment that occurs because of a decline in overall economic activity, such as during a recession, is called cyclical unemployment.',
    correctAnswers: ['Benar'],
    rubricWeight: 3,
    explanation: 'Pengangguran siklis (cyclical unemployment) memang terjadi akibat fluktuasi/penurunan aktivitas ekonomi seperti resesi (Benar).',
  },
  {
    id: 'xi-25',
    sourceClass: 'XI',
    sourceNumber: 25,
    topicId: 'pendapatan-nasional',
    topicName: 'Pendapatan Nasional & Kesenjangan Ekonomi',
    type: 'bs',
    prompt:
      'Below, Y = C + G + I + (X - M) is the formula for calculating national income using the expenditure approach.',
    correctAnswers: ['Benar'],
    rubricWeight: 3,
    explanation: 'Rumus pendapatan nasional pendekatan pengeluaran adalah Y = C + I + G + (X - M) (Benar).',
  },
  {
    id: 'xi-26',
    sourceClass: 'XI',
    sourceNumber: 26,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'isian',
    contextTitle: 'Data Ketenagakerjaan Daerah B (Soal Nomor 26–28)',
    contextBody: 'Aturan isian singkat: isi titik-titik dengan satu kata atau angka (huruf kecil).',
    prompt: 'Berapakah nilai Tingkat Partisipasi Angkatan Kerja (TPAK) daerah B … . (%) (isi angka saja)',
    visual: {
      type: 'table',
      title: 'Tabel Penduduk Daerah B',
      table: {
        headers: ['ITEM', 'JUMLAH PENDUDUK (RIBUAN)'],
        rows: [
          ['Total penduduk usia kerja (15 tahun ke atas)', '1.500'],
          ['Angkatan kerja', '1.200'],
          ['Jumlah bekerja', '1.140'],
          ['Pengangguran terbuka', '60'],
        ],
      },
    },
    correctAnswers: ['80', '80%'],
    rubricWeight: 5,
    explanation: 'TPAK = (Angkatan kerja / Penduduk usia kerja) × 100% = (1.200 / 1.500) × 100% = 80%.',
  },
  {
    id: 'xi-27',
    sourceClass: 'XI',
    sourceNumber: 27,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'isian',
    contextTitle: 'Data Ketenagakerjaan Daerah B (Soal Nomor 26–28)',
    prompt: 'Berapakah nilai Tingkat Pengangguran Terbuka (TPT) daerah B … . (%) (isi angka saja)',
    visual: {
      type: 'table',
      title: 'Tabel Penduduk Daerah B',
      table: {
        headers: ['ITEM', 'JUMLAH PENDUDUK (RIBUAN)'],
        rows: [
          ['Total penduduk usia kerja (15 tahun ke atas)', '1.500'],
          ['Angkatan kerja', '1.200'],
          ['Jumlah bekerja', '1.140'],
          ['Pengangguran terbuka', '60'],
        ],
      },
    },
    correctAnswers: ['5', '5%'],
    rubricWeight: 5,
    explanation: 'TPT = (Pengangguran terbuka / Angkatan kerja) × 100% = (60 / 1.200) × 100% = 5%.',
  },
  {
    id: 'xi-28',
    sourceClass: 'XI',
    sourceNumber: 28,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'isian',
    prompt:
      'Jika jumlah penduduk usia kerja meningkat menjadi 200.000 jiwa dan TPAK dipertahankan 80%. Berapakah jumlah penduduk yang tergolong Bukan Angkatan Kerja … . (isi angka)',
    visual: {
      type: 'table',
      title: 'Tabel Acuan Penduduk Daerah B',
      table: {
        headers: ['ITEM', 'JUMLAH PENDUDUK (RIBUAN)'],
        rows: [
          ['Total penduduk usia kerja (15 tahun ke atas)', '1.500'],
          ['Angkatan kerja', '1.200'],
          ['Jumlah bekerja', '1.140'],
          ['Pengangguran terbuka', '60'],
        ],
      },
    },
    correctAnswers: ['400', '40000', '40.000'],
    rubricWeight: 5,
    explanation:
      'Kunci rubrik PSAS resmi: 400 (berbasis satuan ribuan 2.000 rb → 20% = 400 ribu). Secara matematis dari 200.000 jiwa dengan TPAK 80%, Bukan Angkatan Kerja = 20% × 200.000 = 40.000 jiwa (keduanya diterima sistem).',
  },
  {
    id: 'xi-29',
    sourceClass: 'XI',
    sourceNumber: 29,
    topicId: 'ketenagakerjaan',
    topicName: 'Ketenagakerjaan & Pengangguran',
    type: 'isian',
    prompt:
      'Seorang lulusan D3 keperawatan bekerja sebagai sekretaris di sebuah perusahaan. Ia tidak dapat menjalankan fungsi kesekretariatan dengan baik karena pekerjaannya tidak sesuai dengan bakat dan kemampuannya. Kondisi ini disebut pengangguran … . (isi satu kata)',
    correctAnswers: ['terselubung'],
    rubricWeight: 5,
    explanation:
      'Tenaga kerja yang bekerja tidak optimal karena ketidaksesuaian keahlian/bakat atau kelebihan tenaga kerja disebut pengangguran terselubung.',
  },
  {
    id: 'xi-30',
    sourceClass: 'XI',
    sourceNumber: 30,
    topicId: 'pembangunan-ekonomi',
    topicName: 'Pembangunan Ekonomi, Pertumbuhan & Kemiskinan',
    type: 'isian',
    prompt:
      'Pendapatan Pak Dodi sebenarnya sudah berada di atas garis kemiskinan, tetapi jauh lebih rendah dibandingkan tetangga di sekitarnya sehingga muncul kesenjangan. Kondisi ini disebut kemiskinan … . (isi satu kata)',
    correctAnswers: ['relatif'],
    rubricWeight: 5,
    explanation:
      'Kemiskinan yang diukur berdasarkan perbandingan ketimpangan pendapatan dengan kelompok masyarakat sekitar (meski di atas garis kemiskinan absolut) disebut kemiskinan relatif.',
  },
];
