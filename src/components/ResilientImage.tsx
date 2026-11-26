import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  blueprintMode?: boolean;
  blueprintLabel?: string;
  aspectLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  blueprintMode = false,
  blueprintLabel = 'Campus Photography',
  aspectLabel = '16:9',
}) => {
  const [hasError, setHasError] = useState(false);

  if (blueprintMode) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#E8EBF0] border-2 border-dashed border-[#64748B] text-[#334155] overflow-hidden ${className}`}
        aria-label={`Wireframe placeholder: ${alt}`}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <line x1="0" y1="0" x2="100" y2="100" stroke="#475569" strokeWidth="0.6" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="#475569" strokeWidth="0.6" />
        </svg>
        <div className="relative z-10 flex flex-col items-center gap-1.5 px-4 py-3 bg-white/90 border border-[#CBD5E1] rounded-md text-center">
          <ImageIcon className="w-5 h-5 text-[#475569]" />
          <span className="text-xs font-mono font-medium text-[#0F2342]">{blueprintLabel}</span>
          <span className="text-[11px] font-mono text-[#64748B]">Ratio {aspectLabel}</span>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2342] to-[#1E3A5F] text-white/90 p-6 text-center ${className}`}
      >
        <ImageIcon className="w-7 h-7 mb-2 text-[#D8B268]" />
        <p className="text-sm font-medium">{blueprintLabel}</p>
        <p className="text-xs text-white/70 mt-1 max-w-xs">{alt}</p>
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
};
