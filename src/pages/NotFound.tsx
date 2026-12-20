import { Home } from 'lucide-react';
import { Mascot } from '../components/illustrations/Mascot';
import { LinkButton } from '../components/ui/Button';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Halaman tidak ditemukan');
  return (
    <section className="mx-auto grid min-h-[60vh] max-w-xl place-items-center px-4 py-16 text-center">
      <div>
        <Mascot mood="think" className="mx-auto w-28" />
        <p className="mt-4 text-sm font-bold uppercase tracking-wider text-grape">404</p>
        <h1 className="mt-1 text-3xl font-extrabold">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-ink-soft">Halaman yang kamu cari mungkin sudah berpindah atau alamatnya kurang tepat.</p>
        <LinkButton to="/" className="mt-6" icon={<Home aria-hidden className="size-5" />}>
          Kembali ke Beranda
        </LinkButton>
      </div>
    </section>
  );
}
