import { 
  Target, 
  Search, 
  TrendingUp, 
  Compass, 
  BarChart3, 
  Map, 
  Settings, 
  Shield, 
  ArrowRight,
  Phone,
  Mail,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';

const PlanejamentoEstrategico = () => {
  const advantages = [
    { icon: <Compass />, title: "Visão", text: "Alinhamento da visão, missão e valores com as necessidades do mercado." },
    { icon: <Target />, title: "Metas", text: "Definição de metas globais e setoriais com indicadores de precisão." },
    { icon: <Search />, title: "Análise", text: "Identificação de riscos e fatores críticos via SWOT e 5 Forças de Porter." },
    { icon: <Settings />, title: "PDCApp", text: "Gestão ágil via software para monitoramento de indicadores em tempo real." }
  ];

  const benefits = [
    "Perspectiva futura para o negócio",
    "Organização estratégica de ações",
    "Tomada de decisões conscientes",
    "Visão integrada e engajamento"
  ];

  const actions = [
    "Situação Atual",
    "Análise do Ambiente Externo",
    "Missão, Visão e Valores",
    "Objetivos Estratégicos",
    "Estratégias da Empresa",
    "Desdobramento da Estratégia",
    "Implementação da Estratégia",
    "Avaliação de Resultados"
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
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent">Crescimento Sustentável</span>
              <h1 className="text-4xl md:text-6xl font-sans font-light text-neutral-950 leading-tight">
                Planejamento <br/>
                <span className="font-bold italic text-brand-accent">Estratégico</span>
              </h1>
              <p className="text-neutral-500 text-lg leading-relaxed font-bold">
                Solução que ajuda empresas a definirem e alcançarem seus objetivos de longo prazo, equilibrando visão holística e execução pragmática.
              </p>
              <button className="bg-neutral-950 text-white px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-brand-accent hover:text-black transition-all shadow-lg">
                Iniciar seu Projeto
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "OBJETIVO", text: "Análise detalhada do ambiente interno e externo para definir melhores práticas de curto e longo prazo." },
                { title: "PÚBLICO ALVO", text: "Empresas que buscam estabelecer um planejamento único desdobrado para todas as equipes." },
                { title: "ESTRATÉGIA EM RESULTADO", text: "Compromisso com o seu resultado através de ferramentas de gestão de alta precisão." }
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

      {/* Advantages Grid */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {advantages.map((adv, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-white border border-gray-100 rounded-3xl hover:border-brand-accent/30 transition-all group shadow-sm hover:shadow-xl"
              >
                <div className="text-brand-accent mb-6 group-hover:scale-125 transition-transform">{adv.icon}</div>
                <h4 className="text-neutral-950 font-bold mb-4 uppercase text-[10px] tracking-widest">{adv.title}</h4>
                <p className="text-neutral-500 text-xs leading-relaxed font-bold">{adv.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Content */}
      <section className="px-6 mb-32 bg-neutral-50 py-32 border-y border-gray-200">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <h2 className="text-4xl font-sans font-light text-neutral-950">Como sua empresa pode se beneficiar?</h2>
            <div className="grid grid-cols-1 gap-6">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex gap-4 items-start p-6 bg-white rounded-2xl border-l-2 border-brand-accent shadow-sm">
                   <div className="mt-1 text-brand-accent"><CheckCircle2 className="w-4 h-4" /></div>
                   <p className="text-neutral-500 text-sm font-bold uppercase tracking-tight">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <div className="p-12 bg-neutral-950 rounded-[3rem] space-y-8 shadow-2xl">
               <h3 className="text-2xl font-display italic text-white">Pronto para começar?</h3>
               <p className="text-white/40 text-sm leading-relaxed uppercase tracking-widest font-bold">
                 Nosso time está disponível para entender seu negócio trazendo as melhores práticas do setor. Conte com especialistas para auxiliar sua empresa a ser mais inteligente.
               </p>
               <button className="w-full bg-brand-accent text-black py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white transition-all shadow-lg active:scale-95">
                 Iniciar seu Projeto
               </button>
             </div>
          </div>
        </div>
      </section>

      {/* Scope Section */}
      <section className="px-6 mb-32 bg-neutral-50 py-24 rounded-[3rem] mx-6 border border-gray-100 shadow-inner overflow-hidden relative">
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-20 text-center md:text-left">
            <span className="text-brand-accent font-bold uppercase text-[10px] tracking-widest font-mono">Metodologia Miidas</span>
            <h2 className="text-3xl md:text-5xl text-neutral-950 mt-4 font-light italic">O que pode ser <span className="font-bold">feito?</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {actions.map((action, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 bg-white border border-gray-100 rounded-2xl hover:bg-neutral-950 group transition-all cursor-default shadow-sm hover:shadow-lg"
              >
                <span className="text-xs font-bold text-neutral-950 group-hover:text-white uppercase tracking-tighter transition-colors">{action}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-neutral-950 py-20 rounded-[3rem] shadow-2xl overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-brand-accent/5 pointer-events-none" />
          <h2 className="text-white text-4xl md:text-5xl font-sans font-light mb-10 leading-tight relative z-10">Desenhe o futuro <br/> <span className="font-bold text-brand-accent italic">estratégico hoje.</span></h2>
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

export default PlanejamentoEstrategico;
