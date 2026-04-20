import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useDataStore, type Department, type Year } from '@/stores/dataStore';
import { PageHeader } from '@/components/shared/StatCard';
import { DepartmentYearFormFields, DepartmentYearFilterBar, AudienceBadges } from '@/components/shared/DepartmentYearFilter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';

export default function ScheduleManager() {
  const { schedules, addSchedule, deleteSchedule } = useDataStore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ title: '', date: '', type: 'event' as 'exam' | 'holiday' | 'event', department: 'CSE' as Department, year: '1st Year' as Year });
  const [filterDept, setFilterDept] = useState('all');
  const [filterYear, setFilterYear] = useState('all');

  const handleSave = () => {
    if (!form.title.trim() || !form.date) return;
    addSchedule(form);
    toast({ title: 'Added', description: 'Schedule added successfully' });
    setDialogOpen(false);
    setForm({ title: '', date: '', type: 'event', department: 'CSE', year: '1st Year' });
  };

  const typeColor = (type: string) => {
    switch (type) {
      case 'exam': return 'destructive';
      case 'holiday': return 'default';
      default: return 'secondary';
    }
  };

  const sorted = [...schedules]
    .filter((s) => filterDept === 'all' || s.department === filterDept)
    .filter((s) => filterYear === 'all' || s.year === filterYear)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="space-y-6">
      <PageHeader title="Academic Schedule" description="Manage exams, holidays, and events">
        <Button onClick={() => setDialogOpen(true)} className="gradient-primary text-primary-foreground">
          <Plus className="mr-2 h-4 w-4" /> Add Schedule
        </Button>
      </PageHeader>

      <DepartmentYearFilterBar department={filterDept} year={filterYear} onDepartmentChange={setFilterDept} onYearChange={setFilterYear} />

      <div className="grid gap-3">
        {sorted.map((s) => (
          <Card key={s.id} className="flex items-center gap-4 p-4 transition-all hover:card-shadow-md">
            <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10">
              <span className="text-xs font-medium text-primary">{format(new Date(s.date), 'MMM')}</span>
              <span className="text-lg font-bold text-primary leading-tight">{format(new Date(s.date), 'd')}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{s.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-sm text-muted-foreground">{format(new Date(s.date), 'EEEE, MMMM d, yyyy')}</p>
                <AudienceBadges department={s.department} year={s.year} />
              </div>
            </div>
            <Badge variant={typeColor(s.type) as any} className="capitalize">{s.type}</Badge>
            <Button variant="ghost" size="icon" onClick={() => { deleteSchedule(s.id); toast({ title: 'Deleted' }); }} className="text-destructive hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Schedule</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label>Date</Label>
              <Input type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={form.type} onValueChange={(v) => setForm((f) => ({ ...f, type: v as any }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="exam">Exam</SelectItem>
                  <SelectItem value="holiday">Holiday</SelectItem>
                  <SelectItem value="event">Event</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DepartmentYearFormFields
              department={form.department}
              year={form.year}
              onDepartmentChange={(v) => setForm((f) => ({ ...f, department: v }))}
              onYearChange={(v) => setForm((f) => ({ ...f, year: v }))}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} className="gradient-primary text-primary-foreground">Add</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
