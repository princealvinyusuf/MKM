import {
  Home,
  BookHeart,
  Clock4,
  BellRing,
  HelpCircle,
  Backpack,
  Trophy,
  MessageCircleHeart,
  ClipboardCheck,
  Info,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  short: string;
  description: string;
  Icon: LucideIcon;
  group: 'Mulai' | 'Belajar' | 'Coba & Interaksi' | 'Lainnya';
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Beranda', short: 'Beranda', description: 'Inti kampanye dalam sekilas', Icon: Home, group: 'Mulai' },
  { to: '/kenali', label: 'Kenali Menstruasi', short: 'Kenali', description: 'Dasar MKM, produk, kebersihan', Icon: BookHeart, group: 'Belajar' },
  { to: '/kenapa-4-jam', label: 'Kenapa Sekitar 4 Jam?', short: 'Kenapa 4 Jam', description: 'Pesan utama & timeline', Icon: Clock4, group: 'Belajar' },
  { to: '/tips', label: 'Tips Saat Beraktivitas', short: 'Tips', description: 'Sekolah, kuliah, kerja, bepergian', Icon: Backpack, group: 'Belajar' },
  { to: '/pengingat', label: 'Pengingat Ganti Pembalut', short: 'Pengingat', description: 'Timer 4 jam sukarela', Icon: BellRing, group: 'Coba & Interaksi' },
  { to: '/mitos-fakta', label: 'Mitos atau Fakta?', short: 'Kuis', description: 'Kuis 8 pernyataan', Icon: HelpCircle, group: 'Coba & Interaksi' },
  { to: '/cerita', label: 'Ruang Cerita', short: 'Cerita', description: 'Cerita interaktif & video', Icon: MessageCircleHeart, group: 'Coba & Interaksi' },
  { to: '/tantangan', label: 'Tantangan Peduli Diri', short: 'Tantangan', description: 'Mini-challenge tanpa tekanan', Icon: Trophy, group: 'Coba & Interaksi' },
  { to: '/evaluasi', label: 'Evaluasi Kampanye', short: 'Evaluasi', description: 'Beri pendapat (sukarela, anonim)', Icon: ClipboardCheck, group: 'Lainnya' },
  { to: '/tentang', label: 'Tentang & Sumber', short: 'Tentang', description: 'Latar belakang, KAP, Fogg, rujukan', Icon: Info, group: 'Lainnya' },
  { to: '/privasi', label: 'Privasi & Data Lokal', short: 'Privasi', description: 'Apa yang disimpan & cara menghapus', Icon: ShieldCheck, group: 'Lainnya' },
];

export const DESKTOP_NAV = ['/kenali', '/kenapa-4-jam', '/tips', '/mitos-fakta', '/cerita', '/tantangan'];
export const MOBILE_TABS = ['/', '/kenali', '/pengingat', '/mitos-fakta'];

export function navItem(to: string): NavItem {
  return NAV_ITEMS.find((n) => n.to === to)!;
}
