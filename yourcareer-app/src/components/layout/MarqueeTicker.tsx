'use client';
import { useEffect, useRef } from 'react';

interface MarqueeTickerProps {
  titles: string[];
}

export default function MarqueeTicker({ titles }: MarqueeTickerProps) {
  const text = titles.join('   •   ');

  return (
    <div className="bg-brand-accent text-white py-1.5 overflow-hidden flex items-center gap-3">
      <span className="shrink-0 bg-white text-brand-accent text-xs font-bold px-3 py-1 ml-2 rounded uppercase tracking-wider">
        Latest
      </span>
      <div className="flex-1 overflow-hidden relative">
        <div className="marquee-track whitespace-nowrap text-sm font-medium animate-marquee">
          {text}&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;{text}
        </div>
      </div>
    </div>
  );
}
