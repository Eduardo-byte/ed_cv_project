import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PROFILE_INFO } from '../types/portfolio.type';
import {
  createGeneratedCVBlob,
  downloadGeneratedCV,
  downloadStaticCV,
  generateProfessionalCV,
} from './cvPdf';

const mockSave = vi.fn();
const mockOutput = vi.fn(() => new Blob(['%PDF-1.4'], { type: 'application/pdf' }));
const mockText = vi.fn();
const mockTextWithLink = vi.fn();
const mockAddImage = vi.fn();
const mockAddPage = vi.fn();

vi.mock('jspdf', () => {
  class MockJsPDF {
    internal = {
      pageSize: {
        getWidth: () => 210,
        getHeight: () => 297,
      },
    };
    private pageCount = 1;

    setFillColor = vi.fn();
    setDrawColor = vi.fn();
    setLineWidth = vi.fn();
    rect = vi.fn();
    roundedRect = vi.fn();
    line = vi.fn();
    setTextColor = vi.fn();
    setFontSize = vi.fn();
    setFont = vi.fn();
    getTextWidth = vi.fn((text: string) => text.length * 1.8);
    text = mockText;
    textWithLink = mockTextWithLink;
    addImage = mockAddImage;
    splitTextToSize = vi.fn((text: string) => [text]);
    addPage = vi.fn(() => {
      this.pageCount += 1;
      mockAddPage();
    });
    setPage = vi.fn();
    getNumberOfPages = vi.fn(() => this.pageCount);
    circle = vi.fn();
    output = mockOutput;
    save = mockSave;
  }

  return { jsPDF: MockJsPDF };
});

describe('cvPdf', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('builds an executive PDF with profile header, clickable links, portrait image, and NDA-safe flagship projects', () => {
    const doc = generateProfessionalCV({ portraitDataUrl: 'data:image/png;base64,abc' });
    expect(doc).toBeDefined();
    expect(mockAddImage).toHaveBeenCalledWith(
      'data:image/png;base64,abc',
      'PNG',
      expect.any(Number),
      expect.any(Number),
      expect.any(Number),
      expect.any(Number),
    );
    expect(mockText).toHaveBeenCalledWith(
      PROFILE_INFO.fullName.toUpperCase(),
      expect.any(Number),
      expect.any(Number),
    );
    expect(mockTextWithLink).toHaveBeenCalledWith(
      expect.stringContaining('ed-cv-project.onrender.com'),
      expect.any(Number),
      expect.any(Number),
      expect.objectContaining({ url: expect.stringMatching(/^https:\/\//) }),
    );
    expect(mockText).toHaveBeenCalledWith(
      'Multi-Tenant Fleet Routing & Maps Microservice',
      expect.any(Number),
      expect.any(Number),
    );
    expect(mockText).toHaveBeenCalledWith(
      'Cadence — Couples Financial Planning & Local-First AI Copilot',
      expect.any(Number),
      expect.any(Number),
    );
  });

  it('downloads the generated PDF cleanly even when portrait loading is skipped', async () => {
    const originalImage = globalThis.Image;
    class FailingImage {
      crossOrigin = '';
      onerror: (() => void) | null = null;
      set src(_value: string) {
        queueMicrotask(() => this.onerror?.());
      }
    }
    vi.stubGlobal('Image', FailingImage);

    await downloadGeneratedCV();

    expect(mockSave).toHaveBeenCalledWith(PROFILE_INFO.cvFilename);
    vi.stubGlobal('Image', originalImage);
  });

  it('creates an in-memory PDF blob for live browser previews', async () => {
    const originalImage = globalThis.Image;
    class FailingImage {
      crossOrigin = '';
      onerror: (() => void) | null = null;
      set src(_value: string) {
        queueMicrotask(() => this.onerror?.());
      }
    }
    vi.stubGlobal('Image', FailingImage);

    const blob = await createGeneratedCVBlob();

    expect(blob).toBeInstanceOf(Blob);
    expect(mockOutput).toHaveBeenCalledWith('blob');
    vi.stubGlobal('Image', originalImage);
  });

  it('triggers a static PDF anchor download cleanly', () => {
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    downloadStaticCV();

    expect(clickSpy).toHaveBeenCalledTimes(1);
    clickSpy.mockRestore();
  });
});
