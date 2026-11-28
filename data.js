/*
  DATA UNDANGAN ASA & AMRIZAL (v3)
  Ubah isi file ini saja.
  Format tanggal: "TAHUN-BULAN-TANGGALTJAM:MENIT:00+07:00" (+07:00 = WIB)
*/
window.UNDANGAN = {
  wanita: {
    panggilan: "Asa",
    lengkap: "Asa Nursiwi Widodo",
    keterangan: "Putri kedua dari",
    orangTua: "Bapak Widodo & Ibu Sukarti",
    instagram: "asnrsw17",
    foto: "assets/img/asa.jpg"
  },
  pria: {
    panggilan: "Amrizal",
    lengkap: "Rizki Amrizal",
    keterangan: "Putra kedua dari",
    orangTua: "Bapak Ahmad Suhadi & Ibu Nurhayati",
    instagram: "am_senter",
    foto: "assets/img/amrizal.jpg"
  },
  inisial: "AA",
  tempatSingkat: "Bukit Daun, Kediri", // tampil di cover
  namaHariMinggu: "Ahad",
  hashtag: "#AManahUntukAsa",

  // Tanggal utama untuk cover dan hitung mundur (mulai akad)
  tanggalUtama: "2027-01-03T08:30:00+07:00",

  acara: [
    {
      nama: "Akad Nikah",
      mulai: "2027-01-03T08:30:00+07:00",
      selesai: "2027-01-03T10:00:00+07:00",
      jamPasti: true,
      zona: "WIB",
      tempat: "Godhong Resto, Bukit Daun Hotel & Resort",
      alamat: "Jl. Argowilis No. 777, Bajang, Kec. Semen, Kabupaten Kediri, Jawa Timur 64161",
      maps: "https://maps.app.goo.gl/zM2ttkha91cMzVjN8"
    },
    {
      nama: "Resepsi",
      mulai: "2027-01-03T11:00:00+07:00",
      selesai: "2027-01-03T14:00:00+07:00",
      jamPasti: true,
      zona: "WIB",
      tempat: "Godhong Resto, Bukit Daun Hotel & Resort",
      alamat: "Jl. Argowilis No. 777, Bajang, Kec. Semen, Kabupaten Kediri, Jawa Timur 64161",
      maps: "https://maps.app.goo.gl/zM2ttkha91cMzVjN8"
    }
  ],

  // Cerita bergambar. Foto sudah dipotong persegi dan disetarakan warnanya. ikon = nama ikon di ikon.js.
  cerita: [
    { waktu: "2019", judul: "Pertama Kali Bertemu", foto: "cerita-1.jpg", ikon: "kampus",
      isi: "Jalan kami pertama kali bersinggungan di Teknik Industri ITS, Surabaya. Waktu itu kami hanya dua mahasiswa yang saling menyapa di sela jadwal kuliah, tanpa tahu perkenalan sederhana itu akan berlanjut sejauh ini." },
    { waktu: "2019 – 2023", judul: "Teman Dekat Selama Kuliah", foto: "cerita-2.jpg", ikon: "buku",
      isi: "Empat tahun kami lewati sebagai teman dekat: mengerjakan tugas bersama, belajar menjelang ujian, lalu melepas penat bersama teman-teman. Saat pandemi Covid-19 memindahkan kuliah ke layar, kami tetap saling menemani lewat panggilan video hingga tiba di hari wisuda." },
    { waktu: "September 2023", judul: "Wisuda Bersama", foto: "cerita-3.jpg", ikon: "toga",
      isi: "Kami mengenakan toga di hari yang sama. Satu babak selesai, dan kami saling memberi selamat sebagai sahabat yang sudah berjuang berdampingan sejak awal kuliah." },
    { waktu: "2 Agustus 2025", judul: "Awal Mula Jadian", foto: "cerita-4.jpg", ikon: "hati",
      isi: "Setelah bertahun-tahun bersahabat, kami memutuskan untuk melangkah bersama, walaupun saat itu terpisah jarak Jakarta – Bandung. Kami tahu jalannya tidak selalu mudah, dan kami tetap memilih untuk mencobanya." },
    { waktu: "2025 – 2026", judul: "Menjalani LDR", foto: "cerita-5.jpg", ikon: "video",
      isi: "Setiap dua minggu sekali, salah satu dari kami menempuh perjalanan Bandung – Jakarta, bergantian. Di antara pertemuan, panggilan video menjadi tempat kami bercerita tentang hari masing-masing. Dari jarak itu kami belajar sabar dan saling percaya." },
    { waktu: "16 Agustus 2026", judul: "Lamaran", foto: "cerita-6.jpg", ikon: "cincin",
      isi: "Amrizal bersama keluarga datang ke Kediri untuk menyampaikan niat baiknya kepada keluarga Asa. Niat itu diterima, dan sejak hari itu kami mulai menyiapkan hari yang kini ingin kami bagikan bersama Anda." }
  ],

  galeri: [
    "galeri-01.jpg", "galeri-02.jpg", "galeri-03.jpg", "galeri-04.jpg", "galeri-05.jpg",
    "galeri-06.jpg", "galeri-07.jpg", "galeri-08.jpg", "galeri-09.jpg", "galeri-10.jpg",
    "galeri-11.jpg", "galeri-12.jpg"
  ],

  // Kosong = amplop digital disembunyikan.
  rekening: [
    { bank: "Bank Mandiri", logo: "mandiri", nomor: "1710014799707", atasNama: "Asa Nursiwi Widodo" },
    { bank: "Bank BRI", logo: "bri", nomor: "384101029469539", atasNama: "Rizki Amrizal" }
  ],
  alamatKado: "Jl. Teratai No. 53, Ngampel, Kec. Mojoroto, Kota Kediri, Jawa Timur 64112",

  musik: "assets/audio/lagu.mp3",
  kreditLagu: "A Thousand Years – Christina Perri",

  // RSVP: isi dengan URL Web App Google Apps Script (berakhiran /exec).
  RSVP_ENDPOINT: "https://script.google.com/macros/s/AKfycbwsBxz1tBAagGrIjHohsgM0mZRkx_gwDPRLuOF4orzjshIqPj50fEmB_MNQrN5U-KML/exec",
  whatsappRSVP: "",
  maksTamu: 2,
  batasRSVP: "2026-12-31T23:59:59+07:00"
};
