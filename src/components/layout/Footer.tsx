import { cn } from '@/lib/utils';

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn('border-t border-gray-200 bg-gray-50 px-4 py-6', className)}>
      <div className="mx-auto max-w-4xl space-y-3 text-center text-xs text-gray-500">
        <p className="font-medium text-gray-600">
          Not a substitute for clinical judgment.
        </p>
        <p>
          Based on: Warkentin TE, Greinacher A. Platelet-Activating Anti–Platelet Factor 4 Disorders.
          N Engl J Med. 2026 (published online July 13, 2026). DOI: 10.1056/NEJMra2502459.
          Always refer to the full article for complete details.
        </p>
        <p className="text-gray-400">PF4 Disorders Guide v0.1.0</p>
      </div>
    </footer>
  );
}
