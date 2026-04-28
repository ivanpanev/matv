import Image from 'next/image';

interface DynamicImageProps {
  src: string; // Full URL to the image (server-generated for SEO)
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Optimized image component for SEO - accepts full URLs generated server-side
 * This ensures images are properly indexed by search engines
 */
export default function DynamicImage({
  src,
  alt,
  priority = false,
  sizes = '100vw',
  className = 'object-cover',
}: DynamicImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
      priority={priority}
      sizes={sizes}
      unoptimized={src.includes('/matvmedia/')}
    />
  );
}
