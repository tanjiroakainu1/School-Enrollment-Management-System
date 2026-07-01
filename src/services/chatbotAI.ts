import {
  KNOWLEDGE_BASE,
  type ChatbotContext,
  type KnowledgeEntry,
} from '../data/chatbotKnowledge';

export interface ChatResponse {
  text: string;
  source: 'knowledge' | 'wikipedia' | 'fallback';
  category?: string;
}

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function scoreEntry(query: string, entry: KnowledgeEntry, context: ChatbotContext): number {
  const q = normalize(query);
  let score = 0;

  if (entry.contexts) {
    if (entry.contexts.includes(context)) score += 15;
    else if (context !== 'guest') return 0;
  }

  for (const kw of entry.keywords) {
    const k = normalize(kw);
    if (q.includes(k)) score += k.length * 2;
    const words = k.split(' ');
    for (const w of words) {
      if (w.length > 3 && q.includes(w)) score += w.length;
    }
  }
  return score;
}

export function matchLocalKnowledge(query: string, context: ChatbotContext): ChatResponse | null {
  let best: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    const score = scoreEntry(query, entry, context);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore >= 4) {
    return { text: best.answer, source: 'knowledge', category: best.category };
  }
  return null;
}

async function fetchWikipedia(query: string): Promise<string | null> {
  const topic = query
    .replace(/^(what is|who is|tell me about|define|explain)\s+/i, '')
    .replace(/\?+$/, '')
    .trim()
    .split(' ')
    .slice(0, 5)
    .join('_');

  if (!topic || topic.length < 2) return null;

  try {
    const title = encodeURIComponent(topic.replace(/ /g, '_'));
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${title}`,
      { headers: { Accept: 'application/json' } }
    );
    if (!res.ok) {
      const searchRes = await fetch(
        `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(query)}&limit=1&format=json&origin=*`
      );
      if (!searchRes.ok) return null;
      const [, titles] = await searchRes.json();
      if (!titles?.[0]) return null;
      const retry = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(titles[0].replace(/ /g, '_'))}`,
        { headers: { Accept: 'application/json' } }
      );
      if (!retry.ok) return null;
      const data = await retry.json();
      return formatWiki(data);
    }
    const data = await res.json();
    return formatWiki(data);
  } catch {
    return null;
  }
}

function formatWiki(data: { title?: string; extract?: string; description?: string }): string | null {
  if (!data.extract) return null;
  const desc = data.description ? `*${data.description}*\n\n` : '';
  const extract = data.extract.length > 600 ? data.extract.slice(0, 600) + '…' : data.extract;
  return `**${data.title}**\n\n${desc}${extract}\n\n*Source: Wikipedia*`;
}

const GENERAL_RESPONSES: Record<string, string> = {
  hello: `Hello! 👋 I'm **Nova**, your AI assistant. Ask me about the enrollment system, your role dashboard, or anything in the world!`,
  hi: `Hi there! 🌟 I'm Nova — ready to help with enrollment questions or general knowledge. Try a quick question below!`,
  thanks: `You're welcome! 😊 Feel free to ask anything else about the system or the world outside. I'm always here!`,
  thank: `Happy to help! 🙌 Let me know if you need anything else.`,
  bye: `Goodbye! 👋 Come back anytime — I'll be right here floating in the corner!`,
  help: `I can help with:\n• **System** — enrollment flow, roles, login, features\n• **Your role** — dashboard guides & workflows\n• **General** — Wikipedia-powered answers on any topic\n\nTap a quick question or type your own!`,
};

function matchGreeting(query: string): string | null {
  const q = normalize(query);
  for (const [key, response] of Object.entries(GENERAL_RESPONSES)) {
    if (q === key || q.startsWith(key + ' ') || q.endsWith(' ' + key)) {
      return response;
    }
  }
  if (/^(hello|hi|hey|good morning|good afternoon|good evening)/.test(q)) {
    return GENERAL_RESPONSES.hello;
  }
  return null;
}

