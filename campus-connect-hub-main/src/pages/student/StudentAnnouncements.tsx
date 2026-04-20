import { useState } from 'react';
import { Star } from 'lucide-react';
import { useDataStore } from '@/stores/dataStore';
import { useAuthStore } from '@/stores/authStore';
import { PageHeader } from '@/components/shared/StatCard';
import { AudienceBadges } from '@/components/shared/DepartmentYearFilter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

export default function StudentAnnouncements() {
  const { announcements, searchQuery } = useDataStore();
  const { user } = useAuthStore();
  const [filter, setFilter] = useState<'all' | 'important'>('all');

  const filtered = announcements
    .filter((a) => a.isForAll || (a.department === user?.department && a.year === user?.year))
    .filter((a) => filter === 'all' || a.isImportant)
    .filter((a) => a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.description.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-6">
      <PageHeader title="Announcements" description="Stay informed about campus updates">
        <div className="flex gap-2">
          <Button variant={filter === 'all' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('all')}>
            All
          </Button>
          <Button variant={filter === 'important' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('important')}>
            <Star className="mr-1 h-3 w-3" /> Important
          </Button>
        </div>
      </PageHeader>

      <div className="grid gap-4">
        {filtered.map((a) => (
          <Card key={a.id} className="p-5 transition-all hover:card-shadow-md">
            <div className="flex items-center gap-2 mb-2">
              {a.isImportant && <Star className="h-4 w-4 fill-warning text-warning" />}
              <h3 className="font-semibold">{a.title}</h3>
              {a.isImportant && <Badge variant="destructive" className="text-[10px]">Important</Badge>}
            </div>
            <p className="text-sm text-muted-foreground">{a.description}</p>
            <div className="mt-3 flex items-center gap-2">
              <AudienceBadges department={a.department} year={a.year} isForAll={a.isForAll} />
              <span className="text-xs text-muted-foreground">
                · By {a.createdBy} · {format(new Date(a.createdAt), 'MMM d, yyyy h:mm a')}
              </span>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="py-12 text-center text-muted-foreground">No announcements found.</div>
        )}
      </div>
    </div>
  );
}
