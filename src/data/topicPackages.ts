import { ExamPackage, Question } from '../types/exam';
import { PDF_CLASS_X_QUESTIONS, PDF_CLASS_XI_QUESTIONS } from './pdfQuestions';

export const EXTRA_TOPIC_QUESTIONS: Question[] = [
  // --- BAB 1: Konsep Dasar Ilmu Ekonomi & Kelangkaan ---
  {
    id: 'extra-kd-1',
    sourceClass: 'Latihan',
    topicId: 'konsep-dasar',
    topicName: 'Konsep Dasar Ilmu Ekonomi & Kelangkaan',
    type: 'pg',
    prompt:
      'Perhatikan kurva Batas Kemungkinan Produksi (Production Possibility Curve / PPC) suatu negara berikut. Pergeseran titik produksi dari A ke B menggambarkan kondisi ekonomi berupa … .',
    visual: {
      type: 'ppc-curve',
      title: 'Kurva Batas Kemungkinan Produksi (PPC): Barang Konsumsi vs Barang Modal',
    },
    options: [
      { id: 'A', text: 'Pertumbuhan ekonomi karena teknologi baru ditemukan' },
      { id: 'B', text: 'Pengangguran sumber daya sehingga produksi tidak efisien' },
      { id: 'C', text: 'Biaya peluang (opportunity cost) pengurangan barang modal demi menambah barang konsumsi' },
      { id: 'D', text: 'Titik produksi yang mustahil dicapai dengan sumber daya saat ini' },
      { id: 'E', text: 'Penurunan kapasitas produksi nasional akibat bencana alam' },
    ],
    correctAnswers: ['C'],
    explanation:
      'Bergerak di sepanjang garis PPC dari titik A ke titik B berarti mengalihkan sumber daya yang sudah efisien, sehingga menambah barang konsumsi harus mengorbankan sebagian barang modal (biaya peluang).',
  },
  // --- BAB 2: Masalah & Sistem Ekonomi ---
  {
    id: 'extra-ms-1',
    sourceClass: 'Latihan',
    topicId: 'masalah-sistem',
    topicName: 'Masalah & Sistem Ekonomi',
    type: 'pg',
    prompt:
      'Perhatikan diagram Circular Flow perekonomian terbuka (4 sektor) berikut! Arus nomor 3 yang mengalir dari Rumah Tangga Konsumen (RTK) ke Rumah Tangga Produsen (RTP) melalui pasar faktor produksi menunjukkan … .',
    visual: {
      type: 'circular-flow',
      title: 'Diagram Interaksi Pelaku Ekonomi (Circular Flow)',
    },
    options: [
      { id: 'A', text: 'Arus barang dan jasa hasil produksi untuk dikonsumsi' },
      { id: 'B', text: 'Penyerahan faktor produksi (tenaga kerja, modal, tanah, keahlian)' },
      { id: 'C', text: 'Pembayaran pajak penghasilan kepada pemerintah' },
      { id: 'D', text: 'Pembayaran subsidi kepada masyarakat berpenghasilan rendah' },
      { id: 'E', text: 'Penerimaan devisa dari kegiatan ekspor barang ke luar negeri' },
    ],
    correctAnswers: ['B'],
    explanation:
      'RTK adalah pemilik faktor produksi (alam, tenaga kerja, modal, kewirausahaan) yang diserahkan ke RTP melalui pasar faktor produksi untuk mendapat balas jasa (sewa, upah, bunga, laba).',
  },
  {
    id: 'extra-ms-2',
    sourceClass: 'Latihan',
    topicId: 'masalah-sistem',
    topicName: 'Masalah & Sistem Ekonomi',
    type: 'pgk',
    prompt:
      'Sebuah perusahaan rintisan (startup) kuliner merencanakan peluncuran menu sehat. Manakah keputusan yang termasuk masalah pokok ekonomi modern (What, How, For Whom) … .',
    options: [
      { id: 'A', text: 'Menentukan jenis makanan rendah kalori yang paling diminati pasar (What).' },
      { id: 'B', text: 'Memilih metode memasak otomatis atau tenaga juru masak terampil (How).' },
      { id: 'C', text: 'Menentukan segmen pembeli utama yakni pekerja kantoran dan mahasiswa (For Whom).' },
      { id: 'D', text: 'Menentukan suku bunga acuan bank sentral untuk kredit usaha.' },
      { id: 'E', text: 'Mengatur besaran tarif pajak pertambahan nilai nasional.' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    explanation:
      'Masalah pokok ekonomi modern terdiri atas What (barang apa yang diproduksi: A), How (bagaimana cara memproduksinya: B), dan For Whom (untuk siapa diproduksi: C).',
  },
  {
    id: 'extra-ms-3',
    sourceClass: 'Latihan',
    topicId: 'masalah-sistem',
    topicName: 'Masalah & Sistem Ekonomi',
    type: 'bs',
    prompt:
      'Dalam sistem ekonomi komando (terpusat), seluruh sumber daya produksi utama dikuasai oleh negara dan peran pihak swasta dalam menentukan harga pasar sangat dominan.',
    correctAnswers: ['Salah'],
    explanation:
      'Dalam sistem ekonomi komando, peran pemerintah sangat dominan dan pihak swasta nyaris tidak memiliki kebebasan menentukan harga pasar (Salah).',
  },
  {
    id: 'extra-ms-4',
    sourceClass: 'Latihan',
    topicId: 'masalah-sistem',
    topicName: 'Masalah & Sistem Ekonomi',
    type: 'pg',
    prompt:
      'Pak Budi sebagai konsumen selalu membandingkan harga dan kualitas sebelum membeli laptop untuk kuliah anaknya. Perilaku Pak Budi mencerminkan penerapan … .',
    options: [
      { id: 'A', text: 'Hukum Gossen II' },
      { id: 'B', text: 'Motif sosial tanpa perhitungan' },
      { id: 'C', text: 'Prinsip ekonomi dalam kegiatan konsumsi' },
      { id: 'D', text: 'Sistem ekonomi tradisional' },
      { id: 'E', text: 'Ketidakseimbangan pasar modal' },
    ],
    correctAnswers: ['C'],
    explanation:
      'Memilih barang dengan kualitas optimal pada tingkat pengorbanan uang tertentu merupakan wujud prinsip ekonomi dalam kegiatan konsumsi.',
  },
  // --- BAB 3: Permintaan, Penawaran, Keseimbangan & Struktur Pasar ---
  {
    id: 'extra-pp-1',
    sourceClass: 'Latihan',
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'pg',
    prompt:
      'Perhatikan grafik dua kurva permintaan berikut! Ketika harga naik dari P₁ ke P₂, jumlah barang pada Kurva D₁ hanya turun sangat sedikit, sedangkan pada Kurva D₂ turun drastis. Kesimpulan yang tepat adalah … .',
    visual: {
      type: 'elasticity-curve',
      title: 'Perbandingan Kurva Permintaan Inelastis (D₁) vs Elastis (D₂)',
    },
    options: [
      { id: 'A', text: 'Kurva D₁ bersifat elastis sempurna (Ed = ∞)' },
      { id: 'B', text: 'Kurva D₁ bersifat inelastis (Ed < 1), khas barang kebutuhan pokok seperti beras atau obat' },
      { id: 'C', text: 'Kurva D₂ bersifat inelastis karena konsumen tidak peduli perubahan harga' },
      { id: 'D', text: 'Kedua kurva memiliki koefisien elastisitas uniter (Ed = 1)' },
      { id: 'E', text: 'Kurva D₂ memiliki kemiringan positif sesuai hukum penawaran' },
    ],
    correctAnswers: ['B'],
    explanation:
      'Kurva yang lebih curam (D₁) menunjukkan perubahan harga besar hanya menyebabkan perubahan jumlah diminta yang kecil (inelastis, Ed < 1), contohnya barang kebutuhan pokok.',
  },
  {
    id: 'extra-pp-2',
    sourceClass: 'Latihan',
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'pgk',
    prompt:
      'Harga kopi di pasar naik dari Rp 20.000 menjadi Rp 25.000 per bungkus, sementara jumlah kopi yang diminta turun dari 100 bungkus menjadi 80 bungkus. Pernyataan yang tepat mengenai elastisitas dan ciri pasar persaingan sempurna adalah … .',
    options: [
      { id: 'A', text: 'Persentase perubahan harga adalah 25%.' },
      { id: 'B', text: 'Persentase perubahan kuantitas yang diminta adalah -20%.' },
      { id: 'C', text: 'Koefisien elastisitas permintaan |Ed| = 0,8 (inelastis).' },
      { id: 'D', text: 'Di pasar persaingan sempurna, satu penjual dapat seenaknya menaikkan harga jauh di atas pasar.' },
      { id: 'E', text: 'Produk di pasar persaingan sempurna bersifat homogen.' },
    ],
    correctAnswers: ['A', 'B', 'C', 'E'],
    explanation:
      '%ΔP = 5.000/20.000 = 25% (A). %ΔQ = -20/100 = -20% (B). |Ed| = 20%/25% = 0,8 < 1 (inelastis: C). Pasar persaingan sempurna berciri barang homogen (E) dan penjual bertindak sebagai price taker.',
  },
  {
    id: 'extra-pp-3',
    sourceClass: 'Latihan',
    topicId: 'permintaan-penawaran',
    topicName: 'Permintaan, Penawaran & Keseimbangan Pasar',
    type: 'bs',
    prompt:
      'Dalam struktur pasar oligopoli, hanya terdapat sedikit perusahaan besar yang saling memengaruhi keputusan harga dan strategi promosi satu sama lain.',
    correctAnswers: ['Benar'],
    explanation:
      'Oligopoli dicirikan oleh beberapa penjual/produsen besar (seperti industri otomotif atau operator seluler) yang tindakannya saling bergantung (Benar).',
  },
  // --- BAB 4: Literasi Keuangan, OJK, Bank Sentral & Pasar Modal ---
  {
    id: 'extra-lk-1',
    sourceClass: 'Latihan',
    topicId: 'literasi-keuangan',
    topicName: 'Literasi Keuangan, OJK & Pasar Modal',
    type: 'pg',
    prompt:
      'Otoritas Jasa Keuangan (OJK) dibentuk agar seluruh kegiatan di sektor jasa keuangan terselenggara secara teratur, adil, transparan, dan akuntabel. Berikut ini yang merupakan wewenang utama OJK adalah … .',
    options: [
      { id: 'A', text: 'Mencetak dan mengedarkan uang kertas rupiah ke seluruh pelosok daerah' },
      { id: 'B', text: 'Mengatur dan mengawasi lembaga perbankan, pasar modal, serta IKNB (asuransi, dana pensiun, fintech)' },
      { id: 'C', text: 'Menetapkan tarif pajak penghasilan badan dan pajak pertambahan nilai' },
      { id: 'D', text: 'Mengelola APBN dan menerbitkan Surat Berharga Negara untuk menutup defisit fiskal' },
      { id: 'E', text: 'Menjaga kelancaran sistem kliring antarbank dan suku bunga acuan BI-Rate' },
    ],
    correctAnswers: ['B'],
    explanation:
      'OJK bertugas mengatur dan mengawasi sektor perbankan, pasar modal, dan Industri Keuangan Non-Bank (IKNB) serta melindungi konsumen jasa keuangan. Mencetak uang & BI-Rate adalah tugas Bank Indonesia.',
  },
  {
    id: 'extra-lk-2',
    sourceClass: 'Latihan',
    topicId: 'literasi-keuangan',
    topicName: 'Literasi Keuangan, OJK & Pasar Modal',
    type: 'pg',
    prompt:
      'Ketika laju inflasi melonjak terlalu tinggi akibat terlalu banyak uang beredar di masyarakat, Bank Indonesia selaku bank sentral dapat menerapkan kebijakan moneter kontraktif berupa … .',
    options: [
      { id: 'A', text: 'Menurunkan suku bunga acuan (BI-Rate) agar kredit meningkat' },
      { id: 'B', text: 'Membeli Surat Berharga Negara (SBN) di pasar terbuka' },
      { id: 'C', text: 'Menaikkan suku bunga acuan dan menaikkan rasio cadangan wajib minimum (GWM)' },
      { id: 'D', text: 'Menambah pencetakan uang kartal untuk dibagikan kepada bank umum' },
      { id: 'E', text: 'Melonggarkan syarat pemberian kredit konsumtif' },
    ],
    correctAnswers: ['C'],
    explanation:
      'Kebijakan moneter kontraktif (tight money policy) menahan jumlah uang beredar dengan menaikkan suku bunga acuan, menaikkan Giro Wajib Minimum (GWM), dan menjual SBI/SBN.',
  },
  {
    id: 'extra-lk-3',
    sourceClass: 'Latihan',
    topicId: 'literasi-keuangan',
    topicName: 'Literasi Keuangan, OJK & Pasar Modal',
    type: 'pgk',
    prompt:
      'Ibu Sinta ingin menabung sekaligus berinvestasi secara aman melalui produk lembaga jasa keuangan legal. Manakah pernyataan yang benar mengenai perbedaan produk dan lembaga keuangan di Indonesia … .',
    options: [
      { id: 'A', text: 'Tabungan dan deposito di bank umum dijamin oleh Lembaga Penjamin Simpanan (LPS) sesuai ketentuan.' },
      { id: 'B', text: 'Pemegang saham berhak memperoleh pembagian dividen serta potensi capital gain.' },
      { id: 'C', text: 'Pemegang obligasi berperan sebagai pemberi pinjaman yang menerima imbal hasil berupa kupon bunga tetap.' },
      { id: 'D', text: 'Pinjaman online ilegal tanpa izin OJK diawasi langsung oleh Bank Indonesia dan dijamin LPS.' },
      { id: 'E', text: 'Reksa dana cocok bagi pemula karena dana dikelola oleh Manajer Investasi berizin OJK.' },
    ],
    correctAnswers: ['A', 'B', 'C', 'E'],
    explanation:
      'LPS menjamin simpanan bank (A), saham memberi dividen/capital gain (B), obligasi memberi kupon (C), dan reksa dana dikelola Manajer Investasi resmi (E). Pinjol ilegal tidak diawasi/dijamin negara.',
  },
  {
    id: 'extra-lk-4',
    sourceClass: 'Latihan',
    topicId: 'literasi-keuangan',
    topicName: 'Literasi Keuangan, OJK & Pasar Modal',
    type: 'bs',
    prompt:
      'Menjaga stabilitas nilai rupiah, mengatur kelancaran sistem pembayaran, serta menetapkan kebijakan moneter merupakan tiga tugas utama Bank Indonesia sebagai Bank Sentral.',
    correctAnswers: ['Benar'],
    explanation:
      'Bank Indonesia memiliki tujuan tunggal menjaga kestabilan nilai rupiah melalui tiga pilar: kebijakan moneter, sistem pembayaran, dan stabilitas sistem keuangan/makroprudensial (Benar).',
  },
  {
    id: 'extra-lk-5',
    sourceClass: 'Latihan',
    topicId: 'literasi-keuangan',
    topicName: 'Literasi Keuangan, OJK & Pasar Modal',
    type: 'bs',
    prompt:
      'Dalam anggaran keuangan pribadi yang sehat, biaya cicilan utang konsumtif sebaiknya lebih besar dari 70% total pendapatan bulanan agar cepat lunas.',
    correctAnswers: ['Salah'],
    explanation:
      'Rasio utang sehat idealnya maksimal sekitar 30% dari penghasilan bulanan; jika di atas 70% akan mengganggu kebutuhan pokok dan dana darurat (Salah).',
  },
  // --- BAB 5: Pendapatan Nasional & Kesenjangan Ekonomi ---
  {
    id: 'extra-pn-1',
    sourceClass: 'Latihan',
    topicId: 'pendapatan-nasional',
    topicName: 'Pendapatan Nasional & Kesenjangan Ekonomi',
    type: 'pg',
    prompt:
      'Perhatikan Kurva Lorenz berikut! Jika kurva bergeser semakin menjauh dari garis pemerataan sempurna (dari Kurva A ke Kurva B), kesimpulan yang tepat adalah … .',
    visual: {
      type: 'lorenz-curve',
      title: 'Kurva Lorenz: Distribusi Pendapatan Nasional',
    },
    options: [
      { id: 'A', text: 'Rasio Gini mendekati angka 0 dan distribusi pendapatan makin merata' },
      { id: 'B', text: 'Ketimpangan distribusi pendapatan makin melebar dan Rasio Gini mendekati angka 1' },
      { id: 'C', text: 'Seluruh penduduk memperoleh pendapatan per kapita yang sama persis' },
      { id: 'D', text: 'Pertumbuhan PDB riil meningkat dua kali lipat secara otomatis' },
      { id: 'E', text: 'Tingkat pengangguran terbuka turun di bawah empat persen' },
    ],
    correctAnswers: ['B'],
    explanation:
      'Semakin cembung/jauh Kurva Lorenz dari garis diagonal pemerataan sempurna, semakin besar luas daerah ketimpangan sehingga Rasio Gini mendekati 1 (ketimpangan tinggi).',
  },
  {
    id: 'extra-pn-2',
    sourceClass: 'Latihan',
    topicId: 'pendapatan-nasional',
    topicName: 'Pendapatan Nasional & Kesenjangan Ekonomi',
    type: 'pg',
    prompt:
      'Perhatikan tabel pendapatan nasional dan jumlah penduduk dua negara berikut. Berdasarkan tabel tersebut, pernyataan yang benar tentang pendapatan per kapita adalah … .',
    visual: {
      type: 'table',
      title: 'Perbandingan PNB dan Jumlah Penduduk Negara Alpha vs Beta',
      table: {
        headers: ['Negara', 'PNB (Juta USD)', 'Jumlah Penduduk (Juta Jiwa)'],
        rows: [
          ['Alpha', '480.000', '80'],
          ['Beta', '600.000', '150'],
        ],
      },
    },
    options: [
      { id: 'A', text: 'Pendapatan per kapita Beta lebih tinggi karena PNB totalnya lebih besar' },
      { id: 'B', text: 'Pendapatan per kapita Alpha sebesar USD 6.000 lebih tinggi daripada Beta sebesar USD 4.000' },
      { id: 'C', text: 'Pendapatan per kapita Alpha dan Beta sama persis' },
      { id: 'D', text: 'Pendapatan per kapita Beta adalah USD 6.000 per jiwa' },
      { id: 'E', text: 'Jumlah penduduk tidak memengaruhi perhitungan pendapatan per kapita' },
    ],
    correctAnswers: ['B'],
    explanation:
      'Pendapatan per kapita = PNB / Jumlah Penduduk. Alpha = 480.000 / 80 = USD 6.000; Beta = 600.000 / 150 = USD 4.000.',
  },
  {
    id: 'extra-pn-3',
    sourceClass: 'Latihan',
    topicId: 'pendapatan-nasional',
    topicName: 'Pendapatan Nasional & Kesenjangan Ekonomi',
    type: 'pgk',
    prompt:
      'Dalam menghitung pendapatan nasional dengan pendekatan produksi (nilai tambah / value added), mengapa kita hanya menjumlahkan nilai tambah di setiap tahapan produksi … .',
    options: [
      { id: 'A', text: 'Agar terhindar dari perhitungan ganda (double counting).' },
      { id: 'B', text: 'Karena nilai bahan baku antara sudah tercakup dalam harga barang jadi.' },
      { id: 'C', text: 'Agar nilai PDB tidak menggelembung melebihi output riil sebenarnya.' },
      { id: 'D', text: 'Karena pajak tidak langsung sudah dihitung pada tahap konsumen akhir.' },
      { id: 'E', text: 'Agar transfer payment pemerintah ikut masuk sebagai output produksi.' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    explanation:
      'Metode produksi menghitung nilai tambah (value added) tiap sektor agar tidak terjadi double counting bahan baku antara (A, B, C). Transfer payment tidak masuk perhitungan PDB.',
  },
  {
    id: 'extra-pn-4',
    sourceClass: 'Latihan',
    topicId: 'pendapatan-nasional',
    topicName: 'Pendapatan Nasional & Kesenjangan Ekonomi',
    type: 'bs',
    prompt:
      'Produk Domestik Bruto (PDB/GDP) menghitung seluruh nilai barang dan jasa akhir yang dihasilkan oleh faktor produksi yang berada di dalam batas wilayah suatu negara, termasuk oleh perusahaan asing yang beroperasi di negara tersebut.',
    correctAnswers: ['Benar'],
    explanation:
      'PDB menganut konsep kewilayahan/teritorial: seluruh produksi barang dan jasa akhir di dalam wilayah negara (WNI maupun WNA di dalam negeri) dihitung ke PDB (Benar).',
  },
  // --- BAB 7: Pembangunan Ekonomi, Pertumbuhan & Kemiskinan ---
  {
    id: 'extra-pe-1',
    sourceClass: 'Latihan',
    topicId: 'pembangunan-ekonomi',
    topicName: 'Pembangunan Ekonomi, Pertumbuhan & Kemiskinan',
    type: 'pg',
    prompt:
      'Perhatikan grafik laju pertumbuhan PDB riil dan laju inflasi Negara Nusantara selama 2022–2025! Berdasarkan grafik tersebut, kondisi ekonomi tahun 2024 ditandai oleh … .',
    visual: {
      type: 'growth-inflation-chart',
      title: 'Grafik Pertumbuhan PDB Riil vs Inflasi Negara Nusantara (2022–2025)',
    },
    options: [
      { id: 'A', text: 'Pertumbuhan PDB melampaui laju inflasi sehingga daya beli riil cenderung terjaga' },
      { id: 'B', text: 'Terjadi resesi berat dengan pertumbuhan PDB negatif' },
      { id: 'C', text: 'Hiperinflasi di atas 50% yang melumpuhkan ekonomi' },
      { id: 'D', text: 'Inflasi lebih tinggi daripada pertumbuhan PDB sehingga kesejahteraan turun' },
      { id: 'E', text: 'Tidak ada aktivitas produksi maupun konsumsi masyarakat' },
    ],
    correctAnswers: ['A'],
    explanation:
      'Pada 2024 pertumbuhan PDB riil (5,3%) lebih tinggi daripada inflasi (2,4%), menunjukkan ekspansi ekonomi yang sehat dengan tekanan harga terkendali.',
  },
  {
    id: 'extra-pe-2',
    sourceClass: 'Latihan',
    topicId: 'pembangunan-ekonomi',
    topicName: 'Pembangunan Ekonomi, Pertumbuhan & Kemiskinan',
    type: 'pg',
    prompt:
      'Jika PDB riil suatu negara pada tahun 2024 adalah Rp 2.000 triliun dan meningkat menjadi Rp 2.110 triliun pada tahun 2025, maka laju pertumbuhan ekonomi tahun 2025 adalah … .',
    options: [
      { id: 'A', text: '4,5%' },
      { id: 'B', text: '5,0%' },
      { id: 'C', text: '5,2%' },
      { id: 'D', text: '5,5%' },
      { id: 'E', text: '11,0%' },
    ],
    correctAnswers: ['D'],
    explanation:
      'Laju pertumbuhan ekonomi = ((PDB_t - PDB_{t-1}) / PDB_{t-1}) × 100% = ((2.110 - 2.000) / 2.000) × 100% = (110 / 2.000) × 100% = 5,5%.',
  },
  {
    id: 'extra-pe-3',
    sourceClass: 'Latihan',
    topicId: 'pembangunan-ekonomi',
    topicName: 'Pembangunan Ekonomi, Pertumbuhan & Kemiskinan',
    type: 'pgk',
    prompt:
      'Kebijakan fiskal pemerintah melalui APBN dapat digunakan untuk mempercepat pembangunan ekonomi sekaligus menekan kemiskinan. Instrumen kebijakan fiskal yang tepat adalah … .',
    options: [
      { id: 'A', text: 'Mengalokasikan anggaran infrastruktur jalan, sekolah, dan puskesmas di daerah tertinggal.' },
      { id: 'B', text: 'Memberikan subsidi energi atau bantuan sosial tepat sasaran bagi keluarga miskin.' },
      { id: 'C', text: 'Menerapkan tarif pajak progresif agar wajib pajak berpenghasilan tinggi berkontribusi lebih adil.' },
      { id: 'D', text: 'Menaikkan Giro Wajib Minimum (GWM) bagi seluruh bank umum.' },
      { id: 'E', text: 'Mengurangi suku bunga acuan transaksi pasar uang antarbank.' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    explanation:
      'Kebijakan fiskal menggunakan instrumen belanja negara (A, B) dan perpajakan (C). GWM dan suku bunga acuan merupakan instrumen kebijakan moneter Bank Sentral.',
  },
  {
    id: 'extra-pe-4',
    sourceClass: 'Latihan',
    topicId: 'pembangunan-ekonomi',
    topicName: 'Pembangunan Ekonomi, Pertumbuhan & Kemiskinan',
    type: 'bs',
    prompt:
      'Indeks Pembangunan Manusia (IPM) mengukur keberhasilan pembangunan suatu negara berdasarkan tiga dimensi utama: umur panjang dan hidup sehat, pengetahuan (pendidikan), serta standar hidup layak.',
    correctAnswers: ['Benar'],
    explanation:
      'IPM/HDI yang disusun UNDP memang menggabungkan dimensi kesehatan (angka harapan hidup), pendidikan (harapan & rata-rata lama sekolah), serta pengeluaran per kapita layak (Benar).',
  },
  {
    id: 'extra-pe-5',
    sourceClass: 'Latihan',
    topicId: 'pembangunan-ekonomi',
    topicName: 'Pembangunan Ekonomi, Pertumbuhan & Kemiskinan',
    type: 'bs',
    prompt:
      'Kemiskinan absolut adalah kondisi ketika seseorang tetap mampu memenuhi kebutuhan sandang, pangan, dan papan minimum, namun merasa miskin karena melihat rumah tetangganya jauh lebih mewah.',
    correctAnswers: ['Salah'],
    explanation:
      'Kondisi tersebut adalah kemiskinan relatif. Kemiskinan absolut berarti pendapatan berada di bawah garis kemiskinan sehingga tidak mampu memenuhi kebutuhan dasar minimum (Salah).',
  },
];

export const ALL_QUESTIONS: Question[] = [
  ...PDF_CLASS_X_QUESTIONS,
  ...PDF_CLASS_XI_QUESTIONS,
  ...EXTRA_TOPIC_QUESTIONS,
];

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export const EXAM_PACKAGES: ExamPackage[] = [
  // ==========================================
  // TAB 1: UJIAN UTAMA / PSAS
  // ==========================================
  {
    id: 'psas-x-15',
    mode: 'psas',
    badgeLabel: 'PSAS Kelas X · Pilihan 15 Soal',
    title: 'Ujian Utama PSAS Kelas X (15 Soal Terpilih)',
    subtitle: 'Memuat nomor 3, 5, 6, 7, 12, 13, 14, 18, 19, 20, 22, 23, 28, 29, 30 dari naskah PDF Kelas X + kurva keseimbangan & rubrik resmi.',
    gradeLabel: 'Kelas X · 30 Menit',
    accentColor: 'amber',
    questionIds: [
      'x-3', 'x-5', 'x-6', 'x-7', 'x-12', 'x-13', 'x-14',
      'x-18', 'x-19', 'x-20', 'x-22', 'x-23', 'x-28', 'x-29', 'x-30',
    ],
  },
  {
    id: 'psas-xi-15',
    mode: 'psas',
    badgeLabel: 'PSAS Kelas XI Soshum · Pilihan 15 Soal',
    title: 'Ujian Utama PSAS Kelas XI Soshum (15 Soal Terpilih)',
    subtitle: 'Memuat nomor 2, 3, 4, 5, 18, 19, 20, 21, 22, 23, 24, 25, 28, 29, 30 dari naskah PDF XI Soshum + tabel BPS & rubrik resmi.',
    gradeLabel: 'Kelas XI Soshum · 30 Menit',
    accentColor: 'sky',
    questionIds: [
      'xi-2', 'xi-3', 'xi-4', 'xi-5', 'xi-18', 'xi-19', 'xi-20',
      'xi-21', 'xi-22', 'xi-23', 'xi-24', 'xi-25', 'xi-28', 'xi-29', 'xi-30',
    ],
  },
  {
    id: 'psas-x-full',
    mode: 'psas',
    badgeLabel: 'Naskah Lengkap PDF · Kelas X',
    title: 'PSAS Kelas X Lengkap (30 Soal PDF)',
    subtitle: 'Seluruh 30 soal dari naskah PSAS Ekonomi Kelas X (PG 1–9, PG Kompleks 10–17, Benar/Salah 18–25, Isian 26–30) dengan bobot resmi 75:25.',
    gradeLabel: 'Kelas X · 60 Menit',
    accentColor: 'pink',
    useOfficialRubricWeights: true,
    questionIds: PDF_CLASS_X_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'psas-xi-full',
    mode: 'psas',
    badgeLabel: 'Naskah Lengkap PDF · Kelas XI Soshum',
    title: 'PSAS Kelas XI Soshum Lengkap (30 Soal PDF)',
    subtitle: 'Seluruh 30 soal dari naskah PSAS Ekonomi Kelas XI Soshum (PG 1–9, PG Kompleks 10–17, Benar/Salah 18–25, Isian 26–30) dengan bobot resmi 75:25.',
    gradeLabel: 'Kelas XI Soshum · 60 Menit',
    accentColor: 'emerald',
    useOfficialRubricWeights: true,
    questionIds: PDF_CLASS_XI_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'psas-marathon',
    mode: 'psas',
    badgeLabel: 'Mode Maraton · X + XI Soshum',
    title: 'Maraton Gabungan Semua Soal PDF (60 Soal)',
    subtitle: 'Tantangan penuh seluruh 60 soal asli dari naskah PDF Kelas X dan Kelas XI Soshum untuk menguji ketahanan neraca otak!',
    gradeLabel: 'Semua Kelas · 120 Menit',
    accentColor: 'amber',
    questionIds: [
      ...PDF_CLASS_X_QUESTIONS.map((q) => q.id),
      ...PDF_CLASS_XI_QUESTIONS.map((q) => q.id),
    ],
  },

  // ==========================================
  // TAB 2: TUGAS TAMBAHAN PER MATERI (MIN 10 SOAL/BAB)
  // ==========================================
  {
    id: 'materi-konsep-dasar',
    mode: 'materi',
    badgeLabel: 'Bab 1 · Kelas X',
    title: 'Konsep Dasar Ilmu Ekonomi, Kelangkaan & Biaya Peluang',
    subtitle: 'Latihan terfokus kelangkaan, biaya peluang, skala prioritas, kurva PPC, dan sejarah pemikiran ekonomi.',
    gradeLabel: '11 Soal · 22 Menit',
    accentColor: 'amber',
    questionIds: [
      'x-1', 'x-2', 'x-7', 'extra-kd-1', 'x-10', 'x-11',
      'x-18', 'x-19', 'x-20', 'x-26', 'x-27',
    ],
  },
  {
    id: 'materi-masalah-sistem',
    mode: 'materi',
    badgeLabel: 'Bab 2 · Kelas X',
    title: 'Masalah Pokok, Sistem Ekonomi & Pelaku Ekonomi',
    subtitle: 'Membahas masalah klasik-modern, Circular Flow 4 sektor, sistem ekonomi campuran/komando, dan peran rumah tangga.',
    gradeLabel: '10 Soal · 20 Menit',
    accentColor: 'sky',
    questionIds: [
      'x-3', 'x-4', 'x-8', 'extra-ms-1', 'extra-ms-4',
      'extra-ms-2', 'x-22', 'x-23', 'extra-ms-3', 'x-30',
    ],
  },
  {
    id: 'materi-permintaan-penawaran',
    mode: 'materi',
    badgeLabel: 'Bab 3 · Kelas X',
    title: 'Permintaan, Penawaran, Elastisitas & Keseimbangan Pasar',
    subtitle: 'Hitung fungsi penawaran, titik ekuilibrium (Pe, Qe), grafik elastisitas harga, monopoli, hingga oligopoli.',
    gradeLabel: '12 Soal · 24 Menit',
    accentColor: 'pink',
    questionIds: [
      'x-5', 'x-6', 'x-9', 'extra-pp-1', 'x-12', 'x-15',
      'x-16', 'extra-pp-2', 'x-21', 'extra-pp-3', 'x-28', 'x-29',
    ],
  },
  {
    id: 'materi-literasi-keuangan',
    mode: 'materi',
    badgeLabel: 'Bab 4 · Kelas X',
    title: 'Literasi Keuangan, OJK, Bank Sentral & Pasar Modal',
    subtitle: 'Pengelolaan uang saku, saham vs obligasi, peran OJK & Bank Indonesia, kebijakan moneter, serta inflasi.',
    gradeLabel: '10 Soal · 20 Menit',
    accentColor: 'emerald',
    questionIds: [
      'extra-lk-1', 'extra-lk-2', 'x-13', 'x-14', 'x-17',
      'extra-lk-3', 'x-24', 'x-25', 'extra-lk-4', 'extra-lk-5',
    ],
  },
  {
    id: 'materi-pendapatan-nasional',
    mode: 'materi',
    badgeLabel: 'Bab 5 · Kelas XI Soshum',
    title: 'Pendapatan Nasional, PNB-NNI & Ketimpangan Ekonomi',
    subtitle: 'Hitung pendekatan pendapatan/pengeluaran, GNP ke NNI, pendapatan per kapita, serta analisis Kurva Lorenz.',
    gradeLabel: '10 Soal · 20 Menit',
    accentColor: 'amber',
    questionIds: [
      'xi-4', 'xi-5', 'xi-6', 'extra-pn-1', 'extra-pn-2',
      'xi-14', 'xi-15', 'extra-pn-3', 'xi-25', 'extra-pn-4',
    ],
  },
  {
    id: 'materi-ketenagakerjaan',
    mode: 'materi',
    badgeLabel: 'Bab 6 · Kelas XI Soshum',
    title: 'Ketenagakerjaan, TPAK, TPT & Jenis Pengangguran',
    subtitle: 'Analisis tabel BPS, hitung TPAK & TPT, setengah menganggur, pengangguran struktural/siklis/terselubung.',
    gradeLabel: '12 Soal · 24 Menit',
    accentColor: 'sky',
    questionIds: [
      'xi-1', 'xi-2', 'xi-3', 'xi-7', 'xi-8', 'xi-10',
      'xi-11', 'xi-12', 'xi-18', 'xi-19', 'xi-24', 'xi-29',
    ],
  },
  {
    id: 'materi-pembangunan-ekonomi',
    mode: 'materi',
    badgeLabel: 'Bab 7 · Kelas XI Soshum',
    title: 'Pembangunan Ekonomi, Pertumbuhan, Kebijakan Fiskal & Kemiskinan',
    subtitle: 'Bedakan pertumbuhan vs pembangunan, hitung pertumbuhan PDB riil, IPM, kebijakan fiskal APBN, dan kemiskinan.',
    gradeLabel: '10 Soal · 20 Menit',
    accentColor: 'pink',
    questionIds: [
      'extra-pe-1', 'extra-pe-2', 'xi-13', 'extra-pe-3',
      'xi-21', 'xi-22', 'xi-23', 'extra-pe-4', 'extra-pe-5', 'xi-30',
    ],
  },
];
