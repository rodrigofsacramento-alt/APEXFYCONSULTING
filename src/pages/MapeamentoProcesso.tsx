import { 
  Shield, 
  Zap, 
  BarChart3, 
  CheckCircle2, 
  Target, 
  TrendingUp, 
  Users, 
  ArrowRight,
  ChevronRight,
  Globe,
  Clock,
  Layout,
  FileText,
  AlertCircle,
  Settings,
  LineChart,
  Repeat,
  Phone,
  Mail
} from 'lucide-react';
import { motion } from 'motion/react';

const MapeamentoProcesso = () => {
  const stats1 = [
    { label: "Projetos", value: "150+" },
    { label: "Clientes", value: "120+" },
    { label: "Anos de Experiência", value: "20+" },
    { label: "Países", value: "6+" }
  ];

  const phases = [
    {
      number: "01",
      title: "Fase 01: Raio-X Diagnóstico",
      topics: [
        "Diagnóstico Estratégico de Operação: Entendimento profundo e sistêmico sobre como a sua empresa realmente funciona hoje.",
        "Identificação de Gargalos Invisíveis: Mapeamos de forma implacável os ralos de dinheiro, excesso de custos e perda de tempo que as planilhas comuns escondem."
      ]
    },
    {
      number: "02",
      title: "Fase 02: Implementação de Gestão Empresarial",
      topics: [
        "Planejamento Estratégico e Execução: Desenho tático de rotas de aceleração diretamente alinhadas ao núcleo do seu negócio.",
        "Modelagem de Processos: Traduzimos o caos diário em esteiras operacionais mapeadas e auditáveis (utilizando o Método MAPA™).",
        "Estruturação de Equipes e Funções: Definimos papéis tangíveis, rotinas otimizadas e responsabilidades precisas.",
        "Gestão Financeira e Orçamentária: Controle rigoroso de fluxo de caixa, saúde fiscal e planejamento de recursos.",
        "Implementação de KPIs e Métricas: Estruturação inicial da arquitetura de dados para visibilidade gerencial.",
        "Cultura da Empresa: Instalação de uma nova mentalidade corporativa voltada à performance (Método TUI™)."
      ]
    },
    {
      number: "03",
      title: "Fase 03: Escala",
      topics: [
        "Estruturação de Negócios: Blindamos a governança atual da sua empresa e criamos a base diretiva e de caixa necessária para escalar.",
        "Integração de Tecnologia e Automação: Substituímos o trabalho humano braçal e repetitivo por conexões inteligentes.",
        "Gestão por Indicadores (Data-Driven): Elevação da empresa a um modelo focado em dados concretos."
      ]
    },
    {
      number: "04",
      title: "Fase 04: Expansão (Autonomia Sistêmica)",
      topics: [
        "Autonomia Sistêmica (Ecossistema QUBITS™): A empresa atinge a verdadeira autonomia para rodar e lucrar livre da dependência microgerencial.",
        "Multiplicação de Resultados: Com a operação central rodando no piloto automático, preparamos a companhia para aquisições ou dominação de novos mercados."
      ]
    }
  ];

  const deliveryItems = [
    { icon: <Layout className="w-5 h-5"/>, label: "Fluxograma BPMN" },
    { icon: <FileText className="w-5 h-5"/>, label: "Procedimento Padrão" },
    { icon: <Settings className="w-5 h-5"/>, label: "Manual do Sistema" },
    { icon: <LineChart className="w-5 h-5"/>, label: "Indicadores de Processo" },
    { icon: <AlertCircle className="w-5 h-5"/>, label: "Lista de Riscos" },
    { icon: <Zap className="w-5 h-5"/>, label: "Lista de Melhorias" },
    { icon: <Repeat className="w-5 h-5"/>, label: "Lista de Processos" },
    { icon: <Shield className="w-5 h-5"/>, label: "Lista de Automações" }
  ];

  const stats2 = [
    { label: "Fluxos", value: "2.800+" },
    { label: "Indicadores", value: "740+" },
    { label: "Melhorias", value: "930+" },
    { label: "Automações", value: "275+" }
  ];

  const hiringSteps = [
    { title: "Vamos nos conhecer?", text: "Análise detalhada do seu escopo e dados do negócio." },
    { title: "Proposta Técnica", text: "Desenvolvemos seu projeto focando os pontos chaves de sucesso." },
    { title: "Aprovação", text: "Apresentação da solução validando objetivos e parâmetros." },
    { title: "Contrato", text: "Assinatura do contrato e planejamento do projeto." },
    { title: "Onboarding", text: "Início com Customer Success e agenda de trabalho." }
  ];

  return (
    <div className="pt-32 pb-20 bg-white text-neutral-950">
      {/* Header Section */}
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <div className="space-y-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent">Consultoria Especializada</span>
              <h1 className="text-4xl md:text-6xl font-sans font-light text-neutral-950 leading-tight">
                Mapeamento e <br/>
                <span className="font-bold italic text-brand-accent">Padronização de Processos</span>
              </h1>
              <p className="text-neutral-500 text-lg leading-relaxed font-bold">
                Para que uma empresa seja bem-sucedida, ela deve prezar a máxima organização das atividades realizadas diariamente pelos funcionários. O ideal é que os setores do negócio estejam alinhados entre si, seguindo o mesmo ritmo.
              </p>
              <button className="bg-neutral-950 text-white px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-brand-accent hover:text-black transition-all shadow-lg">
                Iniciar sua Consultoria
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "OBJETIVO", text: "Fazer o mapeamento dos processos no estado atual. Promover a otimização dos processos através de padronização, correção e automação das atividades." },
                { title: "PÚBLICO ALVO", text: "Empresas que buscam melhorar o seu desempenho através do mapeamento de processos, trabalho padronizado e indicadores de gestão." },
                { title: "ESTRATÉGIA EM RESULTADO", text: "Nosso compromisso é com o seu resultado através das melhores práticas de gestão." }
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

      {/* Methodology Section */}
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <h2 className="text-3xl md:text-5xl font-sans font-light text-neutral-950">Como a consultoria é feita?</h2>
            <p className="text-neutral-500 mt-6 max-w-3xl mx-auto leading-relaxed font-bold">
              Unimos nossa experiência com as melhores metodologias de gestão do mercado. Com o uso de tecnologia auxiliamos sua empresa a acelerar os resultados. Nosso modelo foi pensado para desenvolver os processos que estruturam o seu negócio.
            </p>
          </div>

          <div className="max-w-5xl mx-auto space-y-12 relative">
            {/* Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-gray-200 hidden md:block" />
            
            {phases.map((phase, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row items-start gap-8 md:gap-16 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2">
                  <div className={`p-8 bg-neutral-50 border border-gray-100 rounded-3xl hover:border-brand-accent/30 transition-all group shadow-sm ${idx % 2 !== 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className={`flex items-center gap-4 mb-6 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'flex-row'}`}>
                      <div className="text-4xl font-bold italic text-neutral-200 group-hover:text-brand-accent transition-colors">
                        {phase.number}
                      </div>
                      <div className="h-[1px] flex-1 bg-gray-200 group-hover:bg-brand-accent/20 transition-colors" />
                    </div>
                    
                    <h4 className="text-xl font-bold text-neutral-950 mb-6 tracking-tight uppercase text-sm">{phase.title}</h4>
                    
                    <ul className={`space-y-6 ${idx % 2 !== 0 ? 'md:items-end' : 'md:items-start'} flex flex-col`}>
                      {phase.topics.map((topic, tIdx) => {
                        const [title, description] = topic.includes(': ') ? topic.split(': ') : [topic, ''];
                        return (
                          <li key={tIdx} className={`text-xs text-neutral-500 leading-relaxed flex gap-3 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'flex-row'}`}>
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-accent flex-shrink-0" />
                            <span className={idx % 2 !== 0 ? 'md:text-right' : 'md:text-left'}>
                              <span className="text-sm font-bold text-neutral-950 block mb-1">{title}:</span>
                              {description}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
                
                {/* Center Dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-4 border-brand-accent z-10 shadow-lg" />
                
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modality Section */}
      <section className="px-6 mb-24 bg-neutral-50 py-24 rounded-[3rem] mx-6 border border-gray-200 shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-4xl font-sans font-light text-neutral-950 mb-8 italic">Como atuamos?</h2>
            <div className="space-y-8">
              <motion.div 
                whileHover={{ x: 10 }}
                className="flex gap-6 group"
              >
                <div className="w-12 h-12 bg-neutral-950 rounded-xl flex items-center justify-center flex-shrink-0 text-brand-accent group-hover:rotate-12 transition-transform shadow-lg">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-950 mb-2 uppercase text-[10px] tracking-widest">ONLINE</h4>
                  <p className="text-neutral-500 text-sm leading-relaxed font-bold">Custo acessível, agenda flexível e conexões criptografadas para sua segurança em atendimentos em todo o Brasil.</p>
                </div>
              </motion.div>
              <motion.div 
                whileHover={{ x: 10 }}
                className="flex gap-6 group"
              >
                <div className="w-12 h-12 bg-neutral-950 rounded-xl flex items-center justify-center flex-shrink-0 text-brand-accent group-hover:-rotate-12 transition-transform shadow-lg">
                   <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-950 mb-2 uppercase text-[10px] tracking-widest">PRESENCIAL</h4>
                  <p className="text-neutral-500 text-sm leading-relaxed font-bold">Nossos consultores atuam diretamente em suas instalações, em conjunto com seu time para execução do projeto.</p>
                </div>
              </motion.div>
            </div>
          </div>
          <div className="bg-white p-12 rounded-[2rem] border border-gray-100 flex flex-col items-center justify-center text-center shadow-inner">
            <h3 className="text-neutral-950 text-2xl font-display italic mb-6">Pronto para começar?</h3>
            <button className="bg-neutral-950 text-white px-12 py-5 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-brand-accent hover:text-black transition-all shadow-lg hover:-translate-y-1">
              Iniciar Consultoria
            </button>
          </div>
        </div>
      </section>

      {/* Deliverables Section */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <span className="text-brand-accent font-bold uppercase text-[10px] tracking-widest">Entregáveis</span>
            <h2 className="text-4xl text-neutral-950 mt-4 font-light italic">Gestão baseada em processos.</h2>
            <p className="text-neutral-500 mt-4 max-w-2xl font-bold">Veja abaixo um pouco do que sua empresa receberá nesta consultoria de alta performance.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {deliveryItems.map((item, i) => (
              <div key={i} className="p-6 bg-neutral-50 border border-gray-100 rounded-2xl flex items-center gap-4 hover:border-brand-accent/20 transition-all shadow-sm group">
                <div className="text-brand-accent group-hover:scale-110 transition-transform">{item.icon}</div>
                <span className="text-xs font-bold text-neutral-950 uppercase tracking-tighter">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats 2 & Charts */}
      <section className="px-6 mb-24 bg-neutral-50 py-32 border-y border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }}
              className="space-y-12"
            >
               <h3 className="text-3xl font-display italic text-neutral-950">Resultados Comprovados em Auditorias</h3>
               <div className="grid grid-cols-2 gap-8">
                  {stats2.map((s, i) => (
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
               <div className="space-y-8">
                  <div className="p-6 bg-white border-l-4 border-brand-accent rounded-r-xl shadow-sm">
                    <p className="text-neutral-950 font-bold mb-2">Evolução Metas</p>
                    <p className="text-neutral-500 text-sm font-bold">64% dos projetos alcançam ganhos entre <span className="text-brand-accent font-bold">10% a 30%</span> sobre as metas.</p>
                  </div>
                  <div className="p-6 bg-white border-l-4 border-brand-accent rounded-r-xl shadow-sm">
                    <p className="text-neutral-950 font-bold mb-2">Produtividade</p>
                    <p className="text-neutral-500 text-sm font-bold">58% dos processos tem ganho de produtividade entre <span className="text-brand-accent font-bold">20% a 40%</span>.</p>
                  </div>
               </div>
            </motion.div>
            
            <div className="relative">
              <div className="w-full aspect-square bg-brand-accent/5 absolute -inset-20 blur-3xl rounded-full" />
              <div className="relative z-10 grid grid-cols-1 gap-8 p-12 bg-neutral-950 rounded-[3rem] shadow-2xl border border-neutral-800">
                {hiringSteps.map((step, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6 items-center group"
                  >
                    <div className="w-10 h-10 rounded-full border border-brand-accent/30 flex items-center justify-center text-brand-accent font-bold text-xs flex-shrink-0 group-hover:bg-brand-accent group-hover:text-black transition-all">
                      {i+1}
                    </div>
                    <div>
                      <h5 className="text-white font-bold text-sm uppercase tracking-[0.2em]">{step.title}</h5>
                      <p className="text-white/30 text-[10px] uppercase mt-1 tracking-widest">{step.text}</p>
                    </div>
                  </motion.div>
                ))}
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
          className="max-w-4xl mx-auto bg-neutral-950 py-20 rounded-[3rem] shadow-2xl"
        >
          <h2 className="text-white text-4xl md:text-5xl font-sans font-light mb-10 leading-tight">Vamos estruturar o <br/> <span className="font-bold text-brand-accent italic">futuro da sua empresa?</span></h2>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button className="flex items-center gap-3 px-8 py-4 bg-brand-accent text-black rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:bg-white transition-all shadow-lg active:scale-95">
              <Phone className="w-4 h-4" /> Whatsapp
            </button>
            <button className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:bg-white hover:text-black transition-all active:scale-95">
              <Mail className="w-4 h-4" /> Escreva-nos
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default MapeamentoProcesso;
