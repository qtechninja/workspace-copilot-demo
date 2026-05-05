import { useState, useRef, useEffect } from 'react';
import { Send, ThumbsUp, ThumbsDown, ChevronDown, ChevronUp, Database, Zap, MessageSquare } from 'lucide-react';
import { api } from '../lib/api';
import { ThinkingBubble } from '../components/ui/Loading';
import { useToast } from '../components/ui/Toast';

const EXAMPLE_QUERIES = [
  "What deals are stuck in pipeline for 14+ days?",
  "Show me all hot leads",
  "How many open P1 tickets do we have?",
  "What's the current sprint velocity?",
  "Which deals are in negotiation stage?",
  "Are there any SLA breaches?",
  "Show me LinkedIn leads with high scores",
  "What did Sprint 12 accomplish?",
];

const SOURCE_ICONS = { Airtable: '🟠', 'Google Sheets': '🟢' };
const SOURCE_COLORS = { Airtable: 'bg-orange-50 border-orange-200 text-orange-700', 'Google Sheets': 'bg-emerald-50 border-emerald-200 text-emerald-700' };

function renderMarkdown(text) {
  if (!text) return null;
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const rendered = parts.map((p, j) =>
      p.startsWith('**') && p.endsWith('**')
        ? <strong key={j}>{p.slice(2, -2)}</strong>
        : p
    );
    if (line === '---') return <hr key={i} className="border-gray-200 my-3" />;
    return <span key={i}>{rendered}{i < text.split('\n').length - 1 && <br />}</span>;
  });
}

function formatVal(val) {
  if (val === null || val === undefined) return '—';
  if (typeof val === 'boolean') return val ? '✓' : '✗';
  if (typeof val === 'number' && val > 1000) return val.toLocaleString();
  return String(val);
}

