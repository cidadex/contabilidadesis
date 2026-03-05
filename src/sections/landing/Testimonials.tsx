import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ana Carolina',
    role: 'Sócia',
    company: 'Contabilidade Silva & Associados',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ana',
    content: 'O ContFlow transformou nossa operação. Conseguimos reduzir em 40% o tempo gasto com obrigações fiscais e nossos clientes adoram o portal.',
    rating: 5,
  },
  {
    name: 'Roberto Mendes',
    role: 'Contador Responsável',
    company: 'Mendes Contabilidade',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=roberto',
    content: 'Finalmente um sistema que entende a rotina do escritório contábil. O kanban por setor e os alertas automáticos são incríveis.',
    rating: 5,
  },
  {
    name: 'Fernanda Lima',
    role: 'Gestora Fiscal',
    company: 'Fiscal Prime',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fernanda',
    content: 'A geração automática de obrigações por regime economizou horas do nosso time. Suporte técnico excelente também!',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
            Depoimentos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-slate-600">
            Mais de 500 escritórios já transformaram sua operação com o ContFlow.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                <Quote className="w-5 h-5 text-blue-500" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-slate-700 leading-relaxed mb-8">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full bg-slate-100"
                />
                <div>
                  <p className="font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                  <p className="text-sm text-blue-600">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '500+', label: 'Escritórios' },
            { value: '50k+', label: 'Clientes atendidos' },
            { value: '1M+', label: 'Obrigações entregues' },
            { value: '4.9', label: 'Avaliação média' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-3xl sm:text-4xl font-bold text-blue-600">{stat.value}</p>
              <p className="text-slate-600 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
