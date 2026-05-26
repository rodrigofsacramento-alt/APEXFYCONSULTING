import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  TrendingUp, 
  Bot, 
  Zap, 
  AlertCircle, 
  ArrowRight, 
  Clock, 
  Users, 
  Check, 
  X,
  Database,
  Layers,
  ChevronRight,
  Shield,
  Smartphone,
  Cpu,
  RefreshCw,
  Scale,
  Target,
  Briefcase,
  Coins,
  FileText,
  Calculator,
  HelpCircle,
  TrendingDown,
  Lock,
  ArrowBigRight,
  Eye
} from 'lucide-react';

export default function ApresentacaoHut() {
  // Pain selection state for the interactive checker
  const [selectedPain, setSelectedPain] = useState<number | null>(null);
  
  // Consulting Fases interaction state
  const [activeConsultingFase, setActiveConsultingFase] = useState<number>(0);
  
  // States for ROI Calculator
  const [teamSize, setTeamSize] = useState<number>(12);
  const [wastedHours, setWastedHours] = useState<number>(8); // wasted hours per week per employee
  const [averageSalary, setAverageSalary] = useState<number>(5000); // average salary in Reais

  // Pains dataset
  const pains = [
    {
      id: 0,
      title: "Comercial Fragmentado",
      desc: "Leads quentes soltas em conversas de WhatsApp pessoais. Sem triagem autônoma ou histórico completo no ecossistema integrado.",
      impact: "Esfriamento rápido de leads e perda direta de pipeline de vendas.",
      solution: "O SOMA implanta um pré-qualificador ativo que recebe os dados, executa a triagem com inteligência artificial e centraliza as informações no exato segundo do contato."
    },
    {
      id: 1,
      title: "Entregas sem Padrão",
      desc: "Processos de Copy, Design e Tráfego que dependem unicamente da memória invisível dos membros da equipe.",
      impact: "Retrabalho massivo, falhas graves em prazos e flutuação na qualidade entregue aos clientes.",
      solution: "Os fluxos de entrega da Hut são documentados em Manuais de Operação Padrão (POPs) integrados às ferramentas de controle de tarefas do SOMA."
    },
    {
      id: 2,
      title: "Comissões & Splits Manuais",
      desc: "Controle e conciliação exaustiva em planilhas Excel para descobrir quanto pagar a parceiros e closers comerciais.",
      impact: "Perda drástica de tempo de faturamento, margens de lucro ocultas e erros que minam a confiança do comercial.",
      solution: "Cálculo instantâneo de splits no momento exato em que o closer altera o status do negócio no funil de vendas unificado do SOMA."
    },
    {
      id: 3,
      title: "Silos no Google Drive",
      desc: "Desorganização crônica de pastas, arquivos de layouts e textos de clientes perdidos em links soltos ou contas pessoais.",
      impact: "Horas operacionais de designers e redatores desperdiçadas na caça por arquivos antigos.",
      solution: "Criação de uma taxonomia padronizada lógica e automatizada que anexa os diretórios de entrega diretamente ao fluxo operacional de cada cliente."
    },
    {
      id: 4,
      title: "Decisões no Escuro",
      desc: "Ausência de dashboards que demonstrem a margem líquida real de cada projeto em andamento e custo por colaborador.",
      impact: "Margem de lucro corroída silenciosamente por projetos ineficientes e falta de previsibilidade comercial.",
      solution: "Dashboards consolidados e integrados que unem despesas operacionais, receitas e atingimento de metas em tempo real."
    },
    {
      id: 5,
      title: "Amnésia Corporativa",
      desc: "Inexistência de descrições de cargos estruturadas ou checklists diários para as posições operacionais-chave.",
      impact: "Toda a inteligência da agência reside na cabeça de colaboradores. Se alguém sai, a agência fica paralisada.",
      solution: "Matrizes vivas de responsabilidade e checklists diários integrados de forma permanente ao portal unificado do SOMA."
    },
    {
      id: 6,
      title: "Microgerenciamento de Pessoas",
      desc: "Sua liderança gasta energia cobrando status de tarefas individuais por chat de forma incessante por falta de clareza real do andamento.",
      impact: "Corrosão da cultura, esgotamento mental e perda do tempo que os sócios deveriam focar na estratégia da Hut.",
      solution: "Visibilidade completa de progresso por meio de OKRs semanais transparentes e painéis integrados no SOMA, eliminando mensagens diárias de 'você já fez?'."
    },
    {
      id: 7,
      title: "Desalinhamento Estratégico Crônico",
      desc: "Colaboradores executando tarefas isoladas sem compreender os Atributos Estratégicos (Missão, Visão e Valores) ou para onde a Hut está mirando em seu horizonte de 3 anos.",
      impact: "Falta de pertencimento, engajamento raso e decisões táticas incoerentes com os reais objetivos da empresa.",
      solution: "Cascateamento da estratégia integrado e descrições claras de impacto, transformando a missão em checklists operacionais e metas individuais de contribuição."
    }
  ];

  // Consulting Fases (Synthesis of Steps & Phases)
  const consultingFases = [
    {
      id: 0,
      phase: "Fase 01: Raio-X Diagnóstico",
      subtitle: "Diagnóstico Estratégico & Análise de Gargalos Invisíveis",
      tag: "MAPEAMENTO INICIAL",
      desc: "Entendimento profundo e sistêmico sobre como a sua agência funciona hoje, identificando de forma implacável os ralos de dinheiro, excesso de custos e perdas de tempo.",
      highlights: [
        { label: "Diagnóstico Estratégico de Operação", value: "Delineamento completo dos gargalos humanos e gargalos processuais de copy, design de criativos e tráfego." },
        { label: "Mapeamento 'As-Is' Inviolável", value: "Investigação minuciosa de fluxos redundantes, retrabalhos constantes e desperdícios operacionais de recursos." },
        { label: "Hipóteses Iniciais & SWOT/PESTEL (Vindo de Passo 2)", value: "Revisão rigorosa de Forças, Fraquezas, Oportunidades, Ameaças e fatores do ambiente externo para orientar com exatidão científica a nova modelagem de atuação." }
      ],
      methodologies: ["Doutrina de Operações", "Matriz SWOT", "Análise de Macroambiente PESTEL"]
    },
    {
      id: 1,
      phase: "Fase 02: Implementação de Gestão Empresarial",
      subtitle: "Estruturação de Operações, Alinhamento & Cultura de Alta Performance",
      tag: "FUNDAÇÃO PROCESSUAL ESTRATÉGICA",
      desc: "Aceleração estratégica unificando nossos métodos de ponta com a formulação tática precisa. Criamos uma esteira auditável que traduz o caos diário em clareza extrema de atribuições.",
      highlights: [
        { label: "Passo 1. Definição dos Atributos Estratégicos", value: "Estabelecemos a Missão (propósito fundamental direcionado a ação), Visão (horizonte desejado de 3 a 5 anos de dominância) e Valores (ética e comportamentos norteadores da cultura da Hut) para inspirar investidores e unificar a equipe." },
        { label: "Passo 2. Formulação da Estratégia & Priorização", value: "Política de orientação e ações coerentes para focar nos itens de maior impacto estratégico e menor esforço tático (Foco total no cronograma de 120 dias para as novas verticais)." },
        { label: "Passo 3. Descrição da Estratégia (Método MAPA™ + Metas SMART)", value: "Criação de Objetivos SMART e Mapas Estratégicos para visualização de causa-efeito cobrindo as perspectivas: Financeira, Clientes, Processos Internos e Aprendizado/Crescimento. Inclui Orçamento Estratégico e Gestão de Risco na expansão." },
        { label: "Passo 4. Alinhamento Estratégico & Cascateamento", value: "Cascateamento da estratégia em metas departamentais e individuais claras. Aplicação da Matriz RACI (Responsáveis, Aprovadores, Consultados, Informados) para blindagem de iniciativas." },
        { label: "Gestão Financeira, Orçamentária & Cultura TUI™", value: "Controle rigoroso de fluxo de caixa corporativo, saúde fiscal e instalação de uma nova cultura voltada à alta performance através de neuropsicologia corporativa." }
      ],
      methodologies: ["Método MAPA™", "Cultura Método TUI™", "Matriz RACI", "Objetivos SMART", "Neuropsicologia Corporativa"]
    },
    {
      id: 2,
      phase: "Fase 03: Escala",
      subtitle: "Automação Tecnológica, Métricas & Gestão Ágil Baseada em Dados",
      tag: "CONSTRUÇÃO DA ESCALABILIDADE",
      desc: "Preparamos o terreno da Agência Hut para expandir seu faturamento em até 3x sem que isso implique em desorganização. Unimos tecnologia de automação ao modelo pragmático focado em dados reais.",
      highlights: [
        { label: "Passo 5. Execução (Metodologia Ágil e Sprints)", value: "Transformação operacional por meio do Scrum adaptado. Divisão de iniciativas e testes de tração em ciclos curtos de 15 a 30 dias (Sprints) com entregas palpáveis de valor." },
        { label: "Rotina de Acompanhamento Militar", value: "Modelagem de reuniões diárias (Daily Scrums), revisões e retrospectivas constantes com fomento a cultura de feedback e melhoria contínua para erradicar impedimentos com velocidade máxima." },
        { label: "Backlog Estratégico com foco em ROI", value: "Criação e refinação do backlog priorizado de iniciativas táticas que geram multiplicação direta de recursos e retorno positivo imediato." },
        { label: "Conexões Inteligentes & Data-Driven", value: "Criação da arquitetura de faturamento e dashboards em tempo real, gerando visibilidade gerencial contínua da saúde operacional sem intervenções manuais." }
      ],
      methodologies: ["Scrum Ágil Corporativo", "Cultura de Melhoria Contínua", "Sistemas Inteligentes SOMA", "Dashboards em Tempo Real"]
    },
    {
      id: 3,
      phase: "Fase 04: Expansão (Autonomia Sistêmica)",
      subtitle: "Maturação Extrema, Multiplicação de Resultados & Equity",
      tag: "PILOTO AUTOMÁTICO CORPORATIVO",
      desc: "A empresa atinge maturidade operacional plena. A dependência direta dos sócios em tarefas diárias é zerada, deixando espaço intocado para crescimento e expansão.",
      highlights: [
        { label: "Autonomia Sistêmica (Ecossistema QUBITS™)", value: "A empresa opera com total autonomia e previsibilidade livre de microgerenciamento diário, guiada unicamente por dashboards unificados e auditorias pontuais de processos organizados." },
        { label: "Multiplicação de Resultados Estáveis", value: "Com a operação centralizada rodando em piloto automático focado na meta corporativa global, a companhia é preparada estrategicamente para aquisições seguras, expansões geográficas ou novos patamares de lucros líquidos." },
        { label: "Governança Corporativa Blindada", value: "Processos sólidos que suportam o crescimento acelerado de faturamento, aumentando o equity real da Agência Hut de forma escalável." }
      ],
      methodologies: ["Ecossistema QUBITS™", "Escala Exponencial", "Garantia de Equity", "Governança Corporativa"]
    }
  ];

  // Calculations for ROI
  const calculatedHourlyRate = (averageSalary * 1.23) / 160; // adding estimated social taxes
  const weeklyWastePerEmployee = wastedHours * calculatedHourlyRate;
  const monthlyTotalWaste = Math.round(weeklyWastePerEmployee * 4.33 * teamSize);
  const yearlyTotalWaste = Math.round(monthlyTotalWaste * 12);
  const recoveredCapital = Math.round(monthlyTotalWaste * 0.85); // 85% recovered through SOMA automation
  const recoveredCapitalYearly = Math.round(yearlyTotalWaste * 0.85);

  return (
    <div id="deck-digital-hut" className="bg-slate-950 min-h-screen pt-20 selection:bg-brand-accent selection:text-neutral-900 overflow-x-hidden">
      
      {/* SECÇÃO 1: HERO / CAPA (DARK COSMIC SLATE) */}
      <section id="hero-slider" className="relative min-h-[95vh] flex items-center pt-24 pb-20 bg-slate-950 overflow-hidden border-b border-white/5">
        {/* Glow de fundo Suíço Minimalista */}
        <div className="absolute left-[15%] top-[25%] w-96 h-96 bg-brand-accent/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute right-[15%] bottom-[20%] w-[500px] h-[500px] bg-brand-support/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-[1600px] mx-auto px-6 w-full relative z-10 grid lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-8 space-y-8 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-[0.4em] uppercase text-brand-accent mb-2 backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
              PROJETO DE ENGENHARIA DE PROCESSOS E SOFTWARE
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-display font-light uppercase tracking-tighter leading-tight text-white"
            >
              SOMA: O SISTEMA OPERACIONAL <br />
              <span className="font-bold text-brand-accent text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-accent to-brand-accent">DEFINITIVO</span> PARA A <br />
              <span className="font-semibold text-brand-support">AGÊNCIA HUT</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-white/70 text-lg sm:text-xl font-sans font-light leading-relaxed max-w-3xl"
            >
              Uma <strong className="text-white font-semibold">Single-View</strong> que conecta Comercial, Processos, Finanças, RH e OKRs num único ecossistema inteligente. Elimine de vez o caos de ferramentas soltas, o retrabalho constante e a dependência direta dos fundadores.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-5 pt-4"
            >
              <a 
                id="cta-hero-diagnosticar"
                href="#fecho-deck" 
                className="bg-brand-accent text-slate-950 px-10 py-5 rounded-full font-bold uppercase text-[11px] tracking-widest hover:scale-105 transition-all shadow-[0_0_35px_rgba(16,185,129,0.25)]"
              >
                Iniciar Mapeamento de Processos
              </a>
              <a 
                id="cta-hero-aprender"
                href="#diagnostico-as-is" 
                className="border border-white/10 text-white px-10 py-5 rounded-full font-semibold uppercase text-[11px] tracking-widest hover:bg-white/5 transition-all"
              >
                Explorar Análise "As-Is"
              </a>
            </motion.div>
          </div>

          {/* Cockpit Metadata Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-4 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 lg:p-10 text-white space-y-8 backdrop-blur-xl relative group hover:border-brand-accent/20 transition-all"
          >
            <div className="absolute top-6 right-6 flex items-center gap-1.5 bg-brand-accent/10 border border-brand-accent/20 px-3 py-1 rounded-full text-[9px] text-brand-accent font-black tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
              CONECTADO
            </div>

            <div>
              <span className="text-[9px] uppercase text-white/40 tracking-[0.2em] block mb-2 font-bold">DESTINATÁRIO EXCLUSIVO</span>
              <h3 className="text-xl font-display font-bold uppercase tracking-tight text-white leading-tight">Direção Executiva</h3>
              <p className="text-brand-accent text-xs font-semibold uppercase tracking-wider mt-1">Board Agência Hut</p>
            </div>

            <div className="border-t border-white/10 pt-6 space-y-5">
              <div className="flex items-start gap-4">
                <Cpu className="w-5 h-5 text-brand-support shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Ecossistema SOMA</h4>
                  <p className="text-xs text-white/50 leading-relaxed mt-1">
                    Arquitetura de processamento centralizado unificando tarefas, finanças e comerciais.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Shield className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Governação & Equity</h4>
                  <p className="text-xs text-white/50 leading-relaxed mt-1">
                    Processos mapeados e inteligência descentralizada geram real valor patrimonial sob medida.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-between items-center text-[10px] font-mono text-white/40 tracking-wider uppercase">
              <span>PRODUÇÃO: APEXFY</span>
              <span className="text-brand-accent font-bold">V.360-TO-BE</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* SEÇÃO 2: O DIAGNÓSTICO "AS-IS" (A DOR ATUAL) (LIGHT THEME) */}
      <section id="diagnostico-as-is" className="py-32 bg-white text-slate-950 relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6">
          
          <div className="grid lg:grid-cols-12 gap-16 items-center mb-20">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-support inline-block">ESTADO ATUAL (AS-IS)</span>
              <h2 className="text-4xl md:text-5xl font-display font-light uppercase tracking-tighter leading-tight">
                AS 8 PRINCIPAIS FRAGILIDADES DO <br />
                <span className="font-bold text-neutral-900">CRESCIMENTO MANUAL DESCONEXO</span>
              </h2>
              <p className="text-neutral-500 font-sans text-lg max-w-2xl leading-relaxed">
                Quando a sua agência não tem os processos integrados em um sistema operacional unificado, cada contratação e cada lead gerada aumenta o caos e diminui a margem líquida corporativa.
              </p>
            </div>
            <div className="lg:col-span-5 bg-neutral-50 rounded-[2rem] p-6 text-left border border-neutral-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-500 shrink-0">
                <TrendingDown className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase text-neutral-900 tracking-wider">Aviso de Sobrecarga</h4>
                <p className="text-xs text-neutral-500 leading-normal mt-1">
                  Se a sua equipe gasta metade do tempo procurando arquivos no Drive ou duplicando cadastros em planilhas, vocês estão desperdiçando faturamentos hoje.
                </p>
              </div>
            </div>
          </div>

          {/* Grid de Pains */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {pains.map((pain) => (
              <div 
                key={pain.id}
                onClick={() => setSelectedPain(selectedPain === pain.id ? null : pain.id)}
                className={`p-8 rounded-[2rem] border transition-all duration-300 text-left cursor-pointer flex flex-col h-full ${
                  selectedPain === pain.id 
                    ? 'bg-neutral-950 text-white border-brand-accent shadow-2xl scale-[1.02]' 
                    : 'bg-neutral-50 hover:bg-neutral-100/50 text-neutral-900 border-neutral-100'
                }`}
              >
                <div className="flex justify-between items-center mb-6">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedPain === pain.id ? 'bg-brand-accent/25 text-brand-accent' : 'bg-red-50 text-red-500 border border-red-100'}`}>
                    {pain.id === 0 && <Bot className="w-5 h-5" />}
                    {pain.id === 1 && <RefreshCw className="w-5 h-5" />}
                    {pain.id === 2 && <Coins className="w-5 h-5" />}
                    {pain.id === 3 && <FileText className="w-5 h-5" />}
                    {pain.id === 4 && <Target className="w-5 h-5" />}
                    {pain.id === 5 && <Users className="w-5 h-5" />}
                    {pain.id === 6 && <Clock className="w-5 h-5" />}
                    {pain.id === 7 && <Layers className="w-5 h-5" />}
                  </div>
                  <span className={`text-xs font-bold uppercase tracking-widest ${selectedPain === pain.id ? 'text-brand-accent' : 'text-neutral-400'}`}>
                    {selectedPain === pain.id ? "FECHADO" : "CLIQUE PARA VER SOLUÇÃO"}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold uppercase tracking-tight mb-3">
                  {pain.id + 1}. {pain.title}
                </h3>
                
                <p className={`text-xs leading-relaxed mb-4 ${selectedPain === pain.id ? 'text-white/70' : 'text-neutral-500'}`}>
                  {pain.desc}
                </p>

                <div className="mt-auto pt-4 border-t border-neutral-200/50 flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-red-500">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Impacto: {pain.impact.substring(0, 24)}...</span>
                  </div>
                </div>

                {/* Pain solution drawer inside the card as visual interaction */}
                {selectedPain === pain.id && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pt-4 mt-4 border-t border-white/10 text-xs font-sans text-brand-accent font-light leading-relaxed gap-2"
                  >
                    <span className="text-[9px] font-bold text-white/40 uppercase block mb-1">A Solução SOMA:</span>
                    {pain.solution}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Interatividade extra do Diagnóstico */}
          <div className="bg-neutral-950 text-white rounded-[2.5rem] p-8 md:p-12 text-center max-w-4xl mx-auto border border-white/5 relative overflow-hidden">
            <div className="absolute -left-16 -top-16 w-32 h-32 bg-brand-support/10 rounded-full blur-2xl pointer-events-none" />
            <span className="text-[9px] font-bold tracking-[0.4em] text-brand-support uppercase block mb-3">MATRIZ OPERACIONAL REVELADA</span>
            <p className="text-sm font-sans font-light leading-relaxed text-white/80 max-w-2xl mx-auto mb-6">
              "A desorganização de processos não é curada adicionando novas ferramentas, mas sim estruturando um fluxo unificado de informação."
            </p>
            <div className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">
              🔒 Clique nos cards acima para desvendar detalhadamente as soluções da engenharia SOMA.
            </div>
          </div>

        </div>
      </section>

      {/* SEÇÃO 3: A SOLUÇÃO 360 GRAUS "TO-BE" (DARK THEME) */}
      <section id="solucao-to-be" className="py-32 bg-slate-950 text-white relative overflow-hidden border-b border-white/5">
        <div className="absolute right-1/4 top-1/3 w-96 h-96 bg-brand-accent/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-[1600px] mx-auto px-6 relative z-10">
          
          <div className="bg-white/5 border border-white/10 rounded-[4rem] p-12 md:p-20 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              
              <div className="lg:col-span-7 space-y-8 text-left">
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-accent">A PROMESSA CENTRAL DO TO-BE</span>
                
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-light uppercase tracking-tighter leading-none">
                  SOMA: UM ECOSSISTEMA COMPLETO. <br />
                  <span className="font-bold text-brand-accent">O MOTOR DA SUA AGÊNCIA.</span>
                </h2>

                <p className="text-white/70 font-sans font-light text-lg leading-relaxed">
                  A nossa intervenção de processos desenha o estado ideal de eficiência empresarial ("To-Be"). Nós amarramos todas as pontas em um único painel operacional estratégico feito sob medida para a sua estrutura.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex gap-4 items-start bg-white/5 p-4 rounded-2xl border border-white/5">
                    <Check className="w-5 h-5 text-brand-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white">Centralização Absoluta</h4>
                      <p className="text-xs text-white/50 leading-relaxed mt-1">Conexão instantânea sem silos ou perda de arquivos entre equipes.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start bg-white/5 p-4 rounded-2xl border border-white/5">
                    <Check className="w-5 h-5 text-brand-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white">Eliminação de Microgerenciamento</h4>
                      <p className="text-xs text-white/50 leading-relaxed mt-1">
                        Os sócios gerenciam a operação com base em resultados de OKRs semanais, sem precisar microgerenciar o dia a dia dos criativos.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lado Direito: Visualizer Conexão SOMA */}
              <div className="lg:col-span-5">
                <div className="p-10 bg-slate-900 rounded-[3rem] border border-white/10 relative space-y-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-white border-b border-white/10 pb-4 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-brand-accent" />
                    MONITORAMENTO DE INTEGRAÇÃO DO SOMA
                  </h3>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-white/60">Comercial & WhatsApp</span>
                      <span className="text-brand-accent font-mono font-bold">CONECTADO</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-brand-accent h-full w-[95%]" />
                    </div>

                    <div className="flex justify-between items-center text-xs pt-2">
                      <span className="text-white/60">BPM (Mapeamento de Processos)</span>
                      <span className="text-brand-accent font-mono font-bold">ORGANIZADO</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-brand-accent h-full w-[100%]" />
                    </div>

                    <div className="flex justify-between items-center text-xs pt-2">
                      <span className="text-white/60">Contratos & Comissão de Parceiros</span>
                      <span className="text-brand-support font-mono font-bold">AUTOMATIZADO</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-brand-support h-full w-[90%]" />
                    </div>

                    <div className="flex justify-between items-center text-xs pt-2">
                      <span className="text-white/60">Gestão de OKRs & Funções</span>
                      <span className="text-brand-accent font-mono font-bold">ESTRUTURADO</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-brand-accent h-full w-[100%]" />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 text-center">
                    <span className="text-[10px] uppercase text-white/40 tracking-widest font-bold">Previsibilidade Real e Blindagem de Negócio</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* SEÇÃO 4: AS 5 DIMENSÕES DO ECOSSISTEMA (LIGHT THEME - GRID DE 5 CARDS) */}
      <section id="cinco-dimensoes" className="py-32 bg-neutral-50 text-slate-950 relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6">
          
          <div className="text-center max-w-4xl mx-auto mb-20">
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-accent mb-4 inline-block">SISTEMA INTEGRAL</span>
            <h2 className="text-4xl md:text-5xl font-display font-light uppercase tracking-tighter leading-none mb-6">
              AS 5 DIMENSÕES DO <br />
              <span className="font-bold text-neutral-900">ECOSSISTEMA OPERACIONAL INTEGRADOR SOMA</span>
            </h2>
            <p className="text-neutral-500 font-sans text-base max-w-2xl mx-auto">
              SOMA atua simultaneamente nas 5 engrenagens essenciais do seu negócio para gerar uma via de governança limpa, robusta e escalável.
            </p>
          </div>

          {/* Grid de 5 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-20">
            
            {/* Card 1: Comercial Inteligente */}
            <div className="p-8 bg-white border border-neutral-100 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all hover:border-brand-accent/20 flex flex-col justify-between h-full group">
              <div>
                <div className="w-10 h-10 bg-brand-accent/10 border border-brand-accent/20 rounded-xl flex items-center justify-center text-brand-accent mb-6 group-hover:scale-110 transition-transform">
                  <Bot className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold uppercase tracking-tight text-neutral-950 mb-3">1. Comercial Inteligente</h3>
                <p className="text-neutral-500 text-xs leading-relaxed font-light">
                  Pré-qualificador inteligente de IA integrado ao WhatsApp recebe leads quentes ou frios, executa triagem instantânea e agenda reuniões diretamente com os Closers de alta conversão. O fechamento aciona o faturamento e a entrega instantaneamente.
                </p>
              </div>
              <div className="border-t border-neutral-100 pt-4 mt-6 flex justify-between items-center text-[9px] font-bold text-brand-accent uppercase tracking-widest">
                <span>Automatização de Funil</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

            {/* Card 2: Mapeamento de Processos (BPM) */}
            <div className="p-8 bg-white border border-neutral-100 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all hover:border-brand-accent/20 flex flex-col justify-between h-full group">
              <div>
                <div className="w-10 h-10 bg-brand-accent/10 border border-brand-accent/20 rounded-xl flex items-center justify-center text-brand-accent mb-6 group-hover:scale-110 transition-transform">
                  <Database className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold uppercase tracking-tight text-neutral-950 mb-3">2. Mapeamento BPM</h3>
                <p className="text-neutral-500 text-xs leading-relaxed font-light">
                  Os seus fluxos de entrega operacional (Copy, Design e Tráfego) transformados em Manuais de Operação Padrão (POPs) práticos integrados ao software de tarefas. Cada projeto passa a ser executado com consistência militar e exatidão.
                </p>
              </div>
              <div className="border-t border-neutral-100 pt-4 mt-6 flex justify-between items-center text-[9px] font-bold text-brand-accent uppercase tracking-widest">
                <span>Padronização Total</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

            {/* Card 3: Finanças & Controladoria */}
            <div className="p-8 bg-white border border-neutral-100 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all hover:border-brand-accent/20 flex flex-col justify-between h-full group">
              <div>
                <div className="w-10 h-10 bg-brand-accent/10 border border-brand-accent/20 rounded-xl flex items-center justify-center text-brand-accent mb-6 group-hover:scale-110 transition-transform">
                  <Coins className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold uppercase tracking-tight text-neutral-950 mb-3">3. Finanças & Controle</h3>
                <p className="text-neutral-500 text-xs leading-relaxed font-light">
                  Cálculo automático de remunerações e splits de comissões de parceiros e closers comerciais de forma atrelada ao fechamento. Notas fiscais geradas sem intervenção humana e margem líquida mostrada em tempo real no dashboard.
                </p>
              </div>
              <div className="border-t border-neutral-100 pt-4 mt-6 flex justify-between items-center text-[9px] font-bold text-brand-accent uppercase tracking-widest">
                <span>Rigor de Caixa</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

            {/* Card 4: Cargos & Funções (RH) */}
            <div className="p-8 bg-white border border-neutral-100 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all hover:border-brand-accent/20 flex flex-col justify-between h-full group">
              <div>
                <div className="w-10 h-10 bg-brand-accent/10 border border-brand-accent/20 rounded-xl flex items-center justify-center text-brand-accent mb-6 group-hover:scale-110 transition-transform">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold uppercase tracking-tight text-neutral-950 mb-3">4. Memória Corporativa</h3>
                <p className="text-neutral-500 text-xs leading-relaxed font-light">
                  Matriz de atribuição viva e descrição de cargos viva, ligadas de forma permanente aos checklists das ferramentas diárias da agência. A empresa deixa de sofrer de "esquecimento operacional" crônico caso ocorram faltas de pessoal.
                </p>
              </div>
              <div className="border-t border-neutral-100 pt-4 mt-6 flex justify-between items-center text-[9px] font-bold text-brand-accent uppercase tracking-widest">
                <span>Estrutura de RH</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

            {/* Card 5: OKRs & Estratégia Dinâmica */}
            <div className="p-8 bg-white border border-neutral-100 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all hover:border-brand-accent/20 flex flex-col justify-between h-full group">
              <div>
                <div className="w-10 h-10 bg-brand-accent/10 border border-brand-accent/20 rounded-xl flex items-center justify-center text-brand-accent mb-6 group-hover:scale-110 transition-transform">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold uppercase tracking-tight text-neutral-950 mb-3">5. Metas Dinâmicas (OKRs)</h3>
                <p className="text-neutral-500 text-xs leading-relaxed font-light">
                  A visão corporativa anual do conselho decomposta em Key Results (KRs) semanais claros e visualizados para as equipes de design, copy e criativos de tráfego. Alinhamento estratégico transparente do dia a dia ao objetivo global da agência.
                </p>
              </div>
              <div className="border-t border-neutral-100 pt-4 mt-6 flex justify-between items-center text-[9px] font-bold text-brand-accent uppercase tracking-widest">
                <span>Cultura Pragmática</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

          </div>

          {/* HIGH-TICKET PERSUASIVE INGREDIENT: COGNITIVE INTERACTIVE ROI ESTIMATOR */}
          <div className="mt-16 bg-neutral-950 text-white rounded-[3.5rem] p-10 md:p-14 relative overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute right-0 bottom-0 w-80 h-80 bg-brand-accent/5 rounded-full blur-[140px] pointer-events-none" />
            
            <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
              
              <div className="lg:col-span-6 space-y-6 text-left">
                <span className="text-[10px] font-bold tracking-[0.4em] text-brand-accent uppercase block">CALCULADORA DE RETORNO DO INVESTIMENTO</span>
                <h3 className="text-3xl font-display font-light uppercase tracking-tight text-white leading-none">
                  DESCUBRA QUANTO CAPITAL VOCÊS ESTÃO <br />
                  <span className="font-bold text-brand-accent">DESPERDIÇANDO NO MODELO MANUAL</span>
                </h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Ajuste os parâmetros abaixo com base na realidade atual da sua agência Hut para monitorar o desperdício oculto mensal em rotinas de dados duplicados, desorganização operacional no Drive e preenchimento manual de planilhas e relatórios redundantes.
                </p>

                {/* Slider Inputs */}
                <div className="space-y-6 pt-4">
                  <div>
                    <div className="flex justify-between text-xs font-mono text-white/70 mb-2">
                      <span>Tamanho da Equipe:</span>
                      <span className="text-brand-accent font-bold">{teamSize} colaboradores</span>
                    </div>
                    <input 
                      type="range" 
                      min="3" 
                      max="50" 
                      value={teamSize}
                      onChange={(e) => setTeamSize(parseInt(e.target.value))}
                      className="w-full accent-brand-accent bg-white/10 h-1.5 rounded-full outline-none" 
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-white/70 mb-2">
                      <span>Horas desperdiçadas por pessoa/semana:</span>
                      <span className="text-brand-support font-bold">{wastedHours} horas/semana</span>
                    </div>
                    <input 
                      type="range" 
                      min="2" 
                      max="20" 
                      value={wastedHours}
                      onChange={(e) => setWastedHours(parseInt(e.target.value))}
                      className="w-full accent-brand-support bg-white/10 h-1.5 rounded-full outline-none" 
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-white/70 mb-2">
                      <span>Salário médio mensal por pessoa:</span>
                      <span className="text-white font-bold">R$ {averageSalary.toLocaleString('pt-BR')} / mês</span>
                    </div>
                    <input 
                      type="range" 
                      min="2000" 
                      max="15000" 
                      step="500"
                      value={averageSalary}
                      onChange={(e) => setAverageSalary(parseInt(e.target.value))}
                      className="w-full accent-white bg-white/10 h-1.5 rounded-full outline-none" 
                    />
                  </div>
                </div>
              </div>

              {/* Lado Direito: ROI Outcome Dashboard */}
              <div className="lg:col-span-6 bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
                <div className="border-b border-white/10 pb-4 text-left">
                  <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest block">Simulação de Desperdício</span>
                  <p className="text-xs text-brand-support uppercase tracking-widest font-black mt-1">Cenário "As-Is" sem o SOMA</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-left">
                  <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                    <span className="text-[10px] text-white/40 block uppercase font-mono">Desperdício Mensal</span>
                    <span className="text-2xl font-black text-red-400 font-display">R$ {monthlyTotalWaste.toLocaleString('pt-BR')}</span>
                    <span className="text-[9px] text-white/40 block mt-1">Tempo Pago em Vão</span>
                  </div>

                  <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                    <span className="text-[10px] text-white/40 block uppercase font-mono">Desperdício Anual</span>
                    <span className="text-2xl font-black text-red-500 font-display">R$ {yearlyTotalWaste.toLocaleString('pt-BR')}</span>
                    <span className="text-[9px] text-white/40 block mt-1">Vazamento Acumulado</span>
                  </div>
                </div>

                <div className="p-5 bg-brand-accent/10 border border-brand-accent/20 rounded-2xl text-left">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Check className="w-4.5 h-4.5 text-brand-accent shrink-0" />
                    <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest">RETORNO ESTIMADO COM O SOMA (TO-BE)</span>
                  </div>
                  <div className="text-3xl font-extrabold text-white tracking-tight">
                    R$ {recoveredCapital.toLocaleString('pt-BR')} <span className="text-xs font-normal text-white/60">/mês recuperados</span>
                  </div>
                  <p className="text-[10px] text-white/50 leading-relaxed mt-2">
                    Estimativa conservadora de <strong className="text-white font-bold">85% de redução de fricção operacional</strong> nas tarefas administrativas diárias através de automação centralizada.
                  </p>
                </div>

                <div className="pt-2 text-center">
                  <span className="text-[10px] text-white/30 tracking-widest uppercase">
                    Economia de R$ {recoveredCapitalYearly.toLocaleString('pt-BR')} por ano. Equivalente a lucros líquidos diretos.
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* SECÇÃO 5: O MODELO DE CONSULTORIA: DO DIAGNÓSTICO À AUTONOMIA (DARK THEME) */}
      <section id="consultoria-modelo" className="py-32 bg-slate-950 text-white relative overflow-hidden border-b border-white/5">
        <div className="absolute left-[5%] top-1/2 -translate-y-1/2 w-96 h-96 bg-brand-support/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute right-[5%] bottom-1/4 w-[400px] h-[400px] bg-brand-accent/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-[1600px] mx-auto px-6 relative z-10">
          
          <div className="text-center max-w-4xl mx-auto mb-20 font-display">
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-accent mb-4 inline-block">MÉTODO & ENGENHARIA CORPORATIVA</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light uppercase tracking-tighter leading-none mb-6">
              COMO É FEITA A NOSSA <br />
              <span className="font-bold text-brand-accent">CONSULTORIA DE GESTÃO E TECNOLOGIA</span>
            </h2>
            <p className="text-white/60 font-sans text-base max-w-3xl mx-auto leading-relaxed">
              Unimos nossa experiência consultiva com as melhores metodologias de gestão do mercado. 
              Com o uso de tecnologia e engenharia tática, auxiliamos a sua empresa a acelerar resultados, estruturar processos de ponta a ponta e desenvolver a verdadeira autonomia.
            </p>
          </div>

          {/* Interactive Phases Layout */}
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Vertical Stepper Selector */}
            <div className="lg:col-span-4 space-y-4">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-white/50 mb-4 px-2">
                ESTÁGIOS DE EVOLUÇÃO (CLIQUE PARA NAVEGAR)
              </div>
              
              <div className="flex flex-col gap-3">
                {consultingFases.map((fase, idx) => {
                  const isSelected = activeConsultingFase === fase.id;
                  return (
                    <button
                      key={fase.id}
                      onClick={() => setActiveConsultingFase(fase.id)}
                      className={`w-full p-6 rounded-[2rem] text-left border transition-all relative group flex gap-4 ${
                        isSelected 
                          ? 'bg-white/5 border-brand-accent shadow-[0_4px_25px_rgba(16,185,129,0.1)]' 
                          : 'bg-transparent border-white/5 hover:border-white/20'
                      }`}
                    >
                      <span className={`text-2xl font-black italic tracking-tighter ${isSelected ? 'text-brand-accent' : 'text-white/20'}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="text-left">
                        <div className="text-[10px] uppercase tracking-widest text-brand-support font-semibold">
                          {fase.tag}
                        </div>
                        <h4 className={`text-base font-bold uppercase tracking-tight mt-1 transition-colors ${isSelected ? 'text-white' : 'text-white/60 group-hover:text-white'}`}>
                          {fase.phase.replace("Fase 0" + (idx + 1) + ": ", "")}
                        </h4>
                      </div>
                      
                      {isSelected && (
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-brand-accent">
                          <ChevronRight className="w-5 h-5 animate-pulse" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Box de Segurança Corporativa */}
              <div className="mt-8 p-6 bg-white/5 border border-white/5 rounded-3xl text-left space-y-3">
                <div className="flex items-center gap-2 text-brand-accent text-xs font-bold uppercase tracking-widest">
                  <Shield className="w-4 h-4 shrink-0" />
                  <span>PREVENCIONISMO DE RISCOS</span>
                </div>
                <p className="text-[11px] text-white/60 leading-relaxed font-light">
                  Metodologias aplicadas e auditadas do início ao fim. Mapeamos os fluxos analíticos humanos antes de integrar qualquer módulo inteligente ou código de software.
                </p>
              </div>
            </div>

            {/* Right Column: Display Active Phase Detail Card */}
            <div className="lg:col-span-8 bg-white/[0.02] border border-white/10 rounded-[3rem] p-8 md:p-12 text-left relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="space-y-8">
                {/* Phase Title Area */}
                <div className="border-b border-white/10 pb-6">
                  <div className="inline-block bg-brand-support/20 border border-brand-support/30 text-brand-support text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                    {consultingFases[activeConsultingFase].phase}
                  </div>
                  <h3 className="text-2xl md:text-3.5xl font-display font-bold uppercase tracking-tight text-white leading-tight">
                    {consultingFases[activeConsultingFase].subtitle}
                  </h3>
                  <p className="text-white/70 font-sans text-sm md:text-base leading-relaxed mt-4 font-light">
                    {consultingFases[activeConsultingFase].desc}
                  </p>
                </div>

                {/* Badges of Methodologies */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 block mb-3">
                    Conceitos e Ferramentas Aplicadas:
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {consultingFases[activeConsultingFase].methodologies.map((method, i) => (
                      <span key={i} className="bg-white/5 border border-white/10 text-brand-accent text-xs font-mono px-3 py-1.5 rounded-xl font-medium">
                        {method}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights and steps list */}
                <div className="space-y-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 block">
                    Escopo Analítico & Entregáveis Práticos:
                  </span>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {consultingFases[activeConsultingFase].highlights.map((hlt, i) => (
                      <div key={i} className="p-5 bg-white/5 border border-white/5 rounded-2xl flex items-start gap-4 hover:border-white/10 transition-all">
                        <div className="w-8 h-8 rounded-lg bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent shrink-0 mt-0.5">
                          <Check className="w-4 h-4" />
                        </div>
                        <div className="space-y-1">
                          <h5 className="text-sm font-bold uppercase tracking-wide text-white">
                            {hlt.label}
                          </h5>
                          <p className="text-white/65 text-xs md:text-sm leading-relaxed font-light">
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

        </div>
      </section>

      {/* SEÇÃO 6: CRONOGRAMA E CALL TO ACTION DE FECHAMENTO */}
      <section id="cronograma-fecho" className="py-32 bg-white text-slate-950 relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6">
          
          <div className="text-center max-w-4xl mx-auto mb-20">
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-accent mb-4 inline-block">CRONOGRAMA DE IMPLEMENTAÇÃO</span>
            <h2 className="text-4xl md:text-5xl font-display font-light uppercase tracking-tighter leading-none mb-6">
              JORNADA DO SETUP <span className="font-bold text-neutral-900">AO GO-LIVE EM 4 ETAPAS</span>
            </h2>
            <p className="text-neutral-500 font-sans text-base max-w-2xl mx-auto">
              A jornada lógica para reestruturar as engrenagens internas da sua agência de forma segura.
            </p>
          </div>

          {/* Timeline de Etapas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24 text-left">
            
            <div id="etapa-cronograma-1" className="p-8 bg-neutral-50 rounded-[2.5rem] border border-neutral-100 flex flex-col h-full shadow-sm hover:shadow-lg transition-all">
              <span className="text-4xl font-black italic text-brand-accent/35 mb-4 block">01</span>
              <h4 className="text-base font-bold uppercase tracking-tight text-neutral-900 mb-2">Kick-Off com Chris</h4>
              <p className="text-neutral-500 text-xs leading-relaxed mb-6 font-light">
                Alinhamento absoluto da visão estratégica e mapeamento visual de cada gargalo no estado atual "As-Is".
              </p>
              <div className="mt-auto border-t border-neutral-200/50 pt-4 text-[9px] font-mono tracking-widest text-neutral-400 uppercase">
                FASE DE DIAGNÓSTICO
              </div>
            </div>

            <div id="etapa-cronograma-2" className="p-8 bg-neutral-50 rounded-[2.5rem] border border-neutral-100 flex flex-col h-full shadow-sm hover:shadow-lg transition-all">
              <span className="text-4xl font-black italic text-brand-accent/35 mb-4 block">02</span>
              <h4 className="text-base font-bold uppercase tracking-tight text-neutral-900 mb-2">Engenharia Visual</h4>
              <p className="text-neutral-500 text-xs leading-relaxed mb-6 font-light">
                Apresentação e aprovação minuciosa do diagrama futuro de automações integradas e fluxos do SOMA ("To-Be").
              </p>
              <div className="mt-auto border-t border-neutral-200/50 pt-4 text-[9px] font-mono tracking-widest text-neutral-400 uppercase">
                FASE DE ENGENHARIA
              </div>
            </div>

            <div id="etapa-cronograma-3" className="p-8 bg-neutral-50 rounded-[2.5rem] border border-neutral-100 flex flex-col h-full shadow-sm hover:shadow-lg transition-all">
              <span className="text-4xl font-black italic text-brand-accent/35 mb-4 block">03</span>
              <h4 className="text-base font-bold uppercase tracking-tight text-neutral-900 mb-2">Setup SOMA & APIs</h4>
              <p className="text-neutral-500 text-xs leading-relaxed mb-6 font-light">
                Desenvolvimento das integrações inteligentes do funil de vendas, scripts de pré-qualificação de WhatsApp e split financeiro.
              </p>
              <div className="mt-auto border-t border-neutral-200/50 pt-4 text-[9px] font-mono tracking-widest text-neutral-400 uppercase">
                FASE DE PROGRAMAÇÃO
              </div>
            </div>

            <div id="etapa-cronograma-4" className="p-8 bg-neutral-50 rounded-[2.5rem] border border-neutral-100 flex flex-col h-full shadow-sm hover:shadow-lg transition-all">
              <span className="text-4xl font-black italic text-brand-accent/35 mb-4 block">04</span>
              <h4 className="text-base font-bold uppercase tracking-tight text-neutral-900 mb-2">Go-Live & Suporte</h4>
              <p className="text-neutral-500 text-xs leading-relaxed mb-6 font-light">
                Implantação acompanhada, homologação e suporte premium para garantir estabilidade e adoção do SOMA.
              </p>
              <div className="mt-auto border-t border-neutral-200/50 pt-4 text-[9px] font-mono tracking-widest text-neutral-400 uppercase">
                FASE DE ESCALA
              </div>
            </div>

          </div>

          {/* O PITCH DE FECHAMENTO (CAIXA DE ALERTA VERDE BG-BRAND-ACCENT) */}
          <div id="fecho-deck" className="mt-12 text-left max-w-5xl mx-auto">
            <div 
              id="pitch-final-card"
              className="p-10 md:p-16 bg-brand-accent rounded-[3.5rem] text-slate-950 relative overflow-hidden shadow-[0_0_65px_rgba(16,185,129,0.35)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
              <div className="absolute right-0 bottom-0 w-80 h-80 bg-slate-950/[0.03] rounded-full pointer-events-none" />
              
              <div className="relative z-10 max-w-3xl mx-auto space-y-6 text-center">
                
                <span className="text-[10px] font-bold tracking-[0.4em] bg-slate-950 text-white px-5 py-2 rounded-full uppercase inline-block">
                  A CHAMADA DA REVOLUÇÃO OPERACIONAL
                </span>

                <h3 className="text-3xl md:text-5xl font-display font-light uppercase tracking-tighter leading-tight text-slate-950">
                  "João, vocês não estão apenas comprando um software..."
                </h3>

                <p className="text-slate-900 font-sans text-base md:text-lg leading-relaxed font-bold italic max-w-2xl mx-auto">
                  "Vocês estão blindando o seu modelo de negócio contra falhas humanas. Estão comprando a sanidade operacional e o direito de crescer o seu faturamento em 3x sem que isso se transforme em desorganização interna nos seus escritórios."
                </p>

                <p className="text-slate-950/80 font-sans text-xs max-w-xl mx-auto">
                  Aumente o equity real da Agência Hut, otimize a retenção do conhecimento interno e destrave a escalabilidade do lucro líquido de ponta a ponta de forma coordenada.
                </p>

                <div className="pt-6 space-y-4">
                  <a 
                    id="cta-whatsapp-close"
                    href="https://wa.me/5541988645427?text=Quero%20diagnosticar%20o%20meu%20cenario%20operacional%20com%20o%20SOMA" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-slate-950 text-white px-10 py-5 rounded-full font-mono font-black uppercase text-[11px] tracking-widest hover:scale-105 transition-all shadow-2xl"
                  >
                    INICIAR MAPEAMENTO DE PROCESSOS
                  </a>
                  <p className="text-[10px] font-black uppercase text-slate-950/60 tracking-widest block pt-1">
                    “Dê o rumo à real previsibilidade de escala e governança.”
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
