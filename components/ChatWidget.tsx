import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from '../services/ai';
import { ChatMessage } from '../types';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Olá! Sou o agente virtual da LP Ninja. Como posso ajudar a melhorar seu suporte hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const history = messages.map(m => m.text);
    const responseText = await sendMessageToGemini(history, input);

    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="bg-[#0f172a]/95 backdrop-blur-xl rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] mb-4 w-80 md:w-96 overflow-hidden border border-[#00a6fb]/30 flex flex-col animate-fade-in-up transition-all duration-300 transform origin-bottom-right">
          <div className="bg-gradient-to-r from-[#00a6fb] to-[#0080c0] p-4 flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_5px_white]"></div>
              <h3 className="text-white font-bold font-['Outfit'] tracking-wide">Suporte LP Ninja</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          <div className="h-96 overflow-y-auto p-4 space-y-3 bg-[#0b1120]/50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-xl p-3 text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-[#00a6fb] text-white rounded-br-none shadow-[0_0_10px_rgba(0,166,251,0.3)]' 
                    : 'bg-[#1e293b] border border-white/10 text-gray-200 rounded-bl-none shadow-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex justify-start">
               <div className="bg-[#1e293b] border border-white/10 rounded-xl p-3 rounded-bl-none shadow-sm flex gap-1 items-center">
                 <div className="w-2 h-2 bg-[#00a6fb] rounded-full animate-bounce"></div>
                 <div className="w-2 h-2 bg-[#00a6fb] rounded-full animate-bounce delay-75"></div>
                 <div className="w-2 h-2 bg-[#00a6fb] rounded-full animate-bounce delay-150"></div>
               </div>
             </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 bg-[#0f172a] border-t border-white/10 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Pergunte algo..."
              className="flex-1 bg-[#1e293b] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#00a6fb] placeholder-gray-500 border border-white/5"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-[#00a6fb] text-white p-2 rounded-lg hover:bg-[#0089d0] transition-all disabled:opacity-50 font-bold shadow-[0_0_10px_rgba(0,166,251,0.4)]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 bg-[#00a6fb] text-white rounded-full shadow-[0_0_20px_rgba(0,166,251,0.6)] hover:scale-110 transition-all duration-300 z-50 border border-white/20"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
        <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-[#00a6fb]"></span>
        <div className="absolute inset-0 rounded-full bg-[#00a6fb] opacity-30 animate-ping z-[-1]"></div>
      </button>
    </div>
  );
};