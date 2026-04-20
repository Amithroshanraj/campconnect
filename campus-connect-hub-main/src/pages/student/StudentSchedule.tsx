import { useDataStore } from '@/stores/dataStore';
import { useAuthStore } from '@/stores/authStore';
import { PageHeader } from '@/components/shared/StatCard';
import { AudienceBadges } from '@/components/shared/DepartmentYearFilter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function StudentSchedule() {
  const { schedules } = useDataStore();
  const { user } = useAuthStore();

  const sorted = [...schedules]
    .filter((s) => s.department === user?.department && s.year === user?.year)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="space-y-6">
      <PageHeader title="Schedule" description="Academic calendar and events" />
      <div className="grid gap-3">
        {sorted.map((s) => (
          <Card key={s.id} className="flex items-center gap-4 p-4 transition-all hover:card-shadow-md">
            <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10">
              <span className="text-xs font-medium text-primary">{format(new Date(s.date), 'MMM')}</span>
              <span className="text-lg font-bold text-primary leading-tight">{format(new Date(s.date), 'd')}</span>
            </div>
            <div className="flex-1">
              <p className="font-medium">{s.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-sm text-muted-foreground">{format(new Date(s.date), 'EEEE, MMMM d, yyyy')}</p>
                <AudienceBadges department={s.department} year={s.year} />
              </div>
            </div>
            <Badge variant="outline" className="capitalize">{s.type}</Badge>
          </Card>
        ))}
        {sorted.length === 0 && (
          <div className="py-12 text-center text-muted-foreground">No schedule items found for your department and year.</div>
        )}
      </div>
    </div>
  );
}
