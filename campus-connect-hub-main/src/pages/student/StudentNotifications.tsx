import { Bell, Check, CheckCheck } from 'lucide-react';
import { useDataStore } from '@/stores/dataStore';
import { PageHeader } from '@/components/shared/StatCard';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export default function StudentNotifications() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useDataStore();
  const unread = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="space-y-6">
      <PageHeader title="Notifications" description={`${unread} unread notification${unread !== 1 ? 's' : ''}`}>
        {unread > 0 && (
          <Button variant="outline" size="sm" onClick={markAllNotificationsRead}>
            <CheckCheck className="mr-2 h-4 w-4" /> Mark all read
          </Button>
        )}
      </PageHeader>

      <div className="space-y-3">
        {notifications.map((n) => (
          <Card
            key={n.id}
            className={cn(
              'flex items-start gap-3 p-4 transition-all',
              !n.isRead && 'border-primary/30 bg-primary/5'
            )}
          >
            <div className={cn(
              'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
              n.isRead ? 'bg-secondary' : 'gradient-primary'
            )}>
              <Bell className={cn('h-4 w-4', n.isRead ? 'text-muted-foreground' : 'text-primary-foreground')} />
            </div>
            <div className="min-w-0 flex-1">
              <p className={cn('text-sm', !n.isRead && 'font-medium')}>{n.message}</p>
              <p className="mt-1 text-xs text-muted-foreground">{format(new Date(n.createdAt), 'MMM d, yyyy h:mm a')}</p>
            </div>
            {!n.isRead && (
              <Button variant="ghost" size="icon" onClick={() => markNotificationRead(n.id)} className="shrink-0">
                <Check className="h-4 w-4" />
              </Button>
            )}
          </Card>
        ))}
        {notifications.length === 0 && (
          <div className="py-12 text-center text-muted-foreground">No notifications yet.</div>
        )}
      </div>
    </div>
  );
}
