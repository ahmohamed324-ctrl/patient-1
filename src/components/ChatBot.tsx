import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';
import { getGeminiApiKey } from '../lib/geminiKey';
import { ChatMarkdown } from './ChatMarkdown';

const SYSTEM_INSTRUCTION = `You are Horus AI, a helpful and professional medical assistant for the Horus Medical Portal.
Assist with medical services, booking, and general non-emergency health information.
If a user describes an emergency, advise them to call emergency services immediately.`;

export const ChatBot = () => {
  const location = useLocation();
  const geminiApiKey = getGeminiApiKey();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: "Hello! I'm Horus AI. How can I assist you with your health needs today?" },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<ReturnType<GoogleGenAI['chats']['create']> | null>(null);
  const sendingRef = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!geminiApiKey) {
      chatRef.current = null;
      return;
    }
    const ai = new GoogleGenAI({ apiKey: geminiApiKey });
    chatRef.current = ai.chats.create({
      model: 'gemini-2.0-flash',
      config: { systemInstruction: SYSTEM_INSTRUCTION },
    });
  }, [geminiApiKey]);

  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener('open-horus-chat', handleOpenChat);
    return () => window.removeEventListener('open-horus-chat', handleOpenChat);
  }, []);

  const handleSend = async () => {
    const t = input.trim();
    if (!t || isLoading || sendingRef.current) return;
    if (!geminiApiKey || !chatRef.current) {
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: 'Configure GEMINI_API_KEY or VITE_GEMINI_API_KEY in .env and restart the dev server.' },
      ]);
      return;
    }

    sendingRef.current = true;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: t }]);
    setIsLoading(true);

    try {
      const result = await chatRef.current.sendMessage({ message: t });
      const responseText = result.text?.trim() || 'No response.';
      setMessages((prev) => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: "I'm sorry, I couldn't reach the AI. Check your API key and try again." },
      ]);
    } finally {
      sendingRef.current = false;
      setIsLoading(false);
    }
  };

  if (location.pathname === '/chat' || location.pathname.startsWith('/chat/')) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white w-[350px] md:w-[400px] h-[500px] rounded-2xl shadow-2xl border border-primary/10 flex flex-col overflow-hidden mb-4"
          >
            <div className="bg-primary p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined">smart_toy</span>
                </div>
                <div>
                  <h3 className="font-bold text-sm">Horus AI Assistant</h3>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span className="text-[10px] opacity-80">{geminiApiKey ? 'Online' : 'No API key'}</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-lg transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                      msg.role === 'user'
                        ? 'bg-primary text-white rounded-tr-none shadow-lg shadow-primary/20'
                        : 'bg-white text-slate-700 border border-slate-100 shadow-sm rounded-tl-none'
                    }`}
                  >
                    {msg.role === 'model' ? (
                      <ChatMarkdown text={msg.text} />
                    ) : (
                      <span className="whitespace-pre-wrap">{msg.text}</span>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-100 shadow-sm p-3 rounded-2xl rounded-tl-none flex gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white border-t border-slate-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key !== 'Enter' || e.nativeEvent.isComposing) return;
                    e.preventDefault();
                    void handleSend();
                  }}
                  placeholder="Type your message..."
                  className="flex-1 bg-slate-50 border-none focus:ring-2 focus:ring-primary/20 rounded-xl px-4 py-2 text-sm"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="bg-primary text-white w-10 h-10 rounded-xl flex items-center justify-center hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
                >
                  <span className="material-symbols-outlined text-xl">send</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-90 ${
          isOpen ? 'bg-slate-800 text-white rotate-90' : 'bg-primary text-white hover:scale-110'
        }`}
      >
        <span className="material-symbols-outlined text-3xl">{isOpen ? 'close' : 'chat'}</span>
      </button>
    </div>
  );
};
