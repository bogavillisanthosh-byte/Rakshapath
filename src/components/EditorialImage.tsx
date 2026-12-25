import { useState } from 'react';
import { Shield } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackAccent?: string;
  loading?: 'eager' | 'lazy';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackAccent = '#1B3B2B',
  loading = 'lazy',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#EFECE4] text-[#57534E] ${className}`}
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, ${fallbackAccent}14 0%, transparent 60%), radial-gradient(circle at 80% 80%, #8C623914 0%, transparent 60%)`,
        }}
      >
        <Shield className="h-8 w-8 opacity-40" strokeWidth={1.25} style={{ color: fallbackAccent }} />
        {fallbackTitle && (
          <span className="px-4 text-center font-display text-sm text-[#57534E]">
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
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
