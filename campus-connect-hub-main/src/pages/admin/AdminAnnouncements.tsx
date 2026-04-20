import { useState } from 'react';
import { Plus, Edit2, Trash2, Star } from 'lucide-react';
import { useDataStore, Announcement, DEPARTMENTS, YEARS, type Department, type Year } from '@/stores/dataStore';
import { PageHeader } from '@/components/shared/StatCard';
import { DepartmentYearFormFields, DepartmentYearFilterBar, AudienceBadges } from '@/components/shared/DepartmentYearFilter';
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
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';

export default function AdminAnnouncements() {
  const { announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement, searchQuery } = useDataStore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [form, setForm] = useState({ title: '', description: '', isImportant: false, department: 'CSE' as Department, year: '1st Year' as Year, isForAll: false });
  const [filterDept, setFilterDept] = useState('all');
  const [filterYear, setFilterYear] = useState('all');

  const filtered = announcements
    .filter((a) => filterDept === 'all' || a.isForAll || a.department === filterDept)
    .filter((a) => filterYear === 'all' || a.isForAll || a.year === filterYear)
    .filter((a) =>
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const openNew = () => {
    setEditing(null);
    setForm({ title: '', description: '', isImportant: false, department: 'CSE', year: '1st Year', isForAll: false });
    setDialogOpen(true);
  };

  const openEdit = (a: Announcement) => {
    setEditing(a);
    setForm({ title: a.title, description: a.description, isImportant: a.isImportant, department: a.department, year: a.year, isForAll: a.isForAll });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!form.title.trim()) return;
    if (editing) {
      updateAnnouncement(editing.id, form);
      toast({ title: 'Updated', description: 'Announcement updated successfully' });
    } else {
      addAnnouncement({ ...form, createdBy: 'Admin' });
      toast({ title: 'Created', description: 'Announcement posted successfully' });
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    deleteAnnouncement(id);
    toast({ title: 'Deleted', description: 'Announcement removed' });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Announcements" description="Create and manage campus announcements">
        <Button onClick={openNew} className="gradient-primary text-primary-foreground">
          <Plus className="mr-2 h-4 w-4" /> New Announcement
        </Button>
      </PageHeader>

      <DepartmentYearFilterBar department={filterDept} year={filterYear} onDepartmentChange={setFilterDept} onYearChange={setFilterYear} />

      <div className="grid gap-4">
        {filtered.map((a) => (
          <Card key={a.id} className="p-5 transition-all hover:card-shadow-md">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {a.isImportant && <Star className="h-4 w-4 fill-warning text-warning" />}
                  <h3 className="font-semibold text-foreground">{a.title}</h3>
                  {a.isImportant && <Badge variant="destructive" className="text-[10px]">Important</Badge>}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{a.description}</p>
                <div className="mt-2 flex items-center gap-2">
                  <AudienceBadges department={a.department} year={a.year} isForAll={a.isForAll} />
                  <span className="text-xs text-muted-foreground">
                    · By {a.createdBy} · {format(new Date(a.createdAt), 'MMM d, yyyy h:mm a')}
                  </span>
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                <Button variant="ghost" size="icon" onClick={() => openEdit(a)}>
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(a.id)} className="text-destructive hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="py-12 text-center text-muted-foreground">No announcements found.</div>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Announcement' : 'New Announcement'}</DialogTitle>
          </DialogHeader>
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
            <Button onClick={handleSave} className="gradient-primary text-primary-foreground">
              {editing ? 'Update' : 'Publish'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
