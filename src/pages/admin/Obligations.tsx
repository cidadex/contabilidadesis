import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { mockObligations } from '@/data/mock';
import { 
  Search, 
  Plus, 
  Filter, 
  Calendar as CalendarIcon,
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
  Building2
} from 'lucide-react';
import { getStatusColor, getStatusLabel, formatDate } from '@/lib/utils';
import { ptBR } from 'date-fns/locale';

interface ObligationsProps {
  onMenuClick: () => void;
}

export function Obligations({ onMenuClick }: ObligationsProps) {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const filteredObligations = mockObligations.filter(obligation => {
    const matchesSearch = 
      obligation.company?.razao_social.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obligation.template?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || obligation.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getObligationsForDate = (date: Date) => {
    return mockObligations.filter(o => {
      const dueDate = new Date(o.due_date);
      return dueDate.toDateString() === date.toDateString();
    });
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50">
      <Header title="Obrigações Fiscais" onMenuClick={onMenuClick} />
      
      <main className="flex-1 p-4 lg:p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div className="flex gap-4 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  placeholder="Buscar por empresa ou obrigação..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="pending">Pendente</SelectItem>
                  <SelectItem value="in_progress">Em Andamento</SelectItem>
                  <SelectItem value="waiting_docs">Aguardando Docs</SelectItem>
                  <SelectItem value="delivered">Entregue</SelectItem>
                  <SelectItem value="late">Atrasado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <div className="flex bg-white rounded-lg border border-slate-200 p-1">
                <Button
                  variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Lista
                </Button>
                <Button
                  variant={viewMode === 'calendar' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('calendar')}
                >
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  Calendário
                </Button>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Nova Obrigação
              </Button>
            </div>
          </div>

          {/* Content */}
          {viewMode === 'list' ? (
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead className="font-medium">Empresa</TableHead>
                    <TableHead className="font-medium">Obrigação</TableHead>
                    <TableHead className="font-medium">Competência</TableHead>
                    <TableHead className="font-medium">Vencimento</TableHead>
                    <TableHead className="font-medium">Status</TableHead>
                    <TableHead className="font-medium">Responsável</TableHead>
                    <TableHead className="font-medium text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredObligations.map((obligation) => (
                    <TableRow key={obligation.id} className="hover:bg-slate-50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Building2 className="w-5 h-5 text-slate-400" />
                          <div>
                            <p className="font-medium text-slate-900">{obligation.company?.razao_social}</p>
                            <p className="text-xs text-slate-500">{obligation.company?.cnpj}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium text-slate-900">{obligation.template?.name}</p>
                        <p className="text-xs text-slate-500">{obligation.template?.code}</p>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">
                          {new Date(obligation.competence).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <CalendarIcon className="w-4 h-4 text-slate-400" />
                          <span className={`text-sm ${obligation.status === 'late' ? 'text-red-600 font-medium' : ''}`}>
                            {formatDate(obligation.due_date)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(obligation.status)}>
                          {getStatusLabel(obligation.status)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {obligation.assigned_to ? (
                          <div className="flex items-center gap-2">
                            <img 
                              src={obligation.assigned_to.avatar_url} 
                              alt={obligation.assigned_to.name}
                              className="w-6 h-6 rounded-full"
                            />
                            <span className="text-sm">{obligation.assigned_to.name}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-slate-400">Não atribuído</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm">
                              Ver detalhes
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>{obligation.template?.name}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 mt-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium text-slate-500">Empresa</label>
                                  <p className="text-slate-900">{obligation.company?.razao_social}</p>
                                  <p className="text-sm text-slate-500">{obligation.company?.cnpj}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-slate-500">Status</label>
                                  <div className="mt-1">
                                    <Badge className={getStatusColor(obligation.status)}>
                                      {getStatusLabel(obligation.status)}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium text-slate-500">Competência</label>
                                  <p className="text-slate-900">
                                    {new Date(obligation.competence).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                                  </p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-slate-500">Vencimento</label>
                                  <p className={`text-slate-900 ${obligation.status === 'late' ? 'text-red-600 font-medium' : ''}`}>
                                    {formatDate(obligation.due_date)}
                                  </p>
                                </div>
                              </div>
                              {obligation.protocol_number && (
                                <div>
                                  <label className="text-sm font-medium text-slate-500">Protocolo</label>
                                  <p className="text-slate-900">{obligation.protocol_number}</p>
                                  {obligation.protocol_date && (
                                    <p className="text-sm text-slate-500">
                                      em {formatDate(obligation.protocol_date)}
                                    </p>
                                  )}
                                </div>
                              )}
                              {obligation.notes && (
                                <div>
                                  <label className="text-sm font-medium text-slate-500">Observações</label>
                                  <p className="text-slate-900">{obligation.notes}</p>
                                </div>
                              )}
                              <div className="flex gap-2 pt-4">
                                <Button className="bg-blue-600 hover:bg-blue-700">
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Marcar como Entregue
                                </Button>
                                <Button variant="outline">
                                  <FileText className="w-4 h-4 mr-2" />
                                  Anexar Protocolo
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    locale={ptBR}
                    className="rounded-md"
                  />
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
                  <h3 className="text-lg font-semibold mb-4">
                    Obrigações para {selectedDate?.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </h3>
                  <div className="space-y-3">
                    {selectedDate && getObligationsForDate(selectedDate).map((obligation) => (
                      <div key={obligation.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          {obligation.status === 'delivered' ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : obligation.status === 'late' ? (
                            <AlertCircle className="w-5 h-5 text-red-500" />
                          ) : (
                            <Clock className="w-5 h-5 text-blue-500" />
                          )}
                          <div>
                            <p className="font-medium">{obligation.template?.name}</p>
                            <p className="text-sm text-slate-500">{obligation.company?.razao_social}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(obligation.status)}>
                          {getStatusLabel(obligation.status)}
                        </Badge>
                      </div>
                    ))}
                    {selectedDate && getObligationsForDate(selectedDate).length === 0 && (
                      <div className="text-center py-8 text-slate-500">
                        <CalendarIcon className="w-12 h-12 mx-auto mb-2 text-slate-300" />
                        <p>Nenhuma obrigação para esta data</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
