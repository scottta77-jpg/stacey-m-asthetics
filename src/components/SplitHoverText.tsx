import React from 'react';

interface SplitHoverTextProps {
  text: string;
  className?: string;
}

export default function SplitHoverText({ text, className = '' }: SplitHoverTextProps) {
  const chars = Array.from(text);

  return (
    <span className={`lac-split-text ${className}`.trim()} aria-label={text}>
      <span className="lac-split-text__row lac-split-text__row--primary" aria-hidden="true">
        {chars.map((ch, idx) => (
          <span
            key={`p-${idx}`}
            className="lac-split-text__char"
            style={{ '--char-idx': idx } as React.CSSProperties}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </span>
      <span className="lac-split-text__row lac-split-text__row--clone" aria-hidden="true">
        {chars.map((ch, idx) => (
          <span
            key={`c-${idx}`}
            className="lac-split-text__char"
            style={{ '--char-idx': idx } as React.CSSProperties}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </span>
    </span>
  );
}

