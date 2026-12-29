import { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  label: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function MediaFrame({
  src,
  alt,
  label,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#0B111E] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B111E] via-[#101829] to-[#081021] p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <Layers className="h-7 w-7 text-[#60A5FA]/80" aria-hidden="true" />
          <span className="max-w-[220px] text-sm font-medium text-[#CBD5E1]">{label}</span>
        </div>
      )}
    </div>
  );
}
