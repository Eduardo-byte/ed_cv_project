import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, Download, ExternalLink, Loader2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { createGeneratedCVBlob } from '@/lib/cvPdf';

interface CvPdfViewerProps {
  onDownloadPdf: () => Promise<void>;
  isDownloading: boolean;
}

export function CvPdfViewer({ onDownloadPdf, isDownloading }: CvPdfViewerProps) {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let isCancelled = false;
    let createdObjectUrl: string | null = null;

    const buildPreview = async () => {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const pdfBlob = await createGeneratedCVBlob();
        if (isCancelled) return;
        createdObjectUrl = URL.createObjectURL(pdfBlob);
        setPdfUrl(createdObjectUrl);
      } catch {
        if (isCancelled) return;
        const message = 'We could not load the live PDF preview right now.';
        setErrorMessage(message);
        toast.error(message);
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    void buildPreview();

    return () => {
      isCancelled = true;
      if (createdObjectUrl) {
        URL.revokeObjectURL(createdObjectUrl);
      }
    };
  }, [reloadCount]);

  const handleRetry = useCallback(() => {
    setPdfUrl(null);
    setReloadCount((count) => count + 1);
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-[460px] flex-col items-center justify-center gap-4 rounded-3xl border border-white/15 bg-[#0F172A]/85 p-8 text-center backdrop-blur-xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
          <Loader2 size={22} className="animate-spin" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <p className="font-display text-base font-semibold text-white">
            Building your live 2-page PDF preview...
          </p>
          <p className="text-sm text-slate-400">
            Generating the exact A4 document with your portrait and clickable links.
          </p>
        </div>
      </div>
    );
  }

  if (errorMessage || !pdfUrl) {
    return (
      <div
        role="alert"
        className="flex min-h-[380px] flex-col items-center justify-center gap-5 rounded-3xl border border-rose-400/30 bg-[#0F172A]/85 p-8 text-center backdrop-blur-xl"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-400/35 bg-rose-500/15 text-rose-300">
          <AlertCircle size={22} aria-hidden="true" />
        </div>
        <div className="max-w-md space-y-1.5">
          <p className="font-display text-base font-semibold text-white">
            {errorMessage ?? 'We could not display the PDF preview.'}
          </p>
          <p className="text-sm text-slate-400">
            Try reloading the preview or download the PDF directly to open it on your device.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button type="button" variant="outline" onClick={handleRetry} className="gap-2">
            <RefreshCw size={15} aria-hidden="true" />
            <span>Try Again</span>
          </Button>
          <Button
            type="button"
            onClick={() => void onDownloadPdf()}
            disabled={isDownloading}
            className="gap-2"
          >
            <Download size={15} aria-hidden="true" />
            <span>Download PDF</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0F172A]/85 shadow-[0_32px_80px_-24px_rgba(2,6,23,0.95)] backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/75 px-5 py-3.5">
        <p className="text-xs font-medium text-slate-300">
          Live 2-page A4 Executive PDF generated directly in your browser. On some mobile browsers,
          use Open in New Tab for full scrolling.
        </p>

        <div className="flex items-center gap-2">
          <Button asChild type="button" variant="outline" size="sm" className="gap-1.5">
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={14} aria-hidden="true" />
              <span>Open in New Tab</span>
            </a>
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => void onDownloadPdf()}
            disabled={isDownloading}
            className="gap-1.5"
          >
            <Download size={14} aria-hidden="true" />
            <span>Download PDF</span>
          </Button>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <iframe
          title="Eduardo Brito Executive CV PDF Preview"
          src={pdfUrl}
          className="h-[78vh] min-h-[620px] w-full rounded-2xl border border-white/15 bg-slate-950"
        />
      </div>
    </div>
  );
}
