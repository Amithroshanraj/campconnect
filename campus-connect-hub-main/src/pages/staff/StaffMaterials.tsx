import { useState } from 'react';
import { Upload, FileText, Trash2 } from 'lucide-react';
import { useDataStore, type Department, type Year } from '@/stores/dataStore';
import { PageHeader } from '@/components/shared/StatCard';
import { DepartmentYearFormFields, AudienceBadges } from '@/components/shared/DepartmentYearFilter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';

export default function StaffMaterials() {
  const { materials, addMaterial, deleteMaterial } = useDataStore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ title: '', fileType: 'PDF', department: 'CSE' as Department, year: '1st Year' as Year });

  const handleSave = () => {
    if (!form.title.trim()) return;
    addMaterial({ title: form.title, fileURL: '#', uploadedBy: 'Staff', fileType: form.fileType, department: form.department, year: form.year });
    toast({ title: 'Uploaded', description: 'Material added successfully' });
    setDialogOpen(false);
    setForm({ title: '', fileType: 'PDF', department: 'CSE', year: '1st Year' });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Upload Materials" description="Share study materials with students">
        <Button onClick={() => setDialogOpen(true)} className="gradient-primary text-primary-foreground">
          <Upload className="mr-2 h-4 w-4" /> Upload Material
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {materials.map((m) => (
          <Card key={m.id} className="p-5 transition-all hover:card-shadow-md">
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <Button variant="ghost" size="icon" onClick={() => { deleteMaterial(m.id); toast({ title: 'Deleted' }); }} className="text-destructive hover:text-destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <h3 className="mt-3 font-medium">{m.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{m.fileType} · {m.uploadedBy}</p>
            <div className="mt-1">
              <AudienceBadges department={m.department} year={m.year} />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{format(new Date(m.createdAt), 'MMM d, yyyy')}</p>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Upload Material</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
            </div>
            <DepartmentYearFormFields
              department={form.department}
              year={form.year}
              onDepartmentChange={(v) => setForm((f) => ({ ...f, department: v }))}
              onYearChange={(v) => setForm((f) => ({ ...f, year: v }))}
            />
            <div className="space-y-2">
              <Label>File Upload</Label>
              <div className="flex items-center justify-center rounded-xl border-2 border-dashed border-border p-8 transition-colors hover:border-primary/50">
                <div className="text-center">
                  <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">Drag & drop or click to upload</p>
                  <p className="text-xs text-muted-foreground">PDF, DOC, PPT (max 10MB)</p>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} className="gradient-primary text-primary-foreground">Upload</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
