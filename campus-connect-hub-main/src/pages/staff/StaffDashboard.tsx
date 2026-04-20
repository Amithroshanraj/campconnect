import { Megaphone, Upload, CalendarDays, FileText } from 'lucide-react';
import { useDataStore } from '@/stores/dataStore';
import { StatCard, PageHeader } from '@/components/shared/StatCard';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function StaffDashboard() {
  const { announcements, materials, schedules } = useDataStore();

  const stats = [
    { title: 'My Announcements', value: announcements.length, icon: Megaphone, variant: 'gradient' as const },
    { title: 'Materials Uploaded', value: materials.length, icon: Upload },
    { title: 'Upcoming Events', value: schedules.length, icon: CalendarDays },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Staff Dashboard" description="Manage your content and stay updated." />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold">Recent Announcements</h3>
          <div className="space-y-3">
            {announcements.slice(0, 3).map((a) => (
              <div key={a.id} className="rounded-lg bg-secondary/50 p-3">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{a.title}</p>
                  {a.isImportant && <Badge variant="destructive" className="text-[10px]">Important</Badge>}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{format(new Date(a.createdAt), 'MMM d, yyyy')}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold">Recent Materials</h3>
          <div className="space-y-3">
            {materials.slice(0, 3).map((m) => (
              <div key={m.id} className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">{m.title}</p>
                  <p className="text-xs text-muted-foreground">{m.fileType} · {format(new Date(m.createdAt), 'MMM d')}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
