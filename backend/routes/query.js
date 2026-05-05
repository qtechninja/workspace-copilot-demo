const express = require('express');
const router = express.Router();
const QueryLog = require('../models/queryLog');
const MockDataSource = require('../models/mockDataSource');

function fmt(n) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${Math.round(n / 1000)}K`;
  return `$${n.toLocaleString()}`;
}

function analyzeQuestion(question) {
  const q = question.toLowerCase();
  const intents = new Set();

  if (/deal|pipeline|sales|revenue|opportunit|negotiat|proposal|prospect|clos.*deal|account manager|stage|close date/i.test(q)) {
    intents.add('deals');
  }
  if (/\blead|marketing|lead score|hot lead|warm lead|cold lead|linkedin|referral|conference|lead source|lead owner/i.test(q)) {
    intents.add('leads');
  }
  if (/ticket|support|bug|issue|\bp1\b|\bp2\b|\bp3\b|priority|sla|help.?desk|customer.?support|open ticket|unresolved/i.test(q)) {
    intents.add('tickets');
  }
  if (/sprint|velocity|story.?point|backlog|team.?capacity|developer|task.*done|in.?progress|burndown|assignee/i.test(q)) {
    intents.add('velocity');
  }

  if (intents.size === 0) {
    ['deals', 'leads', 'tickets', 'velocity'].forEach(i => intents.add(i));
  }

  const filters = {};

  const daysMatch = q.match(/(\d+)\s*\+?\s*days?/);
  if (daysMatch) filters.minDays = parseInt(daysMatch[1]);
  if (/two\s+weeks|2\s+weeks/i.test(q)) filters.minDays = filters.minDays || 14;

  const stageMap = {
    prospecting: 'Prospecting', qualified: 'Qualified', proposal: 'Proposal',
    negotiation: 'Negotiation', 'closed won': 'Closed Won', 'closed lost': 'Closed Lost',
  };
  Object.entries(stageMap).forEach(([key, val]) => {
    if (q.includes(key)) filters.stage = val;
  });

  if (/\bp1\b/.test(q)) filters.priority = 'P1';
  else if (/\bp2\b/.test(q)) filters.priority = 'P2';
  else if (/\bp3\b/.test(q)) filters.priority = 'P3';

  if (/\bopen\b/.test(q)) filters.ticketStatus = 'Open';
  else if (/\bin.?progress\b/.test(q)) filters.ticketStatus = 'In Progress';
  else if (/\bresolved\b/.test(q)) filters.ticketStatus = 'Resolved';

  if (/\bhot\b/.test(q)) filters.leadQuality = 'Hot';
  else if (/\bwarm\b/.test(q)) filters.leadQuality = 'Warm';
  else if (/\bcold\b/.test(q)) filters.leadQuality = 'Cold';

  ['LinkedIn', 'Website', 'Referral', 'Conference'].forEach(src => {
    if (q.includes(src.toLowerCase())) filters.leadSource = src;
  });

  const sprintMatch = q.match(/sprint\s*(\d+)/i);
  if (sprintMatch) filters.sprint = `Sprint ${sprintMatch[1]}`;
  else if (/current\s+sprint|this\s+sprint/i.test(q)) filters.sprint = 'Sprint 13';
  else if (/last\s+sprint|previous\s+sprint/i.test(q)) filters.sprint = 'Sprint 12';

  return { intents: [...intents], filters };
}

function processDeals(records, filters, question) {
  const q = question.toLowerCase();
  let filtered = records;

  if (filters.minDays) {
    filtered = records.filter(r =>
      r['Days in Pipeline'] >= filters.minDays &&
      !['Closed Won', 'Closed Lost'].includes(r.Stage)
    );
  } else if (filters.stage) {
    filtered = records.filter(r => r.Stage === filters.stage);
  } else if (/total|sum|revenue|overall|overview|all/i.test(q)) {
    filtered = records;
  }

  let answer;
  if (filtered.length === 0) {
    answer = `No deals found matching your criteria in the CRM Deals source.`;
  } else if (filters.minDays) {
    const totalValue = filtered.reduce((s, r) => s + r.Value, 0);
    answer = `Found **${filtered.length} deal${filtered.length !== 1 ? 's' : ''}** stuck in the pipeline for ${filters.minDays}+ days, representing **${fmt(totalValue)}** in at-risk revenue.\n\n`;
    answer += filtered.map(r => `• **${r['Deal Name']}** (${r.Client}) — ${r.Stage}, ${fmt(r.Value)}, ${r['Days in Pipeline']} days — ${r['Account Manager']}`).join('\n');
    const negotiating = filtered.filter(r => r.Stage === 'Negotiation');
    if (negotiating.length > 0) {
      answer += `\n\n**Action needed:** ${negotiating.length} deal${negotiating.length !== 1 ? 's are' : ' is'} in Negotiation — schedule follow-up calls to unblock these high-value opportunities.`;
    }
  } else if (filters.stage) {
    const totalValue = filtered.reduce((s, r) => s + r.Value, 0);
    answer = `**${filtered.length} deal${filtered.length !== 1 ? 's' : ''}** in the ${filters.stage} stage with total value of **${fmt(totalValue)}**.\n\n`;
    answer += filtered.map(r => `• **${r['Deal Name']}** — ${fmt(r.Value)}, ${r['Days in Pipeline']} days in pipeline, managed by ${r['Account Manager']}`).join('\n');
  } else {
    const stageBreakdown = records.reduce((acc, r) => { acc[r.Stage] = (acc[r.Stage] || 0) + 1; return acc; }, {});
    const totalValue = records.reduce((s, r) => s + r.Value, 0);
    answer = `**Pipeline Overview** — ${records.length} total deals worth **${fmt(totalValue)}**:\n\n`;
    Object.entries(stageBreakdown).forEach(([stage, count]) => {
      const stageValue = records.filter(r => r.Stage === stage).reduce((s, r) => s + r.Value, 0);
      answer += `• **${stage}**: ${count} deal${count !== 1 ? 's' : ''} (${fmt(stageValue)})\n`;
    });
    const active = records.filter(r => !['Closed Won', 'Closed Lost'].includes(r.Stage));
    answer += `\nActive pipeline: **${fmt(active.reduce((s, r) => s + r.Value, 0))}** across ${active.length} open deals.`;
  }

  return {
    answer,
    fields: ['Deal Name', 'Client', 'Stage', 'Value', 'Days in Pipeline', 'Account Manager', 'Close Date'],
    rows: filtered.length > 0 ? filtered : records.slice(0, 6),
  };
}

function processLeads(records, filters, question) {
  let filtered = records;

  if (filters.leadQuality) {
    filtered = filtered.filter(r => r.Status === filters.leadQuality);
  }
  if (filters.leadSource) {
    filtered = filtered.filter(r => r.Source === filters.leadSource);
  }

  let answer;
  if (filtered.length === 0) {
    answer = `No leads found matching your criteria in the Marketing Leads source.`;
  } else if (filters.leadQuality || filters.leadSource) {
    const avgScore = Math.round(filtered.reduce((s, r) => s + r.Score, 0) / filtered.length);
    answer = `Found **${filtered.length} ${filters.leadQuality || ''}${filters.leadSource ? ` ${filters.leadSource}` : ''} lead${filtered.length !== 1 ? 's' : ''}** with an average score of **${avgScore}/100**.\n\n`;
    const sorted = [...filtered].sort((a, b) => b.Score - a.Score);
    answer += sorted.map(r => `• **${r['Lead Name']}** (${r.Company}) — Score: ${r.Score}, Owner: ${r.Owner}, Added: ${r['Date Added']}`).join('\n');
    if (filters.leadQuality === 'Hot') {
      answer += `\n\n**Recommendation:** These ${filtered.length} hot leads should be prioritized for outreach within 24 hours.`;
    }
  } else {
    const statusBreakdown = records.reduce((acc, r) => { acc[r.Status] = (acc[r.Status] || 0) + 1; return acc; }, {});
    answer = `**Marketing Leads Overview** — ${records.length} total leads:\n\n`;
    ['Hot', 'Warm', 'Cold'].forEach(status => {
      const group = records.filter(r => r.Status === status);
      if (group.length > 0) {
        const avg = Math.round(group.reduce((s, r) => s + r.Score, 0) / group.length);
        answer += `• **${status}**: ${group.length} lead${group.length !== 1 ? 's' : ''} (avg score: ${avg})\n`;
      }
    });
    const sources = [...new Set(records.map(r => r.Source))];
    answer += `\nTop sources: ${sources.join(', ')}`;
  }

  return {
    answer,
    fields: ['Lead Name', 'Company', 'Source', 'Status', 'Score', 'Owner', 'Date Added'],
    rows: filtered.length > 0 ? filtered : records.slice(0, 6),
  };
}

function processTickets(records, filters, question) {
  const q = question.toLowerCase();
  let filtered = records;

  if (/sla|breach/i.test(q)) {
    filtered = records.filter(r => r['SLA Met'] === false);
  } else {
    if (filters.ticketStatus) filtered = filtered.filter(r => r.Status === filters.ticketStatus);
    if (filters.priority) filtered = filtered.filter(r => r.Priority === filters.priority);
  }

  let answer;
  if (filtered.length === 0) {
    answer = `No tickets found matching your criteria.`;
  } else if (/sla|breach/i.test(q)) {
    answer = `**${filtered.length} ticket${filtered.length !== 1 ? 's have' : ' has'} breached SLA**:\n\n`;
    answer += filtered.map(r => `• **${r['Ticket ID']}** (${r.Priority}) — ${r.Subject} — ${r.Customer}, Assigned: ${r['Assigned To']}`).join('\n');
    answer += `\n\n**Immediate action required** on the ${filtered.filter(r => r.Priority === 'P1').length} P1 breaches.`;
  } else if (filters.ticketStatus || filters.priority) {
    answer = `Found **${filtered.length} ${[filters.priority, filters.ticketStatus].filter(Boolean).join(' ')} ticket${filtered.length !== 1 ? 's' : ''}**.\n\n`;
    answer += filtered.map(r => `• **${r['Ticket ID']}** — ${r.Subject} (${r.Customer}) — Assigned: ${r['Assigned To']}, Created: ${r.Created}`).join('\n');
    if (filters.priority === 'P1' && filters.ticketStatus === 'Open') {
      answer += `\n\n**Urgent:** All ${filtered.length} P1 open tickets have breached or are at risk of breaching SLA.`;
    }
  } else {
    const statusBreakdown = records.reduce((acc, r) => { acc[r.Status] = (acc[r.Status] || 0) + 1; return acc; }, {});
    const slaBreaches = records.filter(r => !r['SLA Met']).length;
    answer = `**Support Overview** — ${records.length} total tickets:\n\n`;
    ['Open', 'In Progress', 'Resolved'].forEach(status => {
      const count = statusBreakdown[status] || 0;
      if (count > 0) answer += `• **${status}**: ${count} ticket${count !== 1 ? 's' : ''}\n`;
    });
    if (slaBreaches > 0) {
      answer += `\n**⚠ SLA Breaches:** ${slaBreaches} ticket${slaBreaches !== 1 ? 's have' : ' has'} breached SLA.`;
    }
  }

  return {
    answer,
    fields: ['Ticket ID', 'Subject', 'Priority', 'Status', 'Customer', 'Assigned To', 'Created', 'SLA Met'],
    rows: filtered.length > 0 ? filtered : records.slice(0, 6),
  };
}

function processVelocity(records, filters, question) {
  const q = question.toLowerCase();
  let filtered = records;

  if (filters.sprint) {
    filtered = records.filter(r => r.Sprint === filters.sprint);
  } else {
    filtered = records.filter(r => r.Sprint === 'Sprint 13');
  }

  const sprintLabel = filters.sprint || 'Sprint 13 (current)';

  if (filtered.length === 0) {
    return { answer: `No sprint data found matching your criteria.`, fields: [], rows: [] };
  }

  const done = filtered.filter(r => r.Status === 'Done');
  const inProgress = filtered.filter(r => r.Status === 'In Progress');
  const todo = filtered.filter(r => r.Status === 'Todo');
  const donePoints = done.reduce((s, r) => s + r['Story Points'], 0);
  const inProgressPoints = inProgress.reduce((s, r) => s + r['Story Points'], 0);
  const todoPoints = todo.reduce((s, r) => s + r['Story Points'], 0);
  const totalPoints = donePoints + inProgressPoints + todoPoints;

  let answer;
  if (/velocity|completed|done|finished|accomplish/i.test(q)) {
    answer = `**${sprintLabel} Velocity:** ${donePoints} story points completed out of ${totalPoints} total.\n\n`;
    answer += `• **Done**: ${done.length} task${done.length !== 1 ? 's' : ''} (${donePoints} pts)\n`;
    answer += `• **In Progress**: ${inProgress.length} task${inProgress.length !== 1 ? 's' : ''} (${inProgressPoints} pts)\n`;
    answer += `• **Todo**: ${todo.length} task${todo.length !== 1 ? 's' : ''} (${todoPoints} pts)\n`;
    if (!filters.sprint || filters.sprint === 'Sprint 13') {
      answer += `\n**Sprint Progress:** ${Math.round((donePoints / totalPoints) * 100)}% complete. Sprint ends 2026-05-16.`;
    }
    if (done.length > 0) {
      answer += `\n\n**Completed tasks:**\n`;
      answer += done.map(r => `• ${r.Task} — ${r.Assignee} (${r['Story Points']} pts)`).join('\n');
    }
  } else {
    answer = `**${sprintLabel} — ${filtered.length} tasks (${totalPoints} story points)**:\n\n`;
    answer += `• **Done**: ${done.length} task${done.length !== 1 ? 's' : ''} (${donePoints} pts)\n`;
    answer += `• **In Progress**: ${inProgress.length} task${inProgress.length !== 1 ? 's' : ''} (${inProgressPoints} pts)\n`;
    answer += `• **Todo**: ${todo.length} task${todo.length !== 1 ? 's' : ''} (${todoPoints} pts)\n`;
    if (inProgress.length > 0) {
      answer += `\n**Currently in progress:**\n`;
      answer += inProgress.map(r => `• ${r.Task} — ${r.Assignee} (${r['Story Points']} pts)`).join('\n');
    }
  }

  return {
    answer,
    fields: ['Sprint', 'Task', 'Assignee', 'Status', 'Story Points', 'Due Date'],
    rows: filtered,
  };
}

router.post('/', (req, res) => {
  const startTime = Date.now();

  try {
    const { question } = req.body;

    if (!question || typeof question !== 'string' || question.trim().length < 3) {
      return res.status(400).json({ error: 'Question must be at least 3 characters long.' });
    }

    const db = req.app.locals.db;
    const allSources = MockDataSource.getAll(db);
    const { intents, filters } = analyzeQuestion(question);

    const sourceMap = {};
    allSources.forEach(s => { sourceMap[s.tableName] = s; });

    const intentToTable = { deals: 'deals', leads: 'leads', tickets: 'tickets', velocity: 'velocity' };

    const results = [];
    const sourceLinks = [];
    const dataSourcesHit = [];

    for (const intent of intents) {
      const source = sourceMap[intentToTable[intent]];
      if (!source) continue;

      dataSourcesHit.push(source.sourceName);

      let result;
      if (intent === 'deals') result = processDeals(source.records, filters, question);
      else if (intent === 'leads') result = processLeads(source.records, filters, question);
      else if (intent === 'tickets') result = processTickets(source.records, filters, question);
      else if (intent === 'velocity') result = processVelocity(source.records, filters, question);

      if (result) {
        results.push({ intent, answer: result.answer });
        sourceLinks.push({
          sourceId: source.id,
          sourceName: source.sourceName,
          sourceType: source.sourceType,
          tableName: source.tableName,
          fields: result.fields,
          rows: result.rows,
        });
      }
    }

    let answerText;
    if (results.length === 0) {
      answerText = `I couldn't find relevant data for that question. Try asking about:\n• Deals in the pipeline (e.g. "What deals are stuck 14+ days?")\n• Marketing leads (e.g. "Show me hot leads from LinkedIn")\n• Support tickets (e.g. "How many open P1 tickets?")\n• Team velocity (e.g. "What's the current sprint status?")`;
    } else if (results.length === 1) {
      answerText = results[0].answer;
    } else {
      answerText = results.map((r, i) => `**${sourceLinks[i]?.sourceName || ''}**\n${r.answer}`).join('\n\n---\n\n');
    }

    const latencyMs = Date.now() - startTime;

    // Simulate token counts (realistic for claude-3-5-sonnet with schema + records context)
    const contextSize = JSON.stringify(allSources.map(s => ({ name: s.sourceName, schema: s.schema }))).length;
    const inputTokens = Math.floor((question.length + contextSize) / 4) + 400;
    const outputTokens = Math.floor(answerText.length / 4) + 40;
    const tokenCostUsd = parseFloat(((inputTokens * 3 + outputTokens * 15) / 1_000_000).toFixed(6));

    const log = QueryLog.create(db, {
      question: question.trim(),
      dataSourcesHit,
      answerText,
      sourceLinks,
      latencyMs,
      inputTokens,
      outputTokens,
      tokenCostUsd,
    });

    res.json({ data: log });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to process query' });
  }
});

module.exports = router;
