import { motion } from 'motion/react';
import { 
  Target, 
  TrendingUp, 
  Users, 
  ArrowRight,
  Shield,
  Zap,
  BarChart3,
  CheckCircle2,
  Phone,
  Mail,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 rounded-full mb-6">
              <span className="text-brand-accent text-[10px] font-bold uppercase tracking-widest">Inteligência em Gestão Empresarial</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-sans font-light leading-[1.1] mb-8 text-neutral-950 tracking-tight">
              Gestão de alto nível <br/>
              <span className="font-bold text-brand-accent italic">à prova de Brasil.</span>
            </h1>
            <p className="text-lg text-neutral-500 max-w-lg mb-10 leading-relaxed">
              Transformamos a complexidade operacional em fluxos previsíveis. Eliminamos ineficiências sistêmicas e culturais para implantar uma arquitetura de negócios que resiste e performa em qualquer cenário.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <button className="w-full sm:w-auto bg-neutral-950 text-white px-8 py-4 text-sm font-bold uppercase tracking-tighter hover:bg-brand-accent transition-colors duration-300">
                Conhecer a Solução
              </button>
              <div className="flex flex-col justify-center border-l border-gray-200 pl-6 h-12">
                <span className="text-2xl font-bold italic text-neutral-950 leading-none">+240%</span>
                <span className="text-[10px] uppercase text-neutral-400 tracking-widest">ROI Médio de Clientes</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-[4/5] max-w-[450px] mx-auto rounded-xl overflow-hidden shadow-2xl relative p-1 bg-white border border-gray-100 group">
              <div className="w-full h-full relative overflow-hidden rounded-lg">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop" 
                  alt="Chris Racanelli Corporate" 
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent opacity-60" />
                <div className="absolute bottom-8 left-8 text-neutral-950 z-10 transition-transform duration-500 group-hover:translate-x-2">
                  <h3 className="text-3xl font-display italic mb-1">Chris Racanelli</h3>
                  <p className="text-brand-accent text-xs font-bold uppercase tracking-widest leading-none">Business Advisor & Head of Management</p>
                </div>
                <div className="absolute top-10 right-10 w-24 h-24 border-t border-r border-gray-200 pointer-events-none"></div>
                <div className="absolute bottom-10 left-10 w-4 h-4 bg-brand-accent pointer-events-none"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Mission = () => {
  const cards = [
    {
      icon: <Target className="w-5 h-5" />,
      title: "Missão",
      text: "Elevar o nível de maturidade de gestão das empresas brasileiras através de tecnologia e consultoria de alto impacto."
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Visão",
      text: "Ser a principal referência em ecossistemas de gestão estratégica e operacional até 2028."
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Valores",
      text: "Transparência radical, foco obsessivo no resultado do cliente e excelência técnica em cada processo."
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-white text-neutral-900 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-0 border-l border-gray-200">
          {cards.map((card, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-12 border-r border-b border-gray-200 group hover:bg-neutral-50 transition-colors duration-500"
            >
              <div className="flex flex-col justify-center mb-10 h-12">
                <span className="text-[10px] uppercase text-neutral-400 tracking-[0.2em] mb-2 font-bold font-mono">0{idx + 1} / Objetivo</span>
                <h3 className="text-xl font-bold text-neutral-950 tracking-tight">{card.title}</h3>
              </div>
              <p className="text-neutral-500 text-sm leading-relaxed mb-8">{card.text}</p>
              <div className="w-8 h-[1px] bg-brand-accent group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ManagementElements = () => {
  const elements = [
    { 
      title: "MAPEAMENTO DE PROCESSOS (BPM)", 
      subtitle: "Estruturação completa de fluxos operacionais para eliminar redundâncias e aumentar a agilidade.",
      link: "/mapeamento-processo"
    },
    { 
      title: "OKRS - OBJETIVOS E RESULTADOS CHAVE", 
      subtitle: "Alinhamento estratégico e metas mensuráveis que conectam o operacional ao propósito do negócio.",
      link: "/okr"
    },
    { 
      title: "PLANEJAMENTO INTEGRADO (S&OP)", 
      subtitle: "Para Qubits: VENDAS E OPERAÇÕES AUTÔNOMAS. Inteligência que conecta a escala comercial à eficiência operacional.",
      link: "/planejamento-estrategico"
    },
    { 
      title: "PLANEJAMENTO ESTRATÉGICO", 
      subtitle: "Definição de visão, metas de longo prazo e diretrizes táticas para o crescimento sustentável.",
      link: "/planejamento-estrategico"
    },
    { 
      title: "PLANO DE NEGÓCIOS & VIABILIDADE", 
      subtitle: "Análise profunda de mercado, viabilidade econômica e estruturação de novos modelos de receita.",
      link: "/plano-negocios"
    },
    { 
      title: "DESCRIÇÃO DE CARGOS E FUNÇÕES", 
      subtitle: "Definição técnica de papéis, responsabilidades e competências para eliminar conflitos e sobrecargas.",
      link: "/descricao-funcao"
    },
    { 
      title: "GESTÃO FINANCEIRA E CONTROLADORIA", 
      subtitle: "Domínio total dos números: DRE, orçamentos, tesouraria e saúde fiscal para garantir a lucratividade.",
      link: "/gestao-financeira"
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-2"
          >
            {elements.map((el, idx) => (
              <Link 
                key={idx} 
                to={el.link}
                className="group flex items-center gap-6 py-5 border-b border-gray-100 hover:border-brand-accent/30 transition-all cursor-pointer"
              >
                <div className="w-10 h-10 flex-shrink-0 bg-neutral-50 border border-gray-100 rounded flex items-center justify-center group-hover:bg-brand-accent group-hover:border-brand-accent transition-all">
                  <ChevronRight className="w-4 h-4 text-brand-accent group-hover:text-black transition-colors" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-neutral-950 group-hover:text-brand-accent transition-colors tracking-tight">{el.title}</h4>
                  <p className="text-xs text-neutral-400 uppercase tracking-widest font-bold">{el.subtitle}</p>
                </div>
              </Link>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center text-center space-y-8"
          >
            <div className="relative p-6 bg-neutral-950 rounded-3xl shadow-2xl">
              <div className="w-48 h-48 md:w-64 md:h-64 bg-neutral-900 p-4 flex items-center justify-center rounded-xl relative overflow-hidden">
                 <div className="grid grid-cols-5 grid-rows-5 gap-1 w-full h-full opacity-30">
                    {[...Array(25)].map((_, i) => (
                      <div key={i} className={`bg-brand-accent ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-20'}`}></div>
                    ))}
                 </div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center shadow-lg border-4 border-neutral-950">
                    <Phone className="w-8 h-8 text-black" />
                 </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-3xl font-display italic text-neutral-950">Entre em contato com nossos especialistas</h3>
              <p className="text-neutral-400 uppercase text-xs tracking-[0.3em] font-bold">Via WhatsApp ou Canal Direto</p>
              
              <button className="bg-brand-accent hover:bg-neutral-950 hover:text-white text-black px-10 py-5 rounded-full font-bold transition-all shadow-xl flex items-center gap-2 mx-auto uppercase text-xs tracking-widest">
                Falar no WhatsApp <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const AdvisorSection = () => {
  return (
    <section id="advisor" className="py-24 bg-neutral-50 text-neutral-900 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 md:order-1 relative"
          >
            <div className="relative z-10 p-1 bg-white border border-gray-200 rounded-lg group shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop" 
                alt="Executive Consultation" 
                className="rounded grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -inset-4 border border-brand-accent/20 rounded-xl -z-10 pointer-events-none" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 space-y-8"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent block mb-4">Metodologia Exclusiva</span>
              <h3 className="text-4xl md:text-5xl font-sans font-light text-neutral-950 leading-tight">
                Chris Racanelli: <span className="font-bold italic">Advisor de Performance</span>
              </h3>
            </div>
            
            <div className="space-y-6 text-neutral-600 text-lg leading-relaxed">
              <p>
                Com mais de 15 anos de expertise em reestruturação operacional, Chris Racanelli fundou a <span className="text-neutral-900 font-bold">MIIDAS</span> para unir tecnologia de ponta à sabedoria prática de gestão.
              </p>
              <p>
                Diferente de sistemas genéricos, a atuação é focada em <span className="text-brand-accent">BPM (Business Process Management)</span> e alta performance executiva para escala real.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 py-8 border-y border-gray-200 uppercase font-mono">
              <div>
                <p className="text-4xl font-bold text-neutral-950 mb-1">+200</p>
                <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold">Empresas Gerenciadas</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-neutral-950 mb-1">R$ 50M+</p>
                <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold">Economia Gerada</p>
              </div>
            </div>

            <button className="flex items-center gap-4 text-neutral-950 font-bold uppercase text-xs tracking-widest group">
              Agendar Mentoria Estratégica 
              <span className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-brand-accent group-hover:border-brand-accent group-hover:text-black transition-all duration-300">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Solucoes = () => {
  const solucoes = [
    {
      title: "Mapeamento de Processos",
      desc: "Mapeamento e automação de fluxos críticos para reduzir erros humanos e gargalos operacionais.",
      icon: <Zap className="w-5 h-5" />,
      link: "/mapeamento-processo"
    },
    {
      title: "Gestão Integrada",
      desc: "Conformidade total e padronização (POP) para garantir a excelência do produto final.",
      icon: <Shield className="w-5 h-5" />,
      link: "#"
    },
    {
      title: "Visualização de KPIs",
      desc: "Visualização em tempo real de KPIs para decisões baseadas em dados, não em intuição.",
      icon: <BarChart3 className="w-5 h-5" />,
      link: "#"
    },
    {
      title: "Foco em Resultados",
      desc: "Acompanhamento mensal para ajuste de metas e otimização contínua da produtividade.",
      icon: <CheckCircle2 className="w-5 h-5" />,
      link: "#"
    }
  ];

  return (
    <section id="solucoes" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-accent">O Sistema APEXFY</span>
          <h3 className="text-4xl md:text-5xl font-sans font-light text-neutral-950">
            Poder computacional aliada à <br/>
            <span className="font-bold italic">estratégia humana.</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 border-l border-gray-100">
          {solucoes.map((item, idx) => (
            <Link 
              key={idx}
              to={item.link}
              className="group p-10 border-r border-b border-gray-100 hover:bg-neutral-50 transition-all duration-500 cursor-pointer"
            >
              <div className="w-10 h-10 border border-brand-accent/30 rounded-lg flex items-center justify-center mb-10 group-hover:bg-brand-accent group-hover:border-brand-accent transition-colors">
                <div className="text-brand-accent group-hover:text-black transition-colors">
                  {item.icon}
                </div>
              </div>
              <h4 className="text-lg font-bold text-neutral-950 group-hover:text-brand-accent mb-4 tracking-tight">{item.title}</h4>
              <p className="text-neutral-500 group-hover:text-neutral-700 mb-8 text-xs leading-relaxed">
                {item.desc}
              </p>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-accent transition-colors">
                Explorar Solução <ArrowRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ricardo Silva",
      role: "CEO na LogiTech",
      text: "A implementação do sistema Miidas mudou nossa visão sobre processos. Hoje temos controle total sem o caos de antigamente."
    },
    {
      name: "Amanda Ferreira",
      role: "Diretora na BioPharma",
      text: "Chris Racanelli não apenas entregou um método, mas uma nova cultura de gestão. A produtividade subiu 40% em 3 meses."
    },
    {
      name: "Marcos Oliveira",
      role: "Founder na BuildBetter",
      text: "O dashboard executivo é nossa única fonte de verdade. Finalmente paramos de discutir planilhas e focamos em metas."
    }
  ];

  return (
    <section className="py-24 bg-white text-neutral-900 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-8 p-10 bg-neutral-50 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
            >
              <div className="flex gap-1 text-brand-accent opacity-50">
                {[...Array(5)].map((_, i) => <Zap key={i} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-neutral-700 italic text-xl leading-[1.6]">"{t.text}"</p>
              <div className="flex items-center gap-4 border-t border-gray-200 pt-6">
                <div className="w-10 h-10 rounded-full bg-brand-accent/10 flex items-center justify-center">
                   <Users className="w-4 h-4 text-brand-accent" />
                </div>
                <div>
                  <p className="font-bold text-neutral-950 text-sm tracking-tight">{t.name}</p>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-[0.2em] font-bold">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Home = () => {
    return (
        <main>
            <Hero />
            <Mission />
            <ManagementElements />
            <AdvisorSection />
            <Solucoes />
            <Testimonials />
            
            {/* Call to Action Final */}
            <section className="py-32 bg-white text-neutral-950 text-center border-t border-gray-100">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                >
                <h2 className="text-4xl md:text-6xl font-sans font-light mb-10 leading-tight">
                    Sua empresa merece uma gestão de <br/>
                    <span className="font-bold text-brand-accent italic">classe mundial.</span>
                </h2>
                <button className="bg-neutral-950 text-white px-10 py-5 text-sm font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-black transition-all shadow-xl">
                    Solicite uma Demonstração
                </button>
                </motion.div>
            </div>
            </section>
        </main>
    );
};

export default Home;
