import { 
  Users, Calendar, FolderOpen, DollarSign, 
  Kanban, MessageSquare, Shield, BarChart3, Clock
} from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Gestão de Clientes',
    description: 'Cadastro completo com vínculo de empresas, histórico de regimes e controle de status.',
    color: 'bg-blue-500',
    lightColor: 'bg-blue-50',
  },
  {
    icon: Calendar,
    title: 'Obrigações Fiscais',
    description: 'Calendário automático por regime tributário com geração inteligente de obrigações.',
    color: 'bg-indigo-500',
    lightColor: 'bg-indigo-50',
  },
  {
    icon: FolderOpen,
    title: 'Gestão Documental',
    description: 'DMS organizado por competência com validação, versionamento e aprovação.',
    color: 'bg-purple-500',
    lightColor: 'bg-purple-50',
  },
  {
    icon: DollarSign,
    title: 'Financeiro Completo',
    description: 'Honorários, taxas, cobrança com boletos, PIX e controle de inadimplência.',
    color: 'bg-green-500',
    lightColor: 'bg-green-50',
  },
  {
    icon: Kanban,
    title: 'Tarefas e Kanban',
    description: 'Fluxo de trabalho por setor com SLA, prioridades e registro de tempo.',
    color: 'bg-orange-500',
    lightColor: 'bg-orange-50',
  },
  {
    icon: MessageSquare,
    title: 'Portal do Cliente',
    description: 'Autosserviço para envio de documentos, consulta de obrigações e chamados.',
    color: 'bg-pink-500',
    lightColor: 'bg-pink-50',
  },
  {
    icon: Shield,
    title: 'Segurança e Auditoria',
    description: 'Logs completos de ações, permissões granulares e conformidade LGPD.',
    color: 'bg-red-500',
    lightColor: 'bg-red-50',
  },
  {
    icon: BarChart3,
    title: 'Relatórios Avançados',
    description: 'Dashboards em tempo real, indicadores de produtividade e clientes problemáticos.',
    color: 'bg-cyan-500',
    lightColor: 'bg-cyan-50',
  },
  {
    icon: Clock,
    title: 'Automação Inteligente',
    description: 'Alertas automáticos, lembretes de vencimento e geração de obrigações.',
    color: 'bg-teal-500',
    lightColor: 'bg-teal-50',
  },
];

export function Features() {
  return (
    <section id="funcionalidades" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
            Funcionalidades
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Tudo que seu escritório precisa em um só lugar
          </h2>
          <p className="text-lg text-slate-600">
            Do onboarding à entrega das obrigações, o ContFlow cobre todo o ciclo de trabalho 
            do escritório contábil moderno.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className={`${feature.lightColor} w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 ${feature.color.replace('bg-', 'text-')}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className={`absolute inset-0 ${feature.lightColor} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
