import React, { useState, useEffect, Component, ReactNode } from 'react';
import { motion } from 'motion/react';
import Spline from '@splinetool/react-spline';
import { 
  Bot, 
  Cpu, 
  Zap, 
  ArrowRight, 
  Layers, 
  Sparkles, 
  Brain, 
  CheckCircle2, 
  Shield, 
  Users, 
  Terminal, 
  AlertCircle,
  TrendingDown,
  Timer,
  BarChart4,
  Search,
  Check,
  X,
  ChevronRight,
  Target
} from 'lucide-react';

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

export default function PaginaCopia() {
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);
  const [employees, setEmployees] = useState(25);
  const [sectors, setSectors] = useState(4);
  const [avgSalary, setAvgSalary] = useState(5000);
  
  const CalculatorSlider = ({ label, min, max, step, value, onChange, icon, format = (v: number) => v.toString() }: { label: string, min: number, max: number, step: number, value: number, onChange: (v: number) => void, icon: React.ReactNode, format?: (v: number) => string }) => (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex items-center gap-3">
          <div className="text-brand-accent">{icon}</div>
          <span className="text-sm font-bold uppercase tracking-wider text-white/80">{label}</span>
        </div>
        <span className="text-3xl font-black italic text-white leading-none">{format(value)}</span>
      </div>
      <div className="relative group h-12 flex items-center">
        <input 
          type="range" 
          min={min} 
          max={max} 
          step={step} 
          value={value} 
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-brand-accent group-hover:bg-white/20 transition-all"
        />
      </div>
    </div>
  );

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

  const problems = [
    {
      title: "Nada funciona se você não estiver lá",
      desc: "Cada setor funciona do jeito de quem está nele, sem processos padronizados ou alinhamento estratégico.",
      icon: <Users className="w-6 h-6" />
    },
    {
      title: "Leads entram e somem sem ninguém perceber",
      desc: "Seu funil comercial é um mistério. Você não sabe onde estão seus leads, quem os está acompanhando ou por que estão sendo perdidos.",
      icon: <Target className="w-6 h-6" />
    },
    {
      title: "Sua equipe apaga incêndio o dia inteiro",
      desc: "Operação reativa, sem planejamento. Tarefas soltas, setores isolados, urgência constante e equipe exausta.",
      icon: <Timer className="w-6 h-6" />
    },
    {
      title: "Marketing que gasta mas não converte",
      desc: "Investimento em marketing sem retorno mensurável. Falta de alinhamento entre marketing, vendas e operação.",
      icon: <TrendingDown className="w-6 h-6" />
    },
    {
      title: "Decisões no feeling — e depois o prejuízo",
      desc: "Falta de dados em tempo real. Decisões baseadas em suposições, não em informações precisas.",
      icon: <BarChart4 className="w-6 h-6" />
    }
  ];

  const pillars = [
    {
      title: "BUSINESS ADVISOR",
      desc: "A Chris Racanelli mapeia sua operação e desenha a rota de escala. Diagnóstico profundo, estratégia clara, execução garantida.",
      icon: <Brain className="w-8 h-8" />
    },
    {
      title: "AGENTES DE IA",
      desc: "Nossos agentes executam as tarefas repetitivas 24/7. Enquanto você dorme, a operação roda. Automação inteligente em todos os setores.",
      icon: <Bot className="w-8 h-8" />
    },
    {
      title: "APP DE GESTÃO (QUBITS)",
      desc: "Você acompanha tudo em tempo real, com dados precisos. Sem planilhas soltas. Sem informação espalhada. Sem decisões cegas.",
      icon: <Layers className="w-8 h-8" />
    },
    {
      title: "VOCÊ",
      desc: "Focado no que importa: estratégia e crescimento. Liberto das operações do dia a dia.",
      icon: <Users className="w-8 h-8" />
    }
  ];

  const automationItems = [
    { title: "MARKETING", tasks: ["Triagem de leads", "Qualificação ativa", "Distribuição para CRM", "Marca digital"] },
    { title: "COMERCIAL", tasks: ["Acompanhamento automático", "Qualificação de oportunidades", "Geração de propostas", "Follow-up inteligente"] },
    { title: "OPERACIONAL", tasks: ["Orquestração de processos", "Sincronização entre setores", "Monitoramento de SLAs", "Alertas de gargalos"] },
    { title: "FINANCEIRO", tasks: ["Inteligência que gera caixa", "Inteligência que gera ROE", "Análise de margem real", "Previsibilidade financeira"] },
    { title: "GESTÃO", tasks: ["Indicadores por setor", "Metas e acompanhamento", "Relatórios executivos", "Governança e rastreabilidade"] }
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

  const comparisons = [
    { label: "Foco Inicial", trad: "Implementação de IA sem diagnóstico de eficiência dos processos", apex: "Gestão Estratégica e Otimização de Processos" },
    { label: "Abordagem", trad: "Tecnológica", apex: "Gestão Estratégica Orientada a Resultados" },
    { label: "Impacto na Equipe", trad: "Risco de resistência e desengajamento", apex: "Foco total em performance e clareza de execução" },
    { label: "Sustentabilidade", trad: "Ajustes Isolados", apex: "Transformação contínua e sustentável" },
    { label: "Diferencial", trad: "Implementação rápida sem fundamento estratégico", apex: "QUBITS: Arquitetura de Processos + IA personalizada" },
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
      text: "A IA vai mudar o trabalho, mas precisa de processos sólidos. Nossa estratégia de Gestão Empresarial garante que sua empresa escale com eficiência, integrando automação em todos os setores com máxima previsibilidade e controle.",
      icon: <Users className="w-5 h-5" />
    }
  ];

  const inertiaComparison = [
    {
      title: "PRECISÃO & ERROS",
      icon: <AlertCircle className="w-5 h-5" />,
      sem: "Erro humano (15-20%)",
      com: "Precisão de IA (99.9%)",
      impacto: "350% Eficiência Operacional",
      impactoLabel: "POR TEMPO EXECUTADO"
    },
    {
      title: "LEAD & FOLLOW-UP",
      icon: <Target className="w-5 h-5" />,
      sem: "Perda de 40% dos leads",
      com: "Follow-up imediato (100%)",
      impacto: "Venda reduzida em 1/3",
      impactoLabel: "TEMPO DE PROCESSO"
    },
    {
      title: "TEMPO DO DONO",
      icon: <Timer className="w-5 h-5" />,
      sem: "Operacional (80%)",
      com: "Estratégico (90%)",
      impacto: "Escalabilidade Total",
      impactoLabel: "IMPACTO ESTIMADO"
    },
    {
      title: "CUSTOS FIXOS",
      icon: <BarChart4 className="w-5 h-5" />,
      sem: "Folha inchada",
      com: "ROI Exponencial",
      impacto: "Margem +35%",
      impactoLabel: "IMPACTO ESTIMADO"
    }
  ];

  const faqs = [
    { q: "Já tentei consultoria e não deu em nada.", a: "Na Apexfy, a Chris Racanelli entra na operação, reestrutura, implementa os agentes e acompanha até funcionar. Não é relatório. É execução com dados no painel. Garantia de resultados em 90 dias." },
    { q: "Minha empresa é pequena para isso.", a: "QUBITS é escalável para empresas de 8 a 1000+ funcionários. O tamanho não importa. O que importa é ter processos estruturados e vontade de crescer." },
    { q: "E se a IA substituir meus funcionários?", a: "QUBITS não substitui pessoas. Liberta pessoas. Seus funcionários saem do modo “apagar incêndios” e entram no modo “estratégia e crescimento”. A automação faz o trabalho repetitivo, sua equipe faz o trabalho que importa." },
    { q: "Mas a IA entende do meu setor?", a: "Sim. QUBITS foi desenvolvido por Chris Racanelli, que tem 23 anos de experiência estruturando operações de Amex, Carrefour e outras gigantes. Nós entendemos de todos os setores porque entendemos de processos e eficiência operacional." },
    { q: "Quanto tempo até ver resultado?", a: "Em 90 dias, seus processos estão reestruturados e seus primeiros agentes rodando. Em 180 dias, 70% da operação automatizada. Em 365 dias, 90% automatizada com valor da empresa na mesa." }
  ];

  return (
    <div className="bg-white text-neutral-950 font-sans">
      {/* 2. HERO SECTION */}
      <section className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-24 pb-12 lg:pt-20 overflow-hidden bg-neutral-950">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[80%] lg:w-[50%] h-[50%] bg-brand-accent/15 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[80%] lg:w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full" />
        </div>

        {/* ECOSSISTEMA ORBITAL */}
        <div className="absolute left-1/2 lg:left-[35%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-[280px] sm:w-[500px] lg:w-[800px] h-[280px] sm:h-[500px] lg:h-[800px] pointer-events-none opacity-30 sm:opacity-40 lg:opacity-60 overflow-visible">
          <motion.div 
            animate={{ scale: [0.5, 3], opacity: [0, 0.5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeOut", repeatDelay: 2 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 lg:w-64 lg:h-64 border-4 border-amber-500/30 rounded-full blur-xl"
          />
          <div className="relative z-10 w-full h-full">
            <motion.div 
              animate={{ scale: [1, 1.15, 1], boxShadow: ["0 0 20px rgba(16,185,129,0.2)", "0 0 50px rgba(245,158,11,0.4)", "0 0 20px rgba(16,185,129,0.2)"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 lg:w-16 lg:h-16 bg-neutral-950 border-2 border-brand-accent/50 rounded-xl lg:rounded-2xl rotate-45 flex items-center justify-center overflow-hidden" 
            >
               <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/20 to-amber-500/20" />
               <Cpu className="w-6 h-6 lg:w-8 lg:h-8 text-white rotate-[-45deg]" />
            </motion.div>
          </div>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] sm:w-[400px] lg:w-[400px] h-[200px] sm:h-[400px] lg:h-[400px] border border-white/[0.05] rounded-full" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[600px] lg:w-[600px] h-[280px] sm:h-[600px] lg:h-[600px] border border-white/[0.03] rounded-full" />
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="absolute inset-0">
            {departments.map((dept, index) => {
              const radius = window.innerWidth > 1600 ? 380 : window.innerWidth < 1024 ? 140 : 300;
              const x = Math.cos((dept.angle * Math.PI) / 180) * radius;
              const y = Math.sin((dept.angle * Math.PI) / 180) * radius;
              return (
                <motion.div key={index} style={{ position: 'absolute', left: '50%', top: '50%', x: x - (window.innerWidth < 1024 ? 24 : 48), y: y - (window.innerWidth < 1024 ? 24 : 48) }}>
                  <motion.div animate={{ rotate: -360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="flex flex-col items-center gap-1 lg:gap-3">
                    <motion.div animate={{ borderColor: ["rgba(255,255,255,0.1)", "rgba(245,158,11,0.6)", "rgba(255,255,255,0.1)"], boxShadow: ["0 0 0px rgba(0,0,0,0)", "0 0 30px rgba(245,158,11,0.3)", "0 0 0px rgba(0,0,0,0)"], scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 4, delay: 1 }} className="w-10 h-10 lg:w-16 lg:h-16 bg-neutral-900/80 border border-white/10 rounded-xl lg:rounded-2xl flex items-center justify-center backdrop-blur-xl relative">
                      <div className={`absolute inset-0 rounded-xl lg:rounded-2xl opacity-10 ${dept.glow}`} />
                      <div className={`${dept.color} flex items-center justify-center [&_svg]:w-4 lg:[&_svg]:w-5 [&_svg]:h-4 lg:[&_svg]:h-5`}>
                        {dept.icon}
                      </div>
                    </motion.div>
                    <span className="text-[9px] lg:text-[11px] font-black tracking-[0.2em] lg:tracking-[0.3em] text-white/90 uppercase whitespace-nowrap bg-neutral-950/80 px-2 py-1 rounded-full border border-white/10 shadow-lg">{dept.name}</span>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <div className="max-w-[1600px] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-[0.4em] uppercase text-white/80 mb-8 backdrop-blur-md">
              <Sparkles className="w-3 h-3 text-brand-accent" />
              EFICIÊNCIA OPERACIONAL E ESCALA ESTRATÉGICA
            </div>
            <h1 className="text-4xl md:text-6xl font-light text-white leading-tight mb-8">
              A única plataforma que integra <br />
              <span className="font-bold italic text-brand-accent">Gestão Estratégica, Estruturação de Processos e Agentes de IA.</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mb-12 leading-relaxed">
              Transformamos operações empresariais de forma humana e eficiente. Nossa abordagem de três fases (Gestão &gt; Processos &gt; IA) garante que a tecnologia seja implementada sobre uma base sólida e com o engajamento da sua equipe. Entregamos otimização comprovada de processos e performance organizacional com ROI substancial e duradouro.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-accent text-neutral-950 px-8 py-5 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-white hover:scale-105 transition-all shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                AGENDAR DIAGNÓSTICO COM ESPECIALISTA
              </button>
              <button className="text-white border border-white/10 px-8 py-5 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-white/5 transition-all">
                ENTENDA NOSSA ABORDAGEM
              </button>
            </div>
          </motion.div>

          <div className="relative h-[600px] hidden lg:flex items-center justify-center">
            <div className="absolute -right-[10%] w-[120%] h-full">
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
                      <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">ECOSSISTEMA QUBITS</p>
                   </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. DIFERENCIAL ESTRATÉGICO */}
      <section className="py-32 px-6">
        <div className="max-w-[1600px] mx-auto bg-neutral-50 rounded-[4rem] p-12 md:p-24 border border-gray-100">
           <div className="grid md:grid-cols-2 gap-20 items-center">
             <div>
                <span className="text-brand-accent font-bold uppercase text-[10px] tracking-[0.4em] mb-6 block">DIFERENCIAL ESTRATÉGICO</span>
                <h2 className="text-4xl md:text-5xl font-light italic mb-8">Arquitetura de Processos <br/><span className="font-bold">+ Gestão Inteligente</span></h2>
                <p className="text-neutral-600 text-lg leading-relaxed mb-8">
                  Enquanto a maioria das soluções de mercado foca apenas na tecnologia, a Apexfy foca na eficiência da gestão. Nossa expertise em arquitetura de processos e governança corporativa nos permite desenhar sistemas de inteligência que eliminam gargalos operacionais e garantem que a tecnologia sirva à estratégia de crescimento, não o contrário.
                </p>
                <div className="p-6 border-l-4 border-brand-accent bg-white rounded-r-2xl italic font-bold text-neutral-800">
                  "Vamos além da automação de tarefas, focando na estruturação de processos estratégicos e na excelência da gestão que garantem a escala e a rentabilidade do seu negócio."
                </div>
             </div>
             <div className="grid gap-4">
                {["Redução de custos", "Aceleração de decisões", "Qualidade superior", "Vantagem consolidada"].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                    <span className="text-sm font-bold uppercase tracking-widest">{item}</span>
                  </div>
                ))}
             </div>
           </div>
        </div>
      </section>

      {/* 4. VOCÊ RECONHECE ALGUMA DESSAS SITUAÇÕES? */}
      <section className="py-32 px-6 bg-neutral-950 text-white">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-light italic">Você reconhece alguma <br/><span className="font-bold">dessas situações?</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {problems.map((prob, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="p-10 bg-white/5 border border-white/10 rounded-[3rem] hover:bg-white/10 transition-all flex flex-col h-full group"
              >
                <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 mb-8 group-hover:scale-110 transition-transform">
                  {prob.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">{prob.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed flex-grow">{prob.desc}</p>
              </motion.div>
            ))}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="p-10 bg-brand-accent rounded-[3rem] text-neutral-950 flex flex-col justify-center items-center text-center"
            >
               <AlertCircle className="w-12 h-12 mb-6" />
               <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-900/80 mb-6 border-b border-neutral-900/20 pb-4 w-full">
                 “Descubra em qual estágio de desorganização sua empresa está e qual é o caminho para a estrutura.”
               </p>
               <div className="text-base font-bold italic leading-tight mb-8 space-y-4">
                 <p>Se o processo mora na cabeça das pessoas, você não tem empresa. Tem reféns da memória.</p>
                 <p>Faturar no caos é apenas esforço sem retorno. Crescimento sem processo é amadorismo.</p>
                 <p>Tecnologia sem estrutura não escala. Ela apenas acelera o colapso.</p>
                 <p>O mercado não perdoa operações amadoras. Crescimento real exige gestão, não apenas esforço.</p>
               </div>
               <button className="bg-neutral-950 text-white px-8 py-4 rounded-full font-bold uppercase text-[10px] tracking-widest">
                 DIAGNOSTICAR MEU CENÁRIO
               </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* O CUSTO DA INÉRCIA */}
      <section className="py-32 px-6 bg-neutral-950 text-white overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl font-light mb-8">
              O Custo da <span className="italic text-amber-500">Inércia</span>
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto font-bold">
              Compare o caos atual com a precisão de um Sistema Operacional de Escala (SOE).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {inertiaComparison.map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-[#0a0a0a] border border-white/5 p-10 rounded-[3rem] flex flex-col h-full shadow-2xl"
              >
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-600">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">{item.title}</span>
                </div>

                <div className="space-y-4 mb-12 flex-grow">
                  <div className="p-6 bg-red-500/[0.03] border border-red-500/10 rounded-2xl">
                    <div className="flex items-center gap-2 mb-2">
                      <X className="w-3 h-3 text-red-500" />
                      <span className="text-[8px] font-bold text-red-500 uppercase tracking-widest">SEM APEXFY</span>
                    </div>
                    <p className="text-base text-white/70 font-bold">{item.sem}</p>
                  </div>

                  <div className="p-6 bg-brand-accent/[0.03] border border-brand-accent/20 rounded-2xl ring-1 ring-brand-accent/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Check className="w-3 h-3 text-brand-accent" />
                      <span className="text-[8px] font-bold text-brand-accent uppercase tracking-widest">COM APEXFY</span>
                    </div>
                    <p className="text-base text-white font-bold">{item.com}</p>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex items-end justify-between">
                  <div className="flex flex-col">
                    <span className="text-amber-500 text-3xl font-black italic leading-none">
                      {item.impacto.includes(' ') ? (
                        <>
                          {item.impacto.split(' ').slice(0, -1).join(' ')} <span className="text-xl">{item.impacto.split(' ').pop()}</span>
                        </>
                      ) : (
                        item.impacto
                      )}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[8px] text-white/20 font-bold uppercase tracking-widest block leading-none">{item.impactoLabel.split(' ')[0]}</span>
                    <span className="text-[8px] text-white/20 font-bold uppercase tracking-widest block leading-none">{item.impactoLabel.split(' ').slice(1).join(' ')}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE CALCULATOR */}
      <section className="py-20 px-6">
        <div className="max-w-[1600px] mx-auto">
          <div className="bg-neutral-950 rounded-[4rem] p-8 md:p-20 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-brand-accent/5 pointer-events-none" />
            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div>
                <span className="text-brand-accent font-bold uppercase text-[10px] tracking-[0.4em] mb-6 block">SIMULADOR DE ROI</span>
                <h2 className="text-4xl md:text-5xl font-light italic mb-8">O Potencial de <br/><span className="font-bold">Economia com QUBITS</span></h2>
                <p className="text-white/40 text-lg mb-12">
                  Reduzimos em média <span className="text-white font-bold">35% do custo fixo de folha salarial</span> por setor através da orquestração inteligente e eliminação de retrabalho.
                </p>
                
                <div className="space-y-12">
                  <CalculatorSlider 
                    label="Número de Funcionários (Total)" 
                    min={5} 
                    max={200} 
                    step={1} 
                    value={employees} 
                    onChange={setEmployees}
                    icon={<Users className="w-5 h-5" />}
                  />
                  <CalculatorSlider 
                    label="Média Salarial (R$)" 
                    min={1500} 
                    max={20000} 
                    step={100} 
                    value={avgSalary} 
                    onChange={setAvgSalary}
                    icon={<BarChart4 className="w-5 h-5" />}
                    format={(v) => `R$ ${v.toLocaleString('pt-BR')}`}
                  />
                  <CalculatorSlider 
                    label="Quantidade de Setores" 
                    min={1} 
                    max={10} 
                    step={1} 
                    value={sectors} 
                    onChange={setSectors}
                    icon={<Layers className="w-5 h-5" />}
                  />
                </div>
              </div>

              <div className="p-8 md:p-12 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-xl">
                 <div className="text-center mb-12">
                    <span className="text-[10px] font-bold text-white/40 tracking-[0.4em] uppercase mb-2 block">ECONOMIA ANUAL EM FOLHA (35%)</span>
                    <div className="text-5xl md:text-7xl font-black italic text-brand-accent">
                      R$ {(employees * avgSalary * 0.35 * 12).toLocaleString('pt-BR')}
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4 mb-12">
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 text-center">
                       <span className="text-[8px] font-bold text-white/40 tracking-widest uppercase block mb-2">POR MÊS (TOTAL)</span>
                       <span className="text-xl font-bold italic">R$ {(employees * avgSalary * 0.35).toLocaleString('pt-BR')}</span>
                    </div>
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 text-center">
                       <span className="text-[8px] font-bold text-white/40 tracking-widest uppercase block mb-2">POR SETOR (MENSAL MÉD)</span>
                       <span className="text-xl font-bold italic">R$ {(employees * avgSalary * 0.35 / sectors).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
                    </div>
                 </div>

                 <div className="p-8 bg-brand-accent rounded-[2rem] text-neutral-950 flex items-center justify-between group cursor-pointer hover:bg-white transition-all">
                    <div>
                      <span className="text-[9px] font-black uppercase tracking-widest block opacity-60">PRONTO PARA A ESCALA?</span>
                      <span className="text-lg font-bold">SOLICITAR ANÁLISE REAL</span>
                    </div>
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-32 px-6 overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
             <span className="text-brand-accent font-bold uppercase text-[10px] tracking-[0.4em] mb-4 block">SISTEMA OPERACIONAL DE ESCALA</span>
             <h2 className="text-4xl md:text-5xl font-light italic">Como funciona o <br/><span className="font-bold">Ecossistema QUBITS</span></h2>
             <p className="mt-8 text-neutral-500 font-bold italic">Imagina um ecossistema trabalhar no fim de semana e você ver essas notificações no seu celular na segunda-feira de manhã?</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="p-12 bg-neutral-50 border border-gray-100 rounded-[3rem] relative group h-full flex flex-col"
              >
                <div className="text-neutral-950/5 group-hover:text-brand-accent/10 absolute top-8 right-8 transition-colors">
                  {pillar.icon}
                </div>
                <h4 className="text-[10px] font-bold text-brand-accent uppercase tracking-widest mb-6">{pillar.title}</h4>
                <p className="text-neutral-600 text-sm leading-relaxed font-bold flex-grow">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 p-12 md:p-24 bg-neutral-950 text-white rounded-[4rem] relative overflow-hidden">
            <div className="absolute inset-0 bg-brand-accent/5" />
            <div className="relative z-10 text-center">
               <h3 className="text-3xl font-light italic mb-12">Orquestrador Central: <span className="font-bold text-brand-accent">Sincronização Total</span></h3>
               <div className="flex flex-wrap justify-center gap-4 md:gap-12">
                  {["Marketing", "Comercial", "Operacional", "Financeiro", "Gestão"].map(sector => (
                    <div key={sector} className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center gap-2">
                       <div className="w-10 h-10 rounded-full border-2 border-brand-accent flex items-center justify-center">
                          <Check className="w-4 h-4 text-brand-accent" />
                       </div>
                       <span className="text-[10px] font-bold uppercase tracking-widest">{sector}</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. QUEM ESTÁ POR TRÁS DO QUBITS (Chris Racanelli) */}
      <section className="py-32 px-6 bg-neutral-50">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="aspect-[4/5] bg-neutral-200 rounded-[4rem] overflow-hidden shadow-2xl relative">
                {/* Image Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center text-neutral-400 font-bold text-lg p-12 text-center uppercase tracking-widest">
                  FOTO CHRIS RACANELLI
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-12 left-12 right-12 text-white">
                  <h3 className="text-4xl font-light italic mb-2">Chris <span className="font-bold">Racanelli</span></h3>
                  <p className="text-brand-accent font-bold uppercase text-[10px] tracking-[0.4em]">CRO – Chief Restructuring Officer</p>
                </div>
              </div>
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-accent rounded-[3rem] p-8 flex flex-col justify-center text-neutral-950 shadow-xl">
                 <span className="text-5xl font-black italic">+23</span>
                 <span className="text-[10px] font-bold uppercase tracking-widest leading-tight mt-2">Anos de <br/>Experiência</span>
              </div>
            </div>
            <div>
              <span className="text-brand-accent font-bold uppercase text-[10px] tracking-[0.4em] mb-6 block">A VOZ DA EXPERIÊNCIA</span>
              <h2 className="text-4xl md:text-5xl font-light italic mb-8 italic">Quem está por trás do <span className="font-bold">QUBITS</span></h2>
              
              <ul className="space-y-6 mb-12">
                <li className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-brand-accent mt-2 flex-shrink-0" />
                   <p className="text-neutral-700 font-bold">23 anos reestruturando gigantes como American Express e Carrefour</p>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-brand-accent mt-2 flex-shrink-0" />
                   <p className="text-neutral-700"><b>Business Architect:</b> Reestruturação de operações para alta escalabilidade e lucratividade máxima</p>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-brand-accent mt-2 flex-shrink-0" />
                   <p className="text-neutral-700"><b>Criadora do Método TUI™:</b> Gestão Unificada + IA</p>
                </li>
              </ul>

              <div className="grid grid-cols-2 gap-4 mb-12">
                {["Arquitetura de Processos", "Governança Corporativa", "Estratégia de Negócios", "Gestão de Tempo", "Design Thinking", "Performance Operacional"].map(tag => (
                  <span key={tag} className="text-[11px] font-bold uppercase tracking-widest text-neutral-800 bg-white px-4 py-2 rounded-full border border-neutral-200 shadow-sm transition-all hover:bg-neutral-50">{tag}</span>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-8 p-8 bg-white rounded-[3rem] border border-gray-100 shadow-sm text-center">
                 <div>
                   <div className="text-2xl font-bold text-neutral-950 italic">R$ 125M+</div>
                   <div className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest mt-1">Gerados</div>
                 </div>
                 <div className="border-x border-gray-100">
                   <div className="text-2xl font-bold text-neutral-950 italic">150+</div>
                   <div className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest mt-1">Projetos</div>
                 </div>
                 <div>
                   <div className="text-2xl font-bold text-neutral-950 italic">6+</div>
                   <div className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest mt-1">Países</div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. ESTRUTURA ANTES DE MOVIMENTO */}
      <section className="py-32 px-6">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
             <span className="text-brand-accent font-bold uppercase text-[10px] tracking-[0.4em] mb-4 block">NOSSA FILOSOFIA</span>
             <h2 className="text-4xl md:text-5xl font-light italic mb-8">Estrutura Antes de Movimento. <br/><span className="font-bold">Dados Antes de Decisão.</span></h2>
             <p className="text-lg text-neutral-500 max-w-3xl mx-auto font-bold italic">Esta é a filosofia que guia cada implementação do QUBITS. Não automatizamos o caos. Estruturamos primeiro, depois automatizamos.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
             <div className="p-12 bg-neutral-50 rounded-[4rem] border border-gray-100">
                <h3 className="text-2xl font-bold mb-6 italic uppercase tracking-tighter">ESTRUTURA ANTES DE MOVIMENTO</h3>
                <p className="text-neutral-600 leading-relaxed font-bold">Antes de implementar qualquer automação, diagnosticamos e reorganizamos seus processos. Criamos fluxos claros, responsabilidades definidas e indicadores precisos. Somente então os agentes de IA entram em ação.</p>
             </div>
             <div className="p-12 bg-neutral-950 text-white rounded-[4rem] border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-accent/5 pointer-events-none" />
                <h3 className="text-2xl font-bold mb-6 italic uppercase tracking-tighter text-brand-accent">DADOS ANTES DE DECISÃO</h3>
                <p className="text-white/60 leading-relaxed font-bold mb-8">Você não supõe mais. Quem não mede, supõe. E quem supõe, erra. Com QUBITS, você tem dados em tempo real para cada decisão estratégica.</p>
                <div className="grid grid-cols-2 gap-4">
                  {["Leads em tempo real", "Pipeline & Receita", "Performance Equipe", "Gargalos de SLA"].map(metric => (
                    <div key={metric} className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/10">
                       <CheckCircle2 className="w-3 h-3 text-brand-accent" />
                       <span className="text-[10px] font-bold uppercase tracking-widest">{metric}</span>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 9. O QUE OS AGENTES EXECUTAM? */}
      <section className="py-32 px-6 bg-neutral-50">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-light italic">O que os <span className="font-bold">Agentes Executam?</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {automationItems.map((item, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col h-full hover:shadow-md transition-all"
              >
                <h4 className="text-brand-accent font-bold text-xs uppercase tracking-widest mb-8">{item.title}</h4>
                <ul className="space-y-4 flex-grow">
                  {item.tasks.map((task, j) => (
                    <li key={j} className="flex items-start gap-3 text-xs font-bold text-neutral-500">
                      <ChevronRight className="w-4 h-4 text-brand-accent flex-shrink-0" />
                      {task}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INFRAESTRUTURA TÉCNICA */}
      <section className="py-32 px-6">
        <div className="max-w-[1600px] mx-auto bg-neutral-950 rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-accent/5 pointer-events-none" />
          <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
             <div>
               <span className="text-brand-accent font-bold uppercase text-[10px] tracking-[0.4em] mb-6 block">INFRAESTRUTURA TÉCNICA</span>
               <h2 className="text-4xl font-light mb-8 italic italic">Soluções Robustas com <br/><span className="font-bold">IA de Ponta.</span></h2>
               <p className="text-white/60 text-lg leading-relaxed mb-8 font-bold">
                 QUBITS é construído com base nos LLMs mais avançados do mercado. A integração com seu ERP/CRM é realizada via APIs e Webhooks.
               </p>
             </div>
             <div className="space-y-4">
                {ecosystemItems.map((item, i) => (
                  <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl flex gap-4 items-center group hover:bg-white/10 transition-colors">
                    <div className="text-brand-accent group-hover:scale-110 transition-transform">{item.icon}</div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold uppercase tracking-widest">{item.title}</span>
                      <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">{item.subtitle}</span>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* PERSONAS Section */}
      <section className="py-32 px-6 bg-neutral-50">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {personas.map((persona, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="p-10 bg-white border border-gray-100 rounded-[3rem] shadow-sm italic flex flex-col h-full hover:shadow-2xl transition-all"
            >
              <div className="w-10 h-10 bg-neutral-950 rounded-xl flex items-center justify-center text-brand-accent mb-6 shadow-lg">
                {persona.icon}
              </div>
              <h4 className="text-brand-accent font-bold text-xs uppercase tracking-widest mb-4">Para {persona.role}</h4>
              <p className="text-neutral-600 text-sm leading-relaxed font-bold flex-grow">"{persona.text}"</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 10. POR QUE ESCOLHER A APEXFY? (Comparison) */}
      <section className="py-32 px-6">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-accent font-bold uppercase text-[10px] tracking-[0.4em] mb-4 block">COMPARAÇÃO</span>
            <h2 className="text-4xl md:text-5xl font-light italic">Por que escolher a <span className="font-bold">Apexfy?</span></h2>
          </div>
          <div className="overflow-x-auto bg-neutral-50 rounded-[3rem] border border-gray-100 p-8 shadow-sm">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="p-6 text-left text-xs font-bold uppercase tracking-widest text-neutral-400">Critério</th>
                  <th className="p-6 text-left text-xs font-bold uppercase tracking-widest text-red-600 bg-red-50/80 rounded-t-2xl">Consultoria Tradicional</th>
                  <th className="p-6 text-left text-xs font-bold uppercase tracking-widest text-brand-accent bg-brand-accent/5 rounded-t-2xl">Apexfy</th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((row, i) => (
                  <tr key={i} className="border-b border-gray-100 last:border-0">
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

      {/* 12. PERGUNTAS FREQUENTES */}
      <section className="py-32 px-6 bg-neutral-50">
        <div className="max-w-4xl mx-auto">
           <div className="text-center mb-24">
              <h2 className="text-4xl font-light italic">Perguntas que todo empresário faz <br/><span className="font-bold">antes de decidir</span></h2>
           </div>
           <div className="space-y-6">
             {faqs.map((faq, i) => (
               <div key={i} className="p-10 bg-white rounded-[3rem] border border-gray-100 shadow-sm">
                  <h4 className="text-lg font-bold mb-4 italic text-brand-accent">"{faq.q}"</h4>
                  <p className="text-neutral-600 text-sm leading-relaxed font-bold">{faq.a}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* 14. BOTTOM CTA */}
      <section className="px-6 py-32">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="max-w-5xl mx-auto bg-neutral-950 py-24 px-12 rounded-[4rem] shadow-2xl text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-accent/5 pointer-events-none" />
          <h2 className="text-white text-4xl md:text-5xl font-light mb-8 italic relative z-10">Pronto para elevar o nível <br/><span className="font-bold">da sua empresa?</span></h2>
          <p className="text-white/40 max-w-3xl mx-auto text-lg leading-relaxed mb-12 relative z-10 font-bold italic">
            QUBITS by Apexfy: A única plataforma que integra Gestão Estratégica, Arquitetura de Processos e Agentes de IA para transformar sua operação com eficiência total e escala garantida.
          </p>
          <button className="bg-brand-accent text-black px-12 py-6 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-white transition-all shadow-[0_0_50px_rgba(16,185,129,0.3)] relative z-10">
            SOLICITAR DIAGNÓSTICO QUBITS
          </button>
        </motion.div>
      </section>
    </div>
  );
}
