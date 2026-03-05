import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAuth } from '@/hooks/useAuth';
import {
  Calculator,
  LayoutDashboard,
  Users,
  Calendar,
  FolderOpen,
  DollarSign,
  Kanban,
  MessageSquare,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  ChevronDown,
} from 'lucide-react';

interface MenuItem {
  label: string;
  icon: React.ElementType;
  href: string;
  submenu?: { label: string; href: string }[];
}

const menuItems: MenuItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
  { 
    label: 'Clientes', 
    icon: Users, 
    href: '/admin/clients',
    submenu: [
      { label: 'Lista de Clientes', href: '/admin/clients' },
      { label: 'Empresas', href: '/admin/companies' },
      { label: 'Onboarding', href: '/admin/onboarding' },
    ]
  },
  { 
    label: 'Obrigações', 
    icon: Calendar, 
    href: '/admin/obligations',
    submenu: [
      { label: 'Calendário', href: '/admin/obligations' },
      { label: 'Templates', href: '/admin/obligations/templates' },
    ]
  },
  { label: 'Documentos', icon: FolderOpen, href: '/admin/documents' },
  { 
    label: 'Financeiro', 
    icon: DollarSign, 
    href: '/admin/financial',
    submenu: [
      { label: 'Cobranças', href: '/admin/financial/invoices' },
      { label: 'Planos', href: '/admin/financial/plans' },
      { label: 'Contratos', href: '/admin/financial/contracts' },
    ]
  },
  { label: 'Tarefas', icon: Kanban, href: '/admin/tasks' },
  { label: 'Chamados', icon: MessageSquare, href: '/admin/tickets' },
  { label: 'Relatórios', icon: BarChart3, href: '/admin/reports' },
  { label: 'Configurações', icon: Settings, href: '/admin/settings' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const toggleSubmenu = (label: string) => {
    setExpandedMenus(prev => 
      prev.includes(label) 
        ? prev.filter(l => l !== label)
        : [...prev, label]
    );
  };

  const isActive = (href: string) => location.pathname === href;
  const isSubmenuActive = (submenu?: { href: string }[]) => 
    submenu?.some(item => location.pathname === item.href);

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-slate-900 text-white transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          {!collapsed && (
            <span className="font-bold text-lg">ContFlow</span>
          )}
        </div>
        <Button 
          variant="ghost" 
          size="icon"
          onClick={onToggle}
          className="text-slate-400 hover:text-white hover:bg-slate-800"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </Button>
      </div>

      {/* Menu */}
      <ScrollArea className="flex-1 h-[calc(100vh-8rem)]">
        <nav className="p-3 space-y-1">
          {menuItems.map((item) => {
            const hasSubmenu = item.submenu && item.submenu.length > 0;
            const isExpanded = expandedMenus.includes(item.label);
            const isItemActive = isActive(item.href) || isSubmenuActive(item.submenu);

            return (
              <div key={item.href}>
                <NavLink
                  to={hasSubmenu ? '#' : item.href}
                  onClick={(e) => {
                    if (hasSubmenu) {
                      e.preventDefault();
                      toggleSubmenu(item.label);
                    }
                  }}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                    isItemActive 
                      ? "bg-blue-600 text-white" 
                      : "text-slate-400 hover:bg-slate-800 hover:text-white",
                    collapsed && "justify-center"
                  )}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-sm font-medium">{item.label}</span>
                      {hasSubmenu && (
                        <ChevronDown 
                          className={cn(
                            "w-4 h-4 transition-transform",
                            isExpanded && "rotate-180"
                          )} 
                        />
                      )}
                    </>
                  )}
                </NavLink>

                {/* Submenu */}
                {!collapsed && hasSubmenu && isExpanded && (
                  <div className="ml-4 mt-1 space-y-1 border-l border-slate-700 pl-4">
                    {item.submenu?.map((sub) => (
                      <NavLink
                        key={sub.href}
                        to={sub.href}
                        className={cn(
                          "block px-3 py-2 rounded-lg text-sm transition-colors",
                          isActive(sub.href)
                            ? "bg-blue-600/20 text-blue-400"
                            : "text-slate-400 hover:text-white hover:bg-slate-800"
                        )}
                      >
                        {sub.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </ScrollArea>

      {/* User */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800">
        <div className={cn(
          "flex items-center gap-3",
          collapsed && "justify-center"
        )}>
          <img 
            src={user?.avatar_url || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'} 
            alt={user?.name}
            className="w-10 h-10 rounded-full bg-slate-700 flex-shrink-0"
          />
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          )}
          {!collapsed && (
            <Button 
              variant="ghost" 
              size="icon"
              onClick={logout}
              className="text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>
    </aside>
  );
}
