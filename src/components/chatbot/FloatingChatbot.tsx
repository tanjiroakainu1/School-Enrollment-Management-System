import { useState, useRef, useEffect } from 'react';
import {
  Bot, X, Minus, Send, Sparkles, Trash2, Maximize2,
  BookOpen, Globe, Brain, Zap,
} from 'lucide-react';
import { useChatbot } from '../../context/ChatbotContext';
import { QUICK_QUESTIONS } from '../../data/chatbotKnowledge';
import { DEVELOPER } from '../../data/developer';

function renderMarkdown(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    const rendered = parts.map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={j} className="font-bold text-inherit">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={j} className="px-1.5 py-0.5 rounded-md bg-black/10 dark:bg-white/10 text-[0.85em] font-mono">{part.slice(1, -1)}</code>;
      }
      if (part.startsWith('*') && part.endsWith('*') && !part.startsWith('**')) {
        return <em key={j} className="italic opacity-80">{part.slice(1, -1)}</em>;
      }
      return part;
    });
    return (
      <span key={i}>
        {rendered}
        {i < lines.length - 1 && <br />}
      </span>
    );
  });
}

function SourceBadge({ source, category }: { source?: string; category?: string }) {
  if (!source || source === 'knowledge') {
    return (
      <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-emerald-500 dark:text-emerald-400">
        <Brain className="w-2.5 h-2.5" /> {category || 'SEM Knowledge'}
      </span>
    );
  }
  if (source === 'wikipedia') {
    return (
      <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-red-500 dark:text-red-400">
        <Globe className="w-2.5 h-2.5" /> Wikipedia
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">
      <Zap className="w-2.5 h-2.5" /> Nova
    </span>
  );
}

const CONTEXT_LABELS: Record<string, { label: string; color: string }> = {
  guest: { label: 'Guest', color: 'bg-slate-500' },
  'super-admin': { label: 'Super Admin', color: 'bg-red-600' },
  registrar: { label: 'Registrar', color: 'bg-rose-600' },
  cashier: { label: 'Cashier', color: 'bg-emerald-600' },
  student: { label: 'Student', color: 'bg-orange-500' },
};

export default function FloatingChatbot() {
  const {
    isOpen, isMinimized, messages, isTyping, context,
    toggle, close, minimize, sendMessage, clearChat,
  } = useChatbot();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const quickQuestions = QUICK_QUESTIONS[context];
  const ctxInfo = CONTEXT_LABELS[context];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && !isMinimized) inputRef.current?.focus();
  }, [isOpen, isMinimized]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const text = input;
    setInput('');
    await sendMessage(text);
  };

  const handleQuickQuestion = async (question: string) => {
    if (isTyping) return;
    await sendMessage(question);
  };

  if (!isOpen) {
    return (
      <button
        onClick={toggle}
        className="chatbot-fab group"
        aria-label="Open Nova AI assistant"
        title="Ask Nova AI"
      >
        <span className="chatbot-fab-ring" />
        <span className="chatbot-fab-glow" />
        <span className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 via-rose-600 to-emerald-500 shadow-2xl shadow-rose-500/40 ring-2 ring-white/30 dark:ring-slate-700/50 group-hover:scale-110 transition-transform duration-300">
          <Bot className="w-7 h-7 text-white" />
        </span>
        <span className="chatbot-fab-badge">AI</span>
      </button>
    );
  }

  if (isMinimized) {
    return (
      <button
        onClick={toggle}
        className="chatbot-minimized"
        aria-label="Expand Nova AI"
      >
        <Bot className="w-5 h-5 text-white" />
        <span className="text-sm font-bold text-white">Nova AI</span>
        <Maximize2 className="w-4 h-4 text-white/70" />
      </button>
    );
  }

  const categories = [...new Set(quickQuestions.map((q) => q.category))];

  return (
    <div className="chatbot-panel animate-chatbot-in">
      {/* Header */}
      <div className="chatbot-header">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.15)_0,_transparent_60%)]" />
        <div className="relative flex items-center gap-3 min-w-0">
          <div className="relative shrink-0">
            <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center ring-2 ring-white/30 dev-avatar-float">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full ring-2 ring-red-700" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-white text-base tracking-tight">Nova AI</h3>
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full text-white ${ctxInfo.color}`}>
                {ctxInfo.label}
              </span>
              <span className="text-[10px] text-white/60 truncate">Enrollment Assistant</span>
            </div>
          </div>
        </div>
        <div className="relative flex items-center gap-1 shrink-0">
          <button onClick={clearChat} className="chatbot-header-btn" title="Clear chat" aria-label="Clear chat">
            <Trash2 className="w-4 h-4" />
          </button>
          <button onClick={minimize} className="chatbot-header-btn" title="Minimize" aria-label="Minimize">
            <Minus className="w-4 h-4" />
          </button>
          <button onClick={close} className="chatbot-header-btn" title="Close" aria-label="Close">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Questions */}
      <div className="chatbot-quick-section">
        <div className="flex items-center gap-2 px-4 py-2 border-b border-slate-100 dark:border-slate-700/50">
          <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-300">
            Quick Questions
          </span>
          <span className="ml-auto text-[9px] font-bold px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-300 ring-1 ring-red-200 dark:ring-red-800/60">
            {quickQuestions.length}
          </span>
        </div>
        <div className="px-3 py-3 space-y-2.5 max-h-[200px] overflow-y-auto scrollbar-thin">
          {categories.map((cat) => (
            <div key={cat}>
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 px-1 mb-1.5">{cat}</p>
              <div className="flex flex-wrap gap-1.5">
                {quickQuestions.filter((q) => q.category === cat).map((q) => (
                  <button
                    key={q.id}
                    onClick={() => handleQuickQuestion(q.question)}
                    disabled={isTyping}
                    className="chatbot-quick-chip"
                  >
                    <span>{q.emoji}</span>
                    <span>{q.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="chatbot-messages scrollbar-thin">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
          >
            <div className={`chatbot-bubble ${msg.role === 'user' ? 'chatbot-bubble-user' : 'chatbot-bubble-bot'}`}>
              {msg.role === 'assistant' && (
                <div className="mb-1.5">
                  <SourceBadge source={msg.source} category={msg.category} />
                </div>
              )}
              <div className="text-sm leading-relaxed">{renderMarkdown(msg.content)}</div>
              <p className="text-[9px] opacity-50 mt-1.5 text-right">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="chatbot-bubble chatbot-bubble-bot">
              <div className="flex items-center gap-1.5 py-1">
                <span className="chatbot-typing-dot" />
                <span className="chatbot-typing-dot delay-100" />
                <span className="chatbot-typing-dot delay-200" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="chatbot-input-area">
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
          placeholder="Ask about the system or the world…"
          disabled={isTyping}
          className="chatbot-input"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isTyping}
          className="chatbot-send-btn"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

      <p className="text-[9px] text-center text-slate-400 dark:text-slate-400 py-2 px-3 border-t border-slate-100 dark:border-slate-700/50">
        Nova AI by {DEVELOPER.name} · System + Wikipedia knowledge
      </p>
    </div>
  );
}
