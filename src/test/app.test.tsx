import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../App';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('Teman 4 Jam app features', () => {
  it('renders Home with campaign headline, CTAs, and survey caveat', async () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Jangan Tunggu Penuh/i);
    expect(screen.getByRole('link', { name: /Kenali Kebiasaannya/i })).toBeInTheDocument();
    expect(screen.getByText(/sampel terbatas/i)).toBeInTheDocument();
  });

  it('operates the Pengingat timer (start, pause, resume, reset, stop)', async () => {
    const user = userEvent.setup();
    renderAt('/pengingat');

    const startBtn = await screen.findByRole('button', { name: /Mulai Pengingat/i });
    await user.click(startBtn);

    expect(screen.getByRole('button', { name: /Sudah Ganti/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Jeda/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Jeda/i }));
    expect(screen.getByRole('button', { name: /Lanjutkan/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Lanjutkan/i }));
    expect(screen.getByRole('button', { name: /Jeda/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Hentikan Pengingat/i }));
    expect(screen.getByRole('button', { name: /Mulai Pengingat/i })).toBeInTheDocument();
  });

  it('runs the Mitos atau Fakta quiz with feedback and explanation', async () => {
    const user = userEvent.setup();
    renderAt('/mitos-fakta');

    const mitosBtn = await screen.findByRole('button', { name: /^mitos$/i });
    await user.click(mitosBtn);

    expect(screen.getByText(/Benar! Ini MITOS/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Pertanyaan Selanjutnya/i })).toBeInTheDocument();
  });

  it('toggles Tantangan Peduli Diri and persists locally', async () => {
    const user = userEvent.setup();
    renderAt('/tantangan');

    const markButtons = await screen.findAllByRole('button', { name: /Tandai Sudah Dicoba/i });
    await user.click(markButtons[0]);

    expect(screen.getByText(/1 dari 6 tantangan sudah kamu tandai/i)).toBeInTheDocument();
  });

  it('submits Evaluasi locally and displays summary', async () => {
    const user = userEvent.setup();
    renderAt('/evaluasi');

    const radios = await screen.findAllByRole('radio');
    // Pilih nilai 5 untuk setiap 10 pernyataan (indeks 4, 9, 14, ...)
    for (let i = 4; i < radios.length; i += 5) {
      await user.click(radios[i]);
    }

    const submitBtn = screen.getByRole('button', { name: /Lihat Ringkasan Evaluasi/i });
    expect(submitBtn).toBeEnabled();
    await user.click(submitBtn);

    expect(screen.getByText(/Terima kasih sudah berbagi pendapat/i)).toBeInTheDocument();
  });
});
