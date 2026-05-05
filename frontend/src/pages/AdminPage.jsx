import { useState, useEffect, useCallback } from 'react';
import { BarChart2, Clock, DollarSign, Target, ThumbsUp, ThumbsDown, Minus, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { api } from '../lib/api';
import { StatCard } from '../components/ui/Card';
import { PageLoader } from '../components/ui/Loading';
import EmptyState from '../components/ui/EmptyState';
import Badge from '../components/ui/Badge';
import { useToast } from '../components/ui/Toast';

const TABS = ['Statistics', 'Audit Log'];

function timeAgo(dateStr) {
  const now = new Date();
  const then = new Date(dateStr);
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function FeedbackBadge({ value }) {
  if (value === 'correct') return <Badge variant="success">✓ Correct</Badge>;
  if (value === 'wrong') return <Badge variant="danger">✗ Wrong</Badge>;
  return <Badge variant="gray">— Unrated</Badge>;
}

function AccuracyBar({ correct, wrong, unrated }) {
  const total = correct + wrong + unrated;
  if (!total) return null;
  const pCorrect = (correct / total) * 100;
  const pWrong = (wrong / total) * 100;
  const pUnrated = (unrated / total) * 100;

  return (
    <div className="space-y-2">
      <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
        {correct > 0 && (
          <div className="bg-emerald-500 rounded-l-full" style={{ width: `${pCorrect}%` }} title={`${correct} correct`} />
        )}
        {wrong > 0 && (
          <div className="bg-red-400" style={{ width: `${pWrong}%` }} title={`${wrong} wrong`} />
        )}
        {unrated > 0 && (
          <div className="bg-gray-200 rounded-r-full flex-1" style={{ width: `${pUnrated}%` }} title={`${unrated} unrated`} />
        )}
      </div>
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />{correct} correct</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" />{wrong} wrong</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-300 inline-block" />{unrated} unrated</span>
      </div>
    </div>
  );
}

function StatsTab({ stats, loading }) {
  if (loading) return <PageLoader />;
  if (!stats) return null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Queries"
          value={stats.totalQueries.toLocaleString()}
          sub={`${stats.todayQueries} today`}
          icon={BarChart2}
          color="primary"
        />
        <StatCard
          label="Avg Latency"
          value={`${stats.avgLatencyMs.toLocaleString()}ms`}
          sub="across all queries"
          icon={Clock}
          color="warning"
        />
        <StatCard
          label="Accuracy Rate"
          value={stats.accuracyRate !== null ? `${stats.accuracyRate}%` : 'N/A'}
          sub={`from ${stats.feedbackCounts.correct + stats.feedbackCounts.wrong} rated`}
          icon={Target}
          color="success"
        />
        <StatCard
          label="Total Token Cost"
          value={`$${stats.totalCost.toFixed(3)}`}
          sub={`$${stats.todayCost.toFixed(4)} today`}
          icon={DollarSign}
          color="danger"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card card-body">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Answer Accuracy</h3>
          <AccuracyBar
            correct={stats.feedbackCounts.correct}
            wrong={stats.feedbackCounts.wrong}
            unrated={stats.feedbackCounts.unrated}
          />
        </div>
        <div className="card card-body">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Most Queried Sources</h3>
          {stats.topSources?.length > 0 ? (
            <div className="space-y-2.5">
              {stats.topSources.map(s => {
                const max = stats.topSources[0].count;
                return (
                  <div key={s.name} className="flex items-center gap-3">
                    <span className="text-sm text-gray-700 w-36 truncate flex-shrink-0">{s.name}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-primary-500 h-2 rounded-full transition-all"
                        style={{ width: `${(s.count / max) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-10 text-right flex-shrink-0">{s.count}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-400">No data yet</p>
          )}
        </div>
      </div>

      {stats.dailyActivity?.length > 0 && (
        <div className="card card-body">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Daily Query Activity (last 7 days)</h3>
          <div className="flex items-end gap-2 h-24">
            {stats.dailyActivity.map(d => {
              const max = Math.max(...stats.dailyActivity.map(x => x.queries));
              const pct = max > 0 ? (d.queries / max) * 100 : 0;
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1" title={`${d.queries} queries on ${d.day}`}>
                  <span className="text-xs text-gray-500">{d.queries}</span>
                  <div
                    className="w-full bg-primary-500 rounded-t-sm transition-all"
                    style={{ height: `${Math.max(pct, 4)}%` }}
                  />
                  <span className="text-xs text-gray-400 whitespace-nowrap">{d.day.slice(5)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function AuditRow({ log, onFeedbackChange }) {
  const [feedback, setFeedback] = useState(log.feedback);
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  async function handleFeedback(value) {
    if (feedback) return;
    setSubmitting(true);
    try {
      await api.patch(`/audit/${log.id}/feedback`, { feedback: value });
      setFeedback(value);
      onFeedbackChange?.(log.id, value);
      toast(`Marked as ${value}`);
    } catch {
      toast('Failed to save feedback', 'error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-4 py-3">
        <p className="text-sm text-gray-900 font-medium line-clamp-2 max-w-xs">{log.question}</p>
      </td>
      <td className="px-4 py-3">
        <div className="flex flex-wrap gap-1">
          {log.dataSourcesHit?.map(s => (
            <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded whitespace-nowrap">{s}</span>
          ))}
        </div>
      </td>
      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{log.latencyMs.toLocaleString()}ms</td>
      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
        {(log.inputTokens + log.outputTokens).toLocaleString()}
        <span className="text-xs text-gray-400 ml-1">({log.inputTokens}+{log.outputTokens})</span>
      </td>
      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">${log.tokenCostUsd?.toFixed(4)}</td>
      <td className="px-4 py-3">
        {feedback ? (
          <FeedbackBadge value={feedback} />
        ) : (
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleFeedback('correct')}
              disabled={submitting}
              title="Correct"
              className="p-1.5 rounded text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleFeedback('wrong')}
              disabled={submitting}
              title="Wrong"
              className="p-1.5 rounded text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            >
              <ThumbsDown className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </td>
      <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">{timeAgo(log.createdAt)}</td>
    </tr>
  );
}

const FILTER_OPTS = [
  { value: '', label: 'All' },
  { value: 'correct', label: '✓ Correct' },
  { value: 'wrong', label: '✗ Wrong' },
  { value: 'unrated', label: '— Unrated' },
];

function AuditTab() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [feedbackFilter, setFeedbackFilter] = useState('');
  const { toast } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 20 });
      if (feedbackFilter) params.set('feedback', feedbackFilter);
      const res = await api.get(`/audit?${params}`);
      setData(res.data);
    } catch (err) {
      toast('Failed to load audit log', 'error');
    } finally {
      setLoading(false);
    }
  }, [page, feedbackFilter]);

  useEffect(() => { load(); }, [load]);

  function handleFilterChange(v) {
    setFeedbackFilter(v);
    setPage(1);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {FILTER_OPTS.map(opt => (
            <button
              key={opt.value}
              onClick={() => handleFilterChange(opt.value)}
              className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                feedbackFilter === opt.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <button onClick={load} className="btn-secondary gap-2" title="Refresh">
          <RefreshCw className="w-4 h-4" />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>

      {loading ? (
        <div className="card">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-14 border-b border-gray-100 animate-pulse bg-gray-50" />
          ))}
        </div>
      ) : !data?.rows?.length ? (
        <div className="card">
          <EmptyState
            icon={BarChart2}
            title="No queries yet"
            message="Submit a question from the Chat page to see it logged here."
          />
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {['Question', 'Sources', 'Latency', 'Tokens', 'Cost', 'Feedback', 'Time'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {data.rows.map(log => (
                  <AuditRow key={log.id} log={log} />
                ))}
              </tbody>
            </table>
          </div>

          {data.pages > 1 && (
            <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing {((page - 1) * 20) + 1}–{Math.min(page * 20, data.total)} of {data.total.toLocaleString()}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn-secondary p-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm text-gray-600">{page} / {data.pages}</span>
                <button
                  onClick={() => setPage(p => Math.min(data.pages, p + 1))}
                  disabled={page === data.pages}
                  className="btn-secondary p-2"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('Statistics');
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    api.get('/stats')
      .then(res => setStats(res.data))
      .catch(() => {})
      .finally(() => setStatsLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Monitor query performance, token usage, and answer accuracy.</p>
      </div>

      <div className="border-b border-gray-200 mb-6">
        <nav className="flex gap-1 -mb-px">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary-600 text-primary-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'Statistics' && <StatsTab stats={stats} loading={statsLoading} />}
      {activeTab === 'Audit Log' && <AuditTab />}
    </div>
  );
}
