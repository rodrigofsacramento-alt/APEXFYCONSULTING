import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  ShieldCheck, 
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  Zap,
  LineChart,
  Target,
  Banknote,
  Activity
} from 'lucide-react';
import { motion } from 'motion/react';

const GestaoFinanceira = () => {
  const benefits = [
    { title: "Otimização de Processos", text: "Identificação de gargalos no fluxo de caixa e gestão de recursos." },
    { title: "Redução de Custos", text: "Eliminação de atividades que não agregam valor financeiro ao negócio." },
    { title: "Padronização Financeira", text: "Criação de POPs para processos de tesouraria e faturamento." },
    { title: "Qualidade na Gestão", text: "Melhoria da tomada de decisão baseada em indicadores reais." }
  ];

  const whatCanBeDone = [
    "Valuation",
    "Análise de Viabilidade Financeira",
    "Consultoria Financeira e Administrativa",
    "Reestruturação de Passivos",
    "Gestão de Fluxo de Caixa",
    "Controladoria e DRE"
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
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent">Lucratividade & Domínio</span>
              <h1 className="text-4xl md:text-6xl font-sans font-light text-neutral-950 leading-tight">
                Gestão Financeira, <br/>
                <span className="font-bold italic text-brand-accent">Controladoria & Fluxo</span>
              </h1>
              <p className="text-neutral-500 text-lg leading-relaxed font-bold">
                Domínio total dos números: DRE, orçamentos e saúde fiscal. Proporcionamos planejamento financeiro eficiente para maximizar lucros e reduzir desperdícios.
              </p>
              <button className="bg-neutral-950 text-white px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-brand-accent hover:text-black transition-all shadow-lg">
                Iniciar seu Projeto
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "OBJETIVOS", text: "Maximizar lucros, reduzir custos desnecessários e garantir solvência no curto e longo prazo." },
                { title: "PÚBLICO ALVO", text: "Empresas que buscam mitigar riscos, reduzir custos e gerir profissionalmente seus recursos." },
                { title: "ESTRATÉGIA EM RESULTADO", text: "Ferramentas e metodologias avançadas para controle total da posição financeira." }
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

      {/* Stats Section */}
      <section className="bg-neutral-50 py-16 border-y border-gray-200 mb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Fluxos", value: "2.800+" },
              { label: "Indicadores", value: "740+" },
              { label: "Melhorias", value: "930+" },
              { label: "Automações", value: "275+" }
            ].map((s, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-bold text-neutral-950 mb-1">{s.value}</p>
                <p className="text-[10px] uppercase text-brand-accent tracking-[0.3em] font-bold">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Content */}
      <section className="px-6 mb-32 bg-neutral-50 py-24 rounded-[3.5rem] mx-6 border border-gray-200 shadow-xl overflow-hidden relative">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-[100px] -mr-48 -mb-48" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-20 text-center md:text-left">
            <span className="text-brand-accent font-bold uppercase text-[10px] tracking-widest font-mono">Excelência Financeira</span>
            <h2 className="text-3xl md:text-5xl font-sans font-light text-neutral-950 italic">Poder para suas <span className="font-bold">decisões financeiras</span></h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-white border border-gray-100 rounded-[2.5rem] hover:border-brand-accent/20 transition-all flex flex-col justify-between group shadow-sm hover:shadow-lg"
              >
                <div>
                  <h4 className="text-neutral-950 font-bold mb-4 uppercase text-[10px] tracking-widest leading-tight">{benefit.title}</h4>
                  <p className="text-neutral-500 text-sm leading-relaxed font-bold">{benefit.text}</p>
                </div>
                <div className="mt-8 text-brand-accent group-hover:scale-125 transition-transform duration-500"><Activity className="w-8 h-8" /></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scope Section */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto bg-neutral-50 p-16 rounded-[4rem] border border-gray-200 shadow-inner">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <div className="space-y-8">
              <h3 className="text-3xl font-display italic text-neutral-950 leading-tight">O que sua empresa <br/> pode realizar?</h3>
              <div className="grid grid-cols-1 gap-4">
                {whatCanBeDone.map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-1.5 h-1.5 bg-brand-accent rounded-full" />
                    <span className="text-neutral-500 text-xs font-bold uppercase tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center">
               <div className="w-full p-12 bg-neutral-950 rounded-[3rem] text-center shadow-2xl">
                  <Banknote className="w-16 h-16 text-brand-accent mx-auto mb-8" />
                  <p className="text-white/80 text-lg font-light mb-10 italic">"Domine cada centavo que entra e sai da sua operação."</p>
                  <button className="w-full bg-brand-accent text-black py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white transition-all shadow-lg active:scale-95">
                    Iniciar Projeto Financeiro
                  </button>
               </div>
            </div>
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
          <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/10 to-transparent pointer-events-none" />
          <h2 className="text-white text-4xl md:text-5xl font-sans font-light mb-10 leading-tight relative z-10">
            Ganhe domínio total <br/> <span className="font-bold text-brand-accent italic">dos seus números.</span>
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

export default GestaoFinanceira;
