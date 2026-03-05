import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: 'Como funciona o período de teste gratuito?',
    answer: 'Você tem 14 dias para testar todas as funcionalidades do plano Professional sem compromisso. Não é necessário cartão de crédito. Após o período, você pode escolher o plano que melhor se adapta às suas necessidades.',
  },
  {
    question: 'Posso importar meus clientes de outro sistema?',
    answer: 'Sim! Oferecemos importação via planilha Excel/CSV para facilitar a migração. Nosso time de suporte também pode ajudar na importação de dados de sistemas como Domínio, Sage e outros.',
  },
  {
    question: 'O sistema gera obrigações automaticamente?',
    answer: 'Sim! O ContFlow possui um motor inteligente que cria obrigações automaticamente com base no regime tributário, atividade (CNAE) e localização (UF/município) de cada empresa. Você também pode criar obrigações personalizadas.',
  },
  {
    question: 'Como funciona o portal do cliente?',
    answer: 'Cada cliente recebe acesso a um portal exclusivo onde pode enviar documentos, acompanhar obrigações, visualizar guias e recibos, e abrir chamados. Tudo de forma simples e intuitiva.',
  },
  {
    question: 'O sistema é adequado para escritórios pequenos?',
    answer: 'Com certeza! O plano Starter foi criado especificamente para escritórios iniciantes ou com poucos clientes. Você pode começar pequeno e escalar conforme cresce.',
  },
  {
    question: 'Quais obrigações o sistema suporta?',
    answer: 'Suportamos todas as principais obrigações: DAS, DCTFWeb, EFD Contribuições, GFIP/SEFIP, DIRF, ECD, ECF, e muito mais. O sistema é atualizado constantemente conforme mudanças na legislação.',
  },
  {
    question: 'É possível controlar honorários e cobranças?',
    answer: 'Sim! O módulo financeiro permite gerenciar planos de honorários, serviços avulsos, geração de boletos, controle de pagamentos e inadimplência. Você também pode separar honorários de taxas governamentais.',
  },
  {
    question: 'Como é feito o suporte técnico?',
    answer: 'Oferecemos suporte via chat, email e telefone em horário comercial. Planos Professional e Enterprise têm suporte prioritário. Também temos uma base de conhecimento completa e vídeos tutoriais.',
  },
];

export function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Perguntas frequentes
          </h2>
          <p className="text-lg text-slate-600">
            Tire suas dúvidas sobre o ContFlow
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-slate-200 rounded-xl px-6 data-[state=open]:border-blue-200 data-[state=open]:bg-blue-50/30"
            >
              <AccordionTrigger className="text-left font-semibold text-slate-900 hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 pb-5 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Contact CTA */}
        <div className="text-center mt-12 p-8 bg-slate-50 rounded-2xl">
          <p className="text-slate-700 mb-2">Ainda tem dúvidas?</p>
          <p className="text-slate-600 mb-4">
            Nosso time está pronto para ajudar você
          </p>
          <a 
            href="#" 
            className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700"
          >
            Falar com especialista
          </a>
        </div>
      </div>
    </section>
  );
}
