import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockTasks, mockTaskStatus, mockUsers } from '@/data/mock';
import { 
  Plus, 
  Filter, 
  Search,
  Calendar,
  User,
  Building2,
  MoreHorizontal,
  Circle,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { getStatusColor, getStatusLabel, formatDate } from '@/lib/utils';
import type { Task } from '@/types';

interface TasksProps {
  onMenuClick: () => void;
}

export function Tasks({ onMenuClick }: TasksProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [assigneeFilter, setAssigneeFilter] = useState<string>('all');

  const filteredTasks = mockTasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = departmentFilter === 'all' || task.department === departmentFilter;
    const matchesAssignee = assigneeFilter === 'all' || task.assigned_to?.id === assigneeFilter;
    return matchesSearch && matchesDept && matchesAssignee;
  });

  const getTasksByStatus = (statusId: string) => 
    filteredTasks.filter(t => t.status?.id === statusId);

  const departments = ['fiscal', 'contabil', 'dp', 'legalizacao', 'financeiro'];

  const TaskCard = ({ task }: { task: Task }) => (
    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
      <div className="flex items-start justify-between mb-3">
        <Badge className={getStatusColor(task.priority)}>
          {getStatusLabel(task.priority)}
        </Badge>
        <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>
      
      <h4 className="font-medium text-slate-900 mb-2">{task.title}</h4>
      
      {task.description && (
        <p className="text-sm text-slate-500 mb-3 line-clamp-2">{task.description}</p>
      )}
      
      <div className="space-y-2">
        {task.client && (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <User className="w-3 h-3" />
            {task.client.name}
          </div>
        )}
        
        {task.company && (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Building2 className="w-3 h-3" />
            {task.company.razao_social}
          </div>
        )}
        
        {task.due_date && (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar className="w-3 h-3" />
            {formatDate(task.due_date)}
          </div>
        )}
      </div>
      
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
        {task.assigned_to ? (
          <div className="flex items-center gap-2">
            <img 
              src={task.assigned_to.avatar_url} 
              alt={task.assigned_to.name}
              className="w-6 h-6 rounded-full"
            />
            <span className="text-xs text-slate-500">{task.assigned_to.name.split(' ')[0]}</span>
          </div>
        ) : (
          <span className="text-xs text-slate-400">Não atribuído</span>
        )}
        
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <ArrowLeft className="w-3 h-3" />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <ArrowRight className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50">
      <Header title="Tarefas" onMenuClick={onMenuClick} />
      
      <main className="flex-1 p-4 lg:p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Actions Bar */}
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
            <div className="flex gap-4 w-full lg:w-auto flex-wrap">
              <div className="relative flex-1 lg:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  placeholder="Buscar tarefas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Setor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>
                      {dept.charAt(0).toUpperCase() + dept.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
                <SelectTrigger className="w-40">
                  <User className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Responsável" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {mockUsers.map(user => (
                    <SelectItem key={user.id} value={user.id}>{user.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Nova Tarefa
            </Button>
          </div>

          {/* Kanban Board */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {mockTaskStatus.map((status) => {
                const tasks = getTasksByStatus(status.id);
                return (
                  <div key={status.id} className="flex flex-col">
                    {/* Column Header */}
                    <div 
                      className="flex items-center justify-between p-3 rounded-lg mb-4"
                      style={{ backgroundColor: `${status.color}20` }}
                    >
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: status.color }}
                        />
                        <span className="font-medium text-sm">{status.display_name}</span>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {tasks.length}
                      </Badge>
                    </div>
                    
                    {/* Tasks */}
                    <div className="space-y-3 flex-1">
                      {tasks.map((task) => (
                        <TaskCard key={task.id} task={task} />
                      ))}
                      {tasks.length === 0 && (
                        <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
                          <Circle className="w-8 h-8 mx-auto mb-2" />
                          <p className="text-sm">Nenhuma tarefa</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
