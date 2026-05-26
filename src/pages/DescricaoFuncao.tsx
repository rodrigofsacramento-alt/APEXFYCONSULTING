import { 
  Users, 
  ShieldCheck, 
  TrendingUp, 
  FileText, 
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  Zap,
  Briefcase,
  Target
} from 'lucide-react';
import { motion } from 'motion/react';

const DescricaoFuncao = () => {
  const steps = [
    { title: "Necessidades", text: "Entendimento total da estrutura e requisitos de pessoal." },
    { title: "Coleta", text: "Mapeamento das funções existentes e habilidades críticas." },
    { title: "Definição", text: "Desenvolvimento de descrições claras e objetivas." },
    { title: "Validação", text: "Revisão conjunta com gestores para precisão técnica." },
    { title: "Implementação", text: "Orientação para gestão de desempenho efetiva." }
  ];

  const deliveryItems = [
    "Descrição de Função",
    "Requisitos de Qualificação",
    "Lista de Habilidades",
    "Lista de Responsabilidades",
    "Perfil DISC (Opcional)",
    "Pesquisa Salarial",
    "Perfil comportamental",
    "Plano de Carreira"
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
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent">Gestão baseada em pessoas</span>
              <h1 className="text-4xl md:text-6xl font-sans font-light text-neutral-950 leading-tight">
                Descrição de <br/>
                <span className="font-bold italic text-brand-accent">Cargos e Funções</span>
              </h1>
              <p className="text-neutral-500 text-lg leading-relaxed font-bold">
                Estabelecemos clareza sobre atribuições, tarefas e competências. Elimine conflitos de papéis e maximize o potencial do seu capital humano.
              </p>
              <button className="bg-neutral-950 text-white px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-brand-accent hover:text-black transition-all shadow-lg">
                Iniciar sua Consultoria
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "OBJETIVO", text: "Definir com precisão o que se espera de cada colaborador para facilitar o recrutamento e a gestão." },
                { title: "PÚBLICO ALVO", text: "Empresas que buscam eliminar a sobrecarga e alinhar responsabilidades às habilidades reais." },
                { title: "COMPROMISSO MIIDAS", text: "Resultados estruturados através das melhores práticas de gestão de pessoas no mercado." }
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
            <h2 className="text-3xl md:text-5xl font-sans font-light text-neutral-950 italic">Como a consultoria é <span className="font-bold">feita?</span></h2>
            <p className="text-neutral-400 mt-6 max-w-2xl mx-auto uppercase text-[10px] tracking-[0.3em] font-bold">Equipe com mais de 20 anos de experiência acumulada</p>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            {steps.map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-8 bg-white border border-gray-100 rounded-[2rem] group shadow-sm hover:shadow-lg transition-all"
              >
                <div className="text-brand-accent/20 font-bold text-5xl mb-6 group-hover:text-brand-accent transition-colors italic">0{i+1}</div>
                <h4 className="text-neutral-950 font-bold mb-4 uppercase text-[10px] tracking-widest">{step.title}</h4>
                <p className="text-neutral-500 text-xs leading-relaxed font-bold">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables Section */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto bg-neutral-50 p-16 rounded-[4rem] border border-gray-200 shadow-inner">
          <div className="mb-16">
            <span className="text-brand-accent font-bold uppercase text-[10px] tracking-widest">O que sua empresa irá receber</span>
            <h2 className="text-4xl text-neutral-950 mt-4 font-light italic leading-tight">Arquitetura de <br/> Atribuições Técnicas</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {deliveryItems.map((item, i) => (
              <div key={i} className="flex items-center gap-4 group">
                 <div className="w-1.5 h-1.5 rounded-full bg-brand-accent opacity-30 group-hover:opacity-100 transition-opacity" />
                 <span className="text-xs font-bold text-neutral-500 group-hover:text-neutral-950 transition-colors uppercase tracking-tight font-bold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Steps */}
      <section className="px-6 mb-32 bg-neutral-50 py-24 rounded-[3.5rem] mx-6 border border-gray-200 shadow-xl italic">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
          <div className="space-y-12 not-italic">
            <h3 className="text-3xl font-display italic text-neutral-950">Resultados Auditados</h3>
            <div className="grid grid-cols-2 gap-8">
               {[
                 { label: "Funções Mapeadas", value: "349+" },
                 { label: "Empresas Atendidas", value: "134+" },
                 { label: "Perfil Disc", value: "199+" },
                 { label: "Planos Carreira", value: "99+" }
               ].map((s, i) => (
                 <motion.div 
                   key={i}
                   whileHover={{ scale: 1.05 }}
                   className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm"
                 >
                   <p className="text-4xl font-bold text-neutral-950 mb-1">{s.value}</p>
                   <p className="text-[10px] uppercase text-brand-accent tracking-[0.3em] font-bold">{s.label}</p>
                 </motion.div>
               ))}
            </div>
          </div>
          
          <div className="space-y-10 not-italic">
             <h4 className="text-neutral-950 font-bold uppercase text-[10px] tracking-[0.4em] font-mono">Passos para contratação</h4>
             <div className="space-y-4">
                {[
                  "Entender suas Necessidades",
                  "Identificação de Soluções",
                  "Técnico + Comercial",
                  "Aprovação + Contrato",
                  "Onboarding com Sucesso"
                ].map((item, i) => (
                   <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6 items-center px-8 py-5 bg-white rounded-2xl border border-gray-100 group shadow-sm hover:shadow-md transition-all"
                  >
                    <span className="text-brand-accent font-bold text-lg italic group-hover:scale-125 transition-transform">0{i+1}</span>
                    <span className="text-neutral-600 text-[10px] font-bold uppercase tracking-widest">{item}</span>
                  </motion.div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-neutral-950 py-20 rounded-[3rem] shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-brand-accent/5 pointer-events-none" />
          <h2 className="text-white text-4xl md:text-5xl font-sans font-light mb-10 leading-tight italic relative z-10">
            Organize seu time <br/> <span className="font-bold text-brand-accent not-italic">para o crescimento.</span>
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

export default DescricaoFuncao;
