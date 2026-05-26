import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  Target, 
  Search, 
  GitMerge, 
  CheckSquare, 
  Users, 
  Activity, 
  Briefcase, 
  ShieldCheck, 
  Calendar, 
  Check, 
  ArrowRight, 
  HelpCircle, 
  TrendingUp, 
  HelpCircle as Brain, 
  FileText, 
  AlertTriangle, 
  Zap, 
  Layers, 
  Kanban, 
  BarChart3, 
  ArrowUpRight, 
  Sparkles,
  RefreshCw,
  Plus,
  Trash2,
  Lock,
  MessageSquare
} from 'lucide-react';

// Interfaces for Priority Simulator
interface BacklogItem {
  id: string;
  title: string;
  impact: 'Alto' | 'Médio' | 'Baixo';
  effort: 'Alto' | 'Médio' | 'Baixo';
  category: 'Comercial' | 'Operações' | 'Financeiro' | 'Pessoas';
  step: string;
}

export default function MetodologiaSoma() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'estrutura' | 'fases' | 'priorizacao' | 'ferramentas'>('estrutura');
  
  // Custom states for interactive walkthrough
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const [selectedPhase, setSelectedPhase] = useState<number>(0);
  
  // Custom interactive mock states
  // STEP 1 - Atributos Estratégicos Customize
  const [mission, setMission] = useState('Dominar a entrega de valor ágil para agências no ecossistema global, eliminando retrabalhos através de tecnologia soberana.');
  const [vision, setVision] = useState('Se posicionar como o motor tecnológico e estratégico líder para agências na América Latina e Europa (Hut Portugal) em até 3 anos.');
  
  // STEP 2 - Interactive SWOT Selection
  const [activeSwotCategory, setActiveSwotCategory] = useState<'forca' | 'fraqueza' | 'oportunidade' | 'ameaca'>('forca');
  
  // STEP 3 - Interactive KPI & Perspective Selector
  const [activePerspective, setActivePerspective] = useState<'financeira' | 'clientes' | 'processos' | 'aprendizado'>('processos');

  // STEP 4 - RACI Planner custom rows
  const [raciData, setRaciData] = useState([
    { item: 'Pré-qualificação WhatsApp', R: 'Vendedor', A: 'Diretor Comercial', C: 'Copywriter', I: 'Sócio-Fundador' },
    { item: 'Setup do Pipeline SOMA', R: 'Engenheiro de Processos', A: 'Diretor de TI', C: 'Diretor Comercial', I: 'Toda a Equipe' },
    { item: 'Aprovação de Layouts & Criativos', R: 'Designer Líder', A: 'Diretor de Arte', C: 'Gestor de Tráfego', I: 'Cliente' },
    { item: 'Cálculo de Splits & Margens', R: 'Gestor de Tráfego/Finanças', A: 'Sócio-Fundador', C: 'Contabilidade', I: 'Parceiros' },
  ]);

  // STEP 5 - Backlog Simulation Items
  const [backlogList, setBacklogList] = useState<BacklogItem[]>([
    { id: '1', title: 'Integração de leads de anúncios para triagem IA imediata', impact: 'Alto', effort: 'Médio', category: 'Comercial', step: 'Passo 2 & 3' },
    { id: '2', title: 'Setup de comissões autônomas (Splits) no SOMA', impact: 'Alto', effort: 'Baixo', category: 'Financeiro', step: 'Passo 3' },
    { id: '3', title: 'Manualização de Processos de Copy e Design (MAPA™)', impact: 'Alto', effort: 'Médio', category: 'Operações', step: 'Passo 1 & 4' },
    { id: '4', title: 'Implementar checklist diário de conformidade operativa', impact: 'Médio', effort: 'Baixo', category: 'Operações', step: 'Passo 4 & 5' },
    { id: '5', title: 'Desenho de novos Atributos Estratégicos com a Diretoria', impact: 'Alto', effort: 'Baixo', category: 'Pessoas', step: 'Passo 1' },
    { id: '6', title: 'Migração integral e organização lúdica do Drive', impact: 'Médio', effort: 'Alto', category: 'Operações', step: 'Passo 2' },
    { id: '7', title: 'Treinamento de Equipe em Neuropsicologia Corporativa', impact: 'Médio', effort: 'Baixo', category: 'Pessoas', step: 'Passo 4' },
    { id: '8', title: 'Sprint de Revisão Operativa e Retrospectivas de ROI', impact: 'Alto', effort: 'Baixo', category: 'Operações', step: 'Passo 5' },
  ]);

  // Priority Simulator Inputs
  const [newTitle, setNewTitle] = useState('');
  const [newImpact, setNewImpact] = useState<'Alto' | 'Médio' | 'Baixo'>('Alto');
  const [newEffort, setNewEffort] = useState<'Alto' | 'Médio' | 'Baixo'>('Baixo');
  const [newCategory, setNewCategory] = useState<'Comercial' | 'Operações' | 'Financeiro' | 'Pessoas'>('Operações');

  const addBacklogItem = () => {
    if (!newTitle.trim()) return;
    const newItem: BacklogItem = {
      id: Date.now().toString(),
      title: newTitle,
      impact: newImpact,
      effort: newEffort,
      category: newCategory,
      step: 'Customizado'
    };
    setBacklogList([...backlogList, newItem]);
    setNewTitle('');
  };

  const removeBacklogItem = (id: string) => {
    setBacklogList(backlogList.filter(item => item.id !== id));
  };

  // SWOT Dataset
  const swotDetails = {
    forca: {
      title: "Forças Internas (Strengths)",
      color: "border-emerald-500/30 text-emerald-400 bg-emerald-500/5",
      items: [
        "Metodologia consultiva de alta performance e governança",
        "Experiência com as melhores técnicas de aceleração e escala",
        "Tecnologia proprietária robusta com o ecossistema SOMA"
      ]
    },
    fraqueza: {
      title: "Fraquezas Atuais (Weaknesses)",
      color: "border-amber-500/30 text-amber-European bg-amber-500/5",
      items: [
        "Atendimento comercial manual suscetível a esfriamento de leads",
        "Processos operativos guardados de maneira intangível na cabeça das pessoas",
        "Conexões manuais exaustivas para conciliar splits e saúde financeira"
      ]
    },
    oportunidade: {
      title: "Oportunidades de Mercado (Opportunities)",
      color: "border-sky-500/30 text-sky-400 bg-sky-500/5",
      items: [
        "Fração de mercado desatendida por falta de clareza real de OKRs e dados",
        "Automação inteligente e integração sistêmica eliminando trabalho manual redundante",
        "Expansão estruturada da marca em novas verticais no mercado europeu"
      ]
    },
    ameaca: {
      title: "Ameaças Externas (Threats)",
      color: "border-red-500/30 text-red-400 bg-red-500/5",
      items: [
        "Estagnação operacional por microgerenciamento corrosivo dos diretores",
        "Aumento nos custos de escala sem processos auditáveis de controle de caixa",
        "Perda de talentos por desalinhamento estratégico de escopos de cargos"
      ]
    }
  };

  // Consulting Phases Dataset synthesized with newly requested steps
  const fasesConsultoria = [
    {
      id: 0,
      phase: "Fase 01: Raio-X Diagnóstico",
      tag: "ESTÁGIO INICIAL - DO DIAGNÓSTICO",
      desc: "Entendimento profundo e sistêmico sobre como a sua agência funciona hoje, mapeando de forma implacável os ralos invisíveis de faturamento.",
      icon: Search,
      color: "border-sky-500/30 bg-sky-500/5 hover:border-sky-500/50",
      accent: "text-sky-400",
      stepsIncluded: ["Passo 2. Diagnóstico & Identificação de Oportunidades"],
      methodologies: ["Doutrina de Operações", "Matriz SWOT", "Análise PESTEL"],
      highlights: [
        { label: "Análise Estratégica", value: "Delineamento meticuloso da estrutura da empresa e ambições de expansão geográfica." },
        { label: "Mapeamento 'As-Is'", value: "Investigação cirúrgica de lacunas de repetição manual de dados no Drive e planilhas reduntantes." },
        { label: "Hipóteses Iniciais", value: "Classificação rigorosa das ameaças macroambientais externas com metodologia de mercado." }
      ]
    },
    {
      id: 1,
      phase: "Fase 02: Implementação de Gestão",
      tag: "ESTÁGIO ESTRUTURAL - FUNDAÇÃO DO NEGÓCIO",
      desc: "Aceleração estratégica unificando nossos métodos de ponta com a formulação tática sólida. Unificamos a equipe sob Atributos Estratégicos uníssonos.",
      icon: Layers,
      color: "border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/50",
      accent: "text-brand-accent",
      stepsIncluded: ["Passo 1. Atributos Estratégicos", "Passo 2. Parâmetros & Formulação", "Passo 3. Descrição & Metas SMART", "Passo 4. Alinhamento & Matriz RACI"],
      methodologies: ["Método MAPA™", "Cultura Método TUI™", "Estruturação de OKRs Semanais", "Neuropsicologia Corporativa"],
      highlights: [
        { label: "Atributos Estratégicos (Passo 1)", value: "Estabelecemos a Missão (propósito), Visão (horizonte de 3 a 5 anos de dominância) e Valores ético-comportamentais da marca." },
        { label: "Política de Orientação (Passo 2)", value: "Decisões táticas com foco na expansão e lançamento estruturado das novas verticais de faturamento." },
        { label: "Objetivos e Mapas (Passo 3)", value: "Detalhamento em Metas SMART unindo perspectivas Financeiras, do Cliente, de Processo e Aprendizados com Gestão de Riscos clara." },
        { label: "Cascateamento & RACI (Passo 4)", value: "Alinhamento organizacional, metas departamentais claras e matriz RACI para as novas verticais gerando clareza de quem faz o quê." }
      ]
    },
    {
      id: 2,
      phase: "Fase 03: Escala",
      tag: "ESTÁGIO TÁTICO - OPERACIONALIZAÇÃO VERDADEIRA",
      desc: "Eliminamos o microgerenciamento instalando regimes táticos ágeis para governar o faturamento e as rotinas sem estresse operacional.",
      icon: Activity,
      color: "border-cyan-500/30 bg-cyan-500/5 hover:border-cyan-500/50",
      accent: "text-cyan-400",
      stepsIncluded: ["Passo 5. Execução em Ciclos Ágeis"],
      methodologies: ["Scrum Adaptado Corporativo", "Backlog com foco em ROI", "Reuniões Diárias (Daily Scrums)"],
      highlights: [
        { label: "Sprints de Metas (Passo 5)", value: "Divisão das metas trimestrais em ciclos rápidos de 15 a 30 dias com entregas de valor claro." },
        { label: "Rotina de Acompanhamento", value: "Daily Scrums, revisões e retrospectivas constantes com fomento a cultura de feedback contínuo." },
        { label: "Integração e Automação", value: "Anulação de trabalho repetitivo braçal, implementando com inteligência a unificação por data-driven." }
      ]
    },
    {
      id: 3,
      phase: "Fase 04: Expansão (Autonomia Sistêmica)",
      tag: "ESTÁGIO DE MATURAÇÃO - PILOTO AUTOMÁTICO",
      desc: "Autonomia do ecossistema de gestão onde a operação central foca em dominar novos mercados independente da atuação dos sócios.",
      icon: ShieldCheck,
      color: "border-amber-500/30 bg-amber-500/5 hover:border-amber-500/50",
      accent: "text-amber-400",
      stepsIncluded: ["Monitoramento Global & Expansão de Novas Verticais"],
      methodologies: ["Ecossistema QUBITS™", "Governança Corporativa", "Preparo para M&A ou Expansão de Franquias"],
      highlights: [
        { label: "Visibilidade Sistêmica", value: "Zero microgerenciamento e liderança livre para ditar estratégias macro de dominância de novos territórios." },
        { label: "Multiplicação de Resultados", value: "Estruturação madura e previsível de caixa e governança prontos para investimento de terceiros ou novas unidades de negócios." },
        { label: "Soco na Ineficiência", value: "Sua agência roda autônoma com auditorias simples integradas, blindando o crescimento contínuo." }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans overflow-x-hidden pt-28 pb-16">
      {/* Background radial overlays for a luxury styling ambiance */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-brand-support/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        
        {/* UPPER DISPLAY HEADER */}
        <div className="mb-16 text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/30 text-brand-accent px-4 py-1.5 rounded-full backdrop-blur-md">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase">METODOLOGIA DE GESTÃO EXCLUSIVA SOMA</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-light uppercase tracking-tighter leading-tight">
            DO PLANEJAMENTO À <br />
            <span className="font-bold text-brand-accent">AUTONOMIA SISTÊMICA</span>
          </h1>
          
          <p className="text-white/60 text-lg font-light leading-relaxed font-sans max-w-3xl mx-auto">
            Descubra as engrenagens por trás do nosso modelo de consultoria. Unimos os <strong>5 Passos Críticos do Alinhamento Estratégico</strong> com as <strong>4 Fases de Escala Operativa</strong>, criando uma trilha científica para liderar o mercado.
          </p>
        </div>

        {/* NAVIGATION SYSTEM */}
        <div className="flex flex-wrap justify-center border-b border-white/10 gap-2 pb-px mb-12">
          <button
            onClick={() => setActiveTab('estrutura')}
            className={`px-6 py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-all relative flex items-center gap-2 ${
              activeTab === 'estrutura' ? 'border-brand-accent text-white' : 'border-transparent text-white/55 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            Os 5 Passos Estratégicos
          </button>
          
          <button
            onClick={() => setActiveTab('fases')}
            className={`px-6 py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-all relative flex items-center gap-2 ${
              activeTab === 'fases' ? 'border-brand-accent text-white' : 'border-transparent text-white/55 hover:text-white'
            }`}
          >
            <GitMerge className="w-4 h-4" />
            As 4 Fases de Gestão (Síntese)
          </button>

          <button
            onClick={() => setActiveTab('priorizacao')}
            className={`px-6 py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-all relative flex items-center gap-2 ${
              activeTab === 'priorizacao' ? 'border-brand-accent text-white' : 'border-transparent text-white/55 hover:text-white'
            }`}
          >
            <Kanban className="w-4 h-4" />
            Simulador de Prioridades
          </button>

          <button
            onClick={() => setActiveTab('ferramentas')}
            className={`px-6 py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-all relative flex items-center gap-2 ${
              activeTab === 'ferramentas' ? 'border-brand-accent text-white' : 'border-transparent text-white/55 hover:text-white'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            RACI & SWOT Interativos
          </button>
        </div>

        {/* TAB CONTENTS CONTAINER */}
        <div className="space-y-12">
          
          {/* TAB 1: OS 5 PASSOS ESTRUTURADOS */}
          {activeTab === 'estrutura' && (
            <div className="grid lg:grid-cols-12 gap-12 items-start text-left">
              
              {/* Vertical list of steps */}
              <div className="lg:col-span-4 space-y-3">
                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/40 block px-2 mb-2">Ciclo de Formulação Estratégica</span>
                
                <div className="flex flex-col gap-3">
                  {[
                    { number: 1, title: "Atributos Estratégicos", subtitle: "Missão, Visão e Valores", tag: "FUNDAMENTO" },
                    { number: 2, title: "Formulação da Estratégia", subtitle: "SWOT, Diagnóstico e Temas", tag: "MODELAGEM" },
                    { number: 3, title: "Descrição da Estratégia", subtitle: "KPIs, Orçamento e Risco", tag: "TATICISMO" },
                    { number: 4, title: "Alinhamento Organizacional", subtitle: "Metas, Cascata e Neuropsicologia", tag: "CULTURA" },
                    { number: 5, title: "Execução Pragmática", subtitle: "Sprints, Scrum e Backlog", tag: "PILOTAGEM" },
                  ].map((step) => {
                    const isSelected = selectedStep === step.number;
                    return (
                      <button
                        key={step.number}
                        onClick={() => setSelectedStep(step.number)}
                        className={`p-5 rounded-2xl border text-left flex gap-4 transition-all relative ${
                          isSelected 
                            ? 'bg-brand-accent/5 border-brand-accent shadow-[0_0_25px_rgba(16,185,129,0.08)]' 
                            : 'bg-transparent border-white/5 hover:border-white/10'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${
                          isSelected ? 'bg-brand-accent text-black font-black' : 'bg-white/5 text-white/40'
                        }`}>
                          {step.number}
                        </div>
                        <div>
                          <span className="text-[9px] font-bold uppercase tracking-widest text-brand-support block">
                            {step.tag}
                          </span>
                          <h3 className="text-sm font-bold uppercase tracking-tight text-white mt-1">
                            Passo {step.number}: {step.title}
                          </h3>
                          <p className="text-white/45 text-xs font-light tracking-wide truncate max-w-xs mt-0.5">
                            {step.subtitle}
                          </p>
                        </div>
                        {isSelected && (
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-accent">
                            <ArrowRight className="w-4 h-4 animate-bounce-right" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Info block regarding the interactive view */}
                <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2 mt-6">
                  <div className="flex items-center gap-2 text-brand-accent text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-brand-accent" />
                    <span>Metodologia SOMA Ativa</span>
                  </div>
                  <p className="text-[11px] text-white/50 leading-relaxed font-light">
                    Esta trilha é a espinha dorsal de governança implementada para a Agência Hut. Clique em cada passo acima para explorar o escopo detalhado e personalizar parâmetros reais da estratégia.
                  </p>
                </div>
              </div>

              {/* Step detail views */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* PASSO 1 VIEW */}
                {selectedStep === 1 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-12 space-y-6 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="border-b border-white/10 pb-6 flex items-start justify-between flex-wrap gap-4">
                      <div>
                        <span className="bg-brand-support/20 text-brand-support border border-brand-support/30 text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                          PASSO 1 - FUNDAMENTAÇÃO OPERACIONAL
                        </span>
                        <h2 className="text-3xl font-display font-light uppercase tracking-tight mt-3 text-white">
                          DEFINIÇÃO DOS <span className="font-bold text-brand-accent">ATRIBUTOS ESTRATÉGICOS</span>
                        </h2>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                        <Award className="w-6 h-6" />
                      </div>
                    </div>

                    <p className="text-white/70 text-sm md:text-base leading-relaxed font-sans font-light">
                      Nesta fase, serão estabelecidos os pilares fundamentais que guiarão todas as decisões e ações da Agência Hut. A definição clara de Missão, Visão e Valores é crucial para unificar a equipe, inspirar colaboradores e investidores, e fornecer um propósito maior para a organização.
                    </p>

                    {/* Interactive attribute customizing panels */}
                    <div className="space-y-4">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/40 block">Configure os Pilares Reais para a Agência Hut:</span>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-5 bg-white/5 border border-white/5 hover:border-white/10 rounded-2xl transition-all space-y-2">
                          <div className="flex items-center gap-2 text-brand-accent font-bold text-xs uppercase tracking-wider">
                            <Target className="w-4 h-4" />
                            <span>Missão (Propósito na Ação)</span>
                          </div>
                          <textarea
                            value={mission}
                            onChange={(e) => setMission(e.target.value)}
                            className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-brand-accent/60 focus:outline-none rounded-xl p-3 text-white/80 placeholder-white/35 text-xs font-light leading-relaxed resize-none h-24"
                            placeholder="Escreva o propósito da agência Hut..."
                          />
                          <p className="text-[10px] text-white/30 italic">O propósito fundamental: o que ela faz, como faz e para quem serve.</p>
                        </div>

                        <div className="p-5 bg-white/5 border border-white/5 hover:border-white/10 rounded-2xl transition-all space-y-2">
                          <div className="flex items-center gap-2 text-brand-support font-bold text-xs uppercase tracking-wider">
                            <Award className="w-4 h-4" />
                            <span>Visão (Próximos 3 a 5 Anos)</span>
                          </div>
                          <textarea
                            value={vision}
                            onChange={(e) => setVision(e.target.value)}
                            className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-brand-accent/60 focus:outline-none rounded-xl p-3 text-white/80 placeholder-white/35 text-xs font-light leading-relaxed resize-none h-24"
                            placeholder="A visão de expansão de dominância..."
                          />
                          <p className="text-[10px] text-white/30 italic">O futuro desejado para a Agência Hut. Deve ser ambiciosa e inspiradora.</p>
                        </div>
                      </div>

                      {/* Displaying Values with nice indicators */}
                      <div className="p-5 bg-white/5 border border-white/5 rounded-2xl">
                        <div className="text-white text-xs font-bold uppercase tracking-wider mb-3">Valores Básicos Adotados:</div>
                        
                        <div className="grid sm:grid-cols-3 gap-3">
                          <div className="p-3 bg-slate-950/60 border border-white/5 rounded-xl">
                            <span className="text-brand-accent text-xs font-bold block mb-1">01. Rigor Científico</span>
                            <span className="text-[10px] text-white/50 leading-relaxed block font-light">Não trabalhamos no achismo. Cada otimização e layout se baseia em métricas, dados e processo auditado.</span>
                          </div>

                          <div className="p-3 bg-slate-950/60 border border-white/5 rounded-xl">
                            <span className="text-brand-support text-xs font-bold block mb-1">02. Mentalidade de Escala</span>
                            <span className="text-[10px] text-white/50 leading-relaxed block font-light">Automatizar o máximo do trabalho braçal para libertar mentes humanas focado em crescimento criativo.</span>
                          </div>

                          <div className="p-3 bg-slate-950/60 border border-white/5 rounded-xl">
                            <span className="text-amber-400 text-xs font-bold block mb-1">03. Transparência Real</span>
                            <span className="text-[10px] text-white/50 leading-relaxed block font-light">Visibilidade total de KPIs operacionais e fluxos com a metodologia RACI de forma viva e digital.</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* PASSO 2 VIEW */}
                {selectedStep === 2 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-12 space-y-6 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="border-b border-white/10 pb-6 flex items-start justify-between flex-wrap gap-4">
                      <div>
                        <span className="bg-brand-support/20 text-brand-support border border-brand-support/30 text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                          PASSO 2 - FORMULAÇÃO TÁTICA DA CONSULTORIA
                        </span>
                        <h2 className="text-3xl font-display font-light uppercase tracking-tight mt-3 text-white">
                          FORMULAÇÃO DE <span className="font-bold text-brand-accent">DIAGNÓSTICO E PRIORIZAÇÃO</span>
                        </h2>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                        <Search className="w-6 h-6" />
                      </div>
                    </div>

                    <p className="text-white/70 text-sm md:text-base leading-relaxed font-sans font-light">
                      Neste passo, a estratégia será formulada com base em análises internas e externas de forma contínua, gerando hipóteses sobre os principais gargalos processuais e dores da empresa. Serão utilizados parâmetros analíticos para triagem rigorosa de opções, revisando as condições internas (SWOT) e influências ambientais (PESTEL).
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 pt-4">
                      {/* Interactive SWOT Matrix Picker */}
                      <div className="space-y-4">
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40 block">Visualizar Quadrantes da Matriz SWOT da Hut:</span>
                        
                        <div className="grid grid-cols-2 gap-2">
                          {Object.keys(swotDetails).map((key) => {
                            const active = activeSwotCategory === key;
                            return (
                              <button
                                key={key}
                                onClick={() => setActiveSwotCategory(key as any)}
                                className={`p-4 rounded-xl border text-center font-bold text-xs uppercase transition-all tracking-wider ${
                                  active 
                                    ? 'bg-brand-accent text-slate-950 border-brand-accent font-black shadow-md shadow-brand-accent/10' 
                                    : 'bg-white/5 border-white/5 text-white/70 hover:border-white/15'
                                }`}
                              >
                                {key === 'forca' && 'Forças'}
                                {key === 'fraqueza' && 'Fraquezas'}
                                {key === 'oportunidade' && 'Oportunidades'}
                                {key === 'ameaca' && 'Ameaças'}
                              </button>
                            );
                          })}
                        </div>

                        {/* Selected SWOT content info box */}
                        <div className={`p-5 rounded-2xl border transition-all duration-300 ${swotDetails[activeSwotCategory].color}`}>
                          <div className="font-bold text-xs uppercase tracking-wider mb-2">{swotDetails[activeSwotCategory].title}</div>
                          <ul className="space-y-2">
                            {swotDetails[activeSwotCategory].items.map((it, idx) => (
                              <li key={idx} className="text-xs leading-relaxed font-light flex items-start gap-2 text-white/80">
                                <span className="text-brand-accent mt-1">•</span>
                                <span>{it}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Diagnostic & Methodology highlights */}
                      <div className="space-y-4">
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40 block">Metodologia Científica Aplicada:</span>
                        
                        <div className="space-y-3">
                          <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-1">
                            <h4 className="text-xs font-bold text-brand-support uppercase tracking-wider">01. Macroambiente PESTEL</h4>
                            <p className="text-[11px] text-white/60 leading-relaxed font-light">
                              Análise sistemática de fatores Políticos, Econômicos, Sociais, Tecnológicos, Ecológicos e Legais necessários para a expansão em Portugal e no mercado corporativo europeu.
                            </p>
                          </div>

                          <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-1">
                            <h4 className="text-xs font-bold text-brand-support uppercase tracking-wider">02. Política de Orientação Coerente</h4>
                            <p className="text-[11px] text-white/60 leading-relaxed font-light">
                              Abandono de ações soltas e amadoras de tráfego. Desenho de rotas táticas alinhadas ao core business para as novas verticais nos primeiros 120 dias de operação.
                            </p>
                          </div>

                          <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-1">
                            <h4 className="text-xs font-bold text-brand-support uppercase tracking-wider">03. Temas Estratégicos Dedicados</h4>
                            <p className="text-[11px] text-white/60 leading-relaxed font-light">
                              Agrupamento lógico em eixos globais para direcionar investimento: Excelência Operativa de Copy & Design, Crescimento Comercial Integrado e Autonomia Organizacional.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* PASSO 3 VIEW */}
                {selectedStep === 3 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-12 space-y-6 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="border-b border-white/10 pb-6 flex items-start justify-between flex-wrap gap-4">
                      <div>
                        <span className="bg-brand-support/20 text-brand-support border border-brand-support/30 text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                          PASSO 3 - METRICAS & CAUSA E EFEITO
                        </span>
                        <h2 className="text-3xl font-display font-light uppercase tracking-tight mt-3 text-white">
                          DESCRIÇÃO DO PLANO E <span className="font-bold text-brand-accent">METAS S.M.A.R.T.</span>
                        </h2>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                        <GitMerge className="w-6 h-6" />
                      </div>
                    </div>

                    <p className="text-white/70 text-sm md:text-base leading-relaxed font-sans font-light">
                      Fazer a estratégia sair do papel exige transformá-la em objetivos quantificáveis em cada nível da organização. Unimos Mapas Estratégicos de causa-efeito entre as perspectivas, KPIs auditáveis de progresso contínuo, alocação de orçamento focado em ROI e gestão de riscos em expansão.
                    </p>

                    <div className="space-y-4">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/40 block">Visualizar Perspectiva do Mapa Estratégico (Causa-Efeito):</span>
                      
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { key: 'financeira', label: 'Financeira' },
                          { key: 'clientes', label: 'Clientes' },
                          { key: 'processos', label: 'Processos Internos' },
                          { key: 'aprendizado', label: 'Aprendizado' },
                        ].map((per) => {
                          const isSelected = activePerspective === per.key;
                          return (
                            <button
                              key={per.key}
                              onClick={() => setActivePerspective(per.key as any)}
                              className={`p-3 rounded-xl border text-center font-bold text-[10px] uppercase tracking-wider transition-all ${
                                isSelected 
                                  ? 'bg-brand-accent text-slate-950 border-brand-accent font-black' 
                                  : 'bg-white/5 border-white/5 text-white/70 hover:border-white/10'
                              }`}
                            >
                              {per.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* Display active perspective explanation with mock KPIs */}
                      <div className="p-6 bg-white/5 border border-white/5 rounded-2xl space-y-4 text-left">
                        {activePerspective === 'financeira' && (
                          <div className="space-y-2">
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Perspectiva Financeira SOMA</h4>
                            <p className="text-xs text-white/60 leading-relaxed font-light">O objetivo é garantir a perenidade financeira, otimizando custos operacionais brutos e construindo margem líquida robusta para novas verticais de faturamento independentes na Europa.</p>
                            <div className="flex flex-wrap gap-4 pt-2">
                              <span className="bg-slate-950 font-mono text-[10px] border border-white/5 px-3 py-1.5 rounded-lg text-brand-accent">KPI: Margem Líquida Geral &gt; 35%</span>
                              <span className="bg-slate-950 font-mono text-[10px] border border-white/5 px-3 py-1.5 rounded-lg text-brand-accent">KPI: ROI nas Iniciativas de 120 dias &gt; 3.0x</span>
                            </div>
                          </div>
                        )}

                        {activePerspective === 'clientes' && (
                          <div className="space-y-2">
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Perspectiva de Clientes SOMA</h4>
                            <p className="text-xs text-white/60 leading-relaxed font-light">Melhorar a experiência final de entrega e reter as contas chaves no ecossistema da Agência Hut, otimizando as rotinas e a constância na qualidade de criativos entregues.</p>
                            <div className="flex flex-wrap gap-4 pt-2">
                              <span className="bg-slate-950 font-mono text-[10px] border border-white/5 px-3 py-1.5 rounded-lg text-brand-accent">KPI: NPS de Atendimento &gt; 85</span>
                              <span className="bg-slate-950 font-mono text-[10px] border border-white/5 px-3 py-1.5 rounded-lg text-brand-accent">KPI: LTV (Lifetime Value) + 20% ao ano</span>
                            </div>
                          </div>
                        )}

                        {activePerspective === 'processos' && (
                          <div className="space-y-2">
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Perspectiva de Processos Internos SOMA (Soma System)</h4>
                            <p className="text-xs text-white/60 leading-relaxed font-light">Simplificar e automatizar toda a rotina braçal da equipe eliminando microgerenciamento e falhas manuais. Integração instantânea de leads, faturamento automático e controle digital de tasks.</p>
                            <div className="flex flex-wrap gap-4 pt-2">
                              <span className="bg-slate-950 font-mono text-[10px] border border-white/5 px-3 py-1.5 rounded-lg text-brand-accent">KPI: Horas Manuais Redundantes = 0h/semana</span>
                              <span className="bg-slate-950 font-mono text-[10px] border border-white/5 px-3 py-1.5 rounded-lg text-brand-accent">KPI: Preenchimento Manual de CRMs = 0 minutos</span>
                              <span className="bg-slate-950 font-mono text-[10px] border border-white/5 px-3 py-1.5 rounded-lg text-brand-accent">KPI: SLA de Resposta Comercial &lt; 5 min</span>
                            </div>
                          </div>
                        )}

                        {activePerspective === 'aprendizado' && (
                          <div className="space-y-2">
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Perspectiva de Aprendizado & Crescimento</h4>
                            <p className="text-xs text-white/60 leading-relaxed font-light">Desenvolvimento de lideranças na Hut, capacitando toda a equipe com as diretrizes do SOMA e a nova cultura analítica baseada em dados e ferramentas proprietárias de ponta.</p>
                            <div className="flex flex-wrap gap-4 pt-2">
                              <span className="bg-slate-950 font-mono text-[10px] border border-white/5 px-3 py-1.5 rounded-lg text-brand-accent">KPI: Nível de Domínio do SOMA &gt; 95%</span>
                              <span className="bg-slate-950 font-mono text-[10px] border border-white/5 px-3 py-1.5 rounded-lg text-brand-accent">KPI: Conclusão de Treinamentos MAPA™ = 100%</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* PASSO 4 VIEW */}
                {selectedStep === 4 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-12 space-y-6 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="border-b border-white/10 pb-6 flex items-start justify-between flex-wrap gap-4">
                      <div>
                        <span className="bg-brand-support/20 text-brand-support border border-brand-support/30 text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                          PASSO 4 - ALINHAMENTO INTERNO & RACI
                        </span>
                        <h2 className="text-3xl font-display font-light uppercase tracking-tight mt-3 text-white">
                          CASCATEAMENTO & <span className="font-bold text-brand-accent">TREINAMENTO CORPORATIVO</span>
                        </h2>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                        <Users className="w-6 h-6" />
                      </div>
                    </div>

                    <p className="text-white/70 text-sm md:text-base leading-relaxed font-sans font-light">
                      O real alinhamento exige que cada colaborador compreenda fielmente o seu papel na execução. Fazemos isso através de um cascadeamento que traduz os Atributos Globais em metas diárias, aplicando a Matriz RACI para garantir que nenhuma atividade importante fique sem dono responsável.
                    </p>

                    <div className="space-y-4">
                      <div className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-2">
                        <div className="flex items-center gap-2 text-brand-accent text-xs font-bold uppercase tracking-wider">
                          <Brain className="w-4 h-4 text-brand-accent" />
                          <span>Foco em Neuropsicologia Corporativa</span>
                        </div>
                        <p className="text-xs text-white/60 leading-relaxed font-light">
                          Não ensinamos apenas a preencher cliques. Trabalhamos a mentalidade humana dos colaboradores na Agência Hut para superar a resistência ao novo sistema digital. Desenvolvemos uma cultura voltada para o rigor e escala, onde erros de digitação desaparecem e dão lugar a análise de dashboards integrados.
                        </p>
                      </div>

                      {/* Display preview RACI rules info */}
                      <div className="grid sm:grid-cols-4 gap-2 pt-2">
                        <div className="p-3 bg-slate-950 border border-white/5 rounded-xl text-center">
                          <span className="text-brand-accent font-mono font-bold text-lg block">R</span>
                          <span className="text-[10px] text-white/40 block mt-1 uppercase font-bold">Responsável</span>
                          <span className="text-[9px] text-white/50 block font-light leading-snug">Quem de fato executa a atividade</span>
                        </div>

                        <div className="p-3 bg-slate-950 border border-white/5 rounded-xl text-center">
                          <span className="text-brand-support font-mono font-bold text-lg block">A</span>
                          <span className="text-[10px] text-white/40 block mt-1 uppercase font-bold">Aprovador</span>
                          <span className="text-[9px] text-white/50 block font-light leading-snug">Quem responde juridicamente e aprova o resultado</span>
                        </div>

                        <div className="p-3 bg-slate-950 border border-white/5 rounded-xl text-center">
                          <span className="text-amber-400 font-mono font-bold text-lg block">C</span>
                          <span className="text-[10px] text-white/40 block mt-1 uppercase font-bold">Consultado</span>
                          <span className="text-[9px] text-white/50 block font-light leading-snug">Quem oferece fomento analítico pré-execução</span>
                        </div>

                        <div className="p-3 bg-slate-950 border border-white/5 rounded-xl text-center">
                          <span className="text-sky-400 font-mono font-bold text-lg block">I</span>
                          <span className="text-[10px] text-white/40 block mt-1 uppercase font-bold">Informado</span>
                          <span className="text-[9px] text-white/50 block font-light leading-snug">Quem deve ser notificado das atualizações</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* PASSO 5 VIEW */}
                {selectedStep === 5 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-12 space-y-6 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="border-b border-white/10 pb-6 flex items-start justify-between flex-wrap gap-4">
                      <div>
                        <span className="bg-brand-support/20 text-brand-support border border-brand-support/30 text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                          PASSO 5 - CICLO DE EXECUÇÃO MILITAR
                        </span>
                        <h2 className="text-3xl font-display font-light uppercase tracking-tight mt-3 text-white">
                          EXECUÇÃO COM <span className="font-bold text-brand-accent">RITMO ÁGIL E SPRINTS</span>
                        </h2>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                        <Activity className="w-6 h-6" />
                      </div>
                    </div>

                    <p className="text-white/70 text-sm md:text-base leading-relaxed font-sans font-light">
                      A fase de execução transforma intenções passadas em faturamento estável. Instalamos um rigoroso ciclo ágil composto por Sprints de 15 a 30 dias de foco puro em entregáveis palpáveis e testes rápidos de mercado para maximizar ROI e multiplicar recursos.
                    </p>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-3 text-left">
                        <div className="flex items-center gap-2 text-brand-accent text-xs font-bold uppercase tracking-wider">
                          <Kanban className="w-4 h-4 text-brand-accent" />
                          <span>Funcionamento das Sprints</span>
                        </div>
                        <ul className="space-y-2 text-xs text-white/60 leading-relaxed font-light">
                          <li>• <strong>Sprints Rápidas (15-30 dias):</strong> Divisão de macro-objetivos da Hut em tarefas fechadas prontas para entrega.</li>
                          <li>• <strong>Daily Scrums Semanais:</strong> Revisão rápida em fórum interno para debloquear gargalos e responder com agilidade militar.</li>
                          <li>• <strong>Retrospectivas de Lucro:</strong> Diagnóstico rigoroso do ciclo terminado: o que deu certo, o que erramos e como melhorar a meta.</li>
                        </ul>
                      </div>

                      <div className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-3 text-left">
                        <div className="flex items-center gap-2 text-brand-support text-xs font-bold uppercase tracking-wider">
                          <BarChart3 className="w-4 h-4 text-brand-support" />
                          <span>Backlog Estratégico</span>
                        </div>
                        <p className="text-xs text-white/60 leading-relaxed font-light">
                          Nenhum recurso é gasto em ideias não testadas. Tudo é listado no backlog, pontuado rigorosamente com base em impacto financeiro e esforço tático, e priorizado para que seu time foque nas maiores alavancas de multiplicação.
                        </p>
                        <button 
                          onClick={() => setActiveTab('priorizacao')}
                          className="w-full bg-slate-950 hover:bg-white/5 border border-brand-support/20 rounded-xl py-2 px-4 text-[10px] font-bold uppercase text-brand-support tracking-widest transition-all mt-2"
                        >
                          Ir Para Planejador de Backlog
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

              </div>
            </div>
          )}

          {/* TAB 2: AS 4 FASES DE GESTÃO - SYNTHESIS */}
          {activeTab === 'fases' && (
            <div className="space-y-12 text-left">
              <div className="max-w-3xl space-y-3">
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-accent block">NOSSOS ESTÁGIOS OPERATIVOS</span>
                <h2 className="text-3xl md:text-4xl font-display font-light uppercase tracking-tight text-white leading-none">
                  A EVOLUÇÃO <span className="font-bold text-brand-accent">DO DIAGNÓSTICO À AUTONOMIA</span>
                </h2>
                <p className="text-white/60 text-sm font-light leading-relaxed font-sans">
                  Sintetizamos os passos estratégicos cruciais da consultoria científica com a maturidade processual nas 4 fases de aceleração que você vivencia na prática corporativa:
                </p>
              </div>

              {/* Grid or Interactive Row of 4 Phases */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {fasesConsultoria.map((fase) => {
                  const Icon = fase.icon;
                  return (
                    <div
                      key={fase.id}
                      onClick={() => setSelectedPhase(fase.id)}
                      className={`p-6 rounded-[2rem] border transition-all text-left flex flex-col justify-between cursor-pointer group ${fase.color} ${
                        selectedPhase === fase.id ? 'ring-2 ring-brand-accent/50 scale-[1.02]' : ''
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <span className={`text-[9px] font-bold uppercase tracking-widest ${fase.accent}`}>
                            {fase.tag}
                          </span>
                          <span className="text-2xl font-black text-white/10 italic">0{fase.id + 1}</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${fase.accent}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="text-base font-bold text-white uppercase tracking-tight leading-tight">
                            {fase.phase.replace("Fase 0" + (fase.id + 1) + ": ", "")}
                          </h3>
                        </div>

                        <p className="text-white/55 text-xs font-light leading-relaxed">
                          {fase.desc}
                        </p>
                      </div>

                      <div className="mt-8 border-t border-white/5 pt-4">
                        <span className="text-[9px] font-bold tracking-wider text-white/30 uppercase block mb-2">PASSOS ENVOLVIDOS:</span>
                        <div className="flex flex-wrap gap-1">
                          {fase.stepsIncluded.map((stepStr, idx) => (
                            <span key={idx} className="bg-white/5 text-[9px] font-mono py-1 px-2 rounded text-white/70">
                              {stepStr}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Phase details card with check lists */}
              <div className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden mt-8">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-support/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left phase focus details */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="inline-block bg-brand-accent/10 text-brand-accent border border-brand-accent/20 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      {fasesConsultoria[selectedPhase].phase}
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-display font-light uppercase tracking-tight text-white leading-tight">
                      MÉTODOS & ENTREGÁVEIS DA <br />
                      <span className="font-bold text-brand-accent">FASE DE {fasesConsultoria[selectedPhase].phase.split(": ")[1]}</span>
                    </h3>

                    <p className="text-white/60 text-xs md:text-sm leading-relaxed font-light">
                      Nesta etapa de amadurecimento operacional da Agência Hut, instalamos uma base previsível focado nos seguintes conceitos cientificos:
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {fasesConsultoria[selectedPhase].methodologies.map((method, idx) => (
                        <span key={idx} className="bg-white/5 border border-white/10 text-brand-support text-[10px] font-mono py-1 px-2.5 rounded-lg">
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right hand checklist deliverables */}
                  <div className="lg:col-span-8 space-y-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40 block">Escopo Analítico & Entregas Operacionais:</span>
                    
                    <div className="grid sm:grid-cols-1 gap-4">
                      {fasesConsultoria[selectedPhase].highlights.map((hlt, idx) => (
                        <div key={idx} className="p-5 bg-white/5 border border-white/5 rounded-2xl flex items-start gap-4 hover:border-white/10 transition-all">
                          <div className="w-8 h-8 rounded-lg bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent shrink-0 mt-0.5">
                            <Check className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="text-sm font-bold uppercase tracking-wide text-white">
                              {hlt.label}
                            </h5>
                            <p className="text-white/60 text-xs md:text-sm leading-relaxed font-light mt-1">
                              {hlt.value}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SIMULADOR DE PRIORIDADES */}
          {activeTab === 'priorizacao' && (
            <div className="space-y-8 text-left">
              <div className="max-w-3xl space-y-3">
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-accent block">BACKLOG & PRIORIDADE</span>
                <h2 className="text-3xl md:text-4xl font-display font-light uppercase tracking-tight text-white leading-none">
                  MATRIZ DE <span className="font-bold text-brand-accent">ESFORÇO VS IMPACTO</span>
                </h2>
                <p className="text-white/60 text-sm font-light leading-relaxed font-sans">
                  A estratégia do <strong>Passo 2 e 5</strong> exige foco completo em iniciativas de maior retorno e menor complexidade (Sprints de 120 dias). Simule o andamento do seu backlog estratégico abaixo e monte o plano real de escala para a Agência Hut.
                </p>
              </div>

              {/* Grid container of simulator */}
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                
                {/* Backlog addition form & list list */}
                <div className="lg:col-span-5 bg-white/[0.02] border border-white/10 p-6 md:p-8 rounded-3xl space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold uppercase tracking-tight text-white">Adicionar Iniciativa Tática</h3>
                    <p className="text-[11px] text-white/40 leading-relaxed font-light">Insira novas ideias ou hipóteses que merecem ser mapeadas de ponta-a-ponta na consultoria.</p>
                  </div>

                  {/* Inputs */}
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block">Título da Iniciativa:</label>
                      <input
                        type="text"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="Ex: Mapear triagem inteligente comercial..."
                        className="w-full bg-slate-950 border border-white/10 hover:border-white/20 focus:border-brand-accent/60 focus:outline-none rounded-xl p-3 text-xs md:text-sm placeholder-white/35"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block">Impacto Comercial-Fin:</label>
                        <select
                          value={newImpact}
                          onChange={(e) => setNewImpact(e.target.value as any)}
                          className="w-full bg-slate-950 border border-white/10 focus:border-brand-accent focus:outline-none rounded-xl p-3 text-xs text-white"
                        >
                          <option value="Alto">🔥 Alto Impacto</option>
                          <option value="Médio">⚡ Médio</option>
                          <option value="Baixo">🛡️ Baixo</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block">Complexidade / Esforço:</label>
                        <select
                          value={newEffort}
                          onChange={(e) => setNewEffort(e.target.value as any)}
                          className="w-full bg-slate-950 border border-white/10 focus:border-brand-accent focus:outline-none rounded-xl p-3 text-xs text-white"
                        >
                          <option value="Baixo">🟢 Esforço Baixo (Rápido)</option>
                          <option value="Médio">🟡 Médio</option>
                          <option value="Alto">🔴 Esforço Alto</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block">Categoria Operativa:</label>
                      <div className="grid grid-cols-4 gap-2">
                        {['Comercial', 'Operações', 'Financeiro', 'Pessoas'].map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setNewCategory(cat as any)}
                            className={`p-2.5 rounded-lg text-[9px] font-bold uppercase tracking-wider border transition-all ${
                              newCategory === cat 
                                ? 'bg-brand-accent text-slate-950 border-brand-accent font-black' 
                                : 'bg-transparent border-white/10 text-white/60 hover:border-white/15'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={addBacklogItem}
                      className="w-full bg-brand-accent hover:bg-brand-accent/90 text-slate-950 rounded-xl py-3 px-4 font-bold uppercase text-[10px] tracking-widest font-sans transition-all flex items-center justify-center gap-2 mt-3"
                    >
                      <Plus className="w-4 h-4" />
                      Inserir no Backlog Estratégico
                    </button>
                  </div>

                  {/* Current backlog counts */}
                  <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-white/40 uppercase">Total Preregistrado:</span>
                    <span className="text-xs font-mono font-bold text-brand-accent bg-brand-accent/10 py-1 px-3 border border-brand-accent/20 rounded-full">
                      {backlogList.length} Iniciativas Ativas
                    </span>
                  </div>
                </div>

                {/* Backlog Display Matrix / Plotting Board */}
                <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 p-6 md:p-8 rounded-3xl space-y-6 flex flex-col justify-between min-h-[500px]">
                  <div>
                    <h3 className="text-lg font-bold uppercase tracking-tight text-white mb-1">Mapeamento Visual (Matriz 2x2)</h3>
                    <p className="text-[11px] text-white/40 leading-relaxed font-light mb-6">As tarefas são organizadas dinamicamente com base na facilidade de implementação e retorno financeiro.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 flex-1">
                    
                    {/* QUADRANTE 1: "Quick Wins" - Easy and High Return */}
                    <div className="p-4 bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/15 rounded-2xl flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">⚡ QUICK WINS (Vitórias Rápidas)</span>
                          <span className="text-[9px] text-emerald-400 font-mono font-semibold uppercase bg-emerald-400/10 px-2 py-0.5 rounded">FOCO Nº 1</span>
                        </div>
                        <p className="text-[10px] text-white/40 leading-snug font-light mb-3">Alto Impacto e Baixo Esforço. Implementar imediatamente nos ciclos iniciais da consultoria SOMA.</p>
                      </div>

                      <div className="space-y-2 mt-auto">
                        {backlogList.filter(it => it.impact === 'Alto' && it.effort === 'Baixo').map((item) => (
                          <div key={item.id} className="p-2.5 bg-slate-950/70 border border-emerald-400/20 rounded-xl flex items-center justify-between text-[11px] group">
                            <span className="text-white/80 font-medium truncate max-w-[200px]">{item.title}</span>
                            <button onClick={() => removeBacklogItem(item.id)} className="text-red-400/60 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* QUADRANTE 2: "Grandes Projetos" - Hard and High Return */}
                    <div className="p-4 bg-sky-500/5 hover:bg-sky-500/10 border border-sky-500/15 rounded-2xl flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">🏆 GRANDES PROJETOS</span>
                          <span className="text-[9px] text-sky-400 font-mono font-semibold uppercase bg-sky-400/10 px-2 py-0.5 rounded">PLANEJAR</span>
                        </div>
                        <p className="text-[10px] text-white/40 leading-snug font-light mb-3">Alto Impacto e Médio/Alto Esforço. Dividir em Sprints menores no cronograma de 120 dias.</p>
                      </div>

                      <div className="space-y-2 mt-auto">
                        {backlogList.filter(it => it.impact === 'Alto' && (it.effort === 'Médio' || it.effort === 'Alto')).map((item) => (
                          <div key={item.id} className="p-2.5 bg-slate-950/70 border border-sky-400/20 rounded-xl flex items-center justify-between text-[11px] group">
                            <span className="text-white/80 font-medium truncate max-w-[200px]">{item.title}</span>
                            <button onClick={() => removeBacklogItem(item.id)} className="text-red-400/60 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* QUADRANTE 3: "Tarefas Simples" - Easy and Low Return */}
                    <div className="p-4 bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/15 rounded-2xl flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold text-amber-European uppercase tracking-widest">🧹 TAREFAS SIMPLES</span>
                          <span className="text-[9px] text-amber-400 font-mono font-semibold uppercase bg-amber-400/10 px-2 py-0.5 rounded">PREENCHER</span>
                        </div>
                        <p className="text-[10px] text-white/40 leading-snug font-light mb-3">Baixo/Médio Impacto e Baixo Esforço. Fazer em momentos de ociosidade operacional.</p>
                      </div>

                      <div className="space-y-2 mt-auto">
                        {backlogList.filter(it => (it.impact === 'Baixo' || it.impact === 'Médio') && it.effort === 'Baixo').map((item) => (
                          <div key={item.id} className="p-2.5 bg-slate-950/70 border border-amber-400/20 rounded-xl flex items-center justify-between text-[11px] group">
                            <span className="text-white/80 font-medium truncate max-w-[200px]">{item.title}</span>
                            <button onClick={() => removeBacklogItem(item.id)} className="text-red-400/60 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* QUADRANTE 4: "Mata-Tempo / Perda de Foco" - Hard and Low Return */}
                    <div className="p-4 bg-red-500/5 hover:bg-red-500/10 border border-red-500/15 rounded-2xl flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold text-red-400 uppercase tracking-widest">🛑 DESCARTE / ADIAR</span>
                          <span className="text-[9px] text-red-400 font-mono font-semibold uppercase bg-red-400/10 px-2 py-0.5 rounded">EVITAR</span>
                        </div>
                        <p className="text-[10px] text-white/40 leading-snug font-light mb-3">Baixo Impacto e Alto Esforço. Drenos operacionais que devem ser abortados.</p>
                      </div>

                      <div className="space-y-2 mt-auto">
                        {backlogList.filter(it => (it.impact === 'Baixo' || it.impact === 'Médio') && (it.effort === 'Médio' || it.effort === 'Alto')).map((item) => (
                          <div key={item.id} className="p-2.5 bg-slate-950/70 border border-red-400/20 rounded-xl flex items-center justify-between text-[11px] group">
                            <span className="text-white/80 font-medium truncate max-w-[200px]">{item.title}</span>
                            <button onClick={() => removeBacklogItem(item.id)} className="text-red-400/60 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: RACI & SWOT INTERATIVOS */}
          {activeTab === 'ferramentas' && (
            <div className="space-y-12 text-left">
              
              {/* SWOT Matrix Analysis Header */}
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                
                {/* Left block for RACI builder */}
                <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 p-6 md:p-8 rounded-[2.5rem] space-y-6">
                  <div>
                    <span className="bg-brand-support/20 border border-brand-support/35 text-brand-support text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full inline-block">
                      PASSO 4 - METODOLOGIA EM PRÁTICA
                    </span>
                    <h3 className="text-2xl font-display font-bold uppercase tracking-tight text-white mt-3">
                      CONSTRUÇÃO RACI <span className="font-bold text-brand-accent">INTERATIVO</span>
                    </h3>
                    <p className="text-white/60 text-xs md:text-sm leading-relaxed font-light mt-2">
                      A Matriz RACI é essencial para blindar a liderança da Agência Hut de cobranças redundantes diárias. Atribua os papéis abaixo para consolidar a governança nas novas verticais:
                    </p>
                  </div>

                  {/* RACI interactive Table */}
                  <div className="overflow-x-auto border border-white/5 rounded-2xl bg-slate-950">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/5 text-white/50 uppercase text-[9px] tracking-widest">
                          <th className="p-4 font-bold">Atividade / Processo</th>
                          <th className="p-4 font-mono font-black text-brand-accent">R</th>
                          <th className="p-4 font-mono font-black text-brand-support">A</th>
                          <th className="p-4 font-mono font-black text-amber-400">C</th>
                          <th className="p-4 font-mono font-black text-sky-400">I</th>
                        </tr>
                      </thead>
                      <tbody>
                        {raciData.map((row, idx) => (
                          <tr key={idx} className="border-b border-white/5 last:border-b-0 hover:bg-white/[0.02] transition-colors">
                            <td className="p-4 font-medium text-white">{row.item}</td>
                            <td className="p-4">
                              <input 
                                type="text" 
                                value={row.R} 
                                onChange={(e) => {
                                  const newData = [...raciData];
                                  newData[idx].R = e.target.value;
                                  setRaciData(newData);
                                }}
                                className="bg-transparent text-brand-accent focus:outline-none border-b border-white/0 hover:border-white/10 focus:border-brand-accent w-24 font-light py-0.5"
                              />
                            </td>
                            <td className="p-4">
                              <input 
                                type="text" 
                                value={row.A} 
                                onChange={(e) => {
                                  const newData = [...raciData];
                                  newData[idx].A = e.target.value;
                                  setRaciData(newData);
                                }}
                                className="bg-transparent text-brand-support focus:outline-none border-b border-white/0 hover:border-white/10 focus:border-brand-support w-24 font-light py-0.5"
                              />
                            </td>
                            <td className="p-4">
                              <input 
                                type="text" 
                                value={row.C} 
                                onChange={(e) => {
                                  const newData = [...raciData];
                                  newData[idx].C = e.target.value;
                                  setRaciData(newData);
                                }}
                                className="bg-transparent text-amber-400 focus:outline-none border-b border-white/0 hover:border-white/10 focus:border-amber-400 w-24 font-light py-0.5"
                              />
                            </td>
                            <td className="p-4">
                              <input 
                                type="text" 
                                value={row.I} 
                                onChange={(e) => {
                                  const newData = [...raciData];
                                  newData[idx].I = e.target.value;
                                  setRaciData(newData);
                                }}
                                className="bg-transparent text-sky-400 focus:outline-none border-b border-white/0 hover:border-white/10 focus:border-sky-400 w-24 font-light py-0.5"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="text-[10px] text-white/30 italic">
                    💡 Edite qualquer papel de colaborador diretamente nos campos superiores para personalizar seu modelo de governança da Hut.
                  </p>
                </div>

                {/* Right hand block: Detailed SWOT analyzer review box */}
                <div className="lg:col-span-5 bg-white/[0.02] border border-white/10 p-6 md:p-8 rounded-[2.5rem] flex flex-col justify-between space-y-6">
                  <div>
                    <span className="bg-brand-accent/20 border border-brand-accent/35 text-brand-accent text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full inline-block">
                      PASSO 2 - PARÂMETROS GERAIS
                    </span>
                    <h3 className="text-2xl font-display font-bold uppercase tracking-tight text-white mt-3">
                      ANÁLISE SWOT <span className="font-bold text-brand-accent">SISTÊMICA</span>
                    </h3>
                    <p className="text-white/60 text-xs md:text-sm leading-relaxed font-light mt-2">
                      Nosso mapeamento SWOT demonstra de forma pragmática por que a Agência Hut precisa evoluir o modelo de faturamento e operação para evitar gargalos estruturais de retenção.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-5 bg-orange-500/5 border border-orange-500/10 rounded-2xl flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-xs font-bold text-orange-400 uppercase tracking-widest">Fragilidade Crônica Mapeada</h5>
                        <p className="text-[11px] text-white/65 leading-relaxed font-light mt-1">
                          A centralização excessiva de processos (copy, design e splits financeiros) na cabeça da liderança impede a contratação rápida de novos cargos seniores com custos saudáveis.
                        </p>
                      </div>
                    </div>

                    <div className="p-5 bg-brand-accent/5 border border-brand-accent/10 rounded-2xl flex items-start gap-3">
                      <Zap className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-xs font-bold text-brand-accent uppercase tracking-widest">Abordagem de Resolução SOMA</h5>
                        <p className="text-[11px] text-white/65 leading-relaxed font-light mt-1">
                          Através da implantação da cultura Scrum viva e do unificador de rotinas SOMA, convertemos o faturamento manual em painéis gerenciais digitais autônomos.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex gap-4 items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-support animate-ping" />
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Métrica de mitigação ativada</span>
                  </div>
                </div>

              </div>
              
            </div>
          )}

        </div>

        {/* CTA SECTION */}
        <div className="mt-20 bg-gradient-to-r from-teal-950 to-slate-950 border border-brand-accent/20 rounded-[3rem] p-8 md:p-16 text-center max-w-5xl mx-auto space-y-6 relative overflow-hidden shadow-[0_4px_50px_rgba(16,185,129,0.05)]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
          
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-accent block">PRONTO PARA APLICAR NA REALIDADE</span>
          
          <h2 className="text-4xl md:text-5xl font-display font-light uppercase tracking-tighter leading-none text-white">
            QUER O MOTOR INTELECTUAL <br />
            <span className="font-bold text-brand-accent">NA OPERAÇÃO DA SUA AGÊNCIA?</span>
          </h2>
          
          <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-light font-sans">
            Cada pilar apresentado nesta metodologia é aplicável ao andamento da Agência Hut de forma transparente, eliminando gargalos de comunicação no WhatsApp e silando planilhas desorganizadas no Drive.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/apresentacao-hut"
              className="bg-brand-accent hover:scale-105 text-slate-950 font-bold px-8 py-4 rounded-full text-[10px] tracking-widest uppercase transition-all shadow-xl shadow-brand-accent/10 block"
            >
              Ver Apresentação Comercial Hut
            </a>
            
            <a 
              href="#contato"
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold px-8 py-4 rounded-full text-[10px] tracking-widest uppercase transition-all block"
            >
              Falar com Chris Racanelli
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
