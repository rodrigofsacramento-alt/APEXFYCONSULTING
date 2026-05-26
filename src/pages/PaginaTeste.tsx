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
  Activity,
  TrendingDown,
  TrendingUp,
  Banknote,
  Timer,
  BarChart4,
  Search,
  Check,
  X,
  ChevronRight,
  Target,
  Quote,
  LayoutDashboard,
  Presentation,
  Rocket
} from 'lucide-react';

interface SplineProps {
  children: ReactNode;
}

interface SplineState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<SplineProps, SplineState> {
  public state: SplineState = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  override componentDidCatch(error: any) { console.error("Spline Error:", error); }
  override render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-neutral-900/5 rounded-3xl border border-white/5 italic text-white/20 text-xs text-center p-4">
          Visualização 3D indisponível.
        </div>
      );
    }
    return this.props.children;
  }
}

export default function PaginaTeste() {
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);
  const [employees, setEmployees] = useState(25);
  const [avgSalary, setAvgSalary] = useState(5000);
  const [sectors, setSectors] = useState(4);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const support = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      setWebGLSupported(support);
    } catch (e) {
      setWebGLSupported(false);
    }
  }, []);

  const departments = [
    { name: "RH", icon: <Users className="w-5 h-5" />, angle: 0, color: "text-blue-400", glow: "bg-blue-400/20" },
    { name: "MARKETING", icon: <Zap className="w-5 h-5" />, angle: 60, color: "text-purple-400", glow: "bg-purple-400/20" },
    { name: "FINANCEIRO", icon: <Shield className="w-5 h-5" />, angle: 120, color: "text-rose-400", glow: "bg-rose-400/20" },
    { name: "VENDAS", icon: <Bot className="w-5 h-5" />, angle: 180, color: "text-amber-400", glow: "bg-amber-400/20" },
    { name: "OPERAÇÕES", icon: <Layers className="w-5 h-5" />, angle: 240, color: "text-cyan-400", glow: "bg-cyan-400/20" },
    { name: "TECNOLOGIA", icon: <Terminal className="w-5 h-5" />, angle: 300, color: "text-brand-accent", glow: "bg-brand-accent/20" },
  ];

  const clientLogos = [
    { name: "GlobalTech", icon: <Cpu className="w-4 h-4" /> },
    { name: "NovaLink", icon: <Zap className="w-4 h-4" /> },
    { name: "DataCore", icon: <Shield className="w-4 h-4" /> },
    { name: "AeroSystems", icon: <Activity className="w-4 h-4" /> },
    { name: "EcoStream", icon: <Layers className="w-4 h-4" /> },
    { name: "Sphere", icon: <Users className="w-4 h-4" /> },
    { name: "Vertex", icon: <Bot className="w-4 h-4" /> },
  ];

  const CalculatorSlider = ({ label, min, max, step, value, onChange, icon, color = "text-brand-accent", format = (v: number) => v.toString() }: { label: string, min: number, max: number, step: number, value: number, onChange: (v: number) => void, icon: React.ReactNode, color?: string, format?: (v: number) => string }) => (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex items-center gap-3">
          <div className={color}>{icon}</div>
          <span className="text-sm font-bold uppercase tracking-wider text-neutral-500">{label}</span>
        </div>
        <span className="text-3xl font-black italic text-neutral-950 leading-none">{format(value)}</span>
      </div>
      <div className="relative group h-12 flex items-center">
        <input 
          type="range" 
          min={min} 
          max={max} 
          step={step} 
          value={value} 
          onChange={(e) => onChange(parseInt(e.target.value))}
          className={`w-full h-1 bg-neutral-200 rounded-full appearance-none cursor-pointer accent-brand-accent group-hover:bg-neutral-300 transition-all`}
        />
      </div>
    </div>
  );

  return (
    <div className="bg-white text-neutral-950 font-sans selection:bg-brand-accent selection:text-white">
          {/* 1. HERO SECTION (ACIMA DA DOBRA) */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-neutral-950">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[80%] lg:w-[50%] h-[50%] bg-brand-accent/15 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[80%] lg:w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full" />
        </div>

        {/* ECOSSISTEMA ORBITAL (ANIMAÇÃO DE BACKGROUND) */}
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
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="absolute inset-0 text-white">
            {departments.map((dept, index) => {
              const radius = typeof window !== 'undefined' ? (window.innerWidth < 1024 ? 140 : window.innerWidth > 1600 ? 380 : 300) : 300;
              const x = Math.cos((dept.angle * Math.PI) / 180) * radius;
              const y = Math.sin((dept.angle * Math.PI) / 180) * radius;
              return (
                <motion.div key={index} style={{ position: 'absolute', left: '50%', top: '50%', x: x - (typeof window !== 'undefined' && window.innerWidth < 1024 ? 24 : 48), y: y - (typeof window !== 'undefined' && window.innerWidth < 1024 ? 24 : 48) }}>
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

        <div className="max-w-[1600px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full text-white">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-[0.4em] uppercase text-brand-accent mb-8 backdrop-blur-md">
              <Sparkles className="w-3 h-3" />
              EFICIÊNCIA OPERACIONAL E ESCALA ESTRATÉGICA
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8">
              A única plataforma que integra <br />
              <span className="font-bold italic text-brand-accent">Gestão Estratégica, Estruturação de Processos e Agentes de IA.</span>
            </h1>
            <div className="text-lg text-white/60 max-w-2xl mb-12 leading-relaxed space-y-4">
              <p>Transformamos operações empresariais de forma humana e eficiente.</p>
              <p>Nossa abordagem de três fases (Gestão &gt; Processos &gt; IA) garante que a tecnologia seja implementada sobre uma base sólida e com o engajamento da sua equipe.</p>
              <p>Entregamos otimização comprovada de processos e performance organizacional com ROI substancial e duradouro.</p>
            </div>
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <button className="bg-brand-accent text-neutral-950 px-8 py-5 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-white hover:scale-105 transition-all shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                  AGENDAR DIAGNÓSTICO COM ESPECIALISTA
                </button>
                <button className="text-white border border-white/10 px-8 py-5 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-white/5 transition-all">
                  ENTENDA NOSSA ABORDAGEM
                </button>
              </div>

              {/* LOGO CAROUSEL - INTERATIVO (DESIGN LIGHT PARA CONTRASTE) */}
              <div className="hidden lg:flex flex-1 items-center h-16 bg-white border border-white/20 rounded-l-3xl px-10 overflow-hidden relative group -mr-[100vw] pr-[100vw] shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-neutral-950/20 to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-[100vw] bg-white opacity-95 pointer-events-none" />
                
                <motion.div 
                  initial={{ x: "-50%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="flex gap-16 items-center whitespace-nowrap"
                >
                  {[...clientLogos, ...clientLogos].map((logo, idx) => (
                    <div key={idx} className="flex items-center gap-3 transition-all cursor-default group/logo">
                      <div className="text-neutral-900 group-hover/logo:text-brand-accent transition-colors">
                        {React.cloneElement(logo.icon as React.ReactElement<any>, { className: "w-4 h-4" })}
                      </div>
                      <span className="text-[10px] font-black tracking-[0.2em] uppercase text-neutral-500 group-hover/logo:text-neutral-950 transition-colors">
                        {logo.name}
                      </span>
                    </div>
                  ))}
                </motion.div>
                
                {/* TOOLTIP/LABEL OVERLAY */}
                <div className="absolute top-0 right-4 translate-y-[-50%] group-hover:translate-y-[0] transition-transform">
                   <div className="bg-white text-neutral-950 px-3 py-1 rounded-full border border-neutral-200 shadow-xl">
                      <span className="text-[8px] font-black uppercase tracking-widest">Nossos Clientes</span>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="relative h-[600px] hidden lg:flex items-center justify-center">
            <div className="absolute -right-[10%] xl:-right-[5%] w-[120%] xl:w-[110%] h-full">
              {webGLSupported ? (
                <SplineErrorBoundary>
                  <React.Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="w-64 h-64 bg-brand-accent/5 animate-pulse rounded-full blur-3xl" /></div>}>
                    <Spline scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" />
                  </React.Suspense>
                </SplineErrorBoundary>
              ) : (
                <div className="w-full h-full flex items-center justify-center opacity-20">
                  <Bot className="w-64 h-64 text-brand-accent animate-pulse" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROVA SOCIAL IMEDIATA */}
      <section className="py-20 bg-white border-b border-neutral-100">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center items-center">
            <div>
              <div className="text-4xl font-black italic text-neutral-950 mb-2">R$ 125M+</div>
              <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Gerados para Empresas</div>
            </div>
            <div>
              <div className="text-4xl font-black italic text-neutral-950 mb-2">23 anos</div>
              <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-center">Estruturando Negócios</div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="text-4xl font-black italic text-neutral-950 mb-2">150+</div>
              <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-center">Projetos Implementados</div>
            </div>
          </div>
          <p className="text-center mt-16 text-neutral-500 font-medium italic text-lg">
            "A maioria vende IA. Nós entregamos IA com 23 anos de inteligência humana por trás."
          </p>
        </div>
      </section>

      {/* 3. A DOR E A SOLUÇÃO - CONEXÃO COM A DOR */}
      <section className="py-32 px-6 bg-neutral-950 text-white">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-light italic mb-6 uppercase tracking-tighter leading-none">DIAGNÓSTICO: OS 5 SINAIS DE <br/><span className="font-bold text-red-500">UMA EMPRESA SEM ARQUITETURA OPERACIONAL</span></h2>
            <p className="text-white/40 text-lg italic">Identifique os desafios operacionais que impedem seu crescimento:</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {[
              { t: "1. NADA FUNCIONA SE VOCÊ NÃO ESTIVER LÁ", d: "Cada setor funciona do jeito de quem está nele. Sem processos padronizados. Sem alinhamento estratégico. Sem governança.", r: "Falta de mapeamento de fluxos. Falta de clareza de responsabilidades. Cada um improvisa. Resultado: caos mensurável.", i: <Users className="w-6 h-6" /> },
              { t: "2. LEADS ENTRAM E SOMEM SEM NINGUÉM PERCEBER", d: "Seu funil comercial é um mistério. Você não sabe onde estão seus leads, quem os está acompanhando ou por que estão sendo perdidos.", r: "Falta de orquestração entre Marketing, Comercial e Operações. Dados espalhados em múltiplos sistemas. Ninguém tem visibilidade de ponta a ponta.", imp: "Perda de 40% dos leads = Receita reduzida em 1/3.", i: <Target className="w-6 h-6" /> },
              { t: "3. SUA EQUIPE APAGA INCÊNDIO O DIA INTEIRO", d: "Operação reativa. Sem planejamento. Tarefas soltas. Setores isolados. Urgência constante. Equipe exausta.", r: "Falta de planejamento estruturado. Falta de priorização. Falta de SLAs. Quando não há estrutura, tudo vira \"urgência\".", imp: "Rotatividade sobe 60%. Qualidade cai. Custos explodem.", i: <Timer className="w-6 h-6" /> },
              { t: "4. MARKETING QUE GASTA MAS NÃO CONVERTE", d: "Investimento em marketing sem retorno mensurável. Falta de alinhamento entre marketing, vendas e operação.", r: "Falta de SLAs compartilhados. Marketing não sabe qual é o perfil de lead que Vendas consegue converter.", imp: "Desperdício de 40-60% do investimento em marketing.", i: <TrendingDown className="w-6 h-6" /> },
              { t: "5. DECISÕES NO FEELING — E DEPOIS O PREJUÍZO", d: "Falta de dados em tempo real. Decisões baseadas em suposições, não em informações precisas.", r: "\"Quem não mede, supõe. E quem supõe, erra.\"", imp: "Erro consistente. Perda de margem. Oportunidades perdidas.", i: <BarChart4 className="w-6 h-6" /> }
            ].map((prob, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10, borderColor: "rgba(239, 68, 68, 0.3)" }}
                className="p-10 bg-white/5 border border-white/10 rounded-[3rem] transition-all flex flex-col h-full group"
              >
                <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 mb-8 group-hover:scale-110 transition-transform">
                  {prob.i}
                </div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter leading-tight">{prob.t}</h3>
                <div className="space-y-4 flex-grow">
                   <p className="text-white/60 text-sm italic">{prob.d}</p>
                   <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                      <span className="text-[10px] font-bold text-red-500 uppercase block mb-1 tracking-widest">RAIZ OPERACIONAL</span>
                      <p className="text-white/40 text-xs leading-relaxed">{prob.r}</p>
                   </div>
                   {prob.imp && (
                     <div className="p-4 bg-red-500/5 rounded-2xl border border-red-500/10">
                        <span className="text-[10px] font-bold text-red-400 uppercase block mb-1 tracking-widest">IMPACTO</span>
                        <p className="text-red-400/80 text-xs leading-relaxed">{prob.imp}</p>
                     </div>
                   )}
                </div>
              </motion.div>
            ))}

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="p-10 bg-brand-accent rounded-[3rem] text-neutral-950 flex flex-col justify-center items-center text-center shadow-[0_0_50px_rgba(16,185,129,0.2)]"
            >
               <AlertCircle className="w-12 h-12 mb-6" />
               <p className="text-[11px] font-black uppercase tracking-[0.2em] text-neutral-900/80 mb-6 border-b border-neutral-900/20 pb-4 w-full">
                 “Descubra em qual estágio de desorganização sua empresa está e qual é o caminho para a estrutura.”
               </p>
               <div className="text-base font-black italic leading-tight mb-8 space-y-4">
                 <p>Se o processo mora na cabeça das pessoas, você não tem empresa. Tem reféns da memória.</p>
                 <p>Faturar no caos é apenas esforço sem retorno. Crescimento sem processo é amadorismo.</p>
                 <p>Tecnologia sem estrutura não escala. Ela apenas acelera o colapso.</p>
                 <p>O mercado não perdoa operações amadoras. Crescimento real exige gestão, não apenas esforço.</p>
               </div>
               <button className="bg-neutral-950 text-white px-8 py-5 rounded-full font-bold uppercase text-[10px] tracking-widest hover:scale-105 transition-all">
                 DIAGNOSTICAR MEU CENÁRIO
               </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* APRESENTAÇÃO DA SOLUÇÃO - ARQUITETURA DE GESTÃO OPERACIONAL */}
      <section className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
          <div className="bg-neutral-50 border border-neutral-100 rounded-[5rem] p-12 md:p-20 shadow-sm relative">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* LADO ESQUERDO: CONTEÚDO */}
              <div>
                <span className="text-[#FF6B00] font-bold uppercase text-[10px] tracking-[0.4em] mb-8 block">ARQUITETURA DE GESTÃO OPERACIONAL</span>
                <h2 className="text-4xl md:text-5xl font-light italic mb-8 leading-tight uppercase tracking-tighter">
                  A Estrutura que Escala <br/>
                  <span className="font-bold text-brand-accent italic leading-none">+ A Tecnologia que Multiplica</span>
                </h2>
                <div className="space-y-4 text-neutral-600 text-lg leading-relaxed mb-12 italic">
                  <p>O mercado oferece duas coisas: consultoria de processos (sem tecnologia) ou plataformas de IA (sem gestão).</p>
                  <p>Ambas falham porque ignoram uma verdade operacional: tecnologia sem estrutura é caos acelerado, e estrutura sem automação não escala.</p>
                  <p className="font-bold text-neutral-900 mt-8 not-italic">A Apexfy une três dimensões que concorrentes não conseguem:</p>
                </div>
                
                <div className="space-y-10 mb-12">
                   {[
                     { t: "1. DIAGNÓSTICO OPERACIONAL PROFUNDO (O Mapeamento)", d: "Chris Racanelli mapeia sua operação com precisão cirúrgica: fluxos reais, gargalos mensuráveis, desperdícios identificados, responsabilidades desalinhadas. Ela não apenas vê o que está quebrado; ela quantifica o custo de cada quebra." },
                     { t: "2. ARQUITETURA DE PROCESSOS BLINDADA (A Estrutura)", d: "Implementamos fluxos com responsabilidades cristalinas, indicadores irrefutáveis e governança que não deixa espaço para interpretação. Cada setor funciona como um departamento de uma multinacional: orquestrado, sincronizado, previsível." },
                     { t: "3. AGENTES DE IA 24/7 (A Escala)", d: "Só depois que a estrutura está blindada, plugamos os agentes QUBITS. Eles rodam a operação enquanto você dorme, eliminando 35% do custo fixo de folha salarial, multiplicando receita sem aumentar headcount." }
                   ].map((item, i) => (
                     <div key={i} className="flex gap-6 group">
                        <div className="w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center text-brand-accent flex-shrink-0 font-black italic text-sm group-hover:bg-brand-accent group-hover:text-neutral-950 transition-colors">
                          {i + 1}
                        </div>
                        <div>
                           <h4 className="font-black italic text-neutral-900 text-[11px] uppercase tracking-widest mb-2 leading-none">{item.t}</h4>
                           <p className="text-neutral-500 text-xs leading-relaxed">{item.d}</p>
                        </div>
                     </div>
                   ))}
                </div>

                <div className="p-10 bg-white border-l-4 border-brand-accent rounded-r-[2rem] shadow-sm relative overflow-hidden group">
                  <Quote className="absolute -top-4 -right-4 w-24 h-24 text-brand-accent/5 group-hover:rotate-12 transition-transform" />
                  <p className="text-lg font-black italic text-neutral-900 leading-relaxed relative z-10 uppercase tracking-tighter">
                    Resultado: Muito além de consultoria ou simples IA. Entregamos a Arquitetura de Gestão Operacional Automatizada definitiva para o seu negócio.
                  </p>
                </div>
              </div>

              {/* LADO DIREITO: DEMONSTRAÇÃO E FRASE */}
              <div className="flex flex-col gap-12 lg:sticky lg:top-32">
                <div className="aspect-video bg-neutral-950 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center group-hover:scale-110 transition-transform duration-700">
                      <div className="w-20 h-20 bg-brand-accent/10 rounded-full flex items-center justify-center mb-6 mx-auto border border-brand-accent/20 animate-pulse">
                        <Bot className="w-10 h-10 text-brand-accent" />
                      </div>
                      <span className="text-white/20 text-[10px] font-bold uppercase tracking-[0.4em]">Demonstração do Sistema QUBITS</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-10 left-10 right-10">
                    <div className="flex items-center gap-4 text-brand-accent mb-2">
                       <Zap className="w-4 h-4 fill-current" />
                       <span className="text-[10px] font-black uppercase tracking-widest">Live: Processamento Ativo</span>
                    </div>
                    <p className="text-white text-xs font-medium italic opacity-40">Visualização de vídeo/animação em tempo real</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <p className="text-xl md:text-2xl font-light italic text-neutral-900 leading-relaxed tracking-tight">
                    "Imagina um ecossistema trabalhar no fim de semana e você ver essas notificações no seu celular na segunda-feira de manhã?"
                  </p>
                  <div className="flex items-center gap-4 p-6 bg-brand-accent/5 rounded-3xl border border-brand-accent/10">
                    <div className="w-12 h-12 rounded-2xl bg-brand-accent flex items-center justify-center shadow-lg shadow-brand-accent/20">
                      <Rocket className="w-6 h-6 text-neutral-950" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[9px] font-bold text-brand-accent uppercase tracking-widest block mb-1">Pronto para a escala?</span>
                      <p className="text-neutral-950 font-black italic text-xs uppercase tracking-tighter">Ative seu Diagnóstico QUBITS hoje</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-neutral-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BENEFÍCIOS (NÃO APENAS CARACTERÍSTICAS) */}
      <section className="py-24 bg-neutral-50 px-6">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { t: "CRESCIMENTO PREVISÍVEL", d: "Escalabilidade sem aumentar proporcionalmente os custos.", i: <TrendingUp /> },
            { t: "ROI COMPROVADO", d: "Retorno mensurável sobre o investimento em 90 dias.", i: <Banknote /> },
            { t: "SUSTENTABILIDADE", d: "Transformação que dura e evolui autonomamente.", i: <Shield /> },
            { t: "CONTROLE TOTAL", d: "Dados em tempo real para decisões estratégicas.", i: <BarChart4 /> }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -5 }}
              className="p-10 bg-white rounded-3xl border border-neutral-100 shadow-xl flex flex-col gap-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent flex-shrink-0">
                {React.cloneElement(item.i as React.ReactElement<any>, { className: "w-6 h-6" })}
              </div>
              <div>
                <h4 className="font-black italic text-brand-accent text-sm uppercase tracking-widest mb-2">{item.t}</h4>
                <p className="text-neutral-500 text-sm leading-relaxed">{item.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. PROVA SOCIAL E AUTORIDADE - A VOZ DA EXPERIÊNCIA */}
      <section className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="aspect-[4/5] bg-neutral-100 rounded-[4rem] overflow-hidden relative shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                  alt="Chris Racanelli" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-12 left-12 right-12 text-white">
                   <h3 className="text-4xl font-light italic mb-2 leading-none uppercase tracking-tighter">Chris <span className="font-bold">Racanelli</span></h3>
                   <p className="text-brand-accent font-bold text-[10px] tracking-[0.4em] mb-8">CRO – CHIEF RESTRUCTURING OFFICER</p>
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#FF6B00] rounded-[3rem] p-10 flex flex-col justify-center text-white shadow-2xl rotate-12 group-hover:rotate-0 transition-transform">
                 <span className="text-5xl font-black italic">+23</span>
                 <span className="text-[10px] font-bold uppercase tracking-widest mt-2 leading-tight">Anos de <br/>Experiência Reestruturando Gigantes</span>
              </div>
            </div>

            <div>
              <span className="text-brand-accent font-black uppercase text-[10px] tracking-[0.4em] mb-8 block">QUEM ESTÁ POR TRÁS DO QUBITS</span>
              <h2 className="text-3xl font-light italic text-neutral-950 mb-12 uppercase tracking-tighter leading-tight">"A maioria vende IA. Nós entregamos IA com 23 anos de inteligência humana por trás."</h2>
              
              <div className="space-y-12 mb-16">
                 <div>
                    <h4 className="text-brand-accent font-bold text-xs uppercase tracking-widest mb-6">Experiência & Autoridade:</h4>
                    <ul className="space-y-4">
                       <li className="flex items-start gap-4">
                         <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                         <p className="text-neutral-700 text-sm">23 anos reestruturando <span className="font-bold">American Express, Carrefour, Serasa e Votorantim.</span></p>
                       </li>
                       <li className="flex items-start gap-4">
                         <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                         <p className="text-neutral-700 text-sm"><span className="font-bold">Business Architect:</span> Reestruturação de operações para alta escalabilidade e lucratividade máxima.</p>
                       </li>
                       <li className="flex items-start gap-4">
                         <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                         <p className="text-neutral-700 text-sm">Criadora do <span className="font-bold">Método APEX™</span> (Arquitetura de Processos + IA).</p>
                       </li>
                    </ul>
                 </div>

                 <div>
                    <h4 className="text-[#FF6B00] font-bold text-xs uppercase tracking-widest mb-6">Formação em Neurogestão e Negócios:</h4>
                    <div className="flex flex-wrap gap-2 text-neutral-950">
                       {[
                         "Estruturação Empresarial", "Gestão Comercial", "Gestão de Processos",
                         "Planejamento Estratégico", "Gestão de Pessoas (RH)", "Gestão Financeira",
                         "Gestão da Produção e Operações", "Design Thinking", "Empreendedorismo",
                         "Logística e Cadeia de Suprimentos", "Neurociência", "Neuropsicologia", 
                         "Neurobranding", "Neuromarketing", "Psicologia Junguiana"
                       ].map(tag => (
                         <span key={tag} className="text-[11px] font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full border border-neutral-200 text-neutral-800 shadow-sm transition-all hover:bg-neutral-50">
                          {tag}
                        </span>
                       ))}
                    </div>
                 </div>
              </div>

              <div className="p-10 bg-neutral-950 text-white rounded-[3rem] relative overflow-hidden mb-12">
                 <div className="absolute inset-0 bg-brand-accent/5" />
                 <div className="text-lg font-bold italic brand-accent relative z-10 leading-relaxed mb-4 space-y-4">
                   <p>"Não automatizamos o caos.</p>
                   <p>Estruturamos primeiro, depois automatizamos.</p>
                   <p>Quem não mede, supõe."</p>
                 </div>
                 <p className="text-white/40 text-xs italic uppercase tracking-widest">A DIFERENÇA ENTRE IA QUE FUNCIONA E IA QUE FRUSTRA É A QUALIDADE DO PROCESSO POR TRÁS.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SEGMENTAÇÃO - QUEM ATENDEMOS */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
           <div className="text-center mb-16">
              <span className="text-brand-accent font-black uppercase text-[10px] tracking-[0.4em] mb-4 block">NOSSA SEGMENTAÇÃO</span>
              <h2 className="text-4xl md:text-5xl font-light italic uppercase tracking-tighter leading-tight">Soluções para Empresas em <br/><span className="font-bold text-brand-accent italic">Diferentes Estágios.</span></h2>
           </div>

           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {[
                { t: "FUNDAÇÃO OPERACIONAL", d: "Empresas com 8 a 15 funcionários que já sentem o peso da desorganização e querem crescer sobre uma base sólida.", i: "8-15 Colaboradores" },
                { t: "ESCALA OPERACIONAL", d: "Negócios com 15 a 50 funcionários que precisam de processos blindados e automação para destravar o próximo nível de faturamento.", i: "15-50 Colaboradores" },
                { t: "EFICIÊNCIA CORPORATIVA", d: "Grandes operações com 50+ funcionários que buscam otimização de custos (ROI) e governança em tempo real.", i: "50+ Colaboradores" },
                { t: "AUTONOMIA DA EQUIPE", d: "Liberte as lideranças do microgerenciamento com processos que funcionam sozinhos.", i: "" },
                { t: "REDUÇÃO DE GARGALOS", d: "Identifique onde o trabalho trava e implemente automações para acelerar a entrega.", i: "" },
                { t: "INTELIGÊNCIA DE VENDAS", d: "Agentes de IA que qualificam leads e gerenciam o funil enquanto você foca no fechamento.", i: "" },
                { t: "BACKOFFICE BLINDADO", d: "Automação fiscal, financeira e administrativa para manter a operação enxuta e eficiente.", i: "" },
                { t: "RETENÇÃO DE TALENTOS", d: "Estruture planos de carreira e metas claras baseadas em dados reais de performance.", i: "" },
                { t: "SISTEMATIZAÇÃO DO KNOW-HOW", d: "Transforme o conhecimento dos sócios em um sistema de gestão escalável e repetível.", i: "" }
              ].map((seg, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -5 }}
                  className="p-8 bg-neutral-50 rounded-[2.5rem] border border-neutral-100 group hover:border-brand-accent hover:bg-white hover:shadow-xl transition-all h-full flex flex-col"
                >
                   {seg.i && <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-3 block group-hover:text-brand-accent transition-colors">{seg.i}</span>}
                   <h4 className="text-base font-black italic text-neutral-900 mb-3 group-hover:text-neutral-950">{seg.t}</h4>
                   <p className="text-neutral-500 text-xs leading-relaxed flex-grow">{seg.d}</p>
                </motion.div>
              ))}
           </div>

           <div className="max-w-4xl mx-auto">
              <div className="bg-neutral-950 rounded-[4rem] flex flex-col md:flex-row items-center gap-10 p-10 md:p-16 relative overflow-hidden text-center md:text-left">
                 <div className="absolute inset-0 bg-brand-accent/5 blur-3xl" />
                 <div className="relative z-10 shrink-0">
                    <Bot className="w-20 h-20 text-brand-accent animate-pulse" />
                 </div>
                 <div className="relative z-10 flex-1">
                    <h3 className="text-white text-2xl md:text-3xl font-light italic mb-4">Nós não apenas <span className="font-bold text-brand-accent">instalamos IA.</span></h3>
                    <p className="text-white/40 text-base italic leading-relaxed">Nós construímos a arquitetura que permite a IA escalar sua empresa sem gerar caos.</p>
                 </div>
                 <div className="relative z-10">
                    <button className="bg-brand-accent text-neutral-950 px-8 py-4 rounded-full font-bold uppercase text-[10px] tracking-widest hover:scale-105 transition-all">
                      Falar Especialista
                    </button>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 5.5 SIMULADOR DE ROI INTERATIVO - GESTÃO (Verde/Laranja) */}
      <section className="py-32 px-6 bg-white overflow-hidden border-t border-neutral-100">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-center mb-24">
            <div>
              <span className="text-[#FF6B00] font-black uppercase text-[10px] tracking-[0.4em] mb-8 block">SIMULADOR DE ROI INTERATIVO</span>
              <h2 className="text-4xl md:text-5xl font-light italic mb-8 uppercase tracking-tighter leading-none">Qual é o seu <br/><span className="font-bold text-brand-accent italic">potencial de escala?</span></h2>
              <p className="text-neutral-500 text-lg mb-12 italic font-medium leading-relaxed">
                Este cálculo é conservador (baseado apenas em redução de folha). <br/>
                Em 150+ implementações, conseguimos 35% de redução em custo fixo e até 120% de crescimento em receita.
              </p>
              
              <div className="space-y-12 bg-neutral-50 p-12 rounded-[4rem] border border-neutral-100">
                <CalculatorSlider 
                  label="Número de Funcionários" 
                  min={1} max={100} step={1} 
                  value={employees} onChange={setEmployees}
                  icon={<Users className="w-5 h-5" />}
                />
                <CalculatorSlider 
                  label="Média Salarial (R$)" 
                  min={2000} max={20000} step={500} 
                  value={avgSalary} onChange={setAvgSalary}
                  format={(v) => `R$ ${v.toLocaleString()}`}
                  icon={<BarChart4 className="w-5 h-5" />}
                />
                <CalculatorSlider 
                  label="Setores Operacionais" 
                  min={1} max={10} step={1} 
                  value={sectors} onChange={setSectors}
                  icon={<Layers className="w-5 h-5" />}
                  color="text-[#FF6B00]"
                />
              </div>
            </div>

            <div className="bg-neutral-950 rounded-[4rem] p-12 md:p-16 text-white relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/20 blur-[100px]" />
               <div className="relative z-10">
                  <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest mb-12 block">Economia Estimada (Anual)</span>
                  <div className="mb-16">
                    <span className="text-5xl md:text-7xl font-black italic text-white leading-none">R$ {((employees * avgSalary * 13.3) * 0.35).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
                    <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mt-4 italic">Redução direta de 35% no custo de folha</p>
                  </div>

                  <div className="grid grid-cols-2 gap-8 pt-12 border-t border-white/10">
                    <div>
                        <span className="text-white/40 text-[8px] font-bold uppercase tracking-widest block mb-2">Por Mês</span>
                        <span className="text-2xl font-black italic text-brand-accent">R$ {((employees * avgSalary * 1.1) * 0.35).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
                    </div>
                    <div>
                        <span className="text-white/40 text-[8px] font-bold uppercase tracking-widest block mb-2">Por Setor</span>
                        <span className="text-2xl font-black italic text-[#FF6B00]">R$ {(((employees * avgSalary * 1.1) * 0.35) / sectors).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
                    </div>
                  </div>

                  <button className="w-full mt-16 bg-brand-accent text-neutral-950 py-6 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-white transition-all shadow-[0_0_50px_rgba(16,185,129,0.2)]">
                     Agendar Análise Customizada
                  </button>
               </div>
            </div>
          </div>


        </div>
      </section>

      {/* 6. COMPARATIVO - SISTEMA OPERACIONAL DE ESCALA (QUBITS) */}
      <section className="py-32 px-6 bg-neutral-950 text-white overflow-hidden border-t border-white/5">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-light italic mb-8 uppercase tracking-tighter leading-none">Compare o Caos Atual com a Precisão de um <br/><span className="font-bold text-[#FF6B00] italic">SISTEMA OPERACIONAL DE ESCALA (QUBITS)</span></h2>
            <p className="text-white/40 text-lg italic max-w-3xl mx-auto">A diferença entre sobreviver ao operacional e governar o crescimento baseado em ciência e automação.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                m: "ROTATIVIDADE", 
                s: "Equipe exausta e desligamentos constantes sem governança.", 
                c: "Redução de turnover -60%", 
                i: "Estabilidade cultural e retenção do capital intelectual da empresa.",
                ic: <Users />
              },
              { 
                m: "GANHO DE ESCALA", 
                s: "Crescimento limitado, pesado e linear.", 
                c: "+40 a 120% em 12 meses.", 
                i: "Escalabilidade real atingida com infraestrutura QUBITS.",
                ic: <TrendingUp />
              },
              { 
                m: "EFICIÊNCIA OPERACIONAL", 
                s: "Retrabalho constante e processos lentos baseados em memória.", 
                c: "Eliminação de retrabalho +350% produtividade", 
                i: "Processos blindados que rodam de forma autônoma e precisa.",
                ic: <Zap />
              }
            ].map((item, i) => (
              <motion.div key={i} whileHover={{ y: -10 }} className="p-10 bg-white/5 border border-white/10 rounded-[4rem] flex flex-col h-full shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center gap-4 mb-10 relative z-10">
                   <div className="w-12 h-12 rounded-2xl bg-[#FF6B00]/20 flex items-center justify-center text-[#FF6B00]">
                     {React.cloneElement(item.ic as React.ReactElement<any>, { className: "w-6 h-6" })}
                   </div>
                   <span className="text-[10px] font-black italic text-white/40 uppercase tracking-[0.3em]">{item.m}</span>
                </div>
                
                <div className="space-y-6 mb-12 flex-grow relative z-10">
                   <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                      <span className="text-[8px] font-bold text-red-500 uppercase mb-3 block tracking-widest">SEM QUBITS (CAOS)</span>
                      <p className="text-white/40 text-xs font-medium italic leading-relaxed">{item.s}</p>
                   </div>
                   <div className="p-6 bg-brand-accent rounded-3xl shadow-xl relative group-hover:scale-[1.02] transition-transform">
                      <div className="absolute top-2 right-4 text-neutral-950/20 font-black italic text-4xl">✓</div>
                      <span className="text-[10px] font-black text-neutral-950 uppercase mb-3 block tracking-tighter bg-neutral-950/10 px-3 py-1 rounded-full w-fit">COM QUBITS (PRECISÃO)</span>
                      <p className="text-neutral-950 text-xl font-black italic leading-tight">{item.c}</p>
                   </div>
                </div>

                <div className="pt-8 border-t border-white/10 relative z-10">
                  <span className="text-[#FF6B00] text-xs font-bold uppercase block mb-2 tracking-widest">IMPACTO REAL</span>
                  <p className="text-white/60 text-[10px] font-medium italic leading-relaxed">{item.i}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>







      {/* 8. FILOSOFIA QUBITS - GESTÃO (Verde/Laranja) */}
      <section className="py-32 px-6 bg-neutral-50 border-t border-neutral-100">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
             <span className="text-[#FF6B00] font-black uppercase text-[10px] tracking-[0.4em] mb-8 block">A FILOSOFIA QUE GUIA O QUBITS</span>
             <h2 className="text-4xl md:text-6xl font-light italic text-neutral-950 mb-12 uppercase tracking-tighter">"ESTRUTURA ANTES DE MOVIMENTO. <br/><span className="font-bold text-brand-accent">DADOS ANTES DE DECISÃO.</span>"</h2>
             <p className="text-lg text-neutral-500 max-w-3xl mx-auto italic font-medium leading-relaxed">Não automatizamos o caos. Estruturamos primeiro, depois automatizamos. Quem não mede, supõe. E quem supõe, erra.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-20">
             <motion.div whileHover={{ y: -10 }} className="p-16 bg-white rounded-[4rem] border border-neutral-100 shadow-xl flex flex-col h-full">
                <div className="w-16 h-16 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent mb-10">
                  <Layers className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black italic text-neutral-950 mb-8 uppercase tracking-tighter">ESTRUTURA ANTES DE MOVIMENTO</h3>
                <p className="text-neutral-600 leading-relaxed italic mb-8">Antes de implementar qualquer automação, diagnosticamos e reorganizamos seus processos. Criamos fluxos claros, responsabilidades definidas e indicadores precisos. Somente então os agentes de IA entram em ação.</p>
             </motion.div>

             <motion.div whileHover={{ y: -10 }} className="p-16 bg-neutral-950 text-white rounded-[4rem] flex flex-col h-full relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-accent/5" />
                <div className="w-16 h-16 rounded-2xl bg-brand-accent/20 flex items-center justify-center text-brand-accent mb-10">
                  <BarChart4 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black italic text-[#FF6B00] mb-8 uppercase tracking-tighter">DADOS ANTES DE DECISÃO</h3>
                <p className="text-white/60 leading-relaxed italic mb-12">Você não supõe mais. Com QUBITS, você tem dados em tempo real para cada decisão estratégica.</p>
                <div className="p-10 bg-white/5 border border-white/10 rounded-3xl">
                   <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest mb-6 block">No seu APP QUBITS, você vê em tempo real:</span>
                   <div className="grid gap-4">
                      {["Leads e origem", "Pipeline e receita", "Performance da equipe", "SLA por setor"].map(it => (
                        <div key={it} className="flex items-center gap-3 text-xs font-bold text-white/80">
                           <Check className="w-4 h-4 text-brand-accent" /> {it}
                        </div>
                      ))}
                   </div>
                </div>
             </motion.div>
          </div>
          
          <div className="text-center">
             <p className="text-xl font-bold italic text-neutral-950 leading-relaxed">"Sem planilhas soltas. Sem informação espalhada. Sem decisões cegas."</p>
          </div>
        </div>
      </section>

      {/* 10. POR QUE ESCOLHER APEXFY? - COMPARAÇÃO (Verde/Laranja) */}
      <section className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-light italic mb-8">Apexfy vs. <span className="font-bold text-[#FF6B00]">Empresas de IA Tradicionais</span></h2>
            <p className="text-neutral-500 max-w-3xl mx-auto font-bold italic leading-relaxed">Acreditamos que a tecnologia só gera valor real quando alinhada a uma gestão sólida e a processos bem definidos. Veja por que nossa abordagem é fundamentalmente diferente:</p>
          </div>

          <div className="overflow-x-auto rounded-[4rem] border border-neutral-100 shadow-2xl">
            <table className="w-full bg-white text-left table-fixed">
              <thead>
                 <tr className="bg-neutral-950 text-white font-bold uppercase tracking-widest text-xs">
                    <th className="p-10 w-1/4">Critério</th>
                    <th className="p-10 w-3/8 text-red-500">Empresas de IA Tradicionais</th>
                    <th className="p-10 w-3/8 text-brand-accent">Apexfy</th>
                 </tr>
              </thead>
              <tbody className="text-sm">
                 {[
                   { c: "Foco Inicial", t: "Implementação de IA sem diagnóstico de eficiência dos processos", a: "Gestão Estratégica e Otimização de Processos" },
                   { c: "Abordagem", t: "Tecnológica", a: "Humano-Centrada (Neurogestão Corporativa)" },
                   { c: "Impacto na Equipe", t: "Risco de resistência e desengajamento", a: "Engajamento, adaptação e desenvolvimento cultural" },
                   { c: "Sustentabilidade", t: "Ajustes isolados", a: "Transformação contínua e sustentável" },
                   { c: "Diferencial", t: "Solução padrão de mercado sem diferencial", a: "Neurogestão Corporativa + IA personalizada" }
                 ].map((row, idx) => (
                   <tr key={idx} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                      <td className="p-10 font-black italic uppercase tracking-tighter text-neutral-900 leading-tight">{row.c}</td>
                      <td className="p-10 text-neutral-400 italic font-medium leading-relaxed">{row.t}</td>
                      <td className="p-10 bg-brand-accent/5 text-neutral-950 font-black italic leading-relaxed border-l-2 border-brand-accent/10">{row.a}</td>
                   </tr>
                 ))}
              </tbody>
            </table>
          </div>

          <div className="mt-20 text-center max-w-5xl mx-auto p-12 bg-neutral-900 rounded-[3rem] text-white">
             <p className="text-xl md:text-2xl leading-relaxed italic font-light">
                "A maioria vende IA. <span className="font-bold text-brand-accent">Nós entregamos Sistema Operacional de Crescimento com Neurogestão Corporativa.</span> A maioria instala automação. Nós estruturamos o negócio para sustentar escala."
             </p>
          </div>
        </div>
      </section>

      {/* 11. COMO TRANSFORMAMOS SUA EMPRESA - JORNADA DE TRANSFORMAÇÃO */}
      <section className="py-32 px-6 bg-neutral-50 border-t border-neutral-100">
        <div className="max-w-[1600px] mx-auto">
           <div className="text-center mb-24">
              <h2 className="text-4xl md:text-5xl font-light italic mb-8">A Jornada de Transformação em <span className="font-bold text-brand-accent">3 Fases</span></h2>
           </div>

           <div className="grid md:grid-cols-3 gap-8 mb-32">
             {[
               { f: "FASE 1: GESTÃO (Blueprint)", d: "O Diagnóstico que Ninguém Consegue Fazer. Chris Racanelli entra na sua operação com uma abordagem hands-on, mapeando cada processo com profundidade cirúrgica. Identifica os gargalos que drenam sua lucratividade, quantifica o desperdício oculto e desenha o plano de ação estratégico para escala imediata.", res: "Identificação de gargalos críticos e ROI comprovado nos primeiros 90 dias." },
               { f: "FASE 2: FRAMEWORK (Estrutura Completa)", d: "Reestruturação total dos 5 pilares operacionais. Implementação da Arquitetura de Processos Blindada, onde as rotinas são orquestradas por Agentes QUBITS. Sua equipe deixa de apagar incêndios e passa a trabalhar com precisão absoluta e alinhamento estratégico total.", res: "Redução drástica de custos operacionais e otimização agressiva da eficiência produtiva." },
               { f: "FASE 3: ECOSYSTEM (Transformação Total)", d: "Ecossistema de Inteligência Ativa. Operação em regime de máxima autonomia e previsibilidade. Foco total na multiplicação do Equity e liberação estratégica do fundador para novos investimentos, M&A ou expansão global do negócio.", res: "Escalabilidade exponencial do lucro e valorização robusta do Valuation corporativo." }
             ].map((phase, i) => (
               <motion.div key={i} whileHover={{ y: -10 }} className="p-10 bg-white border border-neutral-200 rounded-[3rem] shadow-xl relative flex flex-col h-full">
                  <div className="text-6xl font-black text-neutral-100 absolute top-4 right-6 italic">{i + 1}</div>
                  <h3 className="text-lg font-black italic text-neutral-900 mb-6 uppercase tracking-tighter leading-tight relative">{phase.f}</h3>
                  <div className="space-y-6 flex-grow mb-8 relative z-10">
                    <p className="text-neutral-500 text-sm leading-relaxed">{phase.d}</p>

                  </div>
                  <div className="pt-6 border-t border-neutral-100 mt-auto">
                    <span className="text-brand-accent font-black italic text-xs block mb-1">Resultado Esperado:</span>
                    <p className="text-neutral-950 font-bold text-xs">{phase.res}</p>
                  </div>
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* 12. PERGUNTAS FREQUENTES - FAQ */}
      <section className="py-32 px-6 bg-neutral-950 text-white overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-24 text-white">
            <h2 className="text-4xl font-light italic mb-8 uppercase tracking-tighter leading-none">PERGUNTAS QUE TODO EMPRESÁRIO FAZ <br/><span className="font-bold text-brand-accent italic">ANTES DE DECIDIR</span></h2>
            <p className="text-white/40 font-bold italic">E as respostas que ninguém mais consegue dar</p>
          </div>

          <div className="space-y-6">
            {[
              { q: "Já tentei consultoria e não deu em nada.", a: "Consultoria tradicional entrega relatório. Apexfy entrega transformação. Chris Racanelli entra na sua operação (hands-on), reestrutura, implementa os agentes e acompanha até funcionar. Resultados em 90 dias ou você não paga." },
              { q: "Minha empresa é pequena para isso.", a: "QUBITS é escalável para empresas de 8 a 1000+ funcionários. Não vendemos tamanho; vendemos método. O método funciona em qualquer escala, gerando economia proporcional imediata." },
              { q: "E se a IA substituir meus funcionários?", a: "QUBITS não substitui pessoas. Liberta gente. Seu funcionário sai do modo \"apagar incêndios\" e entra no modo \"estratégia e crescimento\". A automação faz o trabalho repetitivo, sua equipe faz o que gera receita. E não infla a sua folha salarial e sua equipe mais enxuta e gerando mais receita." },
              { q: "Mas a IA entende do meu setor?", a: "Sim. QUBITS foi desenvolvido por Chris Racanelli, que tem 23 anos reestruturando operações de gigantes como Carrefour, Amex e Votorantim. Entendemos de processos e eficiência, o que é universal." },
              { q: "Quanto tempo até ver resultado?", a: "Em 30 dias você já tem o diagnóstico. Em 90 dias (Blueprint) seus processos estão reestruturados e os primeiros agentes rodando. Em 365 dias (Ecosystem) a transformação é total." }
            ].map((faq, i) => (
              <motion.div key={i} whileHover={{ x: 10 }} className="p-10 bg-white/5 border border-white/10 rounded-[3rem] group hover:bg-white/10 transition-all">
                <div className="flex gap-6 items-start mb-6 text-[#FF6B00]">
                   <X className="w-6 h-6 shrink-0" />
                   <h4 className="text-lg font-bold italic text-white uppercase tracking-tighter leading-tight group-hover:text-brand-accent transition-colors">{faq.q}</h4>
                </div>
                <div className="flex gap-6 items-start text-brand-accent">
                   <Check className="w-6 h-6 shrink-0" />
                   <p className="text-base text-white/60 font-medium italic leading-relaxed">{faq.a}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center">
             <button className="bg-brand-accent text-neutral-950 px-12 py-6 rounded-full font-black uppercase text-[12px] tracking-widest hover:bg-white transition-all shadow-[0_0_50px_rgba(16,185,129,0.3)]">
                Agendar Diagnóstico Estratégico
             </button>
             <p className="mt-12 text-white/40 italic font-medium max-w-2xl mx-auto leading-relaxed">
               Nós não apenas instalamos IA. Nós construímos a arquitetura que permite a IA escalar sua empresa sem gerar caos.
             </p>
          </div>
        </div>
      </section>

      {/* 13. ESCOLHA O TAMANHO DA TRANSFORMAÇÃO - PLANOS (Verde/Laranja/Nesta) */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-light italic mb-8 uppercase tracking-tighter leading-none">CADA PLANO É UM DEGRAU. <br/><span className="font-bold text-[#FF6B00] italic">QUANTO MAIS PROFUNDO, MAIS SUA EMPRESA SE LIBERTA DE VOCÊ.</span></h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-32 items-stretch">
            {[
              { 
                t: "BLUEPRINT - 90 dias", 
                s: "Enxergue o que está invisível.",
                b: ["Advisor dedicada (Chris)", "Diagnóstico completo", "Módulo Captação", "Módulo Comercial", "Plano de descentralização", "Roadmap de implementação"],
                r: "Em 90 dias, seus processos estão reestruturados e você tem o mapa completo.",
                btn: "Agendar Diagnóstico",
                color: "border-neutral-100 bg-neutral-50/50",
                accent: "text-neutral-950 bg-neutral-900 text-white"
              },
              { 
                t: "FRAMEWORK - 180 dias", 
                s: "Sua operação começa a rodar sozinha.",
                b: ["Tudo da Fase 1", "Acompanhamento contínuo Chris", "App Corporativo QUBITS (4 módulos)", "4 Agentes IA (Mkt/Com/Op/Ges)", "Módulo Financeiro", "Governança e rastreabilidade"],
                r: "70% da operação automatizada em 6 meses. A Chris reestrutura, os agentes executam.",
                btn: "Quero Automatizar Minha Empresa",
                color: "border-brand-accent ring-4 ring-brand-accent/10 bg-white scale-105 z-10 relative",
                accent: "text-brand-accent bg-brand-accent text-neutral-950",
                popular: true
              },
              { 
                t: "ECOSYSTEM - 365 dias", 
                s: "Em 12 meses, sua empresa vale mais.",
                b: ["Tudo da Fase 2", "Advisor dedicada o ano inteiro", "App Completo QUBITS (6 módulos)", "6 Agentes IA + Robô Auditor", "Workshops presenciais", "Valuation — valor real da empresa"],
                r: "90% automatizada, valor da empresa na mesa, plano de 2 anos na mão.",
                btn: "Quero a Transformação Completa",
                color: "border-neutral-100 bg-neutral-50/50",
                accent: "text-[#FF6B00] bg-[#FF6B00] text-white"
              }
            ].map((plan, i) => (
              <motion.div key={i} whileHover={{ y: -15 }} className={`p-12 border-2 rounded-[4rem] flex flex-col h-full shadow-2xl transition-all duration-500 overflow-hidden ${plan.color}`}>
                 {plan.popular && (
                   <div className="absolute top-8 right-8 bg-brand-accent text-neutral-950 text-[8px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">⭐ MAIS ESCOLHIDO</div>
                 )}
                 <h3 className="text-2xl font-black italic color-neutral-950 mb-2 uppercase tracking-tighter leading-tight h-16 flex items-end">{plan.t}</h3>
                 <p className="text-[#FF6B00] font-bold italic text-sm mb-12">{plan.s}</p>
                 
                 <ul className="space-y-6 mb-16 flex-grow">
                   {plan.b.map(item => (
                     <li key={item} className="flex items-start gap-4 text-xs font-bold text-neutral-500 uppercase tracking-widest leading-loose">
                        <Check className="w-4 h-4 text-brand-accent" /> {item}
                     </li>
                   ))}
                 </ul>

                 <div className="p-8 bg-neutral-900/5 rounded-3xl mb-12 border border-neutral-100">
                    <p className="text-xs italic font-medium text-neutral-950 leading-relaxed"><span className="font-black text-brand-accent">Resultado:</span> {plan.r}</p>
                 </div>

                 <button className={`w-full py-6 rounded-full font-black uppercase text-[10px] tracking-[0.3em] transition-all hover:scale-105 shadow-xl ${plan.accent}`}>
                   {plan.btn}
                 </button>
              </motion.div>
            ))}
          </div>

          {/* 14. CTA FINAL (QUAL O CAMINHO DA SUA EMPRESA?) */}
          <div className="bg-neutral-900 rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden mb-24 shadow-2xl">
             <div className="absolute inset-0 bg-brand-accent/5" />
             <div className="relative z-10">
                <div className="text-center mb-16">
                   <h2 className="text-3xl md:text-5xl font-light italic mb-8 uppercase tracking-tighter leading-none">QUAL O CAMINHO DA <br/><span className="font-bold text-brand-accent italic leading-none">SUA EMPRESA?</span></h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-20">
                   {[
                     { t: "Opção 1: Continuar no Caos", d: "Contratar mais pessoas, aumentar o custo fixo, gerenciar no feeling e torcer para a escala vir. (Risco: Estagnação e Burnout)", status: "RISCO ALTO" },
                     { t: "Opção 2: Tentar IA Sozinho", d: "Assinar ferramentas, plugar GPTs genéricos e ver a tecnologia gerar mais ruído do que resultado. (Risco: Desperdício de Tempo e Dinheiro)", status: "RISCO DE DESPERDÍCIO" },
                     { t: "Opção 3: Arquitetura QUBITS", d: "Diagnóstico hands-on com Chris Racanelli + Estrutura de Processos Blindada + Agentes de IA 24/7. (Resultado: Escala Previsível e ROI em 90 dias)", status: "MELHOR ROI", accent: true }
                   ].map((opt, i) => (
                     <div key={i} className={`p-10 rounded-[3rem] border transition-all h-full flex flex-col ${opt.accent ? 'bg-brand-accent text-neutral-950 border-white' : 'bg-white/5 border-white/10 text-white'}`}>
                        <span className={`text-[8px] font-bold uppercase tracking-widest mb-6 block ${opt.accent ? 'text-neutral-950/40' : 'text-white/40'}`}>{opt.status}</span>
                        <h3 className="text-xl font-black italic mb-6 leading-tight h-16 flex items-end">{opt.t}</h3>
                        <p className={`text-sm italic font-medium leading-relaxed ${opt.accent ? 'text-neutral-950/70' : 'text-white/50'}`}>{opt.d}</p>
                     </div>
                   ))}
                </div>

                <div className="bg-white/5 p-12 rounded-[4rem] border border-white/10">
                   <h3 className="text-2xl font-black italic mb-12 text-center uppercase tracking-widest text-[#FF6B00]">PRÓXIMOS PASSOS:</h3>
                   <div className="flex flex-col md:flex-row gap-12 justify-center items-center">
                      {[
                        { t: "1. Agende seu Diagnóstico", d: "Mapeamento inicial de gargalos." },
                        { t: "2. Receba seu Blueprint Operacional", d: "A rota exata para sua escala." },
                        { t: "3. Ative sua Máquina de Escala", d: "Agentes e governança em tempo real." }
                      ].map((step, i) => (
                        <div key={i} className="flex gap-6 items-center">
                           <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent font-black italic text-xl">{i + 1}</div>
                           <div>
                              <h4 className="font-bold text-sm uppercase tracking-tighter text-white">{step.t}</h4>
                              <p className="text-white/40 text-[10px] uppercase tracking-widest mt-1">{step.d}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                   
                   <div className="mt-16 flex flex-col sm:flex-row gap-6 justify-center items-center h-full">
                      <button className="bg-brand-accent text-neutral-950 px-12 py-6 rounded-full font-black uppercase text-[11px] tracking-widest hover:bg-white transition-all shadow-[0_0_50px_rgba(16,185,129,0.3)]">
                         SOLICITAR DIAGNÓSTICO QUBITS
                      </button>
                      <button className="border-2 border-white/10 text-white px-12 py-6 rounded-full font-black uppercase text-[11px] tracking-widest hover:bg-white/5 transition-all">
                         FALAR COM ESPECIALISTA
                      </button>
                   </div>
                   
                   <div className="mt-12 text-center">
                      <p className="text-white/20 text-[9px] font-bold uppercase tracking-widest">
                        Temos apenas 12 vagas anuais para reestruturação completa. 4 vagas restantes para 2026.
                      </p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 15. FOOTER */}
      <footer className="py-24 px-6 bg-neutral-950 text-white border-t border-white/5">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-3 mb-8">
                <Bot className="w-8 h-8 text-brand-accent" />
                <span className="text-xl font-black italic tracking-tighter">APEXFY</span>
             </div>
             <p className="text-white/40 text-sm leading-relaxed mb-12 italic">Neurogestão Corporativa e Inteligência Artificial integradas para escalas exponenciais.</p>
             <div className="flex gap-4">
                {/* Social icons would go here */}
             </div>
          </div>

          <div>
             <h4 className="text-[10px] font-black uppercase tracking-widest text-[#FF6B00] mb-8">Navegação</h4>
             <ul className="space-y-4 text-sm text-white/60 font-medium">
                {["Home", "Soluções", "Método", "Resultados", "Sobre"].map(it => (
                  <li key={it} className="hover:text-brand-accent cursor-pointer transition-colors uppercase tracking-widest text-[10px]">{it}</li>
                ))}
             </ul>
          </div>

          <div>
             <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-accent mb-8">Impacto</h4>
             <div className="space-y-6">
                <div>
                   <div className="text-xl font-black italic">R$ 125M+</div>
                   <p className="text-[10px] text-white/40 uppercase tracking-widest">Gerados para Empresas</p>
                </div>
                <div>
                   <div className="text-xl font-black italic">150+</div>
                   <p className="text-[10px] text-white/40 uppercase tracking-widest">Projetos Implantados</p>
                </div>
             </div>
          </div>

          <div>
             <h4 className="text-[10px] font-black uppercase tracking-widest text-[#FF6B00] mb-8">Contato</h4>
             <ul className="space-y-6 text-sm">
                <li className="flex flex-col gap-1">
                   <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">E-mail</span>
                   <span className="text-white hover:text-brand-accent cursor-pointer transition-colors italic">contato@apexfyhub.com.br</span>
                </li>
                <li className="flex flex-col gap-1">
                   <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">WhatsApp</span>
                   <span className="text-white hover:text-brand-accent cursor-pointer transition-colors italic">+55 (41) 98864-5427</span>
                </li>
             </ul>
          </div>
        </div>
        
        <div className="max-w-[1600px] mx-auto mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="text-[9px] font-bold text-white/20 uppercase tracking-widest">© 2026 APEXFY INTELLIGENCE HUB. TODOS OS DIREITOS RESERVADOS.</div>
           <div className="flex gap-8 text-[9px] font-bold text-white/20 uppercase tracking-widest">
              <span className="hover:text-white cursor-pointer transition-colors">Privacidade</span>
              <span className="hover:text-white cursor-pointer transition-colors">Termos de Uso</span>
           </div>
        </div>
      </footer>
    </div>
  );
}