function SourceTable({ source }) {
  const [expanded, setExpanded] = useState(false);
  const rows = source.rows || [];
  const fields = source.fields || [];
  const displayRows = expanded ? rows : rows.slice(0, 3);
  const hasMore = rows.length > 3;

  if (!rows.length || !fields.length) return null;

  const colorClass = SOURCE_COLORS[source.sourceType] || 'bg-gray-50 border-gray-200 text-gray-700';

  return (
    <div className="mt-3 border border-gray-200 rounded-xl overflow-hidden">
      <div className={`flex items-center justify-between px-4 py-2.5 border-b border-gray-200 ${colorClass.split(' ')[0]} border-opacity-50`}>
        <div className="flex items-center gap-2">
          <span className="text-base">{SOURCE_ICONS[source.sourceType] || '📊'}</span>
          <span className="text-sm font-semibold text-gray-800">{source.sourceName}</span>
          <span className="text-xs text-gray-400">{source.sourceType}</span>
          <span className="text-xs font-medium bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full">
            {rows.length} row{rows.length !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-400 mr-1">{fields.slice(0, 3).join(', ')}{fields.length > 3 ? '…' : ''}</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              {fields.map(f => (
                <th key={f} className="px-3 py-2 text-left text-xs font-semibold text-gray-500 whitespace-nowrap">
                  {f}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {displayRows.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50">
                {fields.map(f => (
                  <td key={f} className="px-3 py-2 text-xs text-gray-700 whitespace-nowrap max-w-xs truncate">
                    {formatVal(row[f])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {hasMore && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-center gap-1 py-2 text-xs text-primary-600 hover:bg-primary-50 transition-colors border-t border-gray-100"
        >
          {expanded
            ? <><ChevronUp className="w-3.5 h-3.5" /> Show less</>
            : <><ChevronDown className="w-3.5 h-3.5" /> Show {rows.length - 3} more rows</>
          }
        </button>
      )}
    </div>
  );
}

function AssistantMessage({ msg, onFeedback }) {
  const [feedback, setFeedback] = useState(msg.feedback || null);
  const [submitting, setSubmitting] = useState(false);

  async function handleFeedback(value) {
    if (feedback || !msg.id) return;
    setSubmitting(true);
    try {
      await api.patch(`/audit/${msg.id}/feedback`, { feedback: value });
      setFeedback(value);
      onFeedback?.(msg.id, value);
    } catch {
      // silent
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Zap className="w-4 h-4 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3.5 shadow-sm">
          <div className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
            {renderMarkdown(msg.answerText)}
          </div>
          {msg.sourceLinks?.map((source, i) => (
            <SourceTable key={i} source={source} />
          ))}
          <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400">{msg.latencyMs}ms</span>
              {msg.inputTokens && (
                <span className="text-xs text-gray-400">{msg.inputTokens + msg.outputTokens} tokens · ${msg.tokenCostUsd?.toFixed(4)}</span>
              )}
              {msg.dataSourcesHit?.map(src => (
                <span key={src} className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                  {src}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1">
              {feedback ? (
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${feedback === 'correct' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                  {feedback === 'correct' ? '✓ Correct' : '✗ Wrong'}
                </span>
              ) : (
                <>
                  <button
                    onClick={() => handleFeedback('correct')}
                    disabled={submitting}
                    title="Mark as correct"
                    className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleFeedback('wrong')}
                    disabled={submitting}
                    title="Mark as wrong"
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WelcomeScreen({ sources, onQuery }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mb-5">
        <Zap className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Ask your workspace anything</h2>
      <p className="text-gray-500 text-base mb-8 text-center max-w-md">
        Query across CRM deals, marketing leads, support tickets, and team velocity — in plain English.
      </p>
      {sources.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {sources.map(s => (
            <span key={s.id} className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${SOURCE_COLORS[s.sourceType] || 'bg-gray-100 border-gray-200 text-gray-600'}`}>
              <Database className="w-3 h-3" />
              {s.sourceName}
              <span className="opacity-60">· {s.recordCount} rows</span>
            </span>
          ))}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-2xl">
        {EXAMPLE_QUERIES.slice(0, 6).map(q => (
          <button
            key={q}
            onClick={() => onQuery(q)}
            className="text-left px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 transition-all duration-150"
          >
            <MessageSquare className="w-3.5 h-3.5 inline-block mr-2 opacity-50" />
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [sources, setSources] = useState([]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const { toast } = useToast();

  useEffect(() => {
    api.get('/schema')
      .then(res => setSources(res.data || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  async function handleSubmit(e) {
    e?.preventDefault();
    const q = input.trim();
    if (!q || thinking) return;

    setInput('');
    setMessages(prev => [...prev, { type: 'user', content: q }]);
    setThinking(true);

    try {
      const res = await api.post('/query', { question: q });
      const data = res.data;
      setMessages(prev => [...prev, { type: 'assistant', ...data }]);
    } catch (err) {
      toast(err.message || 'Failed to get answer', 'error');
      setMessages(prev => [...prev, {
        type: 'assistant',
        answerText: `Sorry, I couldn't process that question. Please try again.`,
        sourceLinks: [],
        dataSourcesHit: [],
        latencyMs: 0,
      }]);
    } finally {
      setThinking(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }

  function handleExampleClick(q) {
    setInput(q);
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  return (
    <div className="flex flex-1 h-[calc(100vh-4rem)] overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-72 xl:w-80 flex-col border-r border-gray-200 bg-white overflow-y-auto flex-shrink-0">
        <div className="p-5 border-b border-gray-100">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Connected Sources</h3>
          <div className="space-y-2">
            {sources.length === 0
              ? [1,2,3,4].map(i => <div key={i} className="h-9 bg-gray-100 rounded-lg animate-pulse" />)
              : sources.map(s => (
                <div key={s.id} className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-gray-50">
                  <span className="text-base">{SOURCE_ICONS[s.sourceType] || '📊'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{s.sourceName}</p>
                    <p className="text-xs text-gray-400">{s.sourceType} · {s.recordCount} rows</p>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" title="Connected" />
                </div>
              ))
            }
          </div>
        </div>
        <div className="p-5 flex-1">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Example Queries</h3>
          <div className="space-y-1.5">
            {EXAMPLE_QUERIES.map(q => (
              <button
                key={q}
                onClick={() => handleExampleClick(q)}
                className="w-full text-left px-3 py-2 text-sm text-gray-600 rounded-lg hover:bg-primary-50 hover:text-primary-700 transition-colors leading-snug"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <WelcomeScreen sources={sources} onQuery={handleExampleClick} />
          ) : (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
              {messages.map((msg, i) => (
                <div key={i}>
                  {msg.type === 'user' ? (
                    <div className="flex justify-end">
                      <div className="bg-primary-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-xl text-sm shadow-sm">
                        {msg.content}
                      </div>
                    </div>
                  ) : (
                    <AssistantMessage msg={msg} />
                  )}
                </div>
              ))}
              {thinking && <ThinkingBubble />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 bg-white px-4 sm:px-6 py-4">
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
            <div className="flex gap-3 items-end">
              <textarea
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask a question about your workspace data…"
                rows={1}
                className="input-field flex-1 resize-none min-h-[44px] max-h-36"
                style={{ overflowY: input.split('\n').length > 2 ? 'auto' : 'hidden' }}
              />
              <button
                type="submit"
                disabled={!input.trim() || thinking}
                className="btn-primary flex-shrink-0 h-11 px-4 gap-2"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              Press Enter to send · Shift+Enter for new line · Powered by Claude claude-3-5-sonnet-20241022
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
