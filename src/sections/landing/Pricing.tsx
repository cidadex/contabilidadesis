import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Check, Sparkles } from 'lucide-react';
import { mockPlans } from '@/data/mock';
import { formatCurrency } from '@/lib/utils';

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = mockPlans.map(plan => ({
    ...plan,
    displayPrice: isAnnual && plan.annual_fee 
      ? plan.annual_fee / 12 
      : plan.monthly_fee,
    savings: isAnnual && plan.annual_fee
      ? (plan.monthly_fee * 12) - plan.annual_fee
      : 0
  }));

  return (
    <section id="precos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
            Preços
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Planos para todos os tamanhos de escritório
          </h2>
          <p className="text-lg text-slate-600">
            Comece grátis e escale conforme seu crescimento. Sem taxa de setup.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-medium ${!isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>
            Mensal
          </span>
          <Switch 
            checked={isAnnual} 
            onCheckedChange={setIsAnnual}
            className="data-[state=checked]:bg-blue-600"
          />
          <span className={`text-sm font-medium ${isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>
            Anual
          </span>
          {isAnnual && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
              <Sparkles className="w-3 h-3" />
              Economize 2 meses
            </span>
          )}
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={plan.id}
              className={`relative rounded-2xl p-8 ${
                index === 1 
                  ? 'bg-slate-900 text-white shadow-2xl scale-105 z-10' 
                  : 'bg-white border border-slate-200 text-slate-900'
              }`}
            >
              {/* Popular Badge */}
              {index === 1 && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-4 py-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full text-sm font-medium">
                    <Sparkles className="w-4 h-4" />
                    Mais Popular
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm ${index === 1 ? 'text-slate-400' : 'text-slate-500'}`}>
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">
                    {formatCurrency(plan.displayPrice)}
                  </span>
                  <span className={`text-sm ${index === 1 ? 'text-slate-400' : 'text-slate-500'}`}>
                    /mês
                  </span>
                </div>
                {isAnnual && plan.savings > 0 && (
                  <p className="text-green-500 text-sm mt-1">
                    Economia de {formatCurrency(plan.savings)}/ano
                  </p>
                )}
              </div>

              {/* CTA */}
              <Button 
                className={`w-full mb-8 ${
                  index === 1 
                    ? 'bg-white text-slate-900 hover:bg-slate-100' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
                size="lg"
              >
                {index === 0 ? 'Começar Grátis' : 'Assinar Agora'}
              </Button>

              {/* Features */}
              <div className="space-y-4">
                <p className={`text-sm font-medium ${index === 1 ? 'text-slate-300' : 'text-slate-700'}`}>
                  Inclui:
                </p>
                <ul className="space-y-3">
                  {plan.services_included.map((service, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 ${index === 1 ? 'text-green-400' : 'text-green-500'}`} />
                      <span className={`text-sm ${index === 1 ? 'text-slate-300' : 'text-slate-600'}`}>
                        {service}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Limits */}
              {(plan.max_obligations || plan.max_users) && (
                <div className={`mt-6 pt-6 border-t ${index === 1 ? 'border-slate-700' : 'border-slate-100'}`}>
                  <div className="space-y-2 text-sm">
                    {plan.max_obligations && (
                      <p className={index === 1 ? 'text-slate-400' : 'text-slate-500'}>
                        Até {plan.max_obligations} obrigações/mês
                      </p>
                    )}
                    {plan.max_users && (
                      <p className={index === 1 ? 'text-slate-400' : 'text-slate-500'}>
                        Até {plan.max_users} usuários
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <div className="text-center mt-12">
          <p className="text-slate-600">
            Precisa de um plano personalizado?{' '}
            <a href="#" className="text-blue-600 font-medium hover:text-blue-700">
              Fale com nosso time comercial
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
