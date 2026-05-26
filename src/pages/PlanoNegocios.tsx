import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  Search, 
  Map, 
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  Shield,
  Zap,
  Globe,
  FileText
} from 'lucide-react';
import { motion } from 'motion/react';

const PlanoNegocios = () => {
  const steps = [
    { title: "Raio-X de Viabilidade", text: "Análise profunda de mercado, viabilidade econômica e financeira." },
    { title: "Modelagem de Receita", text: "Estruturação de novos modelos de receita e otimização de precificação." },
    { title: "Análise de Riscos", text: "Mapeamento de ameaças externas e fragilidades internas da operação." },
    { title: "Estruturação Técnica", text: "Desenho da arquitetura de negócios para escala e sustentabilidade." }
  ];

  return (
    <div className="pt-32 pb-20 bg-white text-neutral-950">
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <div className="space-y-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent">Viabilidade & Mercado</span>
              <h1 className="text-4xl md:text-6xl font-sans font-light text-neutral-950 leading-tight">
                Plano de Negócios & <br/>
                <span className="font-bold italic text-brand-accent">Viabilidade Econômica</span>
              </h1>
              <p className="text-neutral-500 text-lg leading-relaxed font-bold">
                Análise profunda para estruturação de novos modelos de negócio ou expansão de operações existentes com previsibilidade financeira.
              </p>
              <button className="bg-neutral-950 text-white px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-brand-accent hover:text-black transition-all shadow-lg">
                Iniciar sua Consultoria
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "OBJETIVOS", text: "Validar teses de negócio e garantir que cada investimento tenha retorno calculado." },
                { title: "PÚBLICO ALVO", text: "Empreendedores e empresas em fase de expansão ou reestruturação de modelo." },
                { title: "ESTRATÉGIA EM RESULTADO", text: "Dados concretos que eliminam a incerteza da tomada de decisão empresarial." }
              ].map((item, idx) => (
                <div key={idx} className="p-8 bg-neutral-50 border border-gray-100 rounded-2xl shadow-sm">
                  <h3 className="text-brand-accent font-bold text-xs tracking-widest mb-4">{item.title}</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed font-bold">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="px-6 mb-32 bg-neutral-50 py-24 rounded-[3rem] mx-6 border border-gray-200 shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-20 text-center">
            <span className="text-brand-accent font-bold uppercase text-[10px] tracking-widest font-mono">Processo Miidas</span>
            <h2 className="text-3xl md:text-5xl font-sans font-light text-neutral-950 italic">Estrutura de <span className="font-bold">Análise Profunda</span></h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
             {steps.map((step, i) => (
               <motion.div 
                 key={i} 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className="p-10 bg-white border border-gray-100 rounded-[2.5rem] hover:border-brand-accent/30 transition-all group shadow-sm hover:shadow-xl"
               >
                 <div className="text-brand-accent/20 font-bold text-5xl mb-6 group-hover:text-brand-accent transition-colors italic">0{i+1}</div>
                 <h4 className="text-neutral-950 font-bold mb-4 uppercase text-[10px] tracking-widest leading-tight">{step.title}</h4>
                 <p className="text-neutral-500 text-xs leading-relaxed font-bold">{step.text}</p>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 mb-32 bg-neutral-50 py-32 border-y border-gray-200">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <h2 className="text-4xl text-neutral-950 font-light">Como garantimos a <span className="font-bold italic text-brand-accent">viabilidade?</span></h2>
            <div className="space-y-8">
               <div className="flex gap-6">
                 <div className="w-12 h-12 bg-neutral-950 rounded-xl border border-gray-100 flex items-center justify-center text-brand-accent flex-shrink-0 shadow-lg">
                   <BarChart3 className="w-6 h-6" />
                 </div>
                 <div>
                   <h4 className="text-neutral-950 font-bold text-xs tracking-widest uppercase mb-2">Análise Financeira</h4>
                   <p className="text-neutral-500 text-sm leading-relaxed font-bold">Projeções realistas de fluxo de caixa, DRE e ponto de equilíbrio.</p>
                 </div>
               </div>
               <div className="flex gap-6">
                 <div className="w-12 h-12 bg-neutral-950 rounded-xl border border-gray-100 flex items-center justify-center text-brand-accent flex-shrink-0 shadow-lg">
                   <Globe className="w-6 h-6" />
                 </div>
                 <div>
                   <h4 className="text-neutral-950 font-bold text-xs tracking-widest uppercase mb-2">Estudo de Mercado</h4>
                   <p className="text-neutral-500 text-sm leading-relaxed font-bold">Identificação de tendências e comportamento da concorrência direta e indireta.</p>
                 </div>
               </div>
            </div>
          </div>
          <div className="bg-neutral-950 p-12 rounded-[3rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-[100px] -mr-32 -mt-32" />
            <h3 className="text-2xl font-display italic text-white mb-8 relative z-10 text-center">Transforme sua ideia em um <br/> modelo de lucro real.</h3>
            <button className="w-full bg-brand-accent text-black py-5 rounded-full font-bold uppercase text-xs tracking-widest relative z-10 hover:bg-white transition-all shadow-lg active:scale-95">
              Iniciar Avaliação de Projeto
            </button>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="px-6 mb-32 py-24 bg-neutral-50 rounded-[3.5rem] mx-6 border border-gray-200 italic shadow-inner">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center md:text-left">
            <span className="text-brand-accent font-bold uppercase text-[10px] tracking-widest not-italic">O que você recebe</span>
            <h2 className="text-4xl text-neutral-950 mt-4 font-light">Documentação Estratégica <span className="font-bold">Completa</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Sumário Executivo",
              "Análise SWOT",
              "Plano de Marketing",
              "Projeção de Fluxo",
              "Arquitetura Operacional",
              "Plano de Expansão",
              "Pitch Deck (Opcional)",
              "Auditoria de Risco"
            ].map((item, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                  <FileText className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-neutral-950 uppercase tracking-widest not-italic font-bold">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-neutral-950 py-20 rounded-[3rem] shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-brand-accent/5 pointer-events-none" />
          <h2 className="text-white text-4xl md:text-5xl font-sans font-light mb-10 leading-tight relative z-10 italic">
            Viabilize seu <br/> <span className="font-bold text-brand-accent not-italic">próximo passo.</span>
          </h2>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center relative z-10">
             <button className="flex items-center gap-3 px-10 py-5 bg-brand-accent text-black rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:bg-white transition-all shadow-lg active:scale-95">
              <Phone className="w-4 h-4" /> Whatsapp
            </button>
            <button className="flex items-center gap-3 px-10 py-5 bg-white/5 border border-white/10 text-white rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:bg-white hover:text-black transition-all active:scale-95">
              <Mail className="w-4 h-4" /> Escreva-nos
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default PlanoNegocios;
