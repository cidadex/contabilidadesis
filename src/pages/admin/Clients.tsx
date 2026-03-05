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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockClients, mockCompanies, mockObligations, mockDocuments, mockInvoices } from '@/data/mock';
import { 
  Search, 
  Plus, 
  Filter, 
  Building2, 
  FileText, 
  DollarSign,
  Mail,
  Phone,
  MapPin,
  Calendar,
  User,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { getStatusColor, getStatusLabel, formatDate, formatCNPJ, formatCPF, formatCurrency } from '@/lib/utils';
interface ClientsProps {
  onMenuClick: () => void;
}

export function Clients({ onMenuClick }: ClientsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredClients = mockClients.filter(client => {
    const matchesSearch = 
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (client.cpf && client.cpf.includes(searchTerm)) ||
      client.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getClientCompanies = (clientId: string) => 
    mockCompanies.filter(c => c.client_id === clientId);

  const getClientObligations = (clientId: string) =>
    mockObligations.filter(o => o.company?.client_id === clientId);

  const getClientDocuments = (clientId: string) =>
    mockDocuments.filter(d => d.client?.id === clientId);

  const getClientInvoices = (clientId: string) =>
    mockInvoices.filter(i => i.client?.id === clientId);

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50">
      <Header title="Clientes" onMenuClick={onMenuClick} />
      
      <main className="flex-1 p-4 lg:p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div className="flex gap-4 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  placeholder="Buscar por nome, CPF/CNPJ..."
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
                  <SelectItem value="active">Ativo</SelectItem>
                  <SelectItem value="onboarding">Onboarding</SelectItem>
                  <SelectItem value="suspended">Suspenso</SelectItem>
                  <SelectItem value="closed">Encerrado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Novo Cliente
            </Button>
          </div>

          {/* Clients Table */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead className="font-medium">Cliente</TableHead>
                  <TableHead className="font-medium">Tipo</TableHead>
                  <TableHead className="font-medium">Status</TableHead>
                  <TableHead className="font-medium">Responsável</TableHead>
                  <TableHead className="font-medium">Empresas</TableHead>
                  <TableHead className="font-medium">Última Atividade</TableHead>
                  <TableHead className="font-medium text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.map((client) => (
                  <TableRow key={client.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{client.name}</p>
                          <p className="text-xs text-slate-500">
                            {client.type === 'pf' ? formatCPF(client.cpf || '') : client.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {client.type === 'pf' ? 'Pessoa Física' : 'Pessoa Jurídica'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(client.status)}>
                        {getStatusLabel(client.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <img 
                          src={client.assigned_accountant?.avatar_url} 
                          alt={client.assigned_accountant?.name}
                          className="w-6 h-6 rounded-full"
                        />
                        <span className="text-sm">{client.assigned_accountant?.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{client.companies_count} empresa(s)</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-slate-500">
                        {formatDate(client.created_at)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm">
                            Ver detalhes
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="w-5 h-5 text-blue-600" />
                              </div>
                              <div>
                                <p>{client.name}</p>
                                <p className="text-sm font-normal text-slate-500">
                                  {client.type === 'pf' ? formatCPF(client.cpf || '') : 'Pessoa Jurídica'}
                                </p>
                              </div>
                            </DialogTitle>
                          </DialogHeader>
                          
                          <Tabs defaultValue="dados" className="mt-4">
                            <TabsList className="grid grid-cols-5">
                              <TabsTrigger value="dados">Dados</TabsTrigger>
                              <TabsTrigger value="empresas">Empresas</TabsTrigger>
                              <TabsTrigger value="obrigacoes">Obrigações</TabsTrigger>
                              <TabsTrigger value="documentos">Documentos</TabsTrigger>
                              <TabsTrigger value="financeiro">Financeiro</TabsTrigger>
                            </TabsList>

                            <TabsContent value="dados" className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4">
                                  <div>
                                    <label className="text-sm font-medium text-slate-500">Nome</label>
                                    <p className="text-slate-900">{client.name}</p>
                                  </div>
                                  {client.cpf && (
                                    <div>
                                      <label className="text-sm font-medium text-slate-500">CPF</label>
                                      <p className="text-slate-900">{formatCPF(client.cpf)}</p>
                                    </div>
                                  )}
                                  {client.email && (
                                    <div>
                                      <label className="text-sm font-medium text-slate-500">Email</label>
                                      <p className="flex items-center gap-2 text-slate-900">
                                        <Mail className="w-4 h-4" />
                                        {client.email}
                                      </p>
                                    </div>
                                  )}
                                  {client.phone && (
                                    <div>
                                      <label className="text-sm font-medium text-slate-500">Telefone</label>
                                      <p className="flex items-center gap-2 text-slate-900">
                                        <Phone className="w-4 h-4" />
                                        {client.phone}
                                      </p>
                                    </div>
                                  )}
                                </div>
                                <div className="space-y-4">
                                  <div>
                                    <label className="text-sm font-medium text-slate-500">Status</label>
                                    <div className="mt-1">
                                      <Badge className={getStatusColor(client.status)}>
                                        {getStatusLabel(client.status)}
                                      </Badge>
                                    </div>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium text-slate-500">Responsável</label>
                                    <p className="flex items-center gap-2 text-slate-900">
                                      <User className="w-4 h-4" />
                                      {client.assigned_accountant?.name}
                                    </p>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium text-slate-500">Cadastrado em</label>
                                    <p className="flex items-center gap-2 text-slate-900">
                                      <Calendar className="w-4 h-4" />
                                      {formatDate(client.created_at)}
                                    </p>
                                  </div>
                                  {client.address_city && (
                                    <div>
                                      <label className="text-sm font-medium text-slate-500">Localização</label>
                                      <p className="flex items-center gap-2 text-slate-900">
                                        <MapPin className="w-4 h-4" />
                                        {client.address_city}, {client.address_state}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                              {client.notes && (
                                <div>
                                  <label className="text-sm font-medium text-slate-500">Observações</label>
                                  <p className="text-slate-900 mt-1">{client.notes}</p>
                                </div>
                              )}
                            </TabsContent>

                            <TabsContent value="empresas">
                              <div className="space-y-4">
                                {getClientCompanies(client.id).map((company) => (
                                  <div key={company.id} className="p-4 border rounded-lg">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                        <Building2 className="w-5 h-5 text-blue-600" />
                                        <div>
                                          <p className="font-medium">{company.razao_social}</p>
                                          <p className="text-sm text-slate-500">{formatCNPJ(company.cnpj)}</p>
                                        </div>
                                      </div>
                                      <Badge className={getStatusColor(company.status)}>
                                        {getStatusLabel(company.status)}
                                      </Badge>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                                      <div>
                                        <span className="text-slate-500">Regime:</span>
                                        <Badge className={`ml-2 ${getStatusColor(company.regime_tributario)}`}>
                                          {getStatusLabel(company.regime_tributario)}
                                        </Badge>
                                      </div>
                                      <div>
                                        <span className="text-slate-500">CNAE:</span>
                                        <span className="ml-2">{company.cnae_principal}</span>
                                      </div>
                                      <div>
                                        <span className="text-slate-500">Abertura:</span>
                                        <span className="ml-2">{formatDate(company.data_abertura || '')}</span>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </TabsContent>

                            <TabsContent value="obrigacoes">
                              <div className="space-y-2">
                                {getClientObligations(client.id).map((obligation) => (
                                  <div key={obligation.id} className="flex items-center justify-between p-3 border rounded-lg">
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
                                        <p className="text-sm text-slate-500">
                                          {obligation.company?.razao_social} • Competência: {formatDate(obligation.competence)}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                      <span className="text-sm text-slate-500">
                                        Vence: {formatDate(obligation.due_date)}
                                      </span>
                                      <Badge className={getStatusColor(obligation.status)}>
                                        {getStatusLabel(obligation.status)}
                                      </Badge>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </TabsContent>

                            <TabsContent value="documentos">
                              <div className="space-y-2">
                                {getClientDocuments(client.id).map((doc) => (
                                  <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                                    <div className="flex items-center gap-3">
                                      <FileText className="w-5 h-5 text-blue-500" />
                                      <div>
                                        <p className="font-medium">{doc.title}</p>
                                        <p className="text-sm text-slate-500">
                                          {doc.type?.name} • Enviado em {formatDate(doc.uploaded_at)}
                                        </p>
                                      </div>
                                    </div>
                                    <Badge className={getStatusColor(doc.status)}>
                                      {getStatusLabel(doc.status)}
                                    </Badge>
                                  </div>
                                ))}
                              </div>
                            </TabsContent>

                            <TabsContent value="financeiro">
                              <div className="space-y-2">
                                {getClientInvoices(client.id).map((invoice) => (
                                  <div key={invoice.id} className="flex items-center justify-between p-3 border rounded-lg">
                                    <div className="flex items-center gap-3">
                                      <DollarSign className="w-5 h-5 text-green-500" />
                                      <div>
                                        <p className="font-medium">{invoice.description}</p>
                                        <p className="text-sm text-slate-500">
                                          Vencimento: {formatDate(invoice.due_date)}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                      <span className="font-medium">{formatCurrency(invoice.total_amount)}</span>
                                      <Badge className={getStatusColor(invoice.status)}>
                                        {getStatusLabel(invoice.status)}
                                      </Badge>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </TabsContent>
                          </Tabs>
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
