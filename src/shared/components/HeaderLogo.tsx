import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface HeaderLogoProps {
  siteName: string;
  brandNumber?: string;
  className?: string;
}

export const HeaderLogo: React.FC<HeaderLogoProps> = ({ siteName, brandNumber, className = '' }) => {
  return (
    <Link
      href="/"
      className={`flex items-center gap-2 shrink-0 group transition-transform duration-200 hover:scale-[1.02] ${className}`}
      aria-label={`${siteName} Home`}
    >
      <div className="relative flex items-center shrink-0">
        <Image
          src="/images/logo.png"
          alt={`${siteName} Official Logo`}
          width={180}
          height={40}
          priority
          className="h-8 sm:h-9 w-auto object-contain shrink-0 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
        />
        {brandNumber && (
          <span className="hidden xl:inline-flex ml-2 px-2 py-0.5 text-[10px] font-black tracking-wider uppercase rounded border whitespace-nowrap shrink-0 bg-rose-500/10 text-rose-400 border-rose-500/30">
            CASINO VIP
          </span>
        )}
      </div>
    </Link>
  );
};
