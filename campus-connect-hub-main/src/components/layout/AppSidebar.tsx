import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Megaphone, Users, CalendarDays, Upload,
  FileText, Bell, BookOpen, ChevronLeft, GraduationCap,
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { cn } from '@/lib/utils';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navConfig = {
  admin: [
    { title: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { title: 'Announcements', path: '/admin/announcements', icon: Megaphone },
    { title: 'Users', path: '/admin/users', icon: Users },
    { title: 'Schedule', path: '/admin/schedule', icon: CalendarDays },
  ],
  staff: [
    { title: 'Dashboard', path: '/staff', icon: LayoutDashboard },
    { title: 'Post Updates', path: '/staff/announcements', icon: Megaphone },
    { title: 'Materials', path: '/staff/materials', icon: Upload },
    { title: 'Schedule', path: '/staff/schedule', icon: CalendarDays },
  ],
  student: [
    { title: 'Dashboard', path: '/student', icon: LayoutDashboard },
    { title: 'Announcements', path: '/student/announcements', icon: Megaphone },
    { title: 'Schedule', path: '/student/schedule', icon: CalendarDays },
    { title: 'Materials', path: '/student/materials', icon: FileText },
    { title: 'Notifications', path: '/student/notifications', icon: Bell },
  ],
};

export function AppSidebar({ collapsed, onToggle }: SidebarProps) {
  const { user } = useAuthStore();
  const location = useLocation();

  if (!user) return null;

  const items = navConfig[user.role] || [];

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg gradient-primary">
          <GraduationCap className="h-5 w-5 text-primary-foreground" />
        </div>
        {!collapsed && (
          <span className="text-lg font-bold text-sidebar-foreground animate-fade-in">
            CampConnect
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 p-3">
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'gradient-primary text-primary-foreground shadow-md'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span className="animate-fade-in">{item.title}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Role badge */}
      {!collapsed && (
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full gradient-primary text-xs font-bold text-primary-foreground">
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0 animate-fade-in">
              <p className="truncate text-sm font-medium text-sidebar-foreground">{user.name}</p>
              <p className="text-xs capitalize text-muted-foreground">{user.role}</p>
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card shadow-sm transition-transform hover:scale-110"
      >
        <ChevronLeft className={cn('h-3.5 w-3.5 text-muted-foreground transition-transform', collapsed && 'rotate-180')} />
      </button>
    </aside>
  );
}
