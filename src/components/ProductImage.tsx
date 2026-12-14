import { useState } from 'react';
import BrandLogo from './BrandLogo';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
}

export default function ProductImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  fallbackTitle,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#FAF6F0] via-[#E8C9AD]/45 to-[#E8C9AD]/80 flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <BrandLogo className="w-8 h-8 mb-2 opacity-80" color="#172335" />
        {fallbackTitle && (
          <span className="font-serif text-sm text-[#172335]/80 tracking-wide">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
