import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { AboutSection } from '@/components/portfolio/AboutSection';
import { ContactSection } from '@/components/portfolio/ContactSection';
import { FeaturedProjectsSection } from '@/components/portfolio/FeaturedProjectsSection';
import { HeroSection } from '@/components/portfolio/HeroSection';
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter';
import { PortfolioHeader } from '@/components/portfolio/PortfolioHeader';
import { ProjectCaseStudyModal } from '@/components/portfolio/ProjectCaseStudyModal';
import { SkillsSection } from '@/components/portfolio/SkillsSection';
import { scrollToSection } from '@/lib/utils';
import type { Project, ProjectStats } from '@/types/project.type';
import { getFeaturedProjects, getProjectStats } from '../../services/projects.service';

interface HomeProps {
  isAuthenticated?: boolean;
}

const HOME_FEATURED_LIMIT = 3;

export function Home({ isAuthenticated = false }: HomeProps) {
  const location = useLocation();
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [projectStats, setProjectStats] = useState<ProjectStats | null>(null);
  const [isLoadingFeatured, setIsLoadingFeatured] = useState(true);
  const [featuredError, setFeaturedError] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const activeRequestRef = useRef(0);

  const fetchFeaturedProjects = useCallback(
    async (requestId: number, notifyOnError: boolean) => {
      try {
        const [featuredList, stats] = await Promise.all([
          getFeaturedProjects(HOME_FEATURED_LIMIT),
          getProjectStats().catch(() => null),
        ]);

        if (activeRequestRef.current !== requestId) return;

        setFeaturedProjects(featuredList.slice(0, HOME_FEATURED_LIMIT));
        setProjectStats(stats);
        setFeaturedError(null);
      } catch {
        if (activeRequestRef.current !== requestId) return;

        const message = 'We could not load featured projects right now.';
        setFeaturedError(message);
        if (notifyOnError) {
          toast.error(message);
        }
      } finally {
        if (activeRequestRef.current === requestId) {
          setIsLoadingFeatured(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    const requestId = activeRequestRef.current + 1;
    activeRequestRef.current = requestId;
    void fetchFeaturedProjects(requestId, false);
    return () => {
      activeRequestRef.current += 1;
    };
  }, [fetchFeaturedProjects]);

  const handleRetryFeatured = useCallback(() => {
    const requestId = activeRequestRef.current + 1;
    activeRequestRef.current = requestId;
    setIsLoadingFeatured(true);
    setFeaturedError(null);
    void fetchFeaturedProjects(requestId, true);
  }, [fetchFeaturedProjects]);

  useEffect(() => {
    if (!location.hash) return;

    const sectionId = location.hash.slice(1);
    const frameId = window.requestAnimationFrame(() => {
      scrollToSection(sectionId);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [location.hash]);

  return (
    <div className="flex min-h-screen flex-col bg-[#070B14] text-slate-100">
      <PortfolioHeader isAuthenticated={isAuthenticated} />

      <main className="flex-1">
        <HeroSection />
        <FeaturedProjectsSection
          projects={featuredProjects}
          stats={projectStats}
          isLoading={isLoadingFeatured}
          errorMessage={featuredError}
          onRetry={handleRetryFeatured}
          onInspectProject={setSelectedProject}
        />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <PortfolioFooter isAuthenticated={isAuthenticated} />
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
