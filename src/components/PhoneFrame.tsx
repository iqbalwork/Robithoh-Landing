import React from 'react';

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ src, alt, className = '', eager = false }) => (
  <span className={`block rounded-[32px] p-2 bg-slate-950 ${className}`}>
    <span className="block rounded-[25px] overflow-hidden bg-black aspect-[1008/2244]">
      <img
        src={src}
        alt={alt}
        width={720}
        height={1607}
        loading={eager ? undefined : 'lazy'}
        className="w-full h-full object-cover"
      />
    </span>
  </span>
);
