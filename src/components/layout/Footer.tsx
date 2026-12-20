import { Link } from 'react-router';
import { ShieldCheck } from 'lucide-react';
import { campaign } from '../../config/campaign';
import { Logo } from './Logo';
import { SURVEY } from '../../content/survey';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-ink/5 bg-white pb-24 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-ink-soft">
            Kampanye sosial tentang kebiasaan mengganti pembalut sekitar setiap {campaign.referenceHours} jam sebagai upaya
            Manajemen Kebersihan Menstruasi bagi {campaign.audience} di {campaign.city}.
          </p>
          <p className="mt-3 flex items-start gap-2 rounded-2xl bg-mint-50 p-3 text-sm text-ink ring-1 ring-mint">
            <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-mint-dark" />
            Tanpa login, tanpa analytics, tanpa pelacak. Data pengingat & tantangan hanya tersimpan di perangkatmu.
          </p>
        </div>
        <div>
          <p className="font-bold">Kampanye</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="text-ink-soft hover:text-grape" to="/tentang">Tentang kampanye</Link></li>
            <li><Link className="text-ink-soft hover:text-grape" to="/tentang#sumber">Sumber informasi</Link></li>
            <li><Link className="text-ink-soft hover:text-grape" to="/evaluasi">Evaluasi kampanye</Link></li>
            <li><Link className="text-ink-soft hover:text-grape" to="/privasi">Kebijakan privasi & data lokal</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold">Catatan penting</p>
          <p className="mt-3 text-sm text-ink-soft">
            Website ini bersifat edukatif dan <strong className="text-ink">bukan pengganti konsultasi tenaga kesehatan</strong>.
            Acuan 4 jam adalah pesan kampanye untuk pembalut, bukan aturan medis mutlak.
          </p>
          <p className="mt-2 text-xs text-ink-soft">
            Data survei: temuan awal n = {SURVEY.sampleSize}, {SURVEY.period}; tidak mewakili seluruh populasi.
          </p>
        </div>
      </div>
      <div className="border-t border-ink/5">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-ink-soft sm:px-6">
          © {campaign.year} {campaign.organizer}. Ilustrasi & mascot {campaign.mascotName} adalah karya orisinal kampanye.
        </p>
      </div>
    </footer>
  );
}
