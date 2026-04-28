'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export default function ProductImage({
  src,
  alt,
  priority = false,
  sizes = '100vw',
  className = 'object-cover',
}: ProductImageProps) {
  const [imageUrl, setImageUrl] = useState(src);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    if (!imageError) {
      setImageError(true);
      setImageUrl('/placeholder-product.png');
    }
  };

  // Check if it's a backend URL (localhost, network IP, public IP, or contains /matvmedia/)
  const isBackendImage = imageUrl.includes('localhost') || imageUrl.includes('192.168.1.171') || imageUrl.includes('95.168.254.214') || imageUrl.includes('/matvmedia/');

  return (
    <Image
      src={imageUrl}
      alt={alt}
      fill
      className={className}
      priority={priority}
      sizes={sizes}
      onError={handleImageError}
      unoptimized={isBackendImage}
    />
  );
}
