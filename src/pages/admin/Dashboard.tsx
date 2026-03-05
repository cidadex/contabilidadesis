import { Header } from '@/components/layout/Header';
import { KPICard } from '@/components/dashboard/KPICard';
import { ObligationsChart, RegimeChart, RevenueChart } from '@/components/dashboard/Charts';
import { 
  Calendar, 
  AlertCircle, 
  FolderOpen, 
  DollarSign,
  FileCheck,
  Clock,
  ArrowRight
} from 'lucide-react';
import { mockDashboardStats, mockObligations, mockTasks } from '@/data/mock';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getStatusColor, getStatusLabel, formatDate } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface DashboardProps {
  onMenuClick: () => void;
}

export function Dashboard({ onMenuClick }: DashboardProps) {
  const stats = mockDashboardStats;

  // Obrigações de hoje
  const todayObligations = mockObligations.filter(o => {
    const dueDate = new Date(o.due_date);
    const today = new Date();
    return dueDate.toDateString() === today.toDateString();
  });

  // Tarefas pendentes
  const pendingTasks = mockTasks.filter(t => t.status?.name !== 'done').slice(0, 5);

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50">
      <Header title="Dashboard" onMenuClick={onMenuClick} />
      
      <main className="flex-1 p-4 lg:p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard
              title="Obrigações Hoje"
              value={stats.obligations_today}
              subtitle="3 pendentes de entrega"
              icon={Calendar}
              iconColor="text-blue-600"
              iconBgColor="bg-blue-50"
              trend="up"
              trendValue="+12%"
            />
            <KPICard
              title="Obrigações Atrasadas"
              value={stats.obligations_overdue}
              subtitle="Requerem atenção imediata"
              icon={AlertCircle}
              iconColor="text-red-600"
              iconBgColor="bg-red-50"
              trend="down"
              trendValue="-5%"
            />
            <KPICard
              title="Docs Pendentes"
              value={stats.documents_pending}
              subtitle="Aguardando validação"
              icon={FolderOpen}
              iconColor="text-yellow-600"
              iconBgColor="bg-yellow-50"
            />
            <KPICard
              title="Receita do Mês"
              value={stats.monthly_revenue}
              format="currency"
              subtitle="Meta: R$ 50.000,00"
              icon={DollarSign}
              iconColor="text-green-600"
              iconBgColor="bg-green-50"
              trend="up"
              trendValue="+8%"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ObligationsChart />
            </div>
            <RegimeChart />
          </div>

          <RevenueChart />

          {/* Tables Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Obrigações de Hoje */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-slate-900">Obrigações de Hoje</h3>
                </div>
                <Link to="/admin/obligations">
                  <Button variant="ghost" size="sm" className="text-blue-600">
                    Ver todas
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Empresa</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Obrigação</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {todayObligations.length > 0 ? todayObligations.map((obligation) => (
                      <tr key={obligation.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3">
                          <p className="text-sm font-medium text-slate-900">{obligation.company?.razao_social}</p>
                          <p className="text-xs text-slate-500">{obligation.company?.cnpj}</p>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-700">
                          {obligation.template?.name}
                        </td>
                        <td className="px-4 py-3">
                          <Badge className={getStatusColor(obligation.status)}>
                            {getStatusLabel(obligation.status)}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Button variant="ghost" size="sm">
                            Ver
                          </Button>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                          <FileCheck className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                          <p>Nenhuma obrigação para hoje</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tarefas Pendentes */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-orange-600" />
                  <h3 className="font-semibold text-slate-900">Tarefas Pendentes</h3>
                </div>
                <Link to="/admin/tasks">
                  <Button variant="ghost" size="sm" className="text-blue-600">
                    Ver todas
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
              <div className="divide-y divide-slate-100">
                {pendingTasks.map((task) => (
                  <div key={task.id} className="p-4 hover:bg-slate-50">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{task.title}</p>
                        <p className="text-xs text-slate-500 mt-1">
                          {task.client?.name} • {task.department}
                        </p>
                      </div>
                      <Badge className={getStatusColor(task.priority)}>
                        {getStatusLabel(task.priority)}
                      </Badge>
                    </div>
                    {task.due_date && (
                      <div className="flex items-center gap-2 mt-2">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span className="text-xs text-slate-500">
                          Vence em {formatDate(task.due_date)}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Alert Banner */}
          {stats.obligations_overdue > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-4">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-medium text-red-900">
                  Atenção: {stats.obligations_overdue} obrigação(ões) em atraso
                </p>
                <p className="text-sm text-red-700">
                  Verifique as obrigações pendentes e tome as providências necessárias.
                </p>
              </div>
              <Link to="/admin/obligations">
                <Button variant="outline" className="border-red-300 text-red-700 hover:bg-red-100">
                  Ver Obrigações
                </Button>
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
