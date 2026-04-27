import React from 'react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { User, Activity } from 'lucide-react';

interface ChatMessageProps {
  role: 'user' | 'model';
  text: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ role, text }) => {
  const isUser = role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}
      id={`message-${isUser ? 'user' : 'ai'}`}
    >
      <div className={`flex max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        <div 
          className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center shadow-sm ${
            isUser ? 'bg-indigo-600 ml-3' : 'bg-emerald-600 mr-3'
          }`}
        >
          {isUser ? (
            <User className="h-5 w-5 text-white" />
          ) : (
            <Activity className="h-5 w-5 text-white" />
          )}
        </div>
        
        <div 
          className={`px-5 py-3 rounded-2xl shadow-sm ${
            isUser 
              ? 'bg-indigo-600 text-white rounded-tr-none' 
              : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none'
          }`}
        >
          {!isUser && (
            <div className="text-[10px] uppercase tracking-wider font-bold text-emerald-600 mb-1">
              VitalAssist Response
            </div>
          )}
          <div className="prose prose-sm max-w-none prose-p:leading-relaxed prose-headings:mb-2 prose-headings:mt-4 first:prose-headings:mt-0">
            <ReactMarkdown>{text}</ReactMarkdown>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
