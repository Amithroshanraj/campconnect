import { DEPARTMENTS, YEARS, type Department, type Year } from '@/stores/dataStore';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

interface FilterBarProps {
  department: string;
  year: string;
  onDepartmentChange: (v: string) => void;
  onYearChange: (v: string) => void;
}

export function DepartmentYearFilterBar({ department, year, onDepartmentChange, onYearChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <Select value={department} onValueChange={onDepartmentChange}>
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Department" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Departments</SelectItem>
          {DEPARTMENTS.map((d) => (
            <SelectItem key={d} value={d}>{d}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={year} onValueChange={onYearChange}>
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Year" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Years</SelectItem>
          {YEARS.map((y) => (
            <SelectItem key={y} value={y}>{y}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

interface FormFieldsProps {
  department: Department;
  year: Year;
  onDepartmentChange: (v: Department) => void;
  onYearChange: (v: Year) => void;
}

export function DepartmentYearFormFields({ department, year, onDepartmentChange, onYearChange }: FormFieldsProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Department</label>
        <Select value={department} onValueChange={(v) => onDepartmentChange(v as Department)}>
          <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
          <SelectContent>
            {DEPARTMENTS.map((d) => (
              <SelectItem key={d} value={d}>{d}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Year</label>
        <Select value={year} onValueChange={(v) => onYearChange(v as Year)}>
          <SelectTrigger><SelectValue placeholder="Select year" /></SelectTrigger>
          <SelectContent>
            {YEARS.map((y) => (
              <SelectItem key={y} value={y}>{y}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

const deptColors: Record<string, string> = {
  CSE: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-900/30 dark:text-yellow-300',
  IT: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  ECE: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
  EEE: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
  MECH: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300',
  CIVIL: 'bg-yellow-200 text-yellow-900 dark:bg-yellow-800/30 dark:text-yellow-200',
  Other: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300',
};

export function AudienceBadges({ department, year, isForAll }: { department: string; year: string; isForAll?: boolean }) {
  if (isForAll) {
    return (
      <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">All Students</Badge>
    );
  }
  return (
    <div className="flex flex-wrap gap-1">
      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${deptColors[department] || deptColors.Other}`}>
        {department}
      </span>
      <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium bg-secondary text-secondary-foreground">
        {year}
      </span>
    </div>
  );
}
