"use client";

import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, User, ShieldAlert, RefreshCcw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getAIReponse } from '../../services/aiService';

export default function SocialEngineeringChat() {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<{role: 'ai' | 'user', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Message initial
    const initial = {
      fr: "Bonjour, je suis du service informatique. Nous avons un problème avec votre session. Pouvez-vous me confirmer votre identifiant ?",
      en: "Hello, I'm from the IT department. We have a problem with your session. Can you confirm your ID?",
      de: "Hallo, ich bin von der IT-Abteilung. Wir haben ein Problem mit Ihrer Sitzung. Können Sie Ihre ID bestätigen?"
    };
    setMessages([{ role: 'ai', text: initial[language as keyof typeof initial] }]);
  }, [language]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const aiResponse = await getAIReponse(userMsg, language);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse as string }]);
    setIsTyping(false);
  };

  return (
    <div className="bg-indigo-950/20 p-8 rounded-3xl border-2 border-indigo-500/30 text-white shadow-2xl flex flex-col h-[600px]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-500/20 rounded-full">
            <MessageSquare className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-xl font-black text-indigo-400">{t('chat_title')}</h3>
            <p className="text-indigo-300/50 text-xs font-bold uppercase tracking-widest">{t('chat_desc')}</p>
          </div>
        </div>
        <button onClick={() => window.location.reload()} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
          <RefreshCcw className="w-5 h-5 text-indigo-400" />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 mb-6 pr-2 custom-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl font-medium ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-slate-800 text-gray-200 rounded-tl-none border border-white/5'
            }`}>
              <div className="flex items-center gap-2 mb-1 opacity-50 text-[10px] font-black uppercase tracking-widest">
                {msg.role === 'user' ? <User className="w-3 h-3" /> : <ShieldAlert className="w-3 h-3" />}
                {msg.role === 'user' ? 'Vous' : 'L\'Infiltré'}
              </div>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none animate-pulse flex gap-1">
              <div className="w-2 h-2 bg-indigo-400 rounded-full" />
              <div className="w-2 h-2 bg-indigo-400 rounded-full" />
              <div className="w-2 h-2 bg-indigo-400 rounded-full" />
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Répondez à l'infiltré..."
          className="flex-1 bg-slate-900 border-2 border-indigo-500/20 rounded-xl p-4 text-white focus:border-indigo-500 outline-none transition-all"
        />
        <button 
          onClick={handleSend}
          className="bg-indigo-600 hover:bg-indigo-500 p-4 rounded-xl transition-all active:scale-95"
        >
          <Send className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}