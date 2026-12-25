import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EDF2EF] via-[#E3ECE7] to-[#D4E2DA] text-[#1B4332] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="h-8 w-8 opacity-75" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="mt-2 px-4 text-center text-xs font-medium text-[#485C55]">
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
