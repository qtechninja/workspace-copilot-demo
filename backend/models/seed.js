const DEALS_SCHEMA = [
  { field: 'Deal Name', type: 'text', description: 'Name of the deal' },
  { field: 'Stage', type: 'select', description: 'Current pipeline stage', options: ['Prospecting', 'Qualified', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'] },
  { field: 'Value', type: 'currency', description: 'Deal value in USD' },
  { field: 'Days in Pipeline', type: 'number', description: 'Days since deal was opened' },
  { field: 'Account Manager', type: 'text', description: 'Assigned account manager' },
  { field: 'Client', type: 'text', description: 'Client company name' },
  { field: 'Close Date', type: 'date', description: 'Expected close date' },
  { field: 'Industry', type: 'text', description: 'Client industry vertical' },
];

const DEALS_RECORDS = [
  { id: 1, 'Deal Name': 'Acme Corp Enterprise License', Stage: 'Negotiation', Value: 125000, 'Days in Pipeline': 23, 'Account Manager': 'Sarah Chen', Client: 'Acme Corp', 'Close Date': '2026-05-30', Industry: 'Manufacturing' },
  { id: 2, 'Deal Name': 'TechStart SaaS Bundle', Stage: 'Proposal', Value: 48000, 'Days in Pipeline': 17, 'Account Manager': 'Mike Torres', Client: 'TechStart Inc', 'Close Date': '2026-05-20', Industry: 'Technology' },
  { id: 3, 'Deal Name': 'BlueSky Analytics Platform', Stage: 'Negotiation', Value: 89000, 'Days in Pipeline': 31, 'Account Manager': 'Sarah Chen', Client: 'BlueSky Analytics', 'Close Date': '2026-06-15', Industry: 'SaaS' },
  { id: 4, 'Deal Name': 'RetailPro Inventory Suite', Stage: 'Proposal', Value: 62000, 'Days in Pipeline': 19, 'Account Manager': 'James Park', Client: 'RetailPro', 'Close Date': '2026-05-25', Industry: 'Retail' },
  { id: 5, 'Deal Name': 'MediCare Data Portal', Stage: 'Prospecting', Value: 210000, 'Days in Pipeline': 5, 'Account Manager': 'Mike Torres', Client: 'MediCare Systems', 'Close Date': '2026-07-01', Industry: 'Healthcare' },
  { id: 6, 'Deal Name': 'FastLogix Shipping API', Stage: 'Qualified', Value: 35000, 'Days in Pipeline': 8, 'Account Manager': 'James Park', Client: 'FastLogix', 'Close Date': '2026-06-01', Industry: 'Logistics' },
  { id: 7, 'Deal Name': 'GreenEnergy Dashboard', Stage: 'Proposal', Value: 15000, 'Days in Pipeline': 16, 'Account Manager': 'Sarah Chen', Client: 'GreenEnergy Co', 'Close Date': '2026-05-15', Industry: 'Energy' },
  { id: 8, 'Deal Name': 'FintechPay Gateway', Stage: 'Negotiation', Value: 95000, 'Days in Pipeline': 28, 'Account Manager': 'Mike Torres', Client: 'FintechPay', 'Close Date': '2026-05-18', Industry: 'Fintech' },
  { id: 9, 'Deal Name': 'EduSmart LMS Integration', Stage: 'Qualified', Value: 28000, 'Days in Pipeline': 6, 'Account Manager': 'James Park', Client: 'EduSmart', 'Close Date': '2026-06-10', Industry: 'EdTech' },
  { id: 10, 'Deal Name': 'BuildRight CRM Setup', Stage: 'Closed Won', Value: 45000, 'Days in Pipeline': 42, 'Account Manager': 'Sarah Chen', Client: 'BuildRight Inc', 'Close Date': '2026-04-28', Industry: 'Construction' },
  { id: 11, 'Deal Name': 'NexGen AI Plugin', Stage: 'Closed Won', Value: 72000, 'Days in Pipeline': 21, 'Account Manager': 'Mike Torres', Client: 'NexGen Corp', 'Close Date': '2026-05-02', Industry: 'AI/ML' },
  { id: 12, 'Deal Name': 'DataVault Backup Suite', Stage: 'Proposal', Value: 38000, 'Days in Pipeline': 11, 'Account Manager': 'James Park', Client: 'DataVault', 'Close Date': '2026-06-05', Industry: 'Storage' },
  { id: 13, 'Deal Name': 'CloudStream Media', Stage: 'Prospecting', Value: 180000, 'Days in Pipeline': 3, 'Account Manager': 'Sarah Chen', Client: 'CloudStream', 'Close Date': '2026-07-15', Industry: 'Media' },
  { id: 14, 'Deal Name': 'SmartRetail POS', Stage: 'Closed Lost', Value: 55000, 'Days in Pipeline': 35, 'Account Manager': 'Mike Torres', Client: 'SmartRetail', 'Close Date': '2026-04-20', Industry: 'Retail' },
  { id: 15, 'Deal Name': 'AutoFleet Management', Stage: 'Negotiation', Value: 140000, 'Days in Pipeline': 14, 'Account Manager': 'James Park', Client: 'AutoFleet Inc', 'Close Date': '2026-06-01', Industry: 'Transportation' },
];

const LEADS_SCHEMA = [
  { field: 'Lead Name', type: 'text', description: 'Full name of the lead' },
  { field: 'Company', type: 'text', description: "Lead's company" },
  { field: 'Source', type: 'select', description: 'How the lead was acquired', options: ['LinkedIn', 'Website', 'Referral', 'Conference'] },
  { field: 'Status', type: 'select', description: 'Lead temperature', options: ['Hot', 'Warm', 'Cold'] },
  { field: 'Score', type: 'number', description: 'Lead quality score 0-100' },
  { field: 'Date Added', type: 'date', description: 'Date lead was added to CRM' },
  { field: 'Owner', type: 'text', description: 'Sales rep owner' },
  { field: 'Email', type: 'email', description: "Lead's email address" },
];

const LEADS_RECORDS = [
  { id: 1, 'Lead Name': 'James Wilson', Company: 'NexaCorp', Source: 'LinkedIn', Status: 'Hot', Score: 87, 'Date Added': '2026-04-28', Owner: 'Amy Park', Email: 'j.wilson@nexacorp.com' },
  { id: 2, 'Lead Name': 'Rachel Kim', Company: 'DataFlow Inc', Source: 'Website', Status: 'Warm', Score: 72, 'Date Added': '2026-04-30', Owner: 'Tom Reed', Email: 'r.kim@dataflow.io' },
  { id: 3, 'Lead Name': 'Carlos Mendez', Company: 'Innovatech', Source: 'Referral', Status: 'Hot', Score: 91, 'Date Added': '2026-05-01', Owner: 'Amy Park', Email: 'c.mendez@innovatech.co' },
  { id: 4, 'Lead Name': 'Priya Sharma', Company: 'HealthTech Co', Source: 'Conference', Status: 'Cold', Score: 41, 'Date Added': '2026-04-15', Owner: 'Mike Torres', Email: 'p.sharma@healthtech.co' },
  { id: 5, 'Lead Name': 'David Okonkwo', Company: 'RetailMax', Source: 'LinkedIn', Status: 'Hot', Score: 84, 'Date Added': '2026-05-02', Owner: 'Tom Reed', Email: 'd.okonkwo@retailmax.com' },
  { id: 6, 'Lead Name': 'Emma Thompson', Company: 'BuildFirst', Source: 'Website', Status: 'Warm', Score: 68, 'Date Added': '2026-04-25', Owner: 'Amy Park', Email: 'e.thompson@buildfirst.io' },
  { id: 7, 'Lead Name': 'Lucas Ferreira', Company: 'FinEdge', Source: 'Referral', Status: 'Hot', Score: 93, 'Date Added': '2026-05-03', Owner: 'Sarah Chen', Email: 'l.ferreira@finedge.com' },
  { id: 8, 'Lead Name': 'Sophia Lee', Company: 'MediaBlast', Source: 'LinkedIn', Status: 'Cold', Score: 38, 'Date Added': '2026-04-10', Owner: 'Tom Reed', Email: 's.lee@mediablast.com' },
  { id: 9, 'Lead Name': 'Oliver Brown', Company: 'EcoVentures', Source: 'Conference', Status: 'Warm', Score: 61, 'Date Added': '2026-04-20', Owner: 'Mike Torres', Email: 'o.brown@ecoventures.co' },
  { id: 10, 'Lead Name': 'Isabella Martinez', Company: 'TechForge', Source: 'Website', Status: 'Hot', Score: 89, 'Date Added': '2026-05-04', Owner: 'Sarah Chen', Email: 'i.martinez@techforge.io' },
  { id: 11, 'Lead Name': 'Ethan Davis', Company: 'QuickShip', Source: 'LinkedIn', Status: 'Warm', Score: 75, 'Date Added': '2026-04-29', Owner: 'Amy Park', Email: 'e.davis@quickship.com' },
  { id: 12, 'Lead Name': 'Mia Johnson', Company: 'SmartHome Inc', Source: 'Referral', Status: 'Cold', Score: 44, 'Date Added': '2026-04-12', Owner: 'Tom Reed', Email: 'm.johnson@smarthome.io' },
  { id: 13, 'Lead Name': 'Noah Williams', Company: 'CloudPeak', Source: 'Website', Status: 'Hot', Score: 82, 'Date Added': '2026-05-01', Owner: 'Sarah Chen', Email: 'n.williams@cloudpeak.com' },
  { id: 14, 'Lead Name': 'Ava Wilson', Company: 'DataSync', Source: 'Conference', Status: 'Warm', Score: 65, 'Date Added': '2026-04-22', Owner: 'Mike Torres', Email: 'a.wilson@datasync.io' },
  { id: 15, 'Lead Name': 'Liam Taylor', Company: 'AutoScale', Source: 'LinkedIn', Status: 'Cold', Score: 52, 'Date Added': '2026-04-17', Owner: 'Amy Park', Email: 'l.taylor@autoscale.co' },
];

const TICKETS_SCHEMA = [
  { field: 'Ticket ID', type: 'text', description: 'Unique ticket identifier' },
  { field: 'Subject', type: 'text', description: 'Issue description' },
  { field: 'Status', type: 'select', description: 'Current status', options: ['Open', 'In Progress', 'Resolved'] },
  { field: 'Priority', type: 'select', description: 'Ticket priority', options: ['P1', 'P2', 'P3'] },
  { field: 'Customer', type: 'text', description: 'Customer company' },
  { field: 'Assigned To', type: 'text', description: 'Support agent assigned' },
  { field: 'Created', type: 'date', description: 'Date ticket was created' },
  { field: 'Resolved', type: 'date', description: 'Date resolved (null if open)' },
  { field: 'SLA Met', type: 'boolean', description: 'Whether SLA deadline was met' },
];

const TICKETS_RECORDS = [
  { id: 1, 'Ticket ID': 'TKT-001', Subject: 'Login page throws 500 error on password reset', Status: 'Open', Priority: 'P1', Customer: 'Acme Corp', 'Assigned To': 'Alex Kim', Created: '2026-05-03', Resolved: null, 'SLA Met': false },
  { id: 2, 'Ticket ID': 'TKT-002', Subject: 'Export CSV broken on Safari 17', Status: 'In Progress', Priority: 'P2', Customer: 'TechStart', 'Assigned To': 'Jordan Lee', Created: '2026-05-02', Resolved: null, 'SLA Met': true },
  { id: 3, 'Ticket ID': 'TKT-003', Subject: 'Wrong currency format in monthly reports', Status: 'Resolved', Priority: 'P3', Customer: 'BlueSky Analytics', 'Assigned To': 'Sam Park', Created: '2026-04-30', Resolved: '2026-05-01', 'SLA Met': true },
  { id: 4, 'Ticket ID': 'TKT-004', Subject: 'API rate limit exceeded causing 429 errors', Status: 'Open', Priority: 'P1', Customer: 'FintechPay', 'Assigned To': 'Alex Kim', Created: '2026-05-04', Resolved: null, 'SLA Met': false },
  { id: 5, 'Ticket ID': 'TKT-005', Subject: 'Dashboard not loading for admin users', Status: 'In Progress', Priority: 'P1', Customer: 'RetailPro', 'Assigned To': 'Jordan Lee', Created: '2026-05-01', Resolved: null, 'SLA Met': true },
  { id: 6, 'Ticket ID': 'TKT-006', Subject: 'Email notifications delayed 30+ minutes', Status: 'Open', Priority: 'P2', Customer: 'MediCare Systems', 'Assigned To': 'Sam Park', Created: '2026-05-03', Resolved: null, 'SLA Met': false },
  { id: 7, 'Ticket ID': 'TKT-007', Subject: 'Cannot upload files larger than 10MB', Status: 'Resolved', Priority: 'P2', Customer: 'EduSmart', 'Assigned To': 'Alex Kim', Created: '2026-04-28', Resolved: '2026-04-29', 'SLA Met': true },
  { id: 8, 'Ticket ID': 'TKT-008', Subject: 'Password reset link not working in Outlook', Status: 'Open', Priority: 'P1', Customer: 'BuildRight Inc', 'Assigned To': 'Jordan Lee', Created: '2026-05-04', Resolved: null, 'SLA Met': false },
  { id: 9, 'Ticket ID': 'TKT-009', Subject: 'Report generation takes 10+ minutes to complete', Status: 'In Progress', Priority: 'P3', Customer: 'GreenEnergy Co', 'Assigned To': 'Sam Park', Created: '2026-05-02', Resolved: null, 'SLA Met': true },
  { id: 10, 'Ticket ID': 'TKT-010', Subject: 'Calendar events showing incorrect timezone', Status: 'Resolved', Priority: 'P3', Customer: 'EduSmart', 'Assigned To': 'Alex Kim', Created: '2026-04-25', Resolved: '2026-04-26', 'SLA Met': true },
  { id: 11, 'Ticket ID': 'TKT-011', Subject: 'SSO login fails intermittently for EU region', Status: 'Open', Priority: 'P2', Customer: 'Acme Corp', 'Assigned To': 'Jordan Lee', Created: '2026-05-03', Resolved: null, 'SLA Met': false },
  { id: 12, 'Ticket ID': 'TKT-012', Subject: 'Charts not rendering correctly in Firefox 124', Status: 'In Progress', Priority: 'P2', Customer: 'DataVault', 'Assigned To': 'Sam Park', Created: '2026-05-01', Resolved: null, 'SLA Met': true },
  { id: 13, 'Ticket ID': 'TKT-013', Subject: 'Billing calculation error for annual plan upgrades', Status: 'Resolved', Priority: 'P1', Customer: 'CloudStream', 'Assigned To': 'Alex Kim', Created: '2026-04-27', Resolved: '2026-04-28', 'SLA Met': true },
  { id: 14, 'Ticket ID': 'TKT-014', Subject: 'User invite emails not being delivered', Status: 'Open', Priority: 'P2', Customer: 'SmartRetail', 'Assigned To': 'Jordan Lee', Created: '2026-05-04', Resolved: null, 'SLA Met': false },
  { id: 15, 'Ticket ID': 'TKT-015', Subject: 'Search index lag causing stale results', Status: 'In Progress', Priority: 'P3', Customer: 'AutoFleet Inc', 'Assigned To': 'Sam Park', Created: '2026-05-02', Resolved: null, 'SLA Met': true },
];

const VELOCITY_SCHEMA = [
  { field: 'Sprint', type: 'text', description: 'Sprint name and number' },
  { field: 'Task', type: 'text', description: 'Task or user story description' },
  { field: 'Assignee', type: 'text', description: 'Developer assigned to task' },
  { field: 'Status', type: 'select', description: 'Task status', options: ['Done', 'In Progress', 'Todo'] },
  { field: 'Story Points', type: 'number', description: 'Story point complexity estimate' },
  { field: 'Due Date', type: 'date', description: 'Sprint end / task due date' },
  { field: 'Completed', type: 'date', description: 'Actual completion date (null if not done)' },
];

const VELOCITY_RECORDS = [
  { id: 1, Sprint: 'Sprint 12', Task: 'User authentication refactor', Assignee: 'Alice Wong', Status: 'Done', 'Story Points': 8, 'Due Date': '2026-04-18', Completed: '2026-04-17' },
  { id: 2, Sprint: 'Sprint 12', Task: 'Dashboard performance improvements', Assignee: 'Bob Miller', Status: 'Done', 'Story Points': 5, 'Due Date': '2026-04-18', Completed: '2026-04-18' },
  { id: 3, Sprint: 'Sprint 12', Task: 'API rate limiting implementation', Assignee: 'Alice Wong', Status: 'Done', 'Story Points': 3, 'Due Date': '2026-04-18', Completed: '2026-04-16' },
  { id: 4, Sprint: 'Sprint 12', Task: 'Mobile responsive layout fixes', Assignee: 'Charlie Davis', Status: 'Done', 'Story Points': 5, 'Due Date': '2026-04-18', Completed: '2026-04-17' },
  { id: 5, Sprint: 'Sprint 12', Task: 'CSV export feature', Assignee: 'Bob Miller', Status: 'Done', 'Story Points': 8, 'Due Date': '2026-04-18', Completed: '2026-04-18' },
  { id: 6, Sprint: 'Sprint 13', Task: 'Multi-tenant data isolation', Assignee: 'Alice Wong', Status: 'Done', 'Story Points': 13, 'Due Date': '2026-05-16', Completed: '2026-05-02' },
  { id: 7, Sprint: 'Sprint 13', Task: 'Webhook integrations module', Assignee: 'Bob Miller', Status: 'In Progress', 'Story Points': 8, 'Due Date': '2026-05-16', Completed: null },
  { id: 8, Sprint: 'Sprint 13', Task: 'Analytics data pipeline', Assignee: 'Charlie Davis', Status: 'In Progress', 'Story Points': 5, 'Due Date': '2026-05-16', Completed: null },
  { id: 9, Sprint: 'Sprint 13', Task: 'SSO / SAML 2.0 implementation', Assignee: 'Alice Wong', Status: 'In Progress', 'Story Points': 8, 'Due Date': '2026-05-16', Completed: null },
  { id: 10, Sprint: 'Sprint 13', Task: 'Error monitoring integration', Assignee: 'Bob Miller', Status: 'Todo', 'Story Points': 3, 'Due Date': '2026-05-16', Completed: null },
  { id: 11, Sprint: 'Sprint 13', Task: 'Increase test coverage to 80%', Assignee: 'Charlie Davis', Status: 'Todo', 'Story Points': 5, 'Due Date': '2026-05-16', Completed: null },
  { id: 12, Sprint: 'Sprint 13', Task: 'Documentation updates', Assignee: 'Alice Wong', Status: 'Todo', 'Story Points': 2, 'Due Date': '2026-05-16', Completed: null },
  { id: 13, Sprint: 'Sprint 13', Task: 'Performance profiling and optimization', Assignee: 'Bob Miller', Status: 'Todo', 'Story Points': 3, 'Due Date': '2026-05-16', Completed: null },
  { id: 14, Sprint: 'Sprint 13', Task: 'Customer self-serve portal', Assignee: 'Charlie Davis', Status: 'In Progress', 'Story Points': 8, 'Due Date': '2026-05-16', Completed: null },
  { id: 15, Sprint: 'Sprint 13', Task: 'Security audit and hardening', Assignee: 'Alice Wong', Status: 'Todo', 'Story Points': 5, 'Due Date': '2026-05-16', Completed: null },
];

const SEED_QUERY_LOGS = [
  {
    question: 'What deals are stuck in pipeline for 14+ days?',
    data_sources_hit: JSON.stringify(['CRM Deals']),
    answer_text: 'Found **7 deals** stuck in the pipeline for 14+ days, representing **$574,000** in at-risk revenue.\n\n• **Acme Corp Enterprise License** (Acme Corp) — Negotiation, $125,000, 23 days — Sarah Chen\n• **TechStart SaaS Bundle** (TechStart Inc) — Proposal, $48,000, 17 days — Mike Torres\n• **BlueSky Analytics Platform** (BlueSky Analytics) — Negotiation, $89,000, 31 days — Sarah Chen\n• **RetailPro Inventory Suite** (RetailPro) — Proposal, $62,000, 19 days — James Park\n• **GreenEnergy Dashboard** (GreenEnergy Co) — Proposal, $15,000, 16 days — Sarah Chen\n• **FintechPay Gateway** (FintechPay) — Negotiation, $95,000, 28 days — Mike Torres\n• **AutoFleet Management** (AutoFleet Inc) — Negotiation, $140,000, 14 days — James Park\n\n**Action needed:** 4 deals are in Negotiation — consider scheduling follow-up calls to unblock these.',
    source_links: JSON.stringify([{ sourceId: 1, sourceName: 'CRM Deals', sourceType: 'Airtable', tableName: 'deals', fields: ['Deal Name', 'Client', 'Stage', 'Value', 'Days in Pipeline', 'Account Manager'], rows: DEALS_RECORDS.filter(r => r['Days in Pipeline'] >= 14 && !['Closed Won', 'Closed Lost'].includes(r.Stage)) }]),
    latency_ms: 1243,
    input_tokens: 2847,
    output_tokens: 312,
    token_cost_usd: 0.013221,
    feedback: 'correct',
    created_at: '2026-05-04 09:15:23',
  },
  {
    question: 'Show me all hot leads',
    data_sources_hit: JSON.stringify(['Marketing Leads']),
    answer_text: 'Found **6 hot leads** with an average score of **87/100**.\n\n• **James Wilson** (NexaCorp) — Score: 87, Owner: Amy Park, Added: 2026-04-28\n• **Carlos Mendez** (Innovatech) — Score: 91, Owner: Amy Park, Added: 2026-05-01\n• **David Okonkwo** (RetailMax) — Score: 84, Owner: Tom Reed, Added: 2026-05-02\n• **Lucas Ferreira** (FinEdge) — Score: 93, Owner: Sarah Chen, Added: 2026-05-03\n• **Isabella Martinez** (TechForge) — Score: 89, Owner: Sarah Chen, Added: 2026-05-04\n• **Noah Williams** (CloudPeak) — Score: 82, Owner: Sarah Chen, Added: 2026-05-01\n\n**Recommendation:** These 6 hot leads should be prioritized for immediate outreach within 24 hours.',
    source_links: JSON.stringify([{ sourceId: 2, sourceName: 'Marketing Leads', sourceType: 'Google Sheets', tableName: 'leads', fields: ['Lead Name', 'Company', 'Source', 'Status', 'Score', 'Owner', 'Date Added'], rows: LEADS_RECORDS.filter(r => r.Status === 'Hot') }]),
    latency_ms: 987,
    input_tokens: 2234,
    output_tokens: 267,
    token_cost_usd: 0.010713,
    feedback: 'correct',
    created_at: '2026-05-04 10:32:11',
  },
  {
    question: 'How many open P1 tickets do we have?',
    data_sources_hit: JSON.stringify(['Support Tickets']),
    answer_text: 'Found **3 P1 Open tickets** — all require immediate attention.\n\n• **TKT-001** — Login page throws 500 error on password reset (Acme Corp) — Assigned: Alex Kim, Created: 2026-05-03\n• **TKT-004** — API rate limit exceeded causing 429 errors (FintechPay) — Assigned: Alex Kim, Created: 2026-05-04\n• **TKT-008** — Password reset link not working in Outlook (BuildRight Inc) — Assigned: Jordan Lee, Created: 2026-05-04\n\n**Urgent:** All 3 are unresolved and have breached SLA. Escalate to engineering leads immediately.',
    source_links: JSON.stringify([{ sourceId: 3, sourceName: 'Support Tickets', sourceType: 'Airtable', tableName: 'tickets', fields: ['Ticket ID', 'Subject', 'Priority', 'Status', 'Customer', 'Assigned To', 'Created', 'SLA Met'], rows: TICKETS_RECORDS.filter(r => r.Status === 'Open' && r.Priority === 'P1') }]),
    latency_ms: 876,
    input_tokens: 1987,
    output_tokens: 198,
    token_cost_usd: 0.008919,
    feedback: 'correct',
    created_at: '2026-05-04 11:15:44',
  },
  {
    question: "What's the current sprint velocity?",
    data_sources_hit: JSON.stringify(['Team Velocity']),
    answer_text: "**Sprint 13 Velocity:** 13 story points completed out of 60 total.\n\n• **Done**: 1 task (13 pts)\n• **In Progress**: 4 tasks (29 pts)\n• **Todo**: 5 tasks (18 pts)\n\n**Sprint Progress:** 22% of story points completed. Sprint ends 2026-05-16.\n\n**Currently in progress:**\n• Webhook integrations module — Bob Miller (8 pts)\n• Analytics data pipeline — Charlie Davis (5 pts)\n• SSO / SAML 2.0 implementation — Alice Wong (8 pts)\n• Customer self-serve portal — Charlie Davis (8 pts)",
    source_links: JSON.stringify([{ sourceId: 4, sourceName: 'Team Velocity', sourceType: 'Google Sheets', tableName: 'velocity', fields: ['Sprint', 'Task', 'Assignee', 'Status', 'Story Points', 'Due Date'], rows: VELOCITY_RECORDS.filter(r => r.Sprint === 'Sprint 13') }]),
    latency_ms: 743,
    input_tokens: 1654,
    output_tokens: 223,
    token_cost_usd: 0.008313,
    feedback: 'correct',
    created_at: '2026-05-04 14:22:08',
  },
  {
    question: 'Which deals are in negotiation stage?',
    data_sources_hit: JSON.stringify(['CRM Deals']),
    answer_text: '**4 deals** currently in the Negotiation stage with total value of **$449,000**.\n\n• **Acme Corp Enterprise License** — $125,000, 23 days in pipeline, managed by Sarah Chen\n• **BlueSky Analytics Platform** — $89,000, 31 days in pipeline, managed by Sarah Chen\n• **FintechPay Gateway** — $95,000, 28 days in pipeline, managed by Mike Torres\n• **AutoFleet Management** — $140,000, 14 days in pipeline, managed by James Park',
    source_links: JSON.stringify([{ sourceId: 1, sourceName: 'CRM Deals', sourceType: 'Airtable', tableName: 'deals', fields: ['Deal Name', 'Value', 'Days in Pipeline', 'Account Manager', 'Close Date'], rows: DEALS_RECORDS.filter(r => r.Stage === 'Negotiation') }]),
    latency_ms: 1102,
    input_tokens: 2156,
    output_tokens: 178,
    token_cost_usd: 0.009138,
    feedback: 'wrong',
    created_at: '2026-05-04 15:43:17',
  },
  {
    question: 'Show me LinkedIn leads with high scores',
    data_sources_hit: JSON.stringify(['Marketing Leads']),
    answer_text: 'Found **5 leads** from LinkedIn. Sorted by score:\n\n• **James Wilson** (NexaCorp) — Score: 87 🔥 Hot, Owner: Amy Park, Added: 2026-04-28\n• **David Okonkwo** (RetailMax) — Score: 84 🔥 Hot, Owner: Tom Reed, Added: 2026-05-02\n• **Ethan Davis** (QuickShip) — Score: 75 Warm, Owner: Amy Park, Added: 2026-04-29\n• **Liam Taylor** (AutoScale) — Score: 52 Cold, Owner: Amy Park, Added: 2026-04-17\n• **Sophia Lee** (MediaBlast) — Score: 38 Cold, Owner: Tom Reed, Added: 2026-04-10\n\n**Top priority:** James Wilson and David Okonkwo (both Hot, score >80) should be contacted today.',
    source_links: JSON.stringify([{ sourceId: 2, sourceName: 'Marketing Leads', sourceType: 'Google Sheets', tableName: 'leads', fields: ['Lead Name', 'Company', 'Status', 'Score', 'Owner', 'Date Added'], rows: LEADS_RECORDS.filter(r => r.Source === 'LinkedIn').sort((a, b) => b.Score - a.Score) }]),
    latency_ms: 1345,
    input_tokens: 2098,
    output_tokens: 245,
    token_cost_usd: 0.009969,
    feedback: null,
    created_at: '2026-05-04 16:55:30',
  },
  {
    question: 'Are there any SLA breaches?',
    data_sources_hit: JSON.stringify(['Support Tickets']),
    answer_text: '**Support Ticket Overview** — 15 total tickets:\n\n• **Open**: 5 tickets\n• **In Progress**: 5 tickets\n• **Resolved**: 5 tickets\n\n**⚠ SLA Breaches: 6 tickets** have missed their SLA deadline:\n• TKT-001 (P1) — Login page throws 500 error — Acme Corp\n• TKT-004 (P1) — API rate limit exceeded — FintechPay\n• TKT-006 (P2) — Email notifications delayed — MediCare Systems\n• TKT-008 (P1) — Password reset link not working — BuildRight Inc\n• TKT-011 (P2) — SSO login fails intermittently — Acme Corp\n• TKT-014 (P2) — User invite emails not sent — SmartRetail',
    source_links: JSON.stringify([{ sourceId: 3, sourceName: 'Support Tickets', sourceType: 'Airtable', tableName: 'tickets', fields: ['Ticket ID', 'Subject', 'Priority', 'Status', 'Customer', 'SLA Met'], rows: TICKETS_RECORDS.filter(r => !r['SLA Met']) }]),
    latency_ms: 654,
    input_tokens: 1876,
    output_tokens: 267,
    token_cost_usd: 0.009627,
    feedback: null,
    created_at: '2026-05-04 17:31:02',
  },
  {
    question: 'What did Sprint 12 accomplish?',
    data_sources_hit: JSON.stringify(['Team Velocity']),
    answer_text: "**Sprint 12 — 5 tasks completed (29 story points)**\n\nSprint 12 was fully delivered on time:\n\n• **User authentication refactor** — Alice Wong (8 pts) ✓ Completed 2026-04-17\n• **Dashboard performance improvements** — Bob Miller (5 pts) ✓ Completed 2026-04-18\n• **API rate limiting implementation** — Alice Wong (3 pts) ✓ Completed 2026-04-16\n• **Mobile responsive layout fixes** — Charlie Davis (5 pts) ✓ Completed 2026-04-17\n• **CSV export feature** — Bob Miller (8 pts) ✓ Completed 2026-04-18\n\n**Velocity: 29 points** — all tasks delivered within sprint window.",
    source_links: JSON.stringify([{ sourceId: 4, sourceName: 'Team Velocity', sourceType: 'Google Sheets', tableName: 'velocity', fields: ['Sprint', 'Task', 'Assignee', 'Status', 'Story Points', 'Completed'], rows: VELOCITY_RECORDS.filter(r => r.Sprint === 'Sprint 12') }]),
    latency_ms: 812,
    input_tokens: 1567,
    output_tokens: 234,
    token_cost_usd: 0.008211,
    feedback: 'correct',
    created_at: '2026-05-04 18:04:55',
  },
  {
    question: "What's our total pipeline value?",
    data_sources_hit: JSON.stringify(['CRM Deals']),
    answer_text: '**Pipeline Overview** — 15 total deals worth **$1,187,000**:\n\n• **Prospecting**: 2 deals ($390,000)\n• **Qualified**: 2 deals ($63,000)\n• **Proposal**: 4 deals ($163,000)\n• **Negotiation**: 4 deals ($449,000)\n• **Closed Won**: 2 deals ($117,000)\n• **Closed Lost**: 1 deal ($55,000)\n\nActive pipeline (excl. closed): **$1,065,000** across 12 open deals. Negotiation stage has highest concentration at $449K.',
    source_links: JSON.stringify([{ sourceId: 1, sourceName: 'CRM Deals', sourceType: 'Airtable', tableName: 'deals', fields: ['Deal Name', 'Stage', 'Value', 'Account Manager', 'Close Date'], rows: DEALS_RECORDS.slice(0, 8) }]),
    latency_ms: 934,
    input_tokens: 2345,
    output_tokens: 189,
    token_cost_usd: 0.009870,
    feedback: null,
    created_at: '2026-05-05 08:12:34',
  },
  {
    question: 'Show me warm leads from the website',
    data_sources_hit: JSON.stringify(['Marketing Leads']),
    answer_text: 'Found **2 warm leads** from Website with an average score of **70/100**.\n\n• **Rachel Kim** (DataFlow Inc) — Score: 72, Owner: Tom Reed, Added: 2026-04-30\n• **Emma Thompson** (BuildFirst) — Score: 68, Owner: Amy Park, Added: 2026-04-25\n\n**Suggestion:** Both leads are close to the Hot threshold (80+). A targeted follow-up email sequence could push them to Hot status.',
    source_links: JSON.stringify([{ sourceId: 2, sourceName: 'Marketing Leads', sourceType: 'Google Sheets', tableName: 'leads', fields: ['Lead Name', 'Company', 'Source', 'Status', 'Score', 'Owner', 'Date Added'], rows: LEADS_RECORDS.filter(r => r.Source === 'Website' && r.Status === 'Warm') }]),
    latency_ms: 1087,
    input_tokens: 1932,
    output_tokens: 156,
    token_cost_usd: 0.008136,
    feedback: null,
    created_at: '2026-05-05 09:45:18',
  },
];

function seed(db) {
  const count = db.prepare('SELECT COUNT(*) as count FROM mock_data_sources').get().count;
  if (count > 0) return;

  const insertSource = db.prepare(`
    INSERT INTO mock_data_sources (source_type, source_name, table_name, schema_json, records_json)
    VALUES (?, ?, ?, ?, ?)
  `);

  insertSource.run('Airtable', 'CRM Deals', 'deals', JSON.stringify(DEALS_SCHEMA), JSON.stringify(DEALS_RECORDS));
  insertSource.run('Google Sheets', 'Marketing Leads', 'leads', JSON.stringify(LEADS_SCHEMA), JSON.stringify(LEADS_RECORDS));
  insertSource.run('Airtable', 'Support Tickets', 'tickets', JSON.stringify(TICKETS_SCHEMA), JSON.stringify(TICKETS_RECORDS));
  insertSource.run('Google Sheets', 'Team Velocity', 'velocity', JSON.stringify(VELOCITY_SCHEMA), JSON.stringify(VELOCITY_RECORDS));

  const insertLog = db.prepare(`
    INSERT INTO query_logs
      (question, data_sources_hit, answer_text, source_links, latency_ms, input_tokens, output_tokens, token_cost_usd, feedback, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const log of SEED_QUERY_LOGS) {
    insertLog.run(
      log.question, log.data_sources_hit, log.answer_text, log.source_links,
      log.latency_ms, log.input_tokens, log.output_tokens, log.token_cost_usd,
      log.feedback, log.created_at,
    );
  }

  console.log('Database seeded with mock data sources and query history.');
}

module.exports = { seed };
