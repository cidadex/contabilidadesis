import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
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
import { mockTickets } from '@/data/mock';
import { 
  Search,
  Filter,
  MessageSquare,
  Send,
  Paperclip,
  CheckCircle,
  AlertCircle,
  Clock3
} from 'lucide-react';
import { getStatusColor, getStatusLabel, formatDateTime } from '@/lib/utils';

interface TicketsProps {
  onMenuClick: () => void;
}

export function Tickets({ onMenuClick }: TicketsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  const filteredTickets = mockTickets.filter(ticket => {
    const matchesSearch = 
      ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.client?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const openTickets = filteredTickets.filter(t => t.status === 'open' || t.status === 'in_progress');
  const resolvedTickets = filteredTickets.filter(t => t.status === 'resolved' || t.status === 'closed');

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50">
      <Header title="Chamados" onMenuClick={onMenuClick} />
      
      <main className="flex-1 p-4 lg:p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{openTickets.length}</p>
                  <p className="text-sm text-slate-500">Abertos</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                  <Clock3 className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{filteredTickets.filter(t => t.status === 'waiting_client').length}</p>
                  <p className="text-sm text-slate-500">Aguardando Cliente</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{resolvedTickets.length}</p>
                  <p className="text-sm text-slate-500">Resolvidos</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{filteredTickets.filter(t => t.priority === 'urgent').length}</p>
                  <p className="text-sm text-slate-500">Urgentes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div className="flex gap-4 w-full sm:w-auto flex-wrap">
              <div className="relative flex-1 sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  placeholder="Buscar chamados..."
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
                  <SelectItem value="open">Aberto</SelectItem>
                  <SelectItem value="in_progress">Em Andamento</SelectItem>
                  <SelectItem value="waiting_client">Aguardando Cliente</SelectItem>
                  <SelectItem value="resolved">Resolvido</SelectItem>
                  <SelectItem value="closed">Fechado</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-40">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Prioridade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="low">Baixa</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="high">Alta</SelectItem>
                  <SelectItem value="urgent">Urgente</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Tickets Table */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead className="font-medium">Chamado</TableHead>
                  <TableHead className="font-medium">Cliente</TableHead>
                  <TableHead className="font-medium">Categoria</TableHead>
                  <TableHead className="font-medium">Prioridade</TableHead>
                  <TableHead className="font-medium">Status</TableHead>
                  <TableHead className="font-medium">Aberto em</TableHead>
                  <TableHead className="font-medium text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTickets.map((ticket) => (
                  <TableRow key={ticket.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div>
                        <p className="font-medium text-slate-900">{ticket.title}</p>
                        <p className="text-xs text-slate-500">{ticket.ticket_number}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{ticket.client?.name}</p>
                        <p className="text-xs text-slate-500">{ticket.company?.razao_social}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm capitalize">{ticket.category}</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(ticket.priority)}>
                        {getStatusLabel(ticket.priority)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(ticket.status)}>
                        {getStatusLabel(ticket.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-slate-500">
                        {formatDateTime(ticket.opened_at)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm">
                            Responder
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>{ticket.title}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 mt-4">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-4">
                                <span><strong>Cliente:</strong> {ticket.client?.name}</span>
                                <span><strong>Categoria:</strong> {ticket.category}</span>
                              </div>
                              <Badge className={getStatusColor(ticket.priority)}>
                                {getStatusLabel(ticket.priority)}
                              </Badge>
                            </div>
                            
                            <div className="bg-slate-50 p-4 rounded-lg">
                              <p className="text-sm">{ticket.description}</p>
                            </div>

                            <div className="space-y-2">
                              <label className="text-sm font-medium">Resposta</label>
                              <Textarea 
                                placeholder="Digite sua resposta..."
                                rows={4}
                              />
                            </div>

                            <div className="flex justify-between items-center">
                              <Button variant="outline" size="sm">
                                <Paperclip className="w-4 h-4 mr-2" />
                                Anexar arquivo
                              </Button>
                              <div className="flex gap-2">
                                <Select defaultValue="open">
                                  <SelectTrigger className="w-40">
                                    <SelectValue placeholder="Status" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="open">Aberto</SelectItem>
                                    <SelectItem value="in_progress">Em Andamento</SelectItem>
                                    <SelectItem value="waiting_client">Aguardando Cliente</SelectItem>
                                    <SelectItem value="resolved">Resolvido</SelectItem>
                                  </SelectContent>
                                </Select>
                                <Button className="bg-blue-600 hover:bg-blue-700">
                                  <Send className="w-4 h-4 mr-2" />
                                  Enviar
                                </Button>
                              </div>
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
        </div>
      </main>
    </div>
  );
}
