/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import MapeamentoProcesso from './pages/MapeamentoProcesso';
import OKR from './pages/OKR';
import PlanejamentoEstrategico from './pages/PlanejamentoEstrategico';
import PlanoNegocios from './pages/PlanoNegocios';
import DescricaoFuncao from './pages/DescricaoFuncao';
import GestaoFinanceira from './pages/GestaoFinanceira';
import SistemaGestao from './pages/SistemaGestao';
import PaginaCopia from './pages/PaginaCopia';
import PaginaTeste from './pages/PaginaTeste';
import ApresentacaoHut from './pages/ApresentacaoHut';
import MetodologiaSoma from './pages/MetodologiaSoma';
import { 
  Menu, 
  X, 
  Linkedin, 
  Instagram, 
  Phone,
  Mail
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md py-4 border-b border-gray-100 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-accent rounded-sm flex items-center justify-center font-bold text-black shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <span className="text-black font-bold text-xl">A</span>
          </div>
          <span className={`text-2xl font-bold tracking-tighter uppercase transition-colors ${isScrolled ? 'text-neutral-950' : 'text-white'}`}>Apexfy</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${isScrolled ? 'text-neutral-900' : 'text-white hover:text-brand-accent'}`}>Home</Link>
          <div className="relative group">
            <span className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer ${isScrolled ? 'text-neutral-900' : 'text-white hover:text-brand-accent'}`}>Gestão Empresarial</span>
            <div className="absolute top-full left-0 mt-4 w-72 bg-white border border-gray-100 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-4 space-y-2">
               <Link to="/mapeamento-processo" className="block p-3 hover:bg-neutral-50 rounded-lg text-xs font-bold text-neutral-900 transition-colors uppercase">Mapeamento Processos (BPM)</Link>
               <Link to="/okr" className="block p-3 hover:bg-neutral-50 rounded-lg text-xs font-bold text-neutral-900 transition-colors uppercase">OKRs & Resultados</Link>
               <Link to="/planejamento-estrategico" className="block p-3 hover:bg-neutral-50 rounded-lg text-xs font-bold text-neutral-900 transition-colors uppercase">Planejamento Estratégico</Link>
               <Link to="/plano-negocios" className="block p-3 hover:bg-neutral-50 rounded-lg text-xs font-bold text-neutral-900 transition-colors uppercase">Plano de Negócios</Link>
               <Link to="/descricao-funcao" className="block p-3 hover:bg-neutral-50 rounded-lg text-xs font-bold text-neutral-900 transition-colors uppercase">Descrição de Função</Link>
               <Link to="/gestao-financeira" className="block p-3 hover:bg-neutral-50 rounded-lg text-xs font-bold text-neutral-900 transition-colors uppercase">Gestão Financeira</Link>
               <Link to="/pagina-copia" className="block p-3 hover:bg-neutral-50 rounded-lg text-xs font-bold text-neutral-900 transition-colors uppercase">Página Cópia</Link>
               <Link to="/apresentacao-hut" className="block p-3 hover:bg-emerald-50 rounded-lg text-xs font-black text-brand-accent transition-colors uppercase">Pitch Agência Hut 🇵🇹</Link>
               <Link to="/metodologia-soma" className="block p-3 hover:bg-cyan-50 rounded-lg text-xs font-black text-brand-support transition-colors uppercase">Método SOMA 🧪</Link>
                <Link to="/pagina-teste" className="block p-3 hover:bg-neutral-50 rounded-lg text-xs font-bold text-neutral-900 transition-colors uppercase">Página Teste</Link>
            </div>
          </div>
          <Link to="/sistema-gestao" className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${isScrolled ? 'text-neutral-900' : 'text-brand-accent'}`}>Sistema de Gestão</Link>
          <Link to="/metodologia-soma" className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${isScrolled ? 'text-neutral-900' : 'text-brand-support'}`}>Método SOMA 🧪</Link>
          <Link to="/pagina-copia" className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${isScrolled ? 'text-neutral-900' : 'text-brand-accent'}`}>Página Cópia</Link>
          <Link to="/pagina-teste" className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${isScrolled ? 'text-neutral-900' : 'text-brand-accent'}`}>Página Teste</Link>
          <Link to="/apresentacao-hut" className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${isScrolled ? 'text-neutral-900' : 'text-brand-support'} bg-brand-accent/15 px-3 py-1.5 rounded-full`}>Apresentação Hut 🇵🇹</Link>
          <a href="#contato" className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${isScrolled ? 'text-neutral-900' : 'text-brand-accent'}`}>Contato</a>
          <button className={`border border-brand-accent px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${isScrolled ? 'text-brand-accent hover:bg-brand-accent hover:text-white' : 'text-brand-accent hover:bg-brand-accent hover:text-black'}`}>
            Área do Cliente
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className={isScrolled ? 'text-neutral-950' : 'text-white'} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 md:hidden p-6 flex flex-col gap-4 shadow-xl"
        >
          <Link to="/" className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/sistema-gestao" className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent" onClick={() => setIsMenuOpen(false)}>Sistema de Gestão</Link>
          <Link to="/pagina-copia" className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent" onClick={() => setIsMenuOpen(false)}>Página Cópia</Link>
          <Link to="/pagina-teste" className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent" onClick={() => setIsMenuOpen(false)}>Página Teste</Link>
          <Link to="/apresentacao-hut" className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-support" onClick={() => setIsMenuOpen(false)}>Apresentação Hut 🇵🇹</Link>
          <Link to="/metodologia-soma" className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent" onClick={() => setIsMenuOpen(false)}>Método SOMA 🧪</Link>
          <div className="space-y-2 pl-4 border-l border-brand-accent">
            <Link to="/mapeamento-processo" className="text-neutral-600 text-xs font-bold uppercase block" onClick={() => setIsMenuOpen(false)}>Mapeamento de Processos</Link>
            <Link to="/okr" className="text-neutral-600 text-xs font-bold uppercase block" onClick={() => setIsMenuOpen(false)}>OKRs</Link>
            <Link to="/planejamento-estrategico" className="text-neutral-600 text-xs font-bold uppercase block" onClick={() => setIsMenuOpen(false)}>Planejamento Estratégico</Link>
            <Link to="/plano-negocios" className="text-neutral-600 text-xs font-bold uppercase block" onClick={() => setIsMenuOpen(false)}>Plano de Negócios</Link>
            <Link to="/descricao-funcao" className="text-neutral-600 text-xs font-bold uppercase block" onClick={() => setIsMenuOpen(false)}>Descrição de Função</Link>
            <Link to="/gestao-financeira" className="text-neutral-600 text-xs font-bold uppercase block" onClick={() => setIsMenuOpen(false)}>Gestão Financeira</Link>
            <Link to="/pagina-copia" className="text-neutral-600 text-xs font-bold uppercase block" onClick={() => setIsMenuOpen(false)}>Página Cópia</Link>
            <Link to="/pagina-teste" className="text-neutral-600 text-xs font-bold uppercase block" onClick={() => setIsMenuOpen(false)}>Página Teste</Link>
            <Link to="/apresentacao-hut" className="text-brand-accent text-xs font-bold uppercase block font-black" onClick={() => setIsMenuOpen(false)}>Apresentação Hut 🇵🇹</Link>
          </div>
          <a href="#contato" className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent" onClick={() => setIsMenuOpen(false)}>Contato</a>
          <button className="bg-brand-accent text-black font-bold py-3 rounded-full text-center text-xs uppercase tracking-widest">
            Área do Cliente
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer id="contato" className="bg-white border-t border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-4 min-h-24">
        <div className="border-r border-b border-gray-100 flex flex-col justify-center p-12 md:px-12 bg-neutral-50">
          <span className="text-[10px] uppercase text-neutral-400 tracking-[0.2em] mb-1 font-bold">Nicho</span>
          <span className="text-sm font-bold text-neutral-950">Eficiência Operacional</span>
        </div>
        <div className="border-r border-b border-gray-100 flex flex-col justify-center p-12 md:px-12">
          <span className="text-[10px] uppercase text-neutral-400 tracking-[0.2em] mb-1 font-bold">Segmento</span>
          <span className="text-sm font-bold text-neutral-950">Consultoria BPM & Gestão</span>
        </div>
        <div className="border-r border-b border-gray-100 flex flex-col justify-center p-12 md:px-12 bg-neutral-50">
          <span className="text-[10px] uppercase text-neutral-400 tracking-[0.2em] mb-1 font-bold">Advisor</span>
          <span className="text-sm font-bold text-neutral-950">Performance Estratégica</span>
        </div>
        <div className="flex items-center justify-center p-12 md:p-0 border-b border-gray-100">
          <div className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-brand-accent shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <div className="w-2 h-2 rounded-full bg-neutral-200"></div>
            <div className="w-2 h-2 rounded-full bg-neutral-200"></div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-24">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2 space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-accent rounded-sm flex items-center justify-center">
                <span className="text-black font-bold text-xl">A</span>
              </div>
              <span className="text-2xl font-bold tracking-tighter text-neutral-950 uppercase">Apexfy</span>
            </div>
            <h4 className="text-3xl font-sans font-light italic text-neutral-950 leading-tight max-w-sm">Pronto para elevar o nível da sua <span className="font-bold">empresa?</span></h4>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center text-neutral-400 hover:bg-brand-accent hover:border-brand-accent hover:text-black transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center text-neutral-400 hover:bg-brand-accent hover:border-brand-accent hover:text-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.4em] text-neutral-400 mb-8">Gestão Empresarial</h5>
            <ul className="flex flex-col gap-6 text-neutral-600 text-xs tracking-widest font-bold">
              <li><Link to="/mapeamento-processo" className="hover:text-brand-accent transition-colors uppercase">Mapeamento Processos</Link></li>
              <li><Link to="/okr" className="hover:text-brand-accent transition-colors uppercase">OKRs & Metas</Link></li>
              <li><Link to="/gestao-financeira" className="hover:text-brand-accent transition-colors uppercase">Gestão Financeira</Link></li>
              <li><Link to="/sistema-gestao" className="hover:text-brand-accent transition-colors uppercase text-brand-accent">Sistema de Gestão</Link></li>
              <li><Link to="/metodologia-soma" className="hover:text-brand-support transition-colors uppercase text-brand-support">Método SOMA 🧪</Link></li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.4em] text-neutral-400 mb-8">Canal Direto</h5>
            <ul className="flex flex-col gap-6 text-neutral-600 text-xs tracking-widest font-bold">
              <li className="flex items-center gap-3">contato@apexfyhub.com.br</li>
              <li className="flex items-center gap-3">+55 (41) 98864-5427</li>
              <li className="text-brand-accent uppercase tracking-widest">Acelere seus Resultados</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-neutral-400 text-[10px] font-bold uppercase tracking-[0.4em]">
            © 2026 APEXFY INTELLIGENCE HUB . TODOS OS DIREITOS RESERVADOS.
          </p>
          <div className="flex gap-8 text-[10px] font-bold text-neutral-400 tracking-widest uppercase">
            <span>Privacidade</span>
            <span>Termos</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="font-sans text-neutral-950 bg-white selection:bg-brand-accent selection:text-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mapeamento-processo" element={<MapeamentoProcesso />} />
          <Route path="/okr" element={<OKR />} />
          <Route path="/planejamento-estrategico" element={<PlanejamentoEstrategico />} />
          <Route path="/plano-negocios" element={<PlanoNegocios />} />
          <Route path="/descricao-funcao" element={<DescricaoFuncao />} />
          <Route path="/gestao-financeira" element={<GestaoFinanceira />} />
          <Route path="/sistema-gestao" element={<SistemaGestao />} />
          <Route path="/pagina-copia" element={<PaginaCopia />} />
          <Route path="/pagina-teste" element={<PaginaTeste />} />
          <Route path="/apresentacao-hut" element={<ApresentacaoHut />} />
          <Route path="/metodologia-soma" element={<MetodologiaSoma />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
