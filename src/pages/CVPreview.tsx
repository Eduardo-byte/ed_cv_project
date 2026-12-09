import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, FileCode2, FileText, Printer } from 'lucide-react';
import { toast } from 'sonner';
import { CvPdfViewer } from '@/components/cv/CvPdfViewer';
import { CvWebDocument } from '@/components/cv/CvWebDocument';
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter';
import { PortfolioHeader } from '@/components/portfolio/PortfolioHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { downloadGeneratedCV } from '@/lib/cvPdf';
import { cn } from '@/lib/utils';
import { PORTFOLIO_ROUTES } from '@/types/portfolio.type';

interface CVPreviewProps {
  isAuthenticated?: boolean;
}

type CvViewMode = 'web' | 'pdf';

interface CvTabOption {
  id: CvViewMode;
  domId: string;
  label: string;
}

const CV_TABS: readonly CvTabOption[] = [
  { id: 'web', domId: 'cv-tab-web', label: 'Interactive CV' },
  { id: 'pdf', domId: 'cv-tab-pdf', label: 'Live PDF Preview' },
];

export function CVPreview({ isAuthenticated = false }: CVPreviewProps) {
  const [activeView, setActiveView] = useState<CvViewMode>('web');
  const [isDownloading, setIsDownloading] = useState(false);
  const tabButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'CV & Resume | Eduardo Brito';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    try {
      await downloadGeneratedCV();
      toast.success('Your CV PDF download has started.');
    } catch {
      toast.error('We could not generate your CV right now. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrintCv = () => {
    if (activeView !== 'web') {
      setActiveView('web');
      window.requestAnimationFrame(() => window.print());
      return;
    }
    window.print();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % CV_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + CV_TABS.length) % CV_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = CV_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      tabButtonRefs.current[nextIndex]?.focus();
    }
  };

  const activeTabDomId =
    CV_TABS.find((tab) => tab.id === activeView)?.domId ?? CV_TABS[0].domId;

  return (
    <div className="flex min-h-screen flex-col bg-[#070B14] text-slate-100 print:bg-white print:text-slate-900">
      <div className="print:hidden">
        <PortfolioHeader isAuthenticated={isAuthenticated} />
      </div>

      <main className="relative flex-1 overflow-x-clip px-4 py-10 sm:px-6 md:py-14 print:p-0">
        <div
          aria-hidden="true"
          className="studio-orb-float pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl print:hidden"
        />
        <div
          aria-hidden="true"
          className="studio-orb-pulse pointer-events-none absolute top-40 right-1/5 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl print:hidden"
        />

        <div className="relative mx-auto max-w-6xl space-y-6">
          {/* Page Intro & Primary Actions */}
          <div className="flex flex-col justify-between gap-5 rounded-3xl border border-white/10 bg-[#0F172A]/80 p-6 backdrop-blur-xl sm:flex-row sm:items-end print:hidden">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={PORTFOLIO_ROUTES.HOME}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Back to Home</span>
                </Link>
                <Badge variant="cyan">Executive Resume</Badge>
              </div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Interactive CV &amp; PDF Preview
              </h1>
              <p className="max-w-2xl text-sm text-slate-300">
                Read my full experience and flagship projects right in your browser, preview the
                exact 2-page PDF before downloading, or print a clean copy.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrintCv}
                className="gap-2"
              >
                <Printer size={15} aria-hidden="true" />
                <span>Print</span>
              </Button>

              <Button
                type="button"
                onClick={() => void handleDownloadPdf()}
                disabled={isDownloading}
                className="gap-2"
              >
                <Download size={15} aria-hidden="true" />
                <span>{isDownloading ? 'Generating...' : 'Download PDF'}</span>
              </Button>
            </div>
          </div>

          {/* Accessible View Switcher (Interactive CV vs Live PDF Preview) */}
          <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
            <div
              role="tablist"
              aria-label="CV view mode"
              className="inline-flex items-center gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-slate-900/90 p-1.5 backdrop-blur-md"
            >
              {CV_TABS.map((tab, idx) => {
                const isSelected = activeView === tab.id;
                const Icon = tab.id === 'web' ? FileCode2 : FileText;

                return (
                  <button
                    key={tab.id}
                    ref={(element) => {
                      tabButtonRefs.current[idx] = element;
                    }}
                    id={tab.domId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveView(tab.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                    className={cn(
                      'relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border-b-2 px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
                      isSelected
                        ? 'studio-btn-gradient border-cyan-300 text-white shadow-md shadow-indigo-500/25'
                        : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-100',
                    )}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <Link
              to={PORTFOLIO_ROUTES.PROJECTS}
              className="text-xs font-semibold text-cyan-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Explore all 11 live projects &rarr;
            </Link>
          </div>

          {/* Active Tab Panel */}
          <div role="tabpanel" aria-labelledby={activeTabDomId} className="focus-visible:outline-none">
            {activeView === 'web' ? (
              <CvWebDocument />
            ) : (
              <CvPdfViewer
                onDownloadPdf={handleDownloadPdf}
                isDownloading={isDownloading}
              />
            )}
          </div>
        </div>
      </main>

      <div className="print:hidden">
        <PortfolioFooter isAuthenticated={isAuthenticated} />
      </div>
    </div>
  );
}
