import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { getChatbotContext, CHATBOT_INTRO } from '../data/chatbotKnowledge';
import { generateChatResponse, type ChatResponse } from '../services/chatbotAI';
import type { ChatbotContext } from '../data/chatbotKnowledge';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  source?: ChatResponse['source'];
  category?: string;
  timestamp: Date;
}

interface ChatbotContextType {
  isOpen: boolean;
  isMinimized: boolean;
  messages: ChatMessage[];
  isTyping: boolean;
  context: ChatbotContext;
  open: () => void;
  close: () => void;
  toggle: () => void;
  minimize: () => void;
  sendMessage: (text: string) => Promise<void>;
  clearChat: () => void;
}

const ChatbotCtx = createContext<ChatbotContextType | null>(null);

export function ChatbotProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const location = useLocation();
  const context = getChatbotContext(user?.role ?? null, location.pathname);

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [introShown, setIntroShown] = useState(false);

  const open = useCallback(() => {
    setIsOpen(true);
    setIsMinimized(false);
    if (!introShown) {
      setIntroShown(true);
      setMessages([{
        id: 'intro',
        role: 'assistant',
        content: CHATBOT_INTRO[context],
        source: 'knowledge',
        category: 'Welcome',
        timestamp: new Date(),
      }]);
    }
  }, [context, introShown]);

  const close = useCallback(() => {
    setIsOpen(false);
    setIsMinimized(false);
  }, []);

  const toggle = useCallback(() => {
    if (isOpen) close();
    else open();
  }, [isOpen, open, close]);

  const minimize = useCallback(() => setIsMinimized(true), []);

  const clearChat = useCallback(() => {
    setMessages([]);
    setIntroShown(false);
  }, []);

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const response = await generateChatResponse(trimmed, context);
      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: response.text,
        source: response.source,
        category: response.category,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [...prev, {
        id: `e-${Date.now()}`,
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again! 🔄',
        source: 'fallback',
        timestamp: new Date(),
      }]);
    } finally {
      setIsTyping(false);
    }
  }, [context]);

  return (
    <ChatbotCtx.Provider value={{
      isOpen, isMinimized, messages, isTyping, context,
      open, close, toggle, minimize, sendMessage, clearChat,
    }}>
      {children}
    </ChatbotCtx.Provider>
  );
}

export function useChatbot() {
  const ctx = useContext(ChatbotCtx);
  if (!ctx) throw new Error('useChatbot must be used within ChatbotProvider');
  return ctx;
}
