import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Pronto para transformar seu escritório?
        </h2>
        <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
          Junte-se a mais de 500 escritórios que já economizam tempo e entregam 
          mais valor aos seus clientes com o ContFlow.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-green-500/25 w-full sm:w-auto"
          >
            Começar Gratuitamente
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-2 border-slate-600 text-white hover:bg-slate-800 px-8 py-6 text-lg rounded-xl w-full sm:w-auto"
          >
            <Calendar className="mr-2 w-5 h-5" />
            Agendar Demonstração
          </Button>
        </div>

        <p className="text-slate-500 mt-6 text-sm">
          14 dias grátis • Sem cartão de crédito • Cancele quando quiser
        </p>
      </div>
    </section>
  );
}
