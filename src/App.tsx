import { lazy, Suspense, Component, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import { Layout } from './components/layout/Layout';
import { ReminderProvider } from './context/ReminderContext';
import { Mascot } from './components/illustrations/Mascot';
import Home from './pages/Home';

const Kenali = lazy(() => import('./pages/Kenali'));
const Kenapa4Jam = lazy(() => import('./pages/Kenapa4Jam'));
const Pengingat = lazy(() => import('./pages/Pengingat'));
const MitosFakta = lazy(() => import('./pages/MitosFakta'));
const Tips = lazy(() => import('./pages/Tips'));
const Tantangan = lazy(() => import('./pages/Tantangan'));
const Cerita = lazy(() => import('./pages/Cerita'));
const Evaluasi = lazy(() => import('./pages/Evaluasi'));
const Tentang = lazy(() => import('./pages/Tentang'));
const Privasi = lazy(() => import('./pages/Privasi'));
const NotFound = lazy(() => import('./pages/NotFound'));

export function PageLoading() {
  return (
    <div className="grid min-h-[50vh] place-items-center px-4" role="status" aria-live="polite">
      <div className="text-center">
        <Mascot mood="calm" className="mx-auto w-20 motion-safe:animate-float" />
        <p className="mt-2 font-semibold text-ink-soft">Memuat halaman…</p>
      </div>
    </div>
  );
}

class ErrorBoundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="grid min-h-[60vh] place-items-center px-4 text-center" role="alert">
          <div>
            <Mascot mood="think" className="mx-auto w-24" />
            <h1 className="mt-3 text-2xl font-extrabold">Ups, halaman gagal dimuat</h1>
            <p className="mt-2 text-ink-soft">Periksa koneksi internetmu, lalu coba muat ulang.</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 min-h-12 rounded-full bg-grape px-6 font-bold text-white"
            >
              Muat ulang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function AppRoutes() {
  return (
    <ReminderProvider>
      <ErrorBoundary>
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="kenali" element={<Kenali />} />
              <Route path="kenapa-4-jam" element={<Kenapa4Jam />} />
              <Route path="pengingat" element={<Pengingat />} />
              <Route path="mitos-fakta" element={<MitosFakta />} />
              <Route path="tips" element={<Tips />} />
              <Route path="tantangan" element={<Tantangan />} />
              <Route path="cerita" element={<Cerita />} />
              <Route path="evaluasi" element={<Evaluasi />} />
              <Route path="tentang" element={<Tentang />} />
              <Route path="privasi" element={<Privasi />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </ReminderProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
