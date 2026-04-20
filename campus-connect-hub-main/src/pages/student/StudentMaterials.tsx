import { FileText, Download } from 'lucide-react';
import { useDataStore } from '@/stores/dataStore';
import { useAuthStore } from '@/stores/authStore';
import { PageHeader } from '@/components/shared/StatCard';
import { AudienceBadges } from '@/components/shared/DepartmentYearFilter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

export default function StudentMaterials() {
  const { materials, searchQuery } = useDataStore();
  const { user } = useAuthStore();

  const filtered = materials
    .filter((m) => m.department === user?.department && m.year === user?.year)
    .filter((m) => m.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-6">
      <PageHeader title="Study Materials" description="Access lecture notes and resources" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((m) => (
          <Card key={m.id} className="p-5 transition-all hover:card-shadow-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <h3 className="mt-3 font-medium">{m.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{m.fileType} · {m.uploadedBy}</p>
            <div className="mt-1">
              <AudienceBadges department={m.department} year={m.year} />
            </div>
            <p className="text-xs text-muted-foreground">{format(new Date(m.createdAt), 'MMM d, yyyy')}</p>
            <Button variant="outline" size="sm" className="mt-3 w-full">
              <Download className="mr-2 h-4 w-4" /> Download
            </Button>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground">No materials found.</div>
        )}
      </div>
    </div>
  );
}
