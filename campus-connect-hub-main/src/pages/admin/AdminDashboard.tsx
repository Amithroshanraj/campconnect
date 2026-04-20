import { Users, Megaphone, CalendarDays, BookOpen } from 'lucide-react';
import { useDataStore } from '@/stores/dataStore';
import { StatCard, PageHeader } from '@/components/shared/StatCard';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function AdminDashboard() {
  const { users, announcements, schedules, materials } = useDataStore();

  const stats = [
    { title: 'Total Students', value: users.filter((u) => u.role === 'student').length, icon: Users, variant: 'gradient' as const },
    { title: 'Total Staff', value: users.filter((u) => u.role === 'staff').length, icon: BookOpen },
    { title: 'Announcements', value: announcements.length, icon: Megaphone },
    { title: 'Upcoming Events', value: schedules.length, icon: CalendarDays },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Admin Dashboard" description="Welcome back! Here's an overview of your campus." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Announcements */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold">Recent Announcements</h3>
          <div className="space-y-3">
            {announcements.slice(0, 3).map((a) => (
              <div key={a.id} className="flex items-start gap-3 rounded-lg bg-secondary/50 p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Megaphone className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium">{a.title}</p>
                    {a.isImportant && <Badge variant="destructive" className="text-[10px] px-1.5 py-0">Important</Badge>}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{format(new Date(a.createdAt), 'MMM d, yyyy')}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Schedule */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold">Upcoming Schedule</h3>
          <div className="space-y-3">
            {schedules.slice(0, 4).map((s) => (
              <div key={s.id} className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <CalendarDays className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{s.title}</p>
                  <p className="text-xs text-muted-foreground">{format(new Date(s.date), 'MMM d, yyyy')}</p>
                </div>
                <Badge variant="outline" className="capitalize text-xs">{s.type}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
