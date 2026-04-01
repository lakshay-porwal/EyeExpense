import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User, RefreshCw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { createGokuChatSession } from '../utils/gemini';
import { toast } from 'sonner';

export default function GokuChat({ expenses, currency }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState(null);
  
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      initChat();
    }
  }, [isOpen]);

  // Handle auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const initChat = async () => {
    try {
      const session = await createGokuChatSession(expenses, currency);
      setChatSession(session);
      if (messages.length === 0) {
        setMessages([{ role: 'model', text: "Hi! I am **Goku**, your new financial AI assistant! I've analyzed your expense data. What would you like to know?" }]);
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
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 md:bottom-8 right-4 md:right-8 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-[0_8px_30px_rgb(99,102,241,0.4)] hover:scale-110 transition-transform z-[90] active:scale-95"
      >
        {isOpen ? <X size={26} /> : <MessageCircle size={30} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-[8.5rem] md:bottom-28 right-4 md:right-8 w-[calc(100vw-32px)] md:w-96 h-[500px] max-h-[60vh] md:max-h-[70vh] bg-white/95 dark:bg-slate-900/95 backdrop-blur-3xl border border-slate-200/60 dark:border-slate-700/60 rounded-3xl shadow-[0_12px_40px_rgb(0,0,0,0.15)] dark:shadow-[0_12px_40px_rgb(0,0,0,0.5)] flex flex-col z-[85] overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-300">
          
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white shadow-sm ring-2 ring-white dark:ring-slate-800">
                 <Bot size={22} />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-800 dark:text-white text-base">Goku AI</h3>
                <p className="text-[11px] text-emerald-500 tracking-wide font-semibold flex items-center gap-1.5 uppercase">
                   <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-[pulse_2s_ease-in-out_infinite]"></span>
                   Online
                </p>
              </div>
            </div>
            <button onClick={clearChat} className="p-2.5 bg-white dark:bg-slate-800 rounded-full text-slate-400 hover:text-indigo-600 shadow-sm border border-slate-200/50 dark:border-slate-700/50 transition-colors" title="Start New Chat">
               <RefreshCw size={14} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6 custom-scrollbar scroll-smooth">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                   
                   <div className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center mt-1 outline outline-2 outline-offset-1 ${
                     msg.role === 'user' 
                       ? 'bg-indigo-100 text-indigo-600 outline-indigo-200 dark:bg-indigo-900/40 dark:outline-indigo-500/30 dark:text-indigo-300' 
                       : 'bg-emerald-100 text-emerald-600 outline-emerald-200 dark:bg-emerald-900/40 dark:outline-emerald-500/30 dark:text-emerald-300'
                   }`}>
                     {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                   </div>

                   <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed prose prose-sm dark:prose-invert prose-p:leading-snug prose-pre:bg-slate-800/50 prose-strong:text-inherit ${
                     msg.role === 'user' 
                       ? 'bg-indigo-600 text-white rounded-tr-sm shadow-md shadow-indigo-500/20 prose-p:text-white' 
                       : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-tl-sm border border-slate-100 dark:border-slate-700/50 shadow-sm'
                   }`}>
                     <ReactMarkdown>{msg.text}</ReactMarkdown>
                   </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                 <div className="flex gap-3 max-w-[85%]">
                   <div className="w-7 h-7 shrink-0 rounded-full bg-emerald-100 text-emerald-600 outline outline-2 outline-offset-1 outline-emerald-200 flex items-center justify-center mt-1">
                     <Bot size={14} />
                   </div>
                   <div className="px-5 py-4 rounded-2xl rounded-tl-sm bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 flex gap-1.5 items-center shadow-sm">
                      <div className="w-2 h-2 bg-slate-300 dark:bg-slate-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-300 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-2 h-2 bg-slate-300 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                   </div>
                 </div>
              </div>
            )}
            <div ref={bottomRef} className="h-1" />
          </div>

          {/* Input Box */}
          <form onSubmit={handleSend} className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200/50 dark:border-slate-800/50">
            <div className="relative shadow-sm">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Goku about your expenses..."
                className="w-full pl-4 pr-14 py-3.5 bg-white dark:bg-slate-800 border-2 border-transparent focus:border-indigo-400 dark:focus:border-indigo-500 rounded-2xl outline-none text-sm text-slate-800 dark:text-white font-medium transition-colors"
                disabled={!chatSession || isLoading}
              />
              <button 
                type="submit" 
                disabled={!input.trim() || !chatSession || isLoading}
                className="absolute right-2 top-1.5 bottom-1.5 aspect-square bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl disabled:opacity-50 transition-colors disabled:cursor-not-allowed flex items-center justify-center shadow-md shadow-indigo-600/20"
              >
                <Send size={16} className="-ml-0.5" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
