export type Lang = 'id' | 'en';
export type T = Record<Lang, string>;

/** Ubah kontak dan tautan di sini; seluruh halaman ikut berubah. */
export const contact = {
  email: 'hildasabri@yahoo.com',
  /** Isi format internasional tanpa tanda +, misalnya '62812xxxx', untuk memunculkan tombol WhatsApp. */
  whatsapp: '',
  linkedin: 'https://www.linkedin.com/in/hilda-sabri-sulistyo-25710321',
};

export const links = {
  portal: 'https://bisniswisata.co.id/',
  magazine: 'https://bisniswisata.co.id/e-magazine/',
  notes: 'https://bisniswisata.co.id/category/hildas-note/',
};

export const routes = {
  home: { en: '/', id: '/id/' },
  about: { en: '/about/', id: '/id/tentang/' },
  journey: { en: '/healing-traveling/', id: '/id/healing-traveling/' },
  invite: { en: '/work-with-hilda/', id: '/id/kerja-sama/' },
} satisfies Record<string, T>;
export type RouteKey = keyof typeof routes;

export const nav: { key: RouteKey; label: T }[] = [
  { key: 'about', label: { id: 'Tentang', en: 'About' } },
  { key: 'journey', label: { id: 'Healing & Traveling', en: 'Healing & Traveling' } },
  { key: 'invite', label: { id: 'Kerja sama', en: 'Work with Hilda' } },
];

export function mailto(subject: string, body = '') {
  const q = [`subject=${encodeURIComponent(subject)}`];
  if (body) q.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${contact.email}?${q.join('&')}`;
}

export const journeyMail: T = {
  id: mailto('Healing & Traveling', 'Halo Ibu Hilda,\n\nSaya tertarik dengan program Healing & Traveling.\n\nNama:\nNegara asal:\nBulan yang diinginkan:\nJumlah peserta:\nPertanyaan:\n'),
  en: mailto('Healing & Traveling', 'Dear Hilda,\n\nI am interested in Healing & Traveling.\n\nName:\nHome country:\nPreferred month:\nNumber of people:\nQuestions:\n'),
};
export const inviteMail: T = {
  id: mailto('Undangan untuk Hilda Sabri', 'Halo Ibu Hilda,\n\nNama dan lembaga:\nAcara atau kebutuhan:\nTanggal dan tempat:\nPeserta:\n'),
  en: mailto('Invitation for Hilda Sabri', 'Dear Hilda,\n\nName and organisation:\nEvent or request:\nDate and place:\nAudience:\n'),
};
