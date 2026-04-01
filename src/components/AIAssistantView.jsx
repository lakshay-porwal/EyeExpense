import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, RefreshCw, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { createGokuChatSession } from '../utils/gemini';
import { toast } from 'sonner';

export default function AIAssistantView({ expenses, currency }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState(null);
  
  const bottomRef = useRef(null);

  useEffect(() => {
    initChat();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const initChat = async () => {
    try {
      const session = await createGokuChatSession(expenses, currency);
      setChatSession(session);
      if (messages.length === 0) {
        setMessages([{ role: 'model', text: "Sup! I'm **Goku**, your personal AI from **EyeExpense**! I've actively analyzed your latest financial data... what do you want to know?" }]);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to wake up Goku. Check API Key.');
    }
  };

  const clearChat = async () => {
    setMessages([]);
    await initChat();
  }

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !chatSession) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const result = await chatSession.sendMessage(userText);
      const responseText = result.response.text();
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (err) {
      console.error(err);
      toast.error('Goku encountered an error.');
      setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I got confused computing that. Could you try asking another way?' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[75vh] min-h-[500px] w-full max-w-5xl mx-auto glass-card rounded-3xl overflow-hidden shadow-sm transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
      
      {/* Header */}
      <div className="flex justify-between items-center px-6 py-5 bg-white/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
             <Bot size={26} />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 dark:text-white text-lg flex items-center gap-2">
              Goku AI
              <Sparkles size={16} className="text-amber-500" />
            </h3>
            <p className="text-sm text-emerald-500 font-semibold flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-[pulse_2s_ease-in-out_infinite]"></span>
               Online & Ready
            </p>
          </div>
        </div>
        <button 
          onClick={clearChat} 
          className="p-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-slate-500 hover:text-indigo-600 transition-colors shadow-sm"
          title="Start New Chat"
        >
           <RefreshCw size={18} />
        </button>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 space-y-6 custom-scrollbar bg-slate-50/30 dark:bg-slate-900/10">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 sm:gap-4 max-w-[90%] sm:max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
               
               <div className={`w-10 h-10 shrink-0 rounded-2xl flex items-center justify-center shadow-sm ${
                 msg.role === 'user' 
                   ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300' 
                   : 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300'
               }`}>
                 {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
               </div>

               <div className={`px-5 py-4 rounded-3xl text-[15px] leading-relaxed prose prose-slate dark:prose-invert prose-p:leading-snug prose-pre:bg-slate-800/80 prose-strong:text-inherit shadow-sm ${
                 msg.role === 'user' 
                   ? 'bg-indigo-600 text-white rounded-tr-sm shadow-indigo-500/20 prose-p:text-white' 
                   : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-tl-sm border border-slate-100 dark:border-slate-700/50'
               }`}>
                 <ReactMarkdown>{msg.text}</ReactMarkdown>
               </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="flex gap-4 max-w-[80%]">
               <div className="w-10 h-10 shrink-0 rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300 flex items-center justify-center shadow-sm">
                 <Bot size={18} />
               </div>
               <div className="px-6 py-5 rounded-3xl rounded-tl-sm bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 flex gap-2 items-center shadow-sm">
                  <div className="w-2.5 h-2.5 bg-slate-300 dark:bg-slate-500 rounded-full animate-bounce"></div>
                  <div className="w-2.5 h-2.5 bg-slate-300 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2.5 h-2.5 bg-slate-300 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
               </div>
             </div>
          </div>
        )}
        <div ref={bottomRef} className="h-4" />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="p-4 sm:p-6 bg-white/80 dark:bg-slate-900/80 border-t border-slate-100 dark:border-slate-800 backdrop-blur-xl">
        <div className="relative shadow-sm group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Goku about your expenses..."
            className="w-full pl-6 pr-16 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 focus:border-indigo-400 dark:focus:border-indigo-500 rounded-2xl outline-none text-base text-slate-800 dark:text-white font-medium transition-colors disabled:opacity-50"
            disabled={!chatSession || isLoading}
          />
          <button 
            type="submit" 
            disabled={!input.trim() || !chatSession || isLoading}
            className="absolute right-2 top-2 bottom-2 aspect-square bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl disabled:opacity-50 transition-colors disabled:cursor-not-allowed flex items-center justify-center shadow-md shadow-indigo-600/20"
          >
            <Send size={20} className="ml-1" />
          </button>
        </div>
      </form>

    </div>
  );
}
