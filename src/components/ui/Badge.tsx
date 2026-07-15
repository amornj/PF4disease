import { cn } from '@/lib/utils';

export interface BadgeProps {
  variant?: 'default' | 'stage' | 'ef';
  className?: string;
  children?: React.ReactNode;
}

export function Badge({ variant = 'default', className, children }: BadgeProps) {
  const variantClasses = {
    default: 'bg-gray-100 text-gray-700',
    stage: 'bg-blue-100 text-blue-800',
    ef: 'bg-purple-100 text-purple-800',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variantClasses[variant],
        className,
      )}
      role="status"
    >
      {children}
    </span>
  );
}