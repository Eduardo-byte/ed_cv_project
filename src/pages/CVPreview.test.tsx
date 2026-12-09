import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { toast } from 'sonner';
import * as cvPdf from '@/lib/cvPdf';
import { CVPreview } from './CVPreview';

vi.mock('@/lib/cvPdf', () => ({
  downloadGeneratedCV: vi.fn(),
  createGeneratedCVBlob: vi.fn(),
}));

vi.mock('@/hooks/useApiHealth', () => ({
  useApiHealth: () => 'online',
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('CVPreview page', () => {
  let createObjectUrlSpy: ReturnType<typeof vi.spyOn>;
  let revokeObjectUrlSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.clearAllMocks();
    createObjectUrlSpy = vi
      .spyOn(URL, 'createObjectURL')
      .mockReturnValue('blob:http://localhost/cv-preview');
    revokeObjectUrlSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);
  });

  afterEach(() => {
    createObjectUrlSpy.mockRestore();
    revokeObjectUrlSpy.mockRestore();
  });

  it('renders the Interactive Web CV with experience, languages, standards, and flagship projects', () => {
    render(
      <MemoryRouter initialEntries={['/cv']}>
        <CVPreview isAuthenticated={false} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /interactive cv & pdf preview/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /interactive cv/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('heading', { name: /employment history/i })).toBeInTheDocument();
    expect(screen.getAllByText(/olivia network ai/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByRole('heading', { name: /^education$/i })).not.toBeInTheDocument();
    expect(screen.getByText(/portuguese/i)).toBeInTheDocument();
    expect(
      screen.getByText(/multi-tenant fleet routing & maps microservice/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/cadence — couples financial planning & local-first ai copilot/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /download android app \(apk\)/i })).toHaveAttribute(
      'download',
      'cadence.apk',
    );
  });

  it('supports keyboard tab navigation and renders the live PDF iframe preview with blob cleanup', async () => {
    const user = userEvent.setup();
    vi.mocked(cvPdf.createGeneratedCVBlob).mockResolvedValue(
      new Blob(['%PDF-1.4'], { type: 'application/pdf' }),
    );

    const { unmount } = render(
      <MemoryRouter initialEntries={['/cv']}>
        <CVPreview />
      </MemoryRouter>,
    );

    const webTab = screen.getByRole('tab', { name: /interactive cv/i });
    const pdfTab = screen.getByRole('tab', { name: /live pdf preview/i });

    webTab.focus();
    await user.keyboard('{ArrowRight}');
    expect(pdfTab).toHaveFocus();

    await user.click(pdfTab);
    expect(pdfTab).toHaveAttribute('aria-selected', 'true');

    const previewFrame = await screen.findByTitle('Eduardo Brito Executive CV PDF Preview');
    expect(previewFrame).toHaveAttribute('src', 'blob:http://localhost/cv-preview');
    expect(createObjectUrlSpy).toHaveBeenCalledTimes(1);

    unmount();
    expect(revokeObjectUrlSpy).toHaveBeenCalledWith('blob:http://localhost/cv-preview');
  });

  it('shows a retryable error state when live PDF generation fails', async () => {
    const user = userEvent.setup();
    vi.mocked(cvPdf.createGeneratedCVBlob)
      .mockRejectedValueOnce(new Error('PDF failed'))
      .mockResolvedValueOnce(new Blob(['%PDF-1.4'], { type: 'application/pdf' }));

    render(
      <MemoryRouter initialEntries={['/cv']}>
        <CVPreview />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('tab', { name: /live pdf preview/i }));

    expect(
      await screen.findByText(/we could not load the live pdf preview right now\./i),
    ).toBeInTheDocument();
    expect(toast.error).toHaveBeenCalledWith(
      'We could not load the live PDF preview right now.',
    );

    await user.click(screen.getByRole('button', { name: /try again/i }));

    await waitFor(() => {
      expect(screen.getByTitle('Eduardo Brito Executive CV PDF Preview')).toBeInTheDocument();
    });
  });

  it('downloads the generated PDF when Download PDF is clicked', async () => {
    const user = userEvent.setup();
    vi.mocked(cvPdf.downloadGeneratedCV).mockResolvedValue(undefined);

    render(
      <MemoryRouter initialEntries={['/cv']}>
        <CVPreview />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: /download pdf/i }));

    expect(cvPdf.downloadGeneratedCV).toHaveBeenCalledTimes(1);
    expect(toast.success).toHaveBeenCalledWith('Your CV PDF download has started.');
  });
});
