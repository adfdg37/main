import type { ReactNode } from 'react';

interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export default function SectionWrapper({
  id,
  className = '',
  children,
}: SectionWrapperProps) {
  return (
    <section id={id} className={`mx-auto max-w-7xl px-6 ${className}`}>
      {children}
    </section>
  );
}
