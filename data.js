// Ubah file ini untuk mengganti teks dan foto portofolio.

const profile = {
  name: "Faisal Hasby Nuriansyah Abdullah",
  short: "Faisal Hasby",
  role: "Mahasiswa · Calon Developer · Pendaki Gunung",
  intro:
    "Lulusan terbaik jurusan IPS Sekolah Indonesia Singapura yang gemar belajar teknologi, aktif berorganisasi, dan menyukai petualangan di alam terbuka, dan sekarang Mahasiswa Semester 5 jurusan Teknik Informatika di Fakultas Ilmu Komputer dan Informatika Universitas Nurtanio Bandung.",
  photo: "images/profil.jpg",
  domicile: "Indonesia",
  focus: "Mengembangkan kemampuan pemrograman & web",
  email: "faisalhasby58@email.com",
  instagram: "https://instagram.com/",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
};

const education = [
  {
    level: "S1",
    school: "Universitas Nurtanio Bandung",
    major: "Teknik Informatika",
    period: "2024 – Sekarang ",
    highlight: "Aktif mengembangkan proyek pemrograman web dan mikrokontroler (Arduino/ESP8266), berperan di Divisi Eksternal HMIF UNNUR, serta berkontribusi dalam program KKN Tematik edukasi pengelolaan sampah masyarakat.",
  },
  {
    level: "SMA",
    school: "Sekolah Indonesia Singapura",
    major: "Ilmu Pengetahuan Sosial (IPS)",
    period: "2021 – 2024",
    highlight:
      "Siswa dengan nilai tertinggi lulusan Tahun Pelajaran 2023/2024 tingkat SMA IPS, serta Juara 3 Olimpiade Ekonomi KS2O 2023 se-Asia Tenggara.",
  },
  {
    level: "SMP",
    school: "SMPIT BAITUL ILMI",
    major: "Umum",
    period: "2018 – 2021",
    highlight: "Aktif dalam kegiatan ekstrakurikuler dan mulai mengenal dunia komputer.",
  },
];

const work = [
  {
    role: "Web Developer (Freelance)",
    org: "Proyek Pribadi",
    period: "2025 – Sekarang",
    points: [
      "Membangun website statis dan portofolio responsif.",
      "Mempelajari praktik terbaik desain antarmuka dan performa web.",
    ],
  },
];

const organization = [
  {
    role: "Anggota Paskibra",
    org: "Sekolah Indonesia Singapura",
    period: "2022 – 2023",
    points: [
      "Bertugas sebagai pasukan pengibar bendera pada upacara HUT RI.",
      "Melatih kedisiplinan, kekompakan, dan kepemimpinan tim.",
    ],
  },
  {
    role: "Anggota Komunitas Vespa",
    org: "Komunitas Skuter",
    period: "2024 – Sekarang",
    points: [
      "Mengikuti touring dan acara Pangandaran Lautan Scooter 2025.",
      "Menjalin kebersamaan dan solidaritas antaranggota.",
    ],
  },
];


const skills = [
  { name: "JavaScript", level: 75, category: "Bahasa Pemrograman" },
  { name: "TypeScript", level: 60, category: "Bahasa Pemrograman" },
  { name: "Python", level: 65, category: "Bahasa Pemrograman" },
  { name: "React", level: 65, category: "Framework/Library" },
  { name: "Tailwind CSS", level: 75, category: "Framework/Library" },
  { name: "Git & GitHub", level: 70, category: "Tools & Database" },
  { name: "MySQL", level: 55, category: "Tools & Database" },
  { name: "VS Code", level: 85, category: "Tools & Database" },
  { name: "HTML & CSS", level: 85, category: "Data/Web" },
  { name: "Excel & Analisis Data", level: 70, category: "Data/Web" },
];

