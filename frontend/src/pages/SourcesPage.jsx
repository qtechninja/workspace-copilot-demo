import { useState, useEffect } from 'react';
import { Database, ChevronDown, ChevronUp } from 'lucide-react';
import { api } from '../lib/api';
import { PageLoader } from '../components/ui/Loading';
import EmptyState from '../components/ui/EmptyState';
import Badge from '../components/ui/Badge';

const SOURCE_ICONS = { Airtable: '🟠', 'Google Sheets': '🟢' };
const TYPE_BADGE = { text: 'gray', select: 'primary', number: 'warning', currency: 'success', date: 'warning', boolean: 'danger', email: 'primary' };

function FieldTag({ field }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 bg-gray-100 text-gray-700 rounded font-mono">
      {field.field}
      <span className={`badge ${TYPE_BADGE[field.type] ? `badge-${TYPE_BADGE[field.type]}` : 'badge'} text-xs`}>
        {field.type}
      </span>
    </span>
  );
}

function SourceCard({ source }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="card overflow-hidden">
      <div className="card-body pb-4">
        <div className="flex items-start gap-3">
          <div className="text-2xl">{SOURCE_ICONS[source.sourceType] || '📊'}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-semibold text-gray-900">{source.sourceName}</h3>
              <Badge variant="gray">{source.sourceType}</Badge>
              <Badge variant="primary">{source.recordCount} records</Badge>
            </div>
            <p className="text-xs text-gray-400 mt-0.5 font-mono">table: {source.tableName}</p>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Schema Fields</p>
          <div className="flex flex-wrap gap-1.5">
            {source.fields.map(f => (
              <FieldTag key={f.field} field={f} />
            ))}
          </div>
        </div>

        {source.sampleRecords?.length > 0 && (
          <div className="mt-4">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 text-xs font-semibold text-primary-600 hover:text-primary-700 transition-colors"
            >
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              {expanded ? 'Hide' : 'Preview'} sample records
            </button>

            {expanded && (
              <div className="mt-3 overflow-x-auto border border-gray-200 rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      {source.fields.map(f => (
                        <th key={f.field} className="px-3 py-2 text-left text-xs font-semibold text-gray-500 whitespace-nowrap">
                          {f.field}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {source.sampleRecords.map((row, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        {source.fields.map(f => (
                          <td key={f.field} className="px-3 py-2 text-xs text-gray-700 whitespace-nowrap max-w-xs truncate">
                            {row[f.field] === null || row[f.field] === undefined
                              ? <span className="text-gray-300">—</span>
                              : typeof row[f.field] === 'boolean'
                                ? row[f.field] ? '✓' : '✗'
                                : String(row[f.field])}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SourcesPage() {
  const [sources, setSources] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/schema')
      .then(res => setSources(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <EmptyState icon={Database} title="Failed to load sources" message={error} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Data Sources</h1>
        <p className="text-sm text-gray-500 mt-1">
          {sources?.length} connected sources · Schema auto-discovered for natural language querying.
        </p>
      </div>

      {!sources?.length ? (
        <EmptyState
          icon={Database}
          title="No data sources"
          message="No mock data sources have been configured yet."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sources.map(s => (
            <SourceCard key={s.id} source={s} />
          ))}
        </div>
      )}
    </div>
  );
}
