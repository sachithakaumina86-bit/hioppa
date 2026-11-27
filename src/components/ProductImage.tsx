import { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  brand?: string;
  category?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ProductImage({
  src,
  alt,
  brand = 'HI OPPA',
  category = 'Global Curation',
  className = 'w-full h-full object-contain',
  loading = 'lazy',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-surface-container-low/40"
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[36px] text-secondary/70 mb-1.5">
          inventory_2
        </span>
        <span className="font-label-sm text-secondary uppercase tracking-wider font-bold">
          {brand}
        </span>
        <span className="font-body-sm text-on-surface-variant line-clamp-2 mt-0.5 max-w-[160px]">
          {alt}
        </span>
        <span className="font-label-sm text-outline mt-1">{category}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`${className} transition-opacity duration-300 ${
        isLoaded ? 'opacity-100' : 'opacity-85'
      }`}
    />
  );
}
