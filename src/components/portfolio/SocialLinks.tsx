import { Briefcase, ExternalLink, Github, Linkedin, Mail, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, isSafeHttpUrl } from '@/lib/utils';
import { SOCIAL_PROFILES } from '@/types/portfolio.type';

interface SocialLinksProps {
  layout?: 'horizontal' | 'vertical';
  showLabels?: boolean;
  className?: string;
}

interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
  external: boolean;
  icon: typeof Mail;
}

const SOCIAL_ITEMS: readonly SocialLinkItem[] = [
  {
    id: 'email',
    label: 'Email Me',
    href: SOCIAL_PROFILES.emailHref,
    external: false,
    icon: Mail,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: SOCIAL_PROFILES.linkedin,
    external: true,
    icon: Linkedin,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: SOCIAL_PROFILES.github,
    external: true,
    icon: Github,
  },
  {
    id: 'twitter',
    label: 'X / Twitter',
    href: SOCIAL_PROFILES.twitter,
    external: true,
    icon: Share2,
  },
  {
    id: 'upwork',
    label: 'Upwork',
    href: SOCIAL_PROFILES.upwork,
    external: true,
    icon: Briefcase,
  },
];

function isAllowedSocialHref(href: string, external: boolean): boolean {
  if (!external && href.startsWith('mailto:')) {
    return true;
  }
  return isSafeHttpUrl(href);
}

export function SocialLinks({
  layout = 'horizontal',
  showLabels = true,
  className,
}: SocialLinksProps) {
  const safeItems = SOCIAL_ITEMS.filter((item) => isAllowedSocialHref(item.href, item.external));

  return (
    <div
      className={cn(
        layout === 'vertical'
          ? 'flex flex-col gap-2.5'
          : 'flex flex-wrap items-center justify-center gap-2.5',
        className,
      )}
    >
      {safeItems.map((item) => {
        const Icon = item.icon;
        return (
          <Button
            key={item.id}
            asChild
            variant="outline"
            size={showLabels ? 'default' : 'icon'}
            className={cn(
              'gap-2 border-white/15 bg-slate-900/75 text-slate-200 hover:border-cyan-400/60 hover:bg-slate-800/90 hover:text-cyan-200',
              layout === 'vertical' && 'w-full justify-between',
            )}
          >
            <a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              aria-label={showLabels ? undefined : item.label}
            >
              <span className="inline-flex items-center gap-2.5">
                <Icon size={16} aria-hidden="true" />
                {showLabels && <span>{item.label}</span>}
              </span>
              {showLabels && item.external && (
                <ExternalLink size={13} className="text-slate-400" aria-hidden="true" />
              )}
            </a>
          </Button>
        );
      })}
    </div>
  );
}
