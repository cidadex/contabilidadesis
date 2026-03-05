import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockObligations, mockDocuments, mockInvoices, mockTickets } from '@/data/mock';
import { useAuth } from '@/hooks/useAuth';
import { 
  LayoutDashboard,
  FileText,
  Calendar,
  DollarSign,
  MessageSquare,
  Upload,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  LogOut,
  ChevronRight,
  Bell
} from 'lucide-react';
import { getStatusColor, getStatusLabel, formatDate, formatCurrency } from '@/lib/utils';

export function ClientPortal() {
  const { user, logout } = useAuth();
  const location = useLocation();

  // Simulando dados do cliente logado (cliente ID 1)
  const clientId = '1';
  
  const clientObligations = mockObligations.filter(o => o.company?.client_id === clientId);
  const clientDocuments = mockDocuments.filter(d => d.client?.id === clientId);
  const clientInvoices = mockInvoices.filter(i => i.client?.id === clientId);
  const clientTickets = mockTickets.filter(t => t.client?.id === clientId);

  const pendingDocuments = clientDocuments.filter(d => d.status === 'received' || d.status === 'validating');
  const pendingObligations = clientObligations.filter(o => o.status !== 'delivered');
  const openInvoices = clientInvoices.filter(i => i.status === 'open' || i.status === 'overdue');

  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/portal' },
    { label: 'Documentos', icon: FileText, href: '/portal/documents' },
    { label: 'Obrigações', icon: Calendar, href: '/portal/obligations' },
    { label: 'Financeiro', icon: DollarSign, href: '/portal/financial' },
    { label: 'Chamados', icon: MessageSquare, href: '/portal/tickets' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">Portal do Cliente</span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                  2
                </span>
              </Button>
              <div className="flex items-center gap-3">
                <img 
                  src={user?.avatar_url} 
                  alt={user?.name}
                  className="w-8 h-8 rounded-full"
                />
                <span className="hidden sm:block text-sm font-medium">{user?.name}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={logout}>
                <LogOut className="w-5 h-5 text-slate-600" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <nav className="space-y-1">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    location.pathname === item.href
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* Contact Card */}
            <div className="mt-8 p-4 bg-blue-50 rounded-xl">
              <h4 className="font-medium text-blue-900 mb-2">Precisa de ajuda?</h4>
              <p className="text-sm text-blue-700 mb-4">
                Nossa equipe está disponível para atendê-lo.
              </p>
              <Button variant="outline" className="w-full border-blue-200 text-blue-700 hover:bg-blue-100">
                <MessageSquare className="w-4 h-4 mr-2" />
                Abrir Chamado
              </Button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3 space-y-6">
            {/* Welcome */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white">
              <h1 className="text-2xl font-bold mb-2">Olá, {user?.name}!</h1>
              <p className="text-blue-100">
                Bem-vindo ao seu portal. Aqui você pode acompanhar obrigações, enviar documentos e muito mais.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                    <Upload className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{pendingDocuments.length}</p>
                    <p className="text-sm text-slate-500">Docs Pendentes</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{pendingObligations.length}</p>
                    <p className="text-sm text-slate-500">Obrigações</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{openInvoices.length}</p>
                    <p className="text-sm text-slate-500">Cobranças</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {clientObligations.filter(o => o.status === 'delivered').length}
                    </p>
                    <p className="text-sm text-slate-500">Entregues</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="obligations" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="obligations">Obrigações</TabsTrigger>
                <TabsTrigger value="documents">Documentos</TabsTrigger>
                <TabsTrigger value="financial">Financeiro</TabsTrigger>
                <TabsTrigger value="tickets">Chamados</TabsTrigger>
              </TabsList>

              <TabsContent value="obligations" className="mt-6">
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-semibold">Minhas Obrigações</h3>
                    <Link to="/portal/obligations">
                      <Button variant="ghost" size="sm" className="text-blue-600">
                        Ver todas
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {clientObligations.slice(0, 5).map((obligation) => (
                      <div key={obligation.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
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
                </div>
              </TabsContent>

              <TabsContent value="documents" className="mt-6">
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-semibold">Meus Documentos</h3>
                    <Link to="/portal/documents">
                      <Button variant="ghost" size="sm" className="text-blue-600">
                        Ver todos
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {clientDocuments.slice(0, 5).map((doc) => (
                      <div key={doc.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-blue-500" />
                          <div>
                            <p className="font-medium">{doc.title}</p>
                            <p className="text-sm text-slate-500">
                              {doc.type?.name} • Enviado em {formatDate(doc.uploaded_at)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(doc.status)}>
                            {getStatusLabel(doc.status)}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="financial" className="mt-6">
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-semibold">Minhas Cobranças</h3>
                    <Link to="/portal/financial">
                      <Button variant="ghost" size="sm" className="text-blue-600">
                        Ver todas
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {clientInvoices.map((invoice) => (
                      <div key={invoice.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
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
                          {invoice.status === 'open' && (
                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                              Pagar
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="tickets" className="mt-6">
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-semibold">Meus Chamados</h3>
                    <Link to="/portal/tickets">
                      <Button variant="ghost" size="sm" className="text-blue-600">
                        Ver todos
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {clientTickets.map((ticket) => (
                      <div key={ticket.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                        <div className="flex items-center gap-3">
                          <MessageSquare className="w-5 h-5 text-blue-500" />
                          <div>
                            <p className="font-medium">{ticket.title}</p>
                            <p className="text-sm text-slate-500">
                              {ticket.ticket_number} • Aberto em {formatDate(ticket.opened_at)}
                            </p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(ticket.status)}>
                          {getStatusLabel(ticket.status)}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link to="/portal/documents/upload">
                <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-300 hover:border-blue-500 hover:bg-blue-50">
                  <Upload className="w-6 h-6 text-blue-600" />
                  <span className="font-medium">Enviar Documento</span>
                </Button>
              </Link>
              <Link to="/portal/tickets/new">
                <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-300 hover:border-blue-500 hover:bg-blue-50">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                  <span className="font-medium">Abrir Chamado</span>
                </Button>
              </Link>
              <Link to="/portal/obligations">
                <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-300 hover:border-blue-500 hover:bg-blue-50">
                  <Calendar className="w-6 h-6 text-blue-600" />
                  <span className="font-medium">Ver Obrigações</span>
                </Button>
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
