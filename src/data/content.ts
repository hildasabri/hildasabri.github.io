import type { T } from './site';

export const career: { years: T; span: number; title: string; text: T }[] = [
  { years: { id: '1979–1984', en: '1979–1984' }, span: 6, title: 'Hai, Spionase, Dewi',
    text: { id: 'Magang, lalu menjadi reporter majalah.', en: 'Intern, then magazine reporter.' } },
  { years: { id: '1985–2013', en: '1985–2013' }, span: 28, title: 'Bisnis Indonesia',
    text: { id: 'Wartawan senior di harian ekonomi nasional selama 28 tahun.', en: 'Senior journalist at the national business daily for 28 years.' } },
  { years: { id: '2013–kini', en: '2013–now' }, span: 13, title: 'Bisnis Wisata',
    text: { id: 'Mendirikan dan memimpin portal berita pariwisata serta majalah digital ExPlore!', en: 'Founder and editor-in-chief of the tourism news portal and the ExPlore! e-magazine.' } },
];

export const writing: { title: string; gloss: string; date: T; url: string }[] = [
  { title: 'Saatnya Menggarap Wisata Perbatasan dengan Optimal', gloss: 'Time to take border tourism seriously', date: { id: 'Juni 2026', en: 'June 2026' }, url: 'https://bisniswisata.co.id/saatnya-menggarap-wisata-perbatasan-dengan-optimal/' },
  { title: 'Pulau Con Dao, Hidden Gem Vietnam Sekaligus Makam para Martir', gloss: 'Con Dao, a Vietnamese hidden gem and resting place of martyrs', date: { id: 'April 2026', en: 'April 2026' }, url: 'https://bisniswisata.co.id/pulau-con-dao-hidden-gem-vietnam-sekaligus-makam-para-martir/' },
  { title: 'Dua Dapur, Apa Maksudnya?', gloss: 'Two kitchens: what does that mean?', date: { id: 'Agustus 2025', en: 'August 2025' }, url: 'https://bisniswisata.co.id/dua-dapur-apa-maksudnya/' },
  { title: 'Muslim Friendly Tourism vs Halal Tourism', gloss: 'How the two ideas differ', date: { id: 'Oktober 2024', en: 'October 2024' }, url: 'https://bisniswisata.co.id/muslim-friendly-tourism-vs-halal-tourism/' },
  { title: 'Penglipuran untuk Dunia', gloss: 'Returning to the Balinese village of Penglipuran', date: { id: 'September 2018', en: 'September 2018' }, url: 'https://bisniswisata.co.id/penglipuran-untuk-dunia/' },
];

export const days: { title: T; text: T }[] = [
  { title: { id: 'Diterima', en: 'Belonging' }, text: { id: 'Saya diterima, dan menjadi bagian dari umat yang lebih besar.', en: 'I am accepted, and I am part of a greater ummah.' } },
  { title: { id: 'Pemulihan', en: 'Healing' }, text: { id: 'Saya boleh mengolah perasaan dan merawat diri setelah perubahan besar dalam hidup.', en: 'I am allowed to process my emotions and take care of myself after a major life change.' } },
  { title: { id: 'Perenungan', en: 'Reflection' }, text: { id: 'Saya melambat, merenung, berdoa, dan mendengarkan diri sendiri.', en: 'I slow down, reflect, pray, and listen to my inner self.' } },
  { title: { id: 'Tubuh dan salat', en: 'Body and prayer' }, text: { id: 'Salat bukan sekadar ritual, tetapi pengalaman raga dan jiwa.', en: 'Prayer is not just a ritual, but a physical and spiritual experience.' } },
  { title: { id: 'Kebersamaan', en: 'Community' }, text: { id: 'Saya tidak sendiri. Ada mualaf lain dan komunitas Muslim yang memahami perjalanan saya.', en: 'I am not alone. There are other new Muslims, and a community that understands my journey.' } },
  { title: { id: 'Bekal pulang', en: 'Taking it home' }, text: { id: 'Saya merangkum semua pengalaman dan bersiap untuk keseharian di rumah.', en: 'I bring my experiences together and prepare for daily life back home.' } },
  { title: { id: 'Dari Jakarta ke rumah', en: 'From Jakarta to home' }, text: { id: 'Salat Subuh terakhir bersama, lalu pulang membawa persahabatan dan makna baru.', en: 'One last Fajr prayer together, then home with new connections and deeper meaning.' } },
];

export const includes: T[] = [
  { id: 'Homestay selama 6 malam', en: '6 nights of homestay accommodation' },
  { id: 'Makan 3 kali sehari', en: '3 meals per day' },
  { id: 'Mobil pribadi dan kereta cepat Whoosh', en: 'Private car and the Whoosh high-speed train' },
  { id: 'Tiket masuk semua tempat dalam program', en: 'Entrance fees to every destination in the programme' },
  { id: 'Sesi bersama pelatih dan ahli', en: 'Training with experts and coaches' },
  { id: 'Pengalaman hidup bersama warga setempat', en: 'Local living experience in Indonesia' },
];

