import React, { useState } from 'react';
import { ChatWidget } from './components/ChatWidget';

// --- SVGs & Icons ---
const Logo: React.FC = () => (
  <div className="flex items-center gap-2 font-bold text-xl text-white tracking-wide">
    <div className="relative w-8 h-8 flex items-center justify-center">
       <div className="absolute inset-0 bg-[#00a6fb] rounded-full blur-[4px] opacity-70"></div>
       <div className="relative w-8 h-8 bg-[#00a6fb] rounded-full flex items-center justify-center border border-white/20">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white"/>
            <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
       </div>
    </div>
    <span className="font-['Outfit']">LP Ninja</span>
  </div>
);

const FishIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} width="40" height="40" viewBox="0 0 40 40" fill="none">
     <path d="M35 20C35 20 28 25 20 25C12 25 5 20 5 20C5 20 12 15 20 15C28 15 35 20 35 20Z" fill="#00a6fb" fillOpacity="0.2" stroke="#00a6fb" strokeWidth="2"/>
     <circle cx="28" cy="20" r="2" fill="#00a6fb"/>
     <path d="M5 20L2 17M5 20L2 23" stroke="#00a6fb" strokeWidth="2"/>
  </svg>
);

const GridPattern: React.FC = () => (
    <div className="absolute inset-0 pointer-events-none opacity-20 bg-grid mask-image-gradient"></div>
);

// --- Components ---

