import { useState } from 'react';
import { useDataStore } from '@/stores/dataStore';
import { PageHeader } from '@/components/shared/StatCard';
import { DepartmentYearFilterBar, AudienceBadges } from '@/components/shared/DepartmentYearFilter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function StaffSchedule() {
  const { schedules } = useDataStore();
  const [filterDept, setFilterDept] = useState('all');
  const [filterYear, setFilterYear] = useState('all');

  const sorted = [...schedules]
    .filter((s) => filterDept === 'all' || s.department === filterDept)
    .filter((s) => filterYear === 'all' || s.year === filterYear)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="space-y-6">
      <PageHeader title="Schedule" description="View academic calendar" />
      <DepartmentYearFilterBar department={filterDept} year={filterYear} onDepartmentChange={setFilterDept} onYearChange={setFilterYear} />
      <div className="grid gap-3">
        {sorted.map((s) => (
          <Card key={s.id} className="flex items-center gap-4 p-4">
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
          <div className="py-12 text-center text-muted-foreground">No schedule items found.</div>
        )}
      </div>
    </div>
  );
}
