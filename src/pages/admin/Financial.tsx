import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockInvoices, mockPlans, mockContracts } from '@/data/mock';
import { 
  Search, 
  Plus,
  DollarSign,
  TrendingUp,
  TrendingDown,
  FileText,
  CheckCircle,
  AlertCircle,
  Clock,
  Download,
  Send,
  CreditCard
} from 'lucide-react';
import { getStatusColor, getStatusLabel, formatDate, formatCurrency } from '@/lib/utils';

interface FinancialProps {
  onMenuClick: () => void;
}

export function Financial({ onMenuClick }: FinancialProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInvoices = mockInvoices.filter(invoice => {
    const matchesSearch = 
      invoice.client?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const totalOpen = filteredInvoices
    .filter(i => i.status === 'open')
    .reduce((sum, i) => sum + i.total_amount, 0);
  
  const totalOverdue = filteredInvoices
    .filter(i => i.status === 'overdue')
    .reduce((sum, i) => sum + i.total_amount, 0);
  
  const totalPaid = filteredInvoices
    .filter(i => i.status === 'paid')
    .reduce((sum, i) => sum + i.total_amount, 0);

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50">
      <Header title="Financeiro" onMenuClick={onMenuClick} />
      
      <main className="flex-1 p-4 lg:p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">A Receber</p>
                  <p className="text-2xl font-bold text-slate-900">{formatCurrency(totalOpen)}</p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-600">+5% este mês</span>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Inadimplência</p>
                  <p className="text-2xl font-bold text-red-600">{formatCurrency(totalOverdue)}</p>
                </div>
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <TrendingDown className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-600">-2% este mês</span>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Recebido (Mês)</p>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid)}</p>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-600">+12% este mês</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="invoices" className="w-full">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto">
              <TabsTrigger value="invoices">Cobranças</TabsTrigger>
              <TabsTrigger value="plans">Planos</TabsTrigger>
              <TabsTrigger value="contracts">Contratos</TabsTrigger>
              <TabsTrigger value="reports">Relatórios</TabsTrigger>
            </TabsList>

            <TabsContent value="invoices" className="mt-6 space-y-4">
              {/* Actions Bar */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div className="flex gap-4 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input 
                      placeholder="Buscar cobranças..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Nova Cobrança
                </Button>
              </div>

              {/* Invoices Table */}
              <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50">
                      <TableHead className="font-medium">Cliente</TableHead>
                      <TableHead className="font-medium">Descrição</TableHead>
                      <TableHead className="font-medium">Vencimento</TableHead>
                      <TableHead className="font-medium">Valor</TableHead>
                      <TableHead className="font-medium">Status</TableHead>
                      <TableHead className="font-medium text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInvoices.map((invoice) => (
                      <TableRow key={invoice.id} className="hover:bg-slate-50">
                        <TableCell>
                          <div>
                            <p className="font-medium text-slate-900">{invoice.client?.name}</p>
                            <p className="text-xs text-slate-500">{invoice.company?.razao_social}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm">{invoice.description}</p>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-slate-400" />
                            <span className={`text-sm ${invoice.status === 'overdue' ? 'text-red-600 font-medium' : ''}`}>
                              {formatDate(invoice.due_date)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="font-medium">{formatCurrency(invoice.total_amount)}</p>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(invoice.status)}>
                            {getStatusLabel(invoice.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                            {invoice.status === 'open' && (
                              <Button variant="ghost" size="sm">
                                <Send className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="plans" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {mockPlans.map((plan) => (
                  <div key={plan.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">{plan.name}</h3>
                      {plan.name === 'Professional' && (
                        <Badge className="bg-blue-100 text-blue-700">Mais Popular</Badge>
                      )}
                    </div>
                    <p className="text-slate-500 text-sm mb-4">{plan.description}</p>
                    <div className="mb-6">
                      <span className="text-3xl font-bold">{formatCurrency(plan.monthly_fee)}</span>
                      <span className="text-slate-500">/mês</span>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {plan.services_included.map((service, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          {service}
                        </li>
                      ))}
                    </ul>
                    <Button variant="outline" className="w-full">
                      Editar Plano
                    </Button>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="contracts" className="mt-6">
              <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50">
                      <TableHead className="font-medium">Cliente</TableHead>
                      <TableHead className="font-medium">Plano</TableHead>
                      <TableHead className="font-medium">Valor Mensal</TableHead>
                      <TableHead className="font-medium">Início</TableHead>
                      <TableHead className="font-medium">Status</TableHead>
                      <TableHead className="font-medium text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockContracts.map((contract) => (
                      <TableRow key={contract.id} className="hover:bg-slate-50">
                        <TableCell>
                          <p className="font-medium text-slate-900">{contract.client?.name}</p>
                          <p className="text-xs text-slate-500">{contract.company?.razao_social}</p>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm">{contract.plan?.name}</p>
                        </TableCell>
                        <TableCell>
                          <p className="font-medium">{formatCurrency(contract.monthly_fee)}</p>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">{formatDate(contract.start_date)}</span>
                        </TableCell>
                        <TableCell>
                          <Badge className={contract.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {contract.is_active ? 'Ativo' : 'Inativo'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            Ver detalhes
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="reports" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: 'Receitas e Despesas', icon: TrendingUp, desc: 'Relatório completo de fluxo de caixa' },
                  { name: 'Inadimplência', icon: AlertCircle, desc: 'Clientes com pagamentos atrasados' },
                  { name: 'Cobranças por Período', icon: FileText, desc: 'Análise de cobranças mensais' },
                  { name: 'Projeção de Receita', icon: TrendingUp, desc: 'Previsão de receitas futuras' },
                  { name: 'Comparativo Anual', icon: CreditCard, desc: 'Comparativo de receitas por ano' },
                  { name: 'Clientes por Plano', icon: CheckCircle, desc: 'Distribuição de clientes por plano' },
                ].map((report, i) => (
                  <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                        <report.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="font-medium">{report.name}</h3>
                    </div>
                    <p className="text-sm text-slate-500">{report.desc}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