const Navbar: React.FC = () => {
  return (
    <nav className="fixed w-full z-40 top-0 left-0 px-6 py-4 bg-[#0f172a]/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Logo />
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
          <a href="#" className="hover:text-[#00a6fb] transition-colors hover:drop-shadow-[0_0_5px_rgba(0,166,251,0.5)]">Por que LP Ninja?</a>
          <a href="#" className="hover:text-[#00a6fb] transition-colors hover:drop-shadow-[0_0_5px_rgba(0,166,251,0.5)]">Produto</a>
          <a href="#" className="hover:text-[#00a6fb] transition-colors hover:drop-shadow-[0_0_5px_rgba(0,166,251,0.5)]">Soluções</a>
          <a href="#" className="hover:text-[#00a6fb] transition-colors hover:drop-shadow-[0_0_5px_rgba(0,166,251,0.5)]">Preços</a>
        </div>
        <div className="flex gap-4 items-center">
            <a href="#" className="hidden sm:block text-sm font-medium text-white hover:text-[#00a6fb] transition-colors">Login</a>
            <button className="relative group bg-[#00a6fb] text-white px-5 py-2 rounded-lg text-sm font-bold overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_15px_rgba(0,166,251,0.6)]">
                <span className="relative z-10">Agendar Demo</span>
                <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-300 transform -skew-x-12 -translate-x-full"></div>
            </button>
        </div>
      </div>
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative pt-40 pb-24 overflow-hidden bg-[#0f172a]">
        <GridPattern />
        
        {/* Glow Effects */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#00a6fb] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-purple-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>

        <FishIcon className="absolute top-1/2 left-20 w-16 h-16 opacity-30 animate-float delay-1000" />
        <FishIcon className="absolute bottom-32 right-20 w-10 h-10 opacity-20 animate-float delay-2000" />

      <div className="max-w-5xl mx-auto text-center px-4 relative z-10">
        <div className="inline-flex items-center gap-2 bg-[#00a6fb]/10 px-4 py-1.5 rounded-full border border-[#00a6fb]/30 mb-8 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#00a6fb] animate-ping"></span>
            <span className="text-xs font-bold text-[#00a6fb] tracking-wide uppercase">✨ Novo: Seu especialista residente</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight mb-8 drop-shadow-lg">
          Suporte de IA que parece <br/>
          <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#00a6fb] to-purple-400">
            Nativo.
            <svg className="absolute w-full h-3 -bottom-2 left-0 text-[#00a6fb]" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" className="drop-shadow-[0_0_5px_#00a6fb]"/>
            </svg>
          </span> <br/>
          <span className="text-gray-400">Não adaptado.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          A LP Ninja aprende com os vídeos do seu produto e dados para entregar agentes de IA que apoiam contextualmente os usuários em todos os canais.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <button className="group relative px-8 py-4 bg-[#00a6fb] rounded-xl text-white font-bold text-lg shadow-[0_0_20px_rgba(0,166,251,0.3)] hover:shadow-[0_0_30px_rgba(0,166,251,0.6)] transition-all hover:-translate-y-1">
            <span className="relative z-10">Agendar Demo</span>
            <div className="absolute inset-0 rounded-xl ring-2 ring-white/20 group-hover:ring-white/40"></div>
          </button>
          
          <button className="group px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2 hover:border-[#00a6fb]/50">
            Saber Mais
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
          </button>
        </div>
      </div>

      {/* Modern Diagram Simulation */}
      <div className="max-w-6xl mx-auto mt-24 px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            
            {/* Input Card */}
            <div className="group relative bg-[#1e293b]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/10 w-full md:w-80 shadow-2xl hover:border-[#00a6fb]/50 transition-colors">
                <div className="absolute -top-3 left-6 bg-[#00a6fb] text-[#0f172a] px-3 py-1 text-xs font-extrabold rounded-md shadow-[0_0_10px_#00a6fb]">CONHECIMENTO</div>
                <div className="space-y-4 mt-2">
                    {[{c:'bg-red-500', t:'Seu Produto'}, {c:'bg-blue-500', t:'Vídeos'}, {c:'bg-green-500', t:'Help Center'}].map((item, i) => (
                        <div key={i} className="bg-[#0f172a] p-3 rounded-lg border border-white/5 flex items-center gap-3 group-hover:border-[#00a6fb]/20 transition-colors">
                             <div className={`w-2 h-2 rounded-full ${item.c} shadow-[0_0_8px_${item.c}]`}></div>
                             <span className="text-gray-300 text-sm font-medium">{item.t}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Central LP Ninja Processor */}
            <div className="flex flex-col items-center relative z-10">
                 <div className="hidden md:flex items-center gap-1 mb-4 opacity-50">
                    <div className="w-2 h-2 rounded-full bg-[#00a6fb] animate-ping"></div>
                    <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#00a6fb] to-transparent"></div>
                 </div>
                 
                 <div className="relative w-24 h-24 flex items-center justify-center">
                    <div className="absolute inset-0 bg-[#00a6fb] rounded-full opacity-20 animate-pulse"></div>
                    <div className="absolute inset-2 border border-[#00a6fb] rounded-full border-dashed animate-[spin_10s_linear_infinite]"></div>
                    <div className="bg-[#0f172a] p-4 rounded-full border border-[#00a6fb] shadow-[0_0_20px_rgba(0,166,251,0.4)] relative z-10">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#00a6fb"/>
                            <path d="M2 17L12 22L22 17" stroke="#00a6fb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M2 12L12 17L22 12" stroke="#00a6fb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                 </div>
                 
                 <div className="text-xs font-bold mt-4 text-[#00a6fb] tracking-widest uppercase">Processando</div>
            </div>

            {/* Output Card */}
             <div className="group relative bg-[#1e293b]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/10 w-full md:w-80 shadow-2xl hover:border-[#00a6fb]/50 transition-colors">
                <div className="absolute -top-3 left-6 bg-[#00a6fb] text-[#0f172a] px-3 py-1 text-xs font-extrabold rounded-md shadow-[0_0_10px_#00a6fb]">DISTRIBUIÇÃO</div>
                <div className="space-y-4 mt-2">
                    {[{i:'📱', t:'In-App'}, {i:'💬', t:'Canais de IA'}, {i:'🧠', t:'Knowledge Hub'}].map((item, i) => (
                        <div key={i} className="bg-[#0f172a] p-3 rounded-lg border border-white/5 flex items-center gap-3 group-hover:border-[#00a6fb]/20 transition-colors">
                             <span className="text-lg drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">{item.i}</span>
                             <span className="text-gray-300 text-sm font-medium">{item.t}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

const ProblemSolution: React.FC = () => {
    return (
        <section className="py-24 bg-[#0b1120] relative overflow-hidden">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00a6fb]/5 rounded-full blur-[120px] pointer-events-none"></div>

             {/* Floating elements */}
             <div className="absolute top-20 right-10 bg-[#1e293b] px-4 py-2 rounded-full border border-red-500/30 text-red-400 text-xs font-bold shadow-[0_0_15px_rgba(239,68,68,0.2)] rotate-3 animate-float backdrop-blur-md">❌ Buscando respostas infinitamente</div>
             <div className="absolute top-60 right-40 bg-[#1e293b] px-4 py-2 rounded-full border border-red-500/30 text-red-400 text-xs font-bold shadow-[0_0_15px_rgba(239,68,68,0.2)] -rotate-2 animate-float delay-700 backdrop-blur-md">❌ Esperando scripts lentos</div>

            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
                <div>
                    <div className="inline-block px-3 py-1 bg-red-500/10 rounded-full border border-red-500/20 text-red-400 text-xs font-bold mb-4">🚫 O Problema do Suporte Tradicional</div>
                    <h2 className="text-4xl font-extrabold text-white mb-6 leading-tight">
                        O Suporte Não Está Quebrado, <br/>
                        <span className="text-gray-400">Mas o Jeito que Entregamos Sim.</span>
                    </h2>
                    <p className="text-gray-400 mb-6 text-lg">
                        Vamos ser honestos. O software de suporte tradicional não está funcionando na era da IA.
                    </p>
                    <p className="text-gray-500 mb-8 leading-relaxed">
                        Seu time de suporte tem insights que transformariam o produto, se não estivessem afogados em tickets repetitivos.
                        Enquanto isso, os tickets triplicam enquanto o orçamento fica estável.
                    </p>
                    <h3 className="text-3xl font-bold text-white flex items-center gap-3">
                        <span className="text-[#00a6fb]">Pare de Reagir.</span> <br/>
                        Comece a Prevenir.
                    </h3>
                </div>

                <div className="relative pt-10">
                    {/* Testimonial Card 1 */}
                    <div className="bg-[#1e293b]/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/5 transform -rotate-3 hover:rotate-0 transition-all duration-300 z-10 relative group hover:border-[#00a6fb]/50">
                         <div className="flex items-center gap-3 mb-4">
                             <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 font-bold border border-pink-500/30">C</div>
                             <div>
                                 <div className="font-bold text-sm text-white">Circular</div>
                                 <div className="text-xs text-gray-500">Yani Bernstein, COO</div>
                             </div>
                         </div>
                         <p className="text-sm text-gray-300 italic mb-4">
                             "Todas as outras opções exigiam muito tempo de onboarding—tempo que não tínhamos!"
                         </p>
                         <div className="flex gap-4">
                             <div className="bg-[#00a6fb]/10 px-3 py-2 rounded-lg border border-[#00a6fb]/30 flex-1">
                                 <div className="text-xl font-bold text-[#00a6fb]">+20%</div>
                                 <div className="text-[10px] text-gray-400 uppercase font-bold">Horas salvas/sem</div>
                             </div>
                             <div className="bg-[#00a6fb]/10 px-3 py-2 rounded-lg border border-[#00a6fb]/30 flex-1">
                                 <div className="text-xl font-bold text-[#00a6fb]">+275%</div>
                                 <div className="text-[10px] text-gray-400 uppercase font-bold">ROI Final</div>
                             </div>
                         </div>
                    </div>

                    {/* Testimonial Card 2 */}
                    <div className="bg-[#1e293b]/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/5 transform rotate-6 translate-y-[-20px] translate-x-[20px] md:translate-x-[40px] hover:rotate-0 transition-all duration-300 z-20 relative group hover:border-[#00a6fb]/50">
                         <div className="flex items-center gap-3 mb-4">
                             <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold border border-blue-500/30">CM</div>
                             <div>
                                 <div className="font-bold text-sm text-white">CareMaster</div>
                                 <div className="text-xs text-gray-500">Elisha Anderton, COO</div>
                             </div>
                         </div>
                         <p className="text-sm text-gray-300 italic mb-4">
                             "LP Ninja libertou nosso time de suporte das rotinas repetitivas para que pudessem focar na comunidade."
                         </p>
                         <div className="flex gap-4">
                             <div className="bg-[#00a6fb]/10 px-3 py-2 rounded-lg border border-[#00a6fb]/30 flex-1">
                                 <div className="text-xl font-bold text-[#00a6fb]">+76%</div>
                                 <div className="text-[10px] text-gray-400 uppercase font-bold">Self-service</div>
                             </div>
                             <div className="bg-[#00a6fb]/10 px-3 py-2 rounded-lg border border-[#00a6fb]/30 flex-1">
                                 <div className="text-xl font-bold text-[#00a6fb]">+23%</div>
                                 <div className="text-[10px] text-gray-400 uppercase font-bold">Cresc. Base</div>
                             </div>
                         </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const FeaturesTab: React.FC = () => {
    return (
        <section className="py-24 bg-[#0f172a] relative">
            <div className="absolute inset-0 bg-grid opacity-10"></div>
            
            <div className="max-w-4xl mx-auto text-center mb-16 relative z-10">
                <div className="inline-block bg-white/5 border border-white/10 backdrop-blur-md rounded-full px-4 py-1 text-sm font-semibold mb-4 text-[#00a6fb] shadow-[0_0_10px_rgba(0,166,251,0.2)]">
                    🐟 Introduzindo LP Ninja
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Agentes de IA Full-Stack <br/><span className="text-[#00a6fb]">para Self-Service</span></h2>
                <p className="text-gray-400 text-lg">LP Ninja aprende com seus vídeos de demonstração, fontes de conhecimento existentes e interações reais com usuários.</p>
                
                <div className="flex flex-wrap justify-center gap-3 mt-10">
                    <button className="px-6 py-2.5 bg-[#00a6fb] rounded-full text-sm font-bold shadow-[0_0_15px_#00a6fb] text-white transform -translate-y-1">1: Conhecimento</button>
                    <button className="px-6 py-2.5 bg-[#1e293b] rounded-full text-sm font-bold border border-white/10 text-gray-400 hover:text-white hover:border-[#00a6fb]/50 transition-colors">2: Distribuição</button>
                    <button className="px-6 py-2.5 bg-[#1e293b] rounded-full text-sm font-bold border border-white/10 text-gray-400 hover:text-white hover:border-[#00a6fb]/50 transition-colors">3: Insights</button>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <div className="bg-[#1e293b]/50 backdrop-blur-md rounded-3xl p-8 border border-white/10 flex flex-col md:flex-row gap-12 items-center hover:border-[#00a6fb]/30 transition-colors duration-500 shadow-2xl">
                    <div className="flex-1 w-full">
                        {/* Mock Illustration */}
                        <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-2xl p-6 aspect-square relative overflow-hidden border border-white/10 shadow-inner group">
                            {/* Grid overlay */}
                            <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#00a6fb 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
                            
                            <div className="relative z-10 grid grid-cols-3 gap-3 h-full content-center">
                                {[...Array(9)].map((_, i) => (
                                    <div key={i} className={`bg-[#0f172a] rounded-xl w-full h-16 flex items-center justify-center border border-white/5 shadow-lg group-hover:border-[#00a6fb]/30 transition-all duration-[${i*100}ms]`}>
                                        <div className={`w-3 h-3 rounded-full ${i % 2 === 0 ? 'bg-[#00a6fb]' : 'bg-purple-500'} shadow-[0_0_8px_currentColor]`}></div>
                                    </div>
                                ))}
                            </div>
                             <div className="absolute bottom-6 left-6 right-6 bg-[#00a6fb] py-3 text-center rounded-lg font-bold text-sm text-white shadow-[0_0_20px_rgba(0,166,251,0.4)] tracking-wide">Base de Conhecimento</div>
                        </div>
                    </div>
                    <div className="flex-1 space-y-8">
                        <div>
                            <h3 className="text-3xl font-bold text-white mb-2">Criação e Curadoria</h3>
                            <p className="text-gray-400">Gere, faça curadoria e atualize o conhecimento do produto automaticamente com IA generativa.</p>
                        </div>
                        
                        <ul className="space-y-4">
                             {['Constrói sua base dinamicamente', 'Mantém a documentação relevante', 'Fornece orientações precisas'].map((item, i) => (
                                 <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                                     <div className="w-6 h-6 rounded-full bg-[#00a6fb]/20 flex items-center justify-center">
                                        <svg className="w-3.5 h-3.5 text-[#00a6fb]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                     </div>
                                     {item}
                                 </li>
                             ))}
                        </ul>
                        
                        <div className="space-y-4 pt-4">
                            <div className="flex items-start gap-4 bg-[#0f172a] p-4 rounded-xl border border-white/5 hover:border-[#00a6fb]/30 transition-colors">
                                <div className="w-10 h-10 bg-[#00a6fb]/10 rounded-lg flex items-center justify-center flex-shrink-0 text-[#00a6fb]">🎥</div>
                                <div>
                                    <h4 className="font-bold text-white text-sm">Vídeo para Conhecimento</h4>
                                    <p className="text-xs text-gray-500 mt-1">Transforme conteúdo de vídeo em artigos pesquisáveis.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 bg-[#0f172a] p-4 rounded-xl border border-white/5 hover:border-[#00a6fb]/30 transition-colors">
                                <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center flex-shrink-0 text-purple-400">📚</div>
                                <div>
                                    <h4 className="font-bold text-white text-sm">Curadoria de Fonte</h4>
                                    <p className="text-xs text-gray-500 mt-1">Centralize Notion, Docs e Help Centers.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const DarkTestimonial: React.FC = () => {
    return (
        <section className="bg-[#00a6fb] py-24 text-white relative overflow-hidden">
             {/* Abstract Background Shapes */}
             <div className="absolute top-0 right-0 w-full h-full bg-[#000000] opacity-10" style={{clipPath: 'polygon(70% 0, 100% 0, 100% 100%, 30% 100%)'}}></div>
             <div className="absolute -left-20 bottom-0 w-64 h-64 bg-white/20 rounded-full blur-[80px]"></div>

            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-16 items-center relative z-10">
                <div className="flex-1">
                     <div className="inline-block px-3 py-1 bg-black/20 rounded-full border border-white/20 text-xs font-bold mb-4 backdrop-blur-sm">💙 Clientes</div>
                     <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Não Apenas Automatizado. <br/> <span className="text-black/80">Apreciado.</span></h2>
                     
                     <div className="bg-[#1e3a8a]/40 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-shadow">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold">Proporção Busca-Ticket</h3>
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                        </div>
                        <p className="text-sm text-blue-100 mb-6">Usuários que criaram um ticket após tentar self-serve.</p>
                        
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 group">
                                <div className="w-32 text-sm font-bold opacity-80">Antes LP Ninja</div>
                                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                                     <div className="h-full bg-white/40 w-[30%] rounded-full"></div>
                                </div>
                                <span className="text-sm font-bold w-12 text-right">30%</span>
                            </div>
                            <div className="flex items-center gap-4 group">
                                <div className="w-32 text-sm font-bold opacity-80">Depois 60 dias</div>
                                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                                     <div className="h-full bg-white/70 w-[15%] rounded-full"></div>
                                </div>
                                <span className="text-sm font-bold w-12 text-right">15%</span>
                            </div>
                             <div className="flex items-center gap-4 group">
                                <div className="w-32 text-sm font-bold text-white">Agora</div>
                                <div className="flex-1 h-3 bg-black/20 rounded-full overflow-hidden p-[2px]">
                                     <div className="h-full bg-[#C3F235] w-[8%] rounded-full shadow-[0_0_10px_#C3F235]"></div>
                                </div>
                                <span className="text-lg font-bold w-12 text-right text-[#C3F235]">8%</span>
                            </div>
                        </div>

                        <div className="mt-8 flex items-center gap-3 bg-black/10 p-3 rounded-lg border border-white/5">
                             <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full border-2 border-white"></div>
                             <div className="text-xs">
                                 <div className="font-bold text-base">Omer Khan</div>
                                 <div className="text-blue-100 opacity-80">Head of Client Experience</div>
                             </div>
                        </div>
                     </div>
                </div>

                <div className="flex-1">
                     <div className="mb-8 flex items-center gap-3">
                        <div className="bg-white p-2 rounded-lg text-[#00a6fb]">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"></path></svg>
                        </div>
                        <span className="font-bold text-2xl tracking-widest">SMOKEBALL</span>
                     </div>
                     <p className="text-2xl font-medium leading-relaxed mb-10">
                         "Estamos super impressionados com o nível de suporte que vocês mostraram até hoje, e a eficácia do produto apenas alguns meses após trabalharmos juntos."
                     </p>
                     
                     <div className="grid grid-cols-2 gap-4 mb-10">
                         <div className="bg-black/20 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-black/30 transition-colors">
                             <div className="text-5xl font-extrabold mb-2 tracking-tighter">37%</div>
                             <div className="text-xs font-bold text-blue-100 opacity-70 uppercase tracking-widest">NPS Impulsionado</div>
                         </div>
                         <div className="bg-black/20 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-black/30 transition-colors">
                             <div className="text-5xl font-extrabold mb-2 tracking-tighter">92%</div>
                             <div className="text-xs font-bold text-blue-100 opacity-70 uppercase tracking-widest">Consultas Resolvidas</div>
                         </div>
                     </div>
                     
                     <div className="flex gap-4">
                         <button className="bg-white text-[#00a6fb] px-6 py-3 rounded-xl font-bold text-sm shadow-lg hover:bg-gray-100 transition-colors">Ler Case Study</button>
                     </div>
                </div>
            </div>
        </section>
    );
};

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#0b1120] text-white pt-24 pb-12 relative overflow-hidden border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
                    <div>
                        <h4 className="font-bold mb-6 text-lg text-white font-['Outfit']">Produto</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-[#00a6fb] transition-colors">Agentes de Suporte AI</a></li>
                            <li><a href="#" className="hover:text-[#00a6fb] transition-colors">Auto-Atualização</a></li>
                            <li><a href="#" className="hover:text-[#00a6fb] transition-colors">Copiloto Interno</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-lg text-white font-['Outfit']">Soluções</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-[#00a6fb] transition-colors">Para Usuários (CX)</a></li>
                            <li><a href="#" className="hover:text-[#00a6fb] transition-colors">Para Suporte / Times</a></li>
                            <li><a href="#" className="hover:text-[#00a6fb] transition-colors">Para Líderes de Produto</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-lg text-white font-['Outfit']">Recursos</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-[#00a6fb] transition-colors">Preços</a></li>
                            <li><a href="#" className="hover:text-[#00a6fb] transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-[#00a6fb] transition-colors">Case Studies</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-lg text-white font-['Outfit']">Inscreva-se</h4>
                        <p className="text-xs text-gray-400 mb-4">Receba as novidades da nossa newsletter.</p>
                        <div className="flex group">
                            <input type="email" placeholder="email@exemplo.com" className="bg-[#1e293b] border border-white/10 rounded-l-lg px-4 py-3 text-sm w-full focus:outline-none focus:border-[#00a6fb] transition-colors text-white"/>
                            <button className="bg-[#00a6fb] text-white px-4 py-3 rounded-r-lg font-bold text-sm hover:bg-[#0089d0] transition-colors shadow-[0_0_10px_#00a6fb]">Go</button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#00a6fb] rounded-full flex items-center justify-center shadow-[0_0_10px_#00a6fb]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white"/></svg>
                        </div>
                        <span className="text-xl font-bold tracking-tight font-['Outfit']">LP Ninja</span>
                    </div>
                    <div className="text-xs text-gray-500">
                        © 2024 LP Ninja Pty Ltd. Todos os direitos reservados.
                    </div>
                    <div className="flex gap-4">
                        <div className="w-8 h-8 bg-white/5 rounded-lg hover:bg-[#00a6fb] hover:scale-110 transition-all cursor-pointer flex items-center justify-center">
                            <span className="text-xs">𝕏</span>
                        </div>
                        <div className="w-8 h-8 bg-white/5 rounded-lg hover:bg-[#00a6fb] hover:scale-110 transition-all cursor-pointer flex items-center justify-center">
                            <span className="text-xs">in</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

// --- Main App ---
function App() {
  return (
    <div className="min-h-screen bg-[#0f172a] font-sans text-slate-200 selection:bg-[#00a6fb] selection:text-white">
      <Navbar />
      <Hero />
      <ProblemSolution />
      <FeaturesTab />
      <DarkTestimonial />
      
      {/* Integrations Banner */}
      <section className="py-16 bg-[#0b1120] text-center border-t border-b border-white/5 relative">
          <div className="absolute inset-0 bg-[#00a6fb]/5 blur-3xl pointer-events-none"></div>
          <div className="inline-block px-3 py-1 bg-[#1e293b] rounded-full border border-white/10 text-xs font-bold mb-8 text-[#00a6fb]">🔌 Integrado & Seguro</div>
          <h2 className="text-3xl font-bold mb-10 text-white font-['Outfit']">Rápido & Flexível - Para Todo Caso de Uso</h2>
          <div className="flex flex-wrap justify-center gap-8 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
              {['shopify', 'salesforce', 'zendesk', 'hubspot', 'slack'].map(logo => (
                  <div key={logo} className="w-32 h-10 bg-white/10 rounded-lg animate-pulse hover:animate-none hover:bg-white/20 transition-all"></div>
              ))}
          </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#0f172a] relative overflow-hidden">
          {/* Background radial gradient */}
          <div className="absolute inset-0 bg-radial-gradient from-[#00a6fb]/10 to-transparent"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10 px-4">
              <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tight font-['Outfit'] drop-shadow-[0_0_20px_rgba(0,166,251,0.2)]">
                  Interessado? <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00a6fb] to-white">Agende sua demo.</span>
              </h2>
              <p className="text-xl text-gray-400 mb-10">Descubra o que a LP Ninja pode fazer por você em apenas 30 minutos.</p>
              <button className="bg-[#00a6fb] text-white px-10 py-5 rounded-2xl text-lg font-bold shadow-[0_0_30px_rgba(0,166,251,0.4)] hover:shadow-[0_0_50px_rgba(0,166,251,0.6)] hover:scale-105 transition-all duration-300 border border-white/20">
                  Agendar Demo
              </button>
          </div>
          
          <FishIcon className="absolute bottom-10 left-10 w-48 h-48 opacity-5 rotate-12 stroke-[#00a6fb]" />
          <FishIcon className="absolute top-10 right-10 w-32 h-32 opacity-5 -rotate-12 stroke-[#00a6fb]" />
      </section>

      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;