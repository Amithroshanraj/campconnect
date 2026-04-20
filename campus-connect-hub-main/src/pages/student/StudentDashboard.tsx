import { Megaphone, CalendarDays, FileText, Bell } from 'lucide-react';
import { useDataStore } from '@/stores/dataStore';
import { useAuthStore } from '@/stores/authStore';
import { StatCard, PageHeader } from '@/components/shared/StatCard';
import { AudienceBadges } from '@/components/shared/DepartmentYearFilter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function StudentDashboard() {
  const { announcements, schedules, materials, notifications } = useDataStore();
  const { user } = useAuthStore();
  const unread = notifications.filter((n) => !n.isRead).length;

  const myAnnouncements = announcements.filter((a) => a.isForAll || (a.department === user?.department && a.year === user?.year));
  const mySchedules = schedules.filter((s) => s.department === user?.department && s.year === user?.year);
  const myMaterials = materials.filter((m) => m.department === user?.department && m.year === user?.year);

  const stats = [
    { title: 'Announcements', value: myAnnouncements.length, icon: Megaphone, variant: 'gradient' as const },
    { title: 'Upcoming Events', value: mySchedules.length, icon: CalendarDays },
    { title: 'Study Materials', value: myMaterials.length, icon: FileText },
    { title: 'Unread Notifications', value: unread, icon: Bell },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Student Dashboard" description={`Welcome back! Showing content for ${user?.department} — ${user?.year}`} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold">Latest Announcements</h3>
          <div className="space-y-3">
            {myAnnouncements.slice(0, 3).map((a) => (
              <div key={a.id} className="rounded-lg bg-secondary/50 p-3">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{a.title}</p>
                  {a.isImportant && <Badge variant="destructive" className="text-[10px]">Important</Badge>}
                </div>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{a.description}</p>
                <div className="mt-1 flex items-center gap-2">
                  <AudienceBadges department={a.department} year={a.year} isForAll={a.isForAll} />
                  <span className="text-xs text-muted-foreground">{format(new Date(a.createdAt), 'MMM d, yyyy')}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold">Upcoming Schedule</h3>
          <div className="space-y-3">
            {mySchedules.slice(0, 4).map((s) => (
              <div key={s.id} className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
                <div className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10">
                  <span className="text-[10px] font-medium text-primary">{format(new Date(s.date), 'MMM')}</span>
                  <span className="text-sm font-bold text-primary">{format(new Date(s.date), 'd')}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{s.title}</p>
                </div>
                <Badge variant="outline" className="capitalize text-xs">{s.type}</Badge>
              </div>
            ))}
            {mySchedules.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">No upcoming events for your department.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