export const places: { name: T; where: T }[] = [
  { name: { id: 'Masjid Istiqlal', en: 'Istiqlal Mosque' }, where: { id: 'Jakarta', en: 'Jakarta' } },
  { name: { id: 'Masjid Al-Ikhlas', en: 'Al-Ikhlas Mosque' }, where: { id: 'PIK, Jakarta', en: 'PIK, Jakarta' } },
  { name: { id: 'Museum Al-Qur’an', en: 'Al-Qur’an Museum' }, where: { id: 'Ancol, Jakarta', en: 'Ancol, Jakarta' } },
  { name: { id: 'Perenungan di alam terbuka', en: 'Nature reflection' }, where: { id: 'PIK, Jakarta', en: 'PIK, Jakarta' } },
  { name: { id: 'Jajanan kaki lima halal', en: 'Halal street food' }, where: { id: 'Jakarta', en: 'Jakarta' } },
  { name: { id: 'Program kesehatan mental', en: 'Mental health programme' }, where: { id: 'Jakarta', en: 'Jakarta' } },
  { name: { id: 'Klinik pelatihan salat dan kesehatan', en: 'Shalat coaching clinic and health' }, where: { id: 'Bandung', en: 'Bandung' } },
];

export const talks: { year: string; text: T }[] = [
  { year: '2025', text: { id: 'Kota Ho Chi Minh, Vietnam', en: 'Ho Chi Minh City, Vietnam' } },
  { year: '2025', text: { id: 'Hotel Java Lotus, Jember (juga 2022)', en: 'Java Lotus Hotel, Jember (also 2022)' } },
  { year: '2024', text: { id: 'Sunway Lagoon, Malaysia', en: 'Sunway Lagoon, Malaysia' } },
  { year: '2023', text: { id: 'Banjarmasin, Kalimantan Selatan', en: 'Banjarmasin, South Kalimantan' } },
  { year: '2022', text: { id: 'Komunitas Wanita Pengusaha Brunei Darussalam', en: 'Brunei Darussalam Women Entrepreneurs Community' } },
  { year: '2022', text: { id: 'Seminar Pariwisata Nasional, Kendari', en: 'National Tourism Seminar, Kendari' } },
];

export const roles: { group: T; items: { years: T; text: T }[] }[] = [
  { group: { id: 'Organisasi', en: 'Organisations' }, items: [
    { years: { id: '2024–kini', en: '2024–now' }, text: { id: 'Ketua Forum Dialog Pariwisata (FDP) Halal', en: 'Chair, Halal Tourism Dialogue Forum (FDP Halal)' } },
    { years: { id: '2018–2023', en: '2018–2023' }, text: { id: 'Ketua Departemen Pariwisata, Persatuan Wartawan Indonesia (PWI) Pusat', en: 'Chair, Tourism Department, Indonesian Journalists Association (PWI) national board' } },
    { years: { id: '2014–kini', en: '2014–now' }, text: { id: 'Wakil Ketua Hubungan Antarlembaga, Forum Komunikasi Alumni ESQ 165', en: 'Vice Chair for Inter-Institutional Affairs, ESQ 165 Alumni Communication Forum' } },
    { years: { id: 'Sejak 1990-an', en: 'Since the 1990s' }, text: { id: 'Salah satu pendiri Forum Dialog Pariwisata; pendiri dan penasihat Forum Wartawan Pariwisata dan Ekonomi Kreatif (Forwaparekraf)', en: 'Co-founder of the Tourism Dialogue Forum; founder of and adviser to the Tourism and Creative Economy Journalists Forum (Forwaparekraf)' } },
  ] },
  { group: { id: 'Juri dan tim ahli', en: 'Juries and expert teams' }, items: [
    { years: { id: '2018', en: '2018' }, text: { id: 'Anggota Tim Percepatan Pembangunan Wisata Perdesaan dan Perkotaan, Kementerian Pariwisata', en: 'Member, Acceleration Team for Rural and Urban Tourism Development, Ministry of Tourism' } },
    { years: { id: '2009–2019', en: '2009–2019' }, text: { id: 'Juri nasional Lomba Desa Wisata dan Kelompok Sadar Wisata', en: 'National judge, Tourism Village and Tourism Awareness Group competitions' } },
    { years: { id: '2015–2016', en: '2015–2016' }, text: { id: 'Juri Lomba Artikel Wisata Bahari Nasional', en: 'Judge, National Marine Tourism Article Competition' } },
  ] },
  { group: { id: 'Buku', en: 'Books' }, items: [
    { years: { id: 'Penulis', en: 'Author' }, text: { id: 'Sapta Nirwandar, Birokrat Wirausaha', en: 'Sapta Nirwandar, Birokrat Wirausaha (Entrepreneurial Bureaucrat)' } },
    { years: { id: 'Penulis bersama', en: 'Co-author' }, text: { id: 'The Mindset of 100 Successful Billionaires, bersama Merry Riana, James Gwee, Andrie Wongso, dan lainnya', en: 'The Mindset of 100 Successful Billionaires, with Merry Riana, James Gwee, Andrie Wongso and others' } },
  ] },
  { group: { id: 'Pendidikan', en: 'Education' }, items: [
    { years: { id: '1998', en: '1998' }, text: { id: 'Magister Manajemen, Universitas Budi Luhur', en: 'Master of Management, Budi Luhur University' } },
    { years: { id: '1983', en: '1983' }, text: { id: 'Sarjana Bahasa Prancis, IKIP Jakarta', en: 'Bachelor’s degree in French, IKIP Jakarta' } },
  ] },
];
