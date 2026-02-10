
import React, { useState, useRef, useEffect } from 'react';
import * as api from '../services/api';
import { ChatIcon, CloseIcon, SendIcon, UserIcon, BotIcon } from './icons';
import { ChatMessage } from '../types';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionIdRef = useRef<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const initializeChat = async () => {
        if (isOpen && !chatSessionIdRef.current) {
            try {
                const { sessionId, initialMessage } = await api.startChat();
                chatSessionIdRef.current = sessionId;
                setMessages([initialMessage]);
            } catch (error) {
                console.error("Failed to initialize chatbot:", error);
                setMessages([{
                    id: 'error',
                    sender: 'bot',
                    text: "Sorry, I'm having trouble connecting right now. Please try again later."
                }]);
            }
        }
    };
    initializeChat();
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || !chatSessionIdRef.current) return;

    const sessionId = chatSessionIdRef.current;
    const userMessage: ChatMessage = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      const botMessageId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, { id: botMessageId, sender: 'bot', text: '' }]);
      
      let botResponse = '';
      await api.sendMessageStream(sessionId, currentInput, (chunk) => {
        botResponse += chunk;
        setMessages(prev => prev.map(msg => 
          msg.id === botMessageId ? {...msg, text: botResponse} : msg
        ));
      });

    } catch (error) {
      console.error('Chatbot error:', error);
      const errorMessage: ChatMessage = {
          id: 'error-' + Date.now(),
          sender: 'bot',
          text: 'I encountered an error. Please try asking again.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-blue-700 text-white p-4 rounded-full shadow-lg hover:bg-blue-800 transition-all duration-300 transform hover:scale-110 z-30 active:scale-100"
        aria-label="Toggle Chat"
      >
        {isOpen ? <CloseIcon /> : <ChatIcon />}
      </button>

      {isOpen && (
        <div className="fixed bottom-20 right-6 w-full max-w-sm h-[70vh] max-h-[600px] bg-white rounded-xl shadow-2xl flex flex-col z-30 transform transition-all duration-300 origin-bottom-right animate-in fade-in slide-in-from-bottom-5">
          <div className="bg-blue-700 text-white p-4 rounded-t-xl">
            <h3 className="text-lg font-semibold">NestHelper Support</h3>
          </div>

          <div className="flex-1 p-4 overflow-y-auto bg-slate-50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex items-start gap-3 my-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                 {msg.sender === 'bot' && <div className="bg-slate-300 p-2 rounded-full"><BotIcon /></div>}
                 <div className={`px-4 py-2 rounded-2xl max-w-xs ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-200 text-slate-800 rounded-bl-none'}`}>
                   {msg.text || <span className="animate-pulse">...</span>}
                 </div>
                 {msg.sender === 'user' && <div className="bg-blue-600 text-white p-2 rounded-full"><UserIcon /></div>}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-slate-200 bg-white rounded-b-xl">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask a question..."
                className="flex-1 p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isLoading}
              />
              <button onClick={handleSend} disabled={isLoading || !input.trim()} className="bg-blue-700 text-white p-3 rounded-lg disabled:bg-slate-400 hover:bg-blue-800 transition">
                {isLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <SendIcon />}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
