import { UserPlus, Settings, Rocket, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Cadastro Rápido',
    description: 'Crie sua conta em menos de 5 minutos. Importe seus clientes via planilha ou cadastre manualmente.',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    number: '02',
    icon: Settings,
    title: 'Configure seu Escritório',
    description: 'Defina planos, obrigações por regime, equipe e permissões. Personalize conforme sua operação.',
    color: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-indigo-50',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Comece a Operar',
    description: 'O sistema gera obrigações automaticamente. Seu time acessa o kanban e o portal do cliente entra no ar.',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-4">
            Como Funciona
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Três passos para transformar seu escritório
          </h2>
          <p className="text-lg text-slate-600">
            Implementação simples e rápida. Comece a usar o ContFlow hoje mesmo.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-indigo-200 to-green-200 -translate-y-1/2" />

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 relative z-10 hover:shadow-xl transition-shadow duration-300">
                  {/* Step Number */}
                  <div className={`absolute -top-4 left-8 w-8 h-8 bg-gradient-to-r ${step.color} rounded-lg flex items-center justify-center text-white text-sm font-bold shadow-lg`}>
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className={`${step.bgColor} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mt-2`}>
                    <step.icon className={`w-8 h-8 bg-gradient-to-r ${step.color} bg-clip-text`} style={{ color: index === 0 ? '#3B82F6' : index === 1 ? '#6366F1' : '#22C55E' }} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Arrow - Mobile */}
                  {index < steps.length - 1 && (
                    <div className="flex justify-center mt-6 lg:hidden">
                      <ArrowRight className="w-6 h-6 text-slate-300" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-slate-600 mb-4">
            Precisa de ajuda na implementação?
          </p>
          <a 
            href="#" 
            className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors"
          >
            Agende uma demonstração gratuita
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