export async function generateChatResponse(
  query: string,
  context: ChatbotContext
): Promise<ChatResponse> {
  const trimmed = query.trim();
  if (!trimmed) {
    return { text: 'Please type a question and I\'ll do my best to help! 💬', source: 'fallback' };
  }

  const greeting = matchGreeting(trimmed);
  if (greeting) return { text: greeting, source: 'knowledge', category: 'Greeting' };

  const local = matchLocalKnowledge(trimmed, context);
  if (local) return local;

  const wiki = await fetchWikipedia(trimmed);
  if (wiki) return { text: wiki, source: 'wikipedia', category: 'General Knowledge' };

  return {
    text: `I searched my knowledge base and Wikipedia but couldn't find a specific answer for that.\n\n**Try asking about:**\n• Enrollment flow or login credentials\n• Your role's dashboard features\n• "What is [topic]?" for general knowledge\n\nOr tap one of the **Quick Questions** below — they're tailored to your current role! 🔍`,
    source: 'fallback',
    category: 'Help',
  };
}

/** Run automated tests — used by test script */
export async function runChatbotTests(): Promise<{ name: string; pass: boolean; detail: string }[]> {
  const tests: { name: string; query: string; context: ChatbotContext; expectSource: ChatResponse['source'] }[] = [
    { name: 'Guest system question', query: 'What is this enrollment system?', context: 'guest', expectSource: 'knowledge' },
    { name: 'Login credentials', query: 'demo login credentials', context: 'guest', expectSource: 'knowledge' },
    { name: 'Super admin users', query: 'How do I manage users?', context: 'super-admin', expectSource: 'knowledge' },
    { name: 'Super admin add user', query: 'step by step add new user account', context: 'super-admin', expectSource: 'knowledge' },
    { name: 'Registrar approve', query: 'approve enrollment process', context: 'registrar', expectSource: 'knowledge' },
    { name: 'Registrar under review', query: 'what does under-review application status mean', context: 'registrar', expectSource: 'knowledge' },
    { name: 'Cashier payment', query: 'record payment', context: 'cashier', expectSource: 'knowledge' },
    { name: 'Cashier tuition calc', query: 'how is tuition calculated per unit', context: 'cashier', expectSource: 'knowledge' },
    { name: 'Student fees', query: 'fee assessment balance', context: 'student', expectSource: 'knowledge' },
    { name: 'Student COR', query: 'download Certificate of Registration COR', context: 'student', expectSource: 'knowledge' },
    { name: 'Guest programs', query: 'what degree programs are available', context: 'guest', expectSource: 'knowledge' },
    { name: 'Guest mobile', query: 'is this enrollment system mobile responsive', context: 'guest', expectSource: 'knowledge' },
    { name: 'Greeting', query: 'hello', context: 'guest', expectSource: 'knowledge' },
    { name: 'Nova identity', query: 'who are you nova', context: 'guest', expectSource: 'knowledge' },
    { name: 'Nova role tips', query: 'what can Nova AI help me with as Cashier', context: 'cashier', expectSource: 'knowledge' },
    { name: 'Wikipedia AI', query: 'What is artificial intelligence?', context: 'guest', expectSource: 'wikipedia' },
    { name: 'Wikipedia Philippines', query: 'Tell me about the Philippines', context: 'guest', expectSource: 'wikipedia' },
  ];

  const results = [];
  for (const t of tests) {
    try {
      const res = await generateChatResponse(t.query, t.context);
      const pass = res.source === t.expectSource || (t.expectSource === 'wikipedia' && res.text.includes('Wikipedia'));
      results.push({
        name: t.name,
        pass,
        detail: `source=${res.source}, len=${res.text.length}`,
      });
    } catch (e) {
      results.push({ name: t.name, pass: false, detail: String(e) });
    }
  }
  return results;
}
