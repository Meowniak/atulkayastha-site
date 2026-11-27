import { Fragment } from 'react';

interface CanopyxWordmarkProps {
  className?: string;
}

export function CanopyxWordmark({ className = '' }: CanopyxWordmarkProps) {
  return (
    <span className={`canopyx-wordmark ${className}`}>
      Canopy<sup>x</sup>
    </span>
  );
}

export function renderTextWithCanopyx(text: string) {
  const parts = text.split(/(Canopyˣ|Canopyx)/g);
  return parts.map((part, idx) =>
    part === 'Canopyˣ' || part === 'Canopyx' ? (
      <CanopyxWordmark key={idx} />
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    ),
  );
}
