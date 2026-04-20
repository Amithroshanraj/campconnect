import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  className?: string;
  variant?: 'default' | 'gradient';
}

export function StatCard({ title, value, icon: Icon, trend, className, variant = 'default' }: StatCardProps) {
  return (
    <div
      className={cn(
        'rounded-xl p-6 transition-all duration-200 hover:scale-[1.02]',
        variant === 'gradient'
          ? 'gradient-primary text-primary-foreground card-shadow-lg'
          : 'bg-card border border-border card-shadow',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className={cn('text-sm font-medium', variant === 'gradient' ? 'text-primary-foreground/80' : 'text-muted-foreground')}>
            {title}
          </p>
          <p className="mt-1 text-3xl font-bold">{value}</p>
          {trend && (
            <p className={cn('mt-1 text-xs', variant === 'gradient' ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
              {trend}
            </p>
          )}
        </div>
        <div className={cn(
          'flex h-12 w-12 items-center justify-center rounded-xl',
          variant === 'gradient' ? 'bg-white/20' : 'bg-primary/10'
        )}>
          <Icon className={cn('h-6 w-6', variant === 'gradient' ? 'text-primary-foreground' : 'text-primary')} />
        </div>
      </div>
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
