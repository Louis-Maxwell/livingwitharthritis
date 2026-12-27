import { useSyncExternalStore } from 'react';
import { cn } from '@/lib/utils';
import {
  showRegularSiteLogoOnServer,
  showSeasonalSiteLogo,
  subscribeToSeasonalSiteLogo,
} from '@/lib/seasonal-site-logo';

interface SiteLogoProps {
  className?: string;
  context: 'header' | 'footer' | 'drawer';
}

const headerBadge = '/brand/lwa-motion-is-lotion-header';
const santaBadge = '/brand/lwa-santa-december-2026';
const badge = '/brand/lwa-motion-is-lotion-badge-2026-12';
const sizes = {
  header: '(min-width: 1280px) 200px, (min-width: 375px) 176px, 152px',
  footer: '184px',
  drawer: '104px',
};

export default function SiteLogo({ className, context }: SiteLogoProps) {
  const isHeader = context === 'header';
  const seasonal = useSyncExternalStore(
    subscribeToSeasonalSiteLogo,
    showSeasonalSiteLogo,
    showRegularSiteLogoOnServer,
  );
  const layout = {
    sizes: sizes[context],
    className: cn('block h-auto max-w-full shrink-0 object-contain', {
      header: 'w-[152px] min-[375px]:w-44 xl:w-[200px]',
      footer: 'w-[184px]',
      drawer: 'w-[104px]',
    }[context], className),
  };
  if (seasonal) {
    return (
      <img
        {...layout}
        width={256}
        height={115}
        loading={context === 'footer' ? 'lazy' : 'eager'}
        decoding="async"
        src={`${santaBadge}-300.webp`}
        srcSet={`${santaBadge}-300.webp 300w, ${santaBadge}-600.webp 600w`}
        alt={isHeader ? "Living With Arthritis — Homepage" : "Living With Arthritis"}
      />
    );
  }
  return (
    <img
      src={isHeader ? `${headerBadge}-200.webp` : `${badge}-256.webp`}
      srcSet={isHeader
        ? `${headerBadge}-200.webp 200w, ${headerBadge}-400.webp 400w, ${headerBadge}-600.webp 600w`
        : `${badge}-256.webp 256w, ${badge}-512.webp 512w`}
      {...layout}
      width={256}
      height={115}
      loading={context === 'footer' ? 'lazy' : 'eager'}
      decoding="async"
      alt={isHeader ? "Living With Arthritis — Homepage" : "Living With Arthritis: Motion Is Lotion"}
    />
  );
}
