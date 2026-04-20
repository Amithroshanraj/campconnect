import { useState } from 'react';
import { Plus, Star } from 'lucide-react';
import { useDataStore, type Department, type Year } from '@/stores/dataStore';
import { PageHeader } from '@/components/shared/StatCard';
import { DepartmentYearFormFields, AudienceBadges } from '@/components/shared/DepartmentYearFilter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';

export default function StaffAnnouncements() {
  const { announcements, addAnnouncement, searchQuery } = useDataStore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', isImportant: false, department: 'CSE' as Department, year: '1st Year' as Year, isForAll: false });

  const filtered = announcements.filter(
    (a) => a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSave = () => {
    if (!form.title.trim()) return;
    addAnnouncement({ ...form, createdBy: 'Staff' });
    toast({ title: 'Posted', description: 'Announcement published' });
    setDialogOpen(false);
    setForm({ title: '', description: '', isImportant: false, department: 'CSE', year: '1st Year', isForAll: false });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Post Updates" description="Share announcements with students">
        <Button onClick={() => setDialogOpen(true)} className="gradient-primary text-primary-foreground">
          <Plus className="mr-2 h-4 w-4" /> New Post
        </Button>
      </PageHeader>

      <div className="grid gap-4">
        {filtered.map((a) => (
          <Card key={a.id} className="p-5">
            <div className="flex items-center gap-2 mb-1">
              {a.isImportant && <Star className="h-4 w-4 fill-warning text-warning" />}
              <h3 className="font-semibold">{a.title}</h3>
              {a.isImportant && <Badge variant="destructive" className="text-[10px]">Important</Badge>}
            </div>
            <p className="text-sm text-muted-foreground">{a.description}</p>
            <div className="mt-2 flex items-center gap-2">
              <AudienceBadges department={a.department} year={a.year} isForAll={a.isForAll} />
              <span className="text-xs text-muted-foreground">
                · By {a.createdBy} · {format(new Date(a.createdAt), 'MMM d, yyyy h:mm a')}
              </span>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>New Announcement</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox checked={form.isForAll} onCheckedChange={(v) => setForm((f) => ({ ...f, isForAll: !!v }))} />
              <Label>Send to All Students</Label>
            </div>
            {!form.isForAll && (
              <DepartmentYearFormFields
                department={form.department}
                year={form.year}
                onDepartmentChange={(v) => setForm((f) => ({ ...f, department: v }))}
                onYearChange={(v) => setForm((f) => ({ ...f, year: v }))}
              />
            )}
            <div className="flex items-center gap-2">
              <Switch checked={form.isImportant} onCheckedChange={(v) => setForm((f) => ({ ...f, isImportant: v }))} />
              <Label>Mark as Important</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} className="gradient-primary text-primary-foreground">Publish</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
