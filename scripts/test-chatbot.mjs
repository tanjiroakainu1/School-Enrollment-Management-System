/**
 * Nova AI Chatbot test runner
 * Run: node scripts/test-chatbot.mjs
 */

const KNOWLEDGE = [
  { keywords: ['what is', 'system', 'enrollment'], answer: 'SEM system' },
  { keywords: ['login', 'credentials', 'password'], answer: 'credentials' },
  { keywords: ['approve', 'enrollment'], answer: 'approve' },
  { keywords: ['record payment', 'payment'], answer: 'payment' },
  { keywords: ['fee', 'balance'], answer: 'fees' },
  { keywords: ['hello', 'hi'], answer: 'greeting' },
  { keywords: ['nova', 'who are you'], answer: 'nova' },
];

function matchLocal(q) {
  const lower = q.toLowerCase();
  for (const e of KNOWLEDGE) {
    if (e.keywords.some((k) => lower.includes(k))) return e.answer;
  }
  return null;
}

async function fetchWiki(query) {
  const topic = query.replace(/^(what is|who is|tell me about)\s+/i, '').replace(/\?+$/, '').trim();
  const title = encodeURIComponent(topic.split(' ').slice(0, 4).join('_'));
  try {
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data.extract ? data.title : null;
  } catch {
    return null;
  }
}

async function runTests() {
  console.log('\n🤖 Nova AI Chatbot Tests\n' + '═'.repeat(50));

  const localTests = [
    ['Guest system question', 'What is this enrollment system?', true],
    ['Login credentials', 'demo login credentials', true],
    ['Greeting', 'hello', true],
    ['Nova identity', 'who are you nova', true],
    ['Registrar approve', 'approve enrollment process', true],
    ['Cashier payment', 'record payment', true],
    ['Student fees', 'fee assessment balance', true],
    ['Unknown query', 'xyzabc123random', false],
  ];

  let passed = 0;
  for (const [name, query, shouldMatch] of localTests) {
    const result = matchLocal(query);
    const ok = shouldMatch ? !!result : !result;
    console.log(`${ok ? '✅' : '❌'} ${name}: ${result || '(no match)'}`);
    if (ok) passed++;
  }

  console.log('\n🌍 Wikipedia API Tests\n' + '─'.repeat(50));
  const wikiTests = ['Artificial intelligence', 'Philippines', 'JavaScript'];
  for (const topic of wikiTests) {
    const result = await fetchWiki(`What is ${topic}?`);
    const ok = !!result;
    console.log(`${ok ? '✅' : '❌'} Wikipedia: ${topic} → ${result || 'failed'}`);
    if (ok) passed++;
  }

  const total = localTests.length + wikiTests.length;
  console.log('\n' + '═'.repeat(50));
  console.log(`Results: ${passed}/${total} tests passed\n`);
  process.exit(passed === total ? 0 : 1);
}

runTests();
