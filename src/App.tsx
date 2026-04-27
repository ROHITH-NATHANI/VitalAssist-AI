/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, Activity, Sparkles, Stethoscope, Pill, Thermometer } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { sendMessage, Message } from './services/geminiService';
import { Header } from './components/Header';
import { MedicalDisclaimer } from './components/MedicalDisclaimer';
import { ChatMessage } from './components/ChatMessage';

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Welcome to VitalAssist AI. I'm here to help with your health questions, symptom analysis, and clinical information. How can I assist you today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await sendMessage(messages, userMessage);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: "I encountered a technical diagnostic error. Please try your request again." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    { icon: <Thermometer className="h-4 w-4" />, label: "Fever Advice", text: "What should I do if I have a persistent fever?" },
    { icon: <Stethoscope className="h-4 w-4" />, label: "Symptom Check", text: "I'd like to check some symptoms I'm having." },
    { icon: <Pill className="h-4 w-4" />, label: "Medication Info", text: "How do I research side effects for a medication?" },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col font-sans" id="app-container">
      <Header />
      
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 flex flex-col">
        <MedicalDisclaimer />

        <div className="flex-1 overflow-y-auto mb-6 pr-2 custom-scrollbar space-y-2">
          <AnimatePresence mode="popLayout">
            {messages.map((msg, index) => (
              <ChatMessage key={index} role={msg.role} text={msg.text} />
            ))}
          </AnimatePresence>
          
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start mb-6"
              id="loading-indicator"
            >
              <div className="flex items-center space-x-3 bg-white border border-gray-100 px-5 py-3 rounded-2xl rounded-tl-none shadow-sm">
                <div className="flex space-x-1">
                  <div className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="h-2 w-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="h-2 w-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
                <span className="text-xs font-medium text-gray-400">Analyzing clinical data...</span>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {messages.length === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6" id="quick-actions">
            {quickActions.map((action, i) => (
              <motion.button
                key={i}
                whileHover={{ y: -2, backgroundColor: '#EEF2FF' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { setInput(action.text); }}
                className="flex items-center space-x-3 p-4 bg-white border border-gray-100 rounded-xl shadow-sm text-left transition-colors"
                id={`quick-action-${i}`}
              >
                <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                  {action.icon}
                </div>
                <span className="text-sm font-medium text-gray-700">{action.label}</span>
              </motion.button>
            ))}
          </div>
        )}

        <form 
          onSubmit={handleSend}
          className="relative bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 p-2"
          id="chat-form"
        >
          <div className="flex items-center">
            <div className="pl-4 text-indigo-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your health question or symptoms..."
              className="flex-1 bg-transparent border-none focus:ring-0 px-4 py-3 text-gray-700 placeholder-gray-400 text-sm"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`p-3 rounded-xl transition-all ${
                input.trim() && !isLoading
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
              id="send-button"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </form>
        
        <p className="mt-4 text-center text-[11px] text-gray-400 font-medium uppercase tracking-widest flex items-center justify-center">
          <Activity className="h-3 w-3 mr-2 text-emerald-400" />
          Encrypted Health analysis line active
        </p>
      </main>
    </div>
  );
}