const hobbies = [
  {
    icon: "mountain",
    title: "Mendaki Gunung",
    desc: "Telah mencapai puncak Gede, Sindoro, dan Slamet. Mendaki mengajarkan kesabaran dan rasa syukur.",
  },
  {
    icon: "bike",
    title: "Touring Vespa",
    desc: "Berkendara bersama komunitas menyusuri pantai dan kota—menikmati perjalanan, bukan hanya tujuan.",
  },
  {
    icon: "palette",
    title: "Seni Instalasi",
    desc: "Membuat karya rangkaian benang di atas jaring sebagai cara mengekspresikan ide secara visual.",
  },
  {
    icon: "code",
    title: "Ngoding",
    desc: "Memecahkan masalah lewat kode dan melihat ide berubah menjadi sesuatu yang bisa dipakai.",
  },
];


const gallery = [
  { src: "images/gunung_slamet.jpg", title: "Puncak Gunung Slamet", meta: "3.428 mdpl · Jawa Tengah", desc: "Berhasil mencapai atap Jawa Tengah setelah pendakian panjang.", category: "Dokumentasi/Hobi" },
  { src: "images/paskibra.jpg", title: "Tim Paskibra", meta: "Sekolah Indonesia Singapura", desc: "Foto bersama tim Paskibra setelah bertugas.", category: "Organisasi & Prestasi" },
  { src: "images/karya_instalasi.jpg", title: "Karya Instalasi Benang", meta: "Pameran karya", desc: "Instalasi rangkaian benang berwarna di atas jaring berbingkai kayu.", category: "Proyek & Karya" },
  { src: "images/sertifikat_lomba.jpg", title: "Juara 3 Olimpiade Ekonomi", meta: "KS2O 2023 · SILN se-Asia Tenggara", desc: "Piagam penghargaan Olimpiade Ekonomi tingkat SMA, Johor Bahru, November 2023.", category: "Organisasi & Prestasi" },
  { src: "images/gunung_sindoro.jpg", title: "Puncak Gunung Sindoro", meta: "3.153 mdpl · Jalur Kledung", desc: "Momen di puncak Sindoro dengan kawah di belakang.", category: "Dokumentasi/Hobi" },
  { src: "images/vespa_2.jpg", title: "Pangandaran Lautan Scooter", meta: "8–9 November 2025 · Pangandaran", desc: "Hadir di acara kumpul skuter terbesar di pesisir selatan.", category: "Dokumentasi/Hobi" },
  { src: "images/paskibra_3.jpg", title: "Upacara HUT RI", meta: "Pengibaran bendera", desc: "Dokumentasi pasukan saat pengibaran dan defile.", category: "Organisasi & Prestasi" },
  { src: "images/gunung_gede.jpg", title: "Puncak Gunung Gede", meta: "2.958 mdpl · Jawa Barat", desc: "Di atas awan pada pendakian Gunung Gede.", category: "Dokumentasi/Hobi" },
  { src: "images/sertifikat.jpg", title: "Lulusan Nilai Tertinggi", meta: "Tahun Pelajaran 2023/2024", desc: "Sertifikat penghargaan sebagai siswa dengan nilai tertinggi tingkat SMA IPS.", category: "Organisasi & Prestasi" },
  { src: "images/karya_instalasi_2.jpg", title: "Proses Pembuatan Karya", meta: "Studio kerja", desc: "Tahap awal merangkai pola pada jaring.", category: "Proyek & Karya" },
  { src: "images/vespa.jpg", title: "Touring Pantai", meta: "Bersama komunitas", desc: "Berhenti sejenak di tepi pantai saat touring Vespa.", category: "Dokumentasi/Hobi" },
  { src: "images/paskibra_2.jpg", title: "Bersama Pembina", meta: "Sekolah Indonesia Singapura", desc: "Foto tim Paskibra bersama pembina.", category: "Organisasi & Prestasi" },
  { src: "images/vespa_3.jpg", title: "Vespa Kesayangan", meta: "Dokumentasi hobi", desc: "Satu momen bersama Vespa di perjalanan.", category: "Dokumentasi/Hobi" },
];
