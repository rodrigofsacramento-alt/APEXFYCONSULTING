import { 
  Target, 
  BarChart3, 
  CheckCircle2, 
  ArrowRight,
  Zap,
  TrendingUp,
  Users,
  Globe,
  Clock,
  Phone,
  Mail,
  Shield,
  Box,
  PieChart
} from 'lucide-react';
import { motion } from 'motion/react';

const OKR = () => {
  const stats1 = [
    { label: "Projetos", value: "150+" },
    { label: "Clientes", value: "120+" },
    { label: "Anos de Experiência", value: "20+" },
    { label: "Países", value: "6+" }
  ];

  const benefits = [
    {
      title: "Objetivos Empresariais",
      text: "Definição de metas claras e mensuráveis alinhadas à visão da empresa."
    },
    {
      title: "Alinhamento Individual",
      text: "Conexão dos objetivos da empresa com as metas diárias dos colaboradores."
    },
    {
      title: "Monitoramento Contínuo",
      text: "Sistema eficaz de acompanhamento e avaliação de desempenho em tempo real."
    }
  ];

  const whatCanBeDone = [
    "Objetivos Empresariais",
    "Alinhamento de objetivos com as metas individuais",
    "Monitoramento e avaliação do desempenho",
    "Priorização de projetos e iniciativas",
    "Definição de objetivos de curto prazo"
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
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent">Performance Estratégica</span>
              <h1 className="text-4xl md:text-6xl font-sans font-light text-neutral-950 leading-tight">
                Consultoria <br/>
                <span className="font-bold italic text-brand-accent">OKR (Objetivos e Resultados)</span>
              </h1>
              <p className="text-neutral-500 text-lg leading-relaxed font-bold">
                Ajudamos empresas a alcançar seus objetivos de forma eficiente, alinhando suas equipes em torno de um conjunto comum de objetivos mensuráveis e resultados chave.
              </p>
              <button className="bg-neutral-950 text-white px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-brand-accent hover:text-black transition-all shadow-lg">
                Iniciar seu Projeto
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "OBJETIVO", text: "Alinhamento das equipes em torno de metas mensuráveis para alcançar resultados previsíveis." },
                { title: "PÚBLICO ALVO", text: "Empresas que buscam eficiência através de times multifuncionais e metodologia ágil." },
                { title: "ESTRATÉGIA EM RESULTADO", text: "Compromisso com metas atingidas através das melhores práticas de gestão visual." }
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

      {/* Stats 1 */}
      <section className="bg-neutral-50 py-16 border-y border-gray-200 mb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats1.map((s, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-bold text-neutral-950 mb-1">{s.value}</p>
                <p className="text-[10px] uppercase text-neutral-400 tracking-[0.3em] font-bold">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Content */}
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <h2 className="text-3xl md:text-5xl font-sans font-light text-neutral-950">Como sua empresa pode se beneficiar?</h2>
            <p className="text-neutral-500 mt-6 max-w-3xl mx-auto leading-relaxed font-bold">
              A consultoria em OKR define metas claras e mensuráveis para toda a organização, unindo expertise operacional à visão estratégica para impulsionar o crescimento sustentável.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => (
              <div key={i} className="p-10 bg-neutral-50 border border-gray-100 rounded-[2rem] hover:border-brand-accent/20 transition-all group shadow-sm">
                <div className="w-12 h-12 bg-neutral-950 rounded-xl flex items-center justify-center text-brand-accent mb-8 group-hover:scale-110 transition-all">
                  <Target className="w-6 h-6" />
                </div>
                <h4 className="text-neutral-950 font-bold mb-4 uppercase text-xs tracking-widest">{benefit.title}</h4>
                <p className="text-neutral-500 text-sm leading-relaxed font-bold">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Actions Section */}
      <section className="px-6 mb-24 bg-neutral-50 py-24 rounded-[3rem] mx-6 border border-gray-200 shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-4xl font-sans font-light text-neutral-950 mb-8 italic">O que pode ser feito?</h2>
            <div className="grid grid-cols-1 gap-4">
              {whatCanBeDone.map((item, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 group shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-accent group-hover:scale-125 transition-transform" />
                  <span className="text-neutral-600 text-sm font-bold">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="space-y-8">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="p-10 bg-neutral-950 rounded-[2rem] shadow-2xl"
             >
                <h3 className="text-2xl font-display italic text-white mb-6">Avalie o que importa.</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-8 uppercase tracking-widest font-bold">
                  Nosso time está disponível para entender seu negócio trazendo as melhores práticas do setor. Conte com especialistas para auxiliar sua empresa a ser mais inteligente.
                </p>
                <button className="w-full bg-brand-accent text-black py-5 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-white transition-all shadow-lg active:scale-95">
                  Iniciar seu Projeto
                </button>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
               <h3 className="text-3xl font-display italic text-neutral-950 tracking-tight leading-tight">Entrega de Resultados de <br/> Alto Impacto</h3>
               <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-4xl font-bold text-neutral-950 mb-1">75%</p>
                    <p className="text-[10px] uppercase text-brand-accent tracking-[0.3em] font-bold">Ganho nas Metas</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold text-neutral-950 mb-1">60%</p>
                    <p className="text-[10px] uppercase text-brand-accent tracking-[0.3em] font-bold">Produtividade</p>
                  </div>
               </div>
               <div className="p-8 bg-neutral-50 border border-gray-100 rounded-2xl shadow-sm">
                 <p className="text-neutral-600 text-sm italic font-bold">"Com a consultoria em OKR, a empresa terá uma abordagem clara e objetiva para alcançar suas metas, otimizar recursos e impulsionar seu crescimento."</p>
               </div>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {[
                { icon: <Zap />, label: "2.800+ Fluxos Mapeados" },
                { icon: <BarChart3 />, label: "740+ Indicadores Implantados" },
                { icon: <TrendingUp />, label: "930+ Melhorias Executadas" },
                { icon: <Shield />, label: "275+ Automações Concluídas" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 p-6 bg-neutral-50 border border-gray-100 rounded-2xl shadow-sm group">
                  <div className="text-brand-accent group-hover:scale-110 transition-transform">{item.icon}</div>
                  <span className="text-xs font-bold text-neutral-950 uppercase tracking-widest">{item.label}</span>
                </div>
              ))}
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
          className="max-w-4xl mx-auto bg-neutral-950 py-20 rounded-[3rem] shadow-2xl"
        >
          <h2 className="text-white text-4xl md:text-5xl font-sans font-light mb-10 leading-tight">Vamos alinhar seus <br/> <span className="font-bold text-brand-accent italic">objetivos hoje?</span></h2>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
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

export default OKR;
