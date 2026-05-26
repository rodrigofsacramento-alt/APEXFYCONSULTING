import React, { useState, useEffect, Component, ReactNode } from 'react';
import { motion } from 'motion/react';
import Spline from '@splinetool/react-spline';
import { Bot, Cpu, Zap, ArrowRight, Layers, Sparkles, Brain, CheckCircle2, Shield, Users, Terminal } from 'lucide-react';

interface SplineProps {
  children: ReactNode;
}

interface SplineState {
  hasError: boolean;
}

// WebGL Error Boundary Component
class SplineErrorBoundary extends Component<SplineProps, SplineState> {
  public state: SplineState = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override componentDidCatch(error: any) {
    console.error("Spline/WebGL Error Caught:", error);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-neutral-900/5 rounded-3xl border border-white/5 italic text-white/20 text-xs text-center p-4">
          Visualização 3D indisponível para este dispositivo.
        </div>
      );
    }
    return this.props.children;
  }
}

export default function SistemaGestao() {
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);

  useEffect(() => {
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        const support = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
        setWebGLSupported(support);
      } catch (e) {
        setWebGLSupported(false);
      }
    };
    checkWebGL();
  }, []);

  const departments = [
    { name: "RH", icon: <Users className="w-5 h-5" />, angle: 0, color: "text-blue-400", glow: "bg-blue-400/20" },
    { name: "MARKETING", icon: <Zap className="w-5 h-5" />, angle: 60, color: "text-purple-400", glow: "bg-purple-400/20" },
    { name: "FINANCEIRO", icon: <Shield className="w-5 h-5" />, angle: 120, color: "text-rose-400", glow: "bg-rose-400/20" },
    { name: "VENDAS", icon: <Bot className="w-5 h-5" />, angle: 180, color: "text-amber-400", glow: "bg-amber-400/20" },
    { name: "OPERAÇÕES", icon: <Layers className="w-5 h-5" />, angle: 240, color: "text-cyan-400", glow: "bg-cyan-400/20" },
    { name: "TECNOLOGIA", icon: <Terminal className="w-5 h-5" />, angle: 300, color: "text-brand-accent", glow: "bg-brand-accent/20" },
  ];

  const ecosystemItems = [
    {
      title: "Inteligência que Gera ROE",
      subtitle: "IA Generativa Integrada",
      description: "Automatizamos a inteligência do seu negócio. Nossos LLMs customizados (GPT-4, Claude, Gemini) resolvem problemas complexos em segundos, acelerando a tomada de decisão e reduzindo custos operacionais.",
      icon: <Brain className="w-6 h-6" />,
      link: "Como a IA reduz custos"
    },
    {
      title: "Uma equipe que te serve 24/7",
      subtitle: "Agentes Autônomos de Alta Performance",
      description: "Sistemas avançados que executam tarefas críticas de ponta a ponta, sem supervisão humana. Integramos seu ERP e CRM para que a IA assuma operações repetitivas, liberando seu time para focar em estratégia e vendas.",
      icon: <Bot className="w-6 h-6" />,
      link: "Veja os agentes em ação"
    },
    {
      title: "Operação Sincronizada",
      subtitle: "Fluxos de Trabalho Inteligentes",
      description: "Orquestração completa onde a IA analisa dados e decide o próximo passo. Do financeiro ao RH, de vendas ao marketing: conectamos todos os departamentos para que sua empresa funcione com máxima eficiência e zero atrito.",
      icon: <Zap className="w-6 h-6" />,
      link: "Conheça os fluxos"
    }
  ];

  const phases = [
    {
      number: "01",
      title: "Gestão da Empresa (Blueprint)",
      description: "Análise profunda da gestão atual, identificando pontos fortes, fracos e oportunidades de melhoria.",
      tag: "Blueprint"
    },
    {
      number: "02",
      title: "Mapeamento e Otimização (Framework)",
      description: "Estruturamos os processos internos de todos os setores (Financeiro, RH, Operações, Vendas, Marketing) para máxima eficiência e clareza.",
      tag: "Framework"
    },
    {
      number: "03",
      title: "Implementação de Agentes (Ecosystem)",
      description: "Somente após a otimização dos processos, implementamos QUBITS - nosso software com Agentes de IA integrados aos fluxos de trabalho para ações autônomas.",
      tag: "Ecosystem"
    }
  ];

  const comparisons = [
    { label: "Foco Inicial", trad: "Implementação de IA sem diagnóstico de eficiência dos processos", apex: "Gestão Estratégica e Otimização de Processos" },
    { label: "Abordagem", trad: "Tecnológica", apex: "Humano-Centrada (Neurogestão Corporativa)" },
    { label: "Impacto na Equipe", trad: "Risco de resistência e desengajamento", apex: "Engajamento, adaptação e desenvolvimento cultural" },
    { label: "Sustentabilidade", trad: "Ajustes Isolados", apex: "Transformação contínua e sustentável" },
    { label: "Diferencial", trad: "Implementação rápida sem fundamento estratégico", apex: "QUBITS: Neurogestão Corporativa + IA personalizada" },
  ];

  const personas = [
    {
      role: "CTOs e Diretores de Tecnologia",
      text: "QUBITS não é apenas agentes de IA. É inteligência que evolui autonomamente, opera 24/7 e se integra perfeitamente aos seus sistemas via APIs e Webhooks. Começamos integrando e depois absorvemos toda a estrutura para autonomia total, automatizando processos de todos os setores.",
      icon: <Terminal className="w-5 h-5" />
    },
    {
      role: "CEOs e Founders",
      text: "Sua empresa sofre com desorganização? Nós diagnosticamos as ineficiências dos departamentos primeiro. Fazemos a gestão, estruturamos os processos de todos os setores e só então implementamos a IA. Crescimento real com ROI sustentável.",
      icon: <Shield className="w-5 h-5" />
    },
    {
      role: "Diretores de RH",
      text: "A IA vai mudar o trabalho, mas precisa de pessoas preparadas. Nossa expertise em Neurogestão Corporativa garante que sua cultura empresarial abrace a inovação sem atritos, com automação que integra todos os departamentos.",
      icon: <Users className="w-5 h-5" />
    }
  ];

  const clients = ["Carrefour", "American Express", "Votorantim", "Stefanini", "Banco Inter", "L'Oréal", "Serasa"];

  return (
    <div className="bg-white text-neutral-950">
      {/* Hero Section - Interactive Spline */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-neutral-950">
        
        {/* 1. FUNDO CÓSMICO (Gradients) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Luz verde superior esquerda (Brand Accent) */}
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-accent/15 blur-[120px] rounded-full" />
          
          {/* Luz azul inferior direita */}
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full" />
          
          {/* Luz verde suave lateral direita */}
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-brand-accent/5 blur-[100px] rounded-full" />
        </div>

        {/* 2. ECOSSISTEMA ORBITAL (Background Animation) */}
        <div className="absolute left-[30%] lg:left-[35%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-[800px] h-[800px] pointer-events-none opacity-60">
          
          {/* Energy Pulse (Orange/Amber) */}
          <motion.div 
            animate={{ 
              scale: [0.5, 3],
              opacity: [0, 0.5, 0],
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeOut",
              repeatDelay: 2
            }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-4 border-amber-500/30 rounded-full blur-xl"
          />

          {/* Central Qubit / Nucleus */}
          <div className="relative z-10 w-full h-full">
            <motion.div 
              animate={{ 
                scale: [1, 1.15, 1],
                boxShadow: [
                  "0 0 20px rgba(16,185,129,0.2)",
                  "0 0 50px rgba(245,158,11,0.4)",
                  "0 0 20px rgba(16,185,129,0.2)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-neutral-950 border-2 border-brand-accent/50 rounded-2xl rotate-45 flex items-center justify-center overflow-hidden" 
            >
               <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/20 to-amber-500/20" />
               <Cpu className="w-8 h-8 text-white rotate-[-45deg]" />
            </motion.div>
          </div>

          {/* Orbit Circles */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/[0.05] rounded-full" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/[0.03] rounded-full" />

          {/* Rotating Items */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0"
          >
            {departments.map((dept, index) => {
              const radius = 300;
              const x = Math.cos((dept.angle * Math.PI) / 180) * radius;
              const y = Math.sin((dept.angle * Math.PI) / 180) * radius;

              return (
                <motion.div
                  key={index}
                  style={{ 
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    x: x - 48,
                    y: y - 48,
                  }}
                >
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="flex flex-col items-center gap-3"
                  >
                    {/* Item Container with Reactive Glow */}
                    <motion.div 
                      animate={{ 
                        borderColor: ["rgba(255,255,255,0.1)", "rgba(245,158,11,0.6)", "rgba(255,255,255,0.1)"],
                        boxShadow: [
                          "0 0 0px rgba(0,0,0,0)",
                          "0 0 30px rgba(245,158,11,0.3)",
                          "0 0 0px rgba(0,0,0,0)"
                        ],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        repeatDelay: 4,
                        delay: 1 // Sync with central pulse travel time
                      }}
                      className="w-16 h-16 bg-neutral-900/80 border border-white/10 rounded-2xl flex items-center justify-center backdrop-blur-xl relative"
                    >
                      <div className={`absolute inset-0 rounded-2xl opacity-10 ${dept.glow}`} />
                      <div className={`${dept.color}`}>
                        {dept.icon}
                      </div>
                    </motion.div>
                    <span className="text-[9px] font-black tracking-[0.3em] text-white/40 uppercase whitespace-nowrap bg-neutral-950/50 px-2 py-0.5 rounded-full">{dept.name}</span>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* CONTAINER PRINCIPAL */}
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full pt-12">
          
          {/* 2. LADO ESQUERDO: TEXTOS */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Tagline / Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-[0.4em] uppercase text-white/80 mb-8 backdrop-blur-md">
              <Sparkles className="w-3 h-3 text-brand-accent" />
              TRANSFORMAÇÃO DIGITAL HUMANO-CENTRADA
            </div>
            
            {/* Título Principal */}
            <h1 className="text-5xl md:text-7xl font-sans font-light text-white leading-[1.1] mb-6">
              QUBITS: A única plataforma que integra <br />
              <span className="font-bold italic text-brand-accent">Neurogestão, Processos e Agentes de IA.</span>
            </h1>
            
            {/* Subtítulo / Descrição */}
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed font-medium">
              Transformamos operações empresariais de forma humana e eficiente. Nossa abordagem de três fases <span className="text-brand-accent font-bold">(Gestão &gt; Processos &gt; IA)</span> garante que a tecnologia seja implementada sobre uma base sólida e com o engajamento da sua equipe.
            </p>
            
            {/* Botões de Ação */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <button className="bg-brand-accent text-neutral-950 px-8 py-5 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white hover:scale-105 transition-all shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                AGENDAR DIAGNÓSTICO COM ESPECIALISTA
              </button>
              <button className="bg-transparent text-white border border-white/10 px-8 py-5 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white/5 transition-all">
                ENTENDA NOSSA ABORDAGEM
              </button>
            </div>
          </motion.div>

          {/* 3. LADO DIREITO: ROBÔ INTERATIVO (Spline) */}
          <div className="relative h-[600px] lg:h-[800px] hidden lg:flex items-center justify-center">
            <div className="absolute -right-[20%] lg:-right-[10%] w-[140%] lg:w-[120%] h-full">
              {webGLSupported === true ? (
                <SplineErrorBoundary>
                  <React.Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="w-64 h-64 bg-brand-accent/5 animate-pulse rounded-full blur-3xl" /></div>}>
                    <Spline scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" />
                  </React.Suspense>
                </SplineErrorBoundary>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                   <div className="p-12 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-xl text-center">
                      <div className="w-16 h-16 bg-brand-accent/20 rounded-2xl flex items-center justify-center text-brand-accent mx-auto mb-6">
                        <Bot className="w-8 h-8" />
                      </div>
                      <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Visualização 3D Otimizada</p>
                   </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Diferencial Section */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto bg-neutral-50 rounded-[4rem] p-12 md:p-24 border border-gray-200 relative overflow-hidden">
          <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <span className="text-brand-accent font-bold uppercase text-[10px] tracking-[0.4em] font-mono mb-6 block">DIFERENCIAL ESTRATÉGICO</span>
              <h2 className="text-4xl md:text-5xl font-sans font-light italic mb-8">Neurogestão Corporativa <br /><span className="font-bold">+ Inteligência Artificial</span></h2>
              <div className="space-y-6 text-neutral-600 text-lg leading-relaxed">
                <p className="font-bold">Enquanto a maioria das soluções de mercado foca apenas na tecnologia, a Apexfy compreende que a verdadeira transformação digital é humano-centrada.</p>
                <p>Nossa expertise em Neurogestão, embasada no comportamento humano, nos permite desenhar soluções de IA intuitivas e eficazes que promovem adesão total das equipes.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4">
                {[
                  "Redução de custos operacionais",
                  "Aceleração na tomada de decisões",
                  "Melhoria na qualidade dos serviços",
                  "Vantagem competitiva consolidada"
                ].map((roi, i) => (
                  <div key={i} className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-brand-accent flex-shrink-0" />
                    <span className="text-sm font-bold uppercase tracking-tight">{roi}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3-Phase Journey */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-brand-accent font-bold uppercase text-[10px] tracking-[0.4em] font-mono">MODELO DE NEGÓCIOS</span>
            <h2 className="text-4xl text-neutral-950 font-sans font-light mt-4 italic">A Jornada de <span className="font-bold">3 Fases.</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {phases.map((phase, i) => (
              <motion.div 
                key={i}
                className="p-12 bg-neutral-50 border border-gray-100 rounded-[3rem] relative group"
              >
                <div className="text-brand-accent/20 font-bold text-7xl mb-8 group-hover:text-brand-accent transition-colors italic leading-none">{phase.number}</div>
                <h4 className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-2">[{phase.tag}]</h4>
                <h3 className="text-xl font-bold text-neutral-950 mb-4 uppercase tracking-tight leading-tight">{phase.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed font-bold">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Section */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto bg-neutral-950 rounded-[4rem] p-12 md:p-24 text-white">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <div>
               <span className="text-brand-accent font-bold uppercase text-[10px] tracking-[0.4em] font-mono mb-6 block">INFRAESTRUTURA TÉCNICA</span>
               <h2 className="text-4xl font-sans font-light mb-8 italic">Soluções Robustas com <br/><span className="font-bold">IA de Ponta.</span></h2>
               <p className="text-white/60 text-lg leading-relaxed mb-8 font-medium">
                 QUBITS é construído com base nos LLMs mais avançados do mercado. A integração com seu ERP/CRM é realizada via APIs e Webhooks.
               </p>

             </div>
             <div className="space-y-4">
                {ecosystemItems.map((item, i) => (
                  <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl flex gap-4 items-center">
                    <div className="text-brand-accent">{item.icon}</div>
                    <span className="text-xs font-bold uppercase tracking-widest">{item.title}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-sans font-light italic">Por que escolher a <span className="font-bold">Apexfy?</span></h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="p-6 text-left text-xs font-bold uppercase tracking-widest text-neutral-400">Critério</th>
                  <th className="p-6 text-left text-xs font-bold uppercase tracking-widest text-red-600 bg-red-50/80">Consultoria Tradicional</th>
                  <th className="p-6 text-left text-xs font-bold uppercase tracking-widest text-brand-accent bg-brand-accent/5">Apexfy</th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((row, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="p-6 font-bold text-sm uppercase tracking-tight">{row.label}</td>
                    <td className="p-6 text-black text-sm bg-red-50/50 font-bold">{row.trad}</td>
                    <td className="p-6 text-neutral-950 font-bold text-sm bg-brand-accent/5 italic">{row.apex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Personas Section */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {personas.map((persona, i) => (
            <div key={i} className="p-10 bg-neutral-50 border border-gray-100 rounded-[3rem] shadow-sm italic flex flex-col h-full">
              <div className="w-10 h-10 bg-neutral-950 rounded-xl flex items-center justify-center text-brand-accent mb-6 shadow-lg">
                {persona.icon}
              </div>
              <h4 className="text-brand-accent font-bold text-xs uppercase tracking-widest mb-4">Para {persona.role}</h4>
              <p className="text-neutral-600 text-sm leading-relaxed font-bold flex-grow">"{persona.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-6 mb-32 border-y border-gray-100 py-24 bg-neutral-50/30">
        <div className="max-w-7xl mx-auto">
           <div className="text-center mb-16">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-neutral-400">ALAVANCANDO GRANDES PLAYERS</span>
           </div>
           <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-12 opacity-50 contrast-125 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            {clients.map(client => (
              <span key={client} className="text-neutral-900 font-bold uppercase tracking-[0.2em] text-lg font-display italic">{client}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-neutral-950 py-24 px-12 rounded-[4rem] shadow-2xl text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-brand-accent/5 pointer-events-none" />
          <h2 className="text-white text-4xl md:text-5xl font-sans font-light mb-8 italic relative z-10">Acelere seus resultados hoje.</h2>
          <p className="text-white/50 max-w-3xl mx-auto text-lg leading-relaxed mb-12 relative z-10 font-bold italic">
            QUBITS by Apexfy: A única plataforma que integra Neurogestão Corporativa, Estruturação de Processos e Agentes de IA para transformar sua operação sem deixar sua equipe para trás.
          </p>
          <button className="bg-brand-accent text-black px-12 py-6 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white transition-all shadow-[0_0_50px_rgba(16,185,129,0.3)] relative z-10">
            SOLICITAR DIAGNÓSTICO IA
          </button>
        </motion.div>
      </section>
    </div>
  );
}
