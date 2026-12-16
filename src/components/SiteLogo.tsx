import { cn } from '@/lib/utils';

interface SiteLogoProps {
  className?: string;
  context: 'header' | 'footer' | 'drawer';
}

const badge = '/brand/lwa-motion-is-lotion-badge-2026-12';
const sizes = {
  header: '(min-width: 768px) 160px, 144px',
  footer: '184px',
  drawer: '104px',
};

export default function SiteLogo({ className, context }: SiteLogoProps) {
  return (
    <img
      src={`${badge}-256.webp`}
      srcSet={`${badge}-256.webp 256w, ${badge}-512.webp 512w`}
      sizes={sizes[context]}
      width={256}
      height={115}
      alt="Living With Arthritis: Motion Is Lotion"
      loading={context === 'footer' ? 'lazy' : 'eager'}
      decoding="async"
      className={cn('block h-auto max-w-full shrink-0 object-contain', {
        header: 'w-36 md:w-40',
        footer: 'w-[184px]',
        drawer: 'w-[104px]',
      }[context], className)}
    />
  );
}
