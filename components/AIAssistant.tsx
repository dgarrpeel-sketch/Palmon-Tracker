import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, Image as ImageIcon, Loader2 } from 'lucide-react';
import { getStrategyAdvice, analyzeImage } from '../services/geminiService';
import { ChatMessage, PalmonSpecies } from '../types';
import { PALMON_SPECIES } from '../constants';

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'Hello! I am your Palmon Survival AI Guide. Ask me for strategy advice or upload a screenshot!', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await getStrategyAdvice(input, PALMON_SPECIES);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      
      setIsLoading(true);
      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        role: 'user',
        text: '[Analyzing Image...]',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, userMsg]);

      reader.onloadend = async () => {
        const base64String = reader.result as string;
        // Remove data URL prefix for API
        const base64Data = base64String.split(',')[1];
        
        try {
          const analysis = await analyzeImage(base64Data);
          const aiMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'model',
            text: analysis,
            timestamp: Date.now()
          };
          setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
             setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: 'Error analyzing image.', timestamp: Date.now() }]);
        } finally {
          setIsLoading(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 ${
          isOpen ? 'bg-red-500 rotate-90' : 'bg-brand-500 hover:bg-brand-600'
        } text-white`}
      >
        {isOpen ? <X size={24} /> : <Bot size={24} />}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 w-80 md:w-96 bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl z-40 transform transition-all duration-300 origin-bottom-right flex flex-col ${
          isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        }`}
        style={{ height: '500px', maxHeight: '80vh' }}
      >
        {/* Header */}
        <div className="bg-slate-900 p-4 rounded-t-2xl border-b border-slate-700 flex items-center gap-3">
          <div className="p-2 bg-brand-500/20 rounded-full">
            <Bot size={20} className="text-brand-400" />
          </div>
          <div>
            <h3 className="font-semibold text-white">AI Guide</h3>
            <p className="text-xs text-slate-400">Powered by Gemini 2.5</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                  msg.role === 'user'
                    ? 'bg-brand-600 text-white rounded-tr-none'
                    : 'bg-slate-700 text-slate-200 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
             <div className="flex justify-start">
               <div className="bg-slate-700 p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                 <Loader2 size={16} className="animate-spin text-slate-400" />
                 <span className="text-xs text-slate-400">Thinking...</span>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 bg-slate-900 rounded-b-2xl border-t border-slate-700 flex gap-2">
           <button 
             onClick={() => fileInputRef.current?.click()}
             className="p-2 text-slate-400 hover:text-brand-400 hover:bg-slate-800 rounded-full transition-colors"
             title="Analyze Image"
           >
             <ImageIcon size={20} />
           </button>
           <input 
             type="file"
             ref={fileInputRef}
             className="hidden"
             accept="image/*"
             onChange={handleImageUpload}
           />
           <input
             type="text"
             value={input}
             onChange={(e) => setInput(e.target.value)}
             onKeyDown={(e) => e.key === 'Enter' && handleSend()}
             placeholder="Ask strategy..."
             className="flex-1 bg-slate-800 border-none text-white text-sm rounded-full px-4 focus:ring-1 focus:ring-brand-500 placeholder-slate-500"
           />
           <button
             onClick={handleSend}
             disabled={!input.trim() || isLoading}
             className="p-2 bg-brand-500 hover:bg-brand-600 text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
           >
             <Send size={18} />
           </button>
        </div>
      </div>
    </>
  );
};