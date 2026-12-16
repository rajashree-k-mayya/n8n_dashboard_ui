const seedData = {
  nodes: [
    { id:'manual', name:'Manual Trigger', category:'Trigger', difficulty:'Beginner', icon:'bi-play-fill', description:'Starts a workflow manually for testing and on-demand runs.', purpose:'Use it while building or testing a workflow, or when a person should intentionally start an automation.', params:'No parameters required. You can run the workflow once or use the node as a preview trigger.', related:'Schedule Trigger, Webhook', published:true },
    { id:'schedule', name:'Schedule Trigger', category:'Trigger', difficulty:'Beginner', icon:'bi-clock', description:'Runs a workflow automatically at fixed intervals or times.', purpose:'Automate recurring jobs such as reports, data syncs, reminders, and API polling.', params:'Interval, cron expression, timezone, and minute/hour/day schedule fields.', related:'Cron expressions, HTTP Request', published:true },
    { id:'webhook', name:'Webhook', category:'Trigger', difficulty:'Intermediate', icon:'bi-braces', description:'Receives live HTTP requests and starts a workflow instantly.', purpose:'Accept events from forms, applications, payment providers, or your own APIs.', params:'HTTP method, path, authentication, response mode, and binary or JSON data handling.', related:'Respond to Webhook, HTTP Request', published:true },
    { id:'form', name:'Form Trigger', category:'Trigger', difficulty:'Beginner', icon:'bi-ui-checks-grid', description:'Creates a hosted form that starts a workflow on submission.', purpose:'Collect leads, feedback, registrations, or approvals without building a separate frontend.', params:'Form title, description, field types, required fields, and submitted response text.', related:'Edit Fields, Gmail', published:true },
    { id:'chat', name:'Chat Trigger', category:'Trigger', difficulty:'Intermediate', icon:'bi-chat-dots', description:'Starts workflows from an embedded or public chat interface.', purpose:'Build conversational assistants and chat-based automation experiences.', params:'Mode, public access, response mode, session, and memory configuration.', related:'AI Agent, Simple Memory', published:true },
    { id:'set', name:'Edit Fields (Set)', category:'Core', difficulty:'Beginner', icon:'bi-pencil-square', description:'Creates, renames, or changes fields in the incoming JSON.', purpose:'Shape data before validation, branching, database storage, or API requests.', params:'Keep or remove fields, value type, field name, and expression-based value.', related:'IF, Code, Merge', published:true },
    { id:'code', name:'Code', category:'Core', difficulty:'Intermediate', icon:'bi-code-slash', description:'Runs JavaScript or Python to transform complex data.', purpose:'Implement custom calculations or transformations that built-in nodes cannot express easily.', params:'Language, code editor, mode (run once or per item), and access to incoming items.', related:'Edit Fields, Loop Over Items', published:true },
    { id:'if', name:'IF', category:'Core', difficulty:'Beginner', icon:'bi-diagram-2', description:'Routes items to true or false branches based on conditions.', purpose:'Add decisions to a workflow such as valid/invalid or high/low thresholds.', params:'Conditions, comparison operators, data type, and combined AND/OR rules.', related:'Switch, Filter', published:true },
    { id:'switch', name:'Switch', category:'Core', difficulty:'Intermediate', icon:'bi-signpost-2', description:'Routes items to one or more branches using rules or indexes.', purpose:'Choose from several paths instead of using nested IF nodes.', params:'Routing mode, rules, fallback output, and comparison values.', related:'IF, Filter', published:true },
    { id:'merge', name:'Merge', category:'Core', difficulty:'Intermediate', icon:'bi-bezier', description:'Combines data or waits for data from multiple workflow branches.', purpose:'Join records, continue after parallel operations, or match fields across inputs.', params:'Merge mode, join keys, clash handling, and input number.', related:'Loop Over Items, Code', published:true },
    { id:'loop', name:'Loop Over Items', category:'Core', difficulty:'Intermediate', icon:'bi-arrow-repeat', description:'Processes large item arrays in controlled batches.', purpose:'Call APIs or update records one batch at a time while preserving a loop result.', params:'Batch size, reset option, and continue-on-error behavior.', related:'Split Out, Aggregate', published:true },
    { id:'filter', name:'Filter', category:'Core', difficulty:'Beginner', icon:'bi-funnel', description:'Keeps only items that match a condition.', purpose:'Remove irrelevant records before downstream actions.', params:'Field, comparison operator, value, and strict versus loose matching.', related:'IF, Remove Duplicates', published:true },
    { id:'http', name:'HTTP Request', category:'Integration', difficulty:'Intermediate', icon:'bi-cloud-arrow-up', description:'Calls a REST, GraphQL, or other HTTP-based API.', purpose:'Fetch or send data between n8n and external services.', params:'Method, URL, authentication, headers, query parameters, body, and response options.', related:'Webhook, IF, Code', published:true },
    { id:'postgres', name:'PostgreSQL', category:'Integration', difficulty:'Intermediate', icon:'bi-database', description:'Executes queries and operations against a PostgreSQL database.', purpose:'Insert, select, update, or delete application records.', params:'Connection credentials, operation, SQL query, table, columns, and return data.', related:'MySQL, Edit Fields', published:true },
    { id:'sheets', name:'Google Sheets', category:'Integration', difficulty:'Beginner', icon:'bi-table', description:'Reads, appends, updates, or deletes spreadsheet rows.', purpose:'Connect workflow data with commonly used spreadsheets and reports.', params:'Credential, document, sheet, operation, columns, and row lookup options.', related:'Edit Fields, Gmail', published:true },
    { id:'gmail', name:'Gmail', category:'Integration', difficulty:'Beginner', icon:'bi-envelope', description:'Sends and manages Gmail messages.', purpose:'Notify users, send reports, or react to incoming email events.', params:'OAuth credential, recipient, subject, body, attachments, and HTML mode.', related:'Schedule Trigger, Slack', published:true },
    { id:'slack', name:'Slack', category:'Integration', difficulty:'Beginner', icon:'bi-slack', description:'Posts messages and interacts with Slack workspaces.', purpose:'Send alerts, approvals, summaries, and notifications to teams.', params:'Credential, resource, operation, channel, and message content.', related:'IF, HTTP Request', published:true },
    { id:'telegram', name:'Telegram', category:'Integration', difficulty:'Beginner', icon:'bi-send', description:'Sends or receives messages through Telegram bots.', purpose:'Create alerts or conversational bots with Telegram users.', params:'Credential, operation, chat ID, text, and optional media.', related:'Chat Trigger, AI Agent', published:true },
    { id:'agent', name:'AI Agent', category:'AI', difficulty:'Advanced', icon:'bi-stars', description:'Coordinates a language model, memory, tools, and instructions.', purpose:'Build assistants that can reason and invoke external tools to complete tasks.', params:'Prompt, chat model, memory, tools, system message, and output parser.', related:'OpenAI Chat Model, Simple Memory', published:true },
    { id:'openai', name:'OpenAI', category:'AI', difficulty:'Intermediate', icon:'bi-openai', description:'Uses OpenAI models from n8n credentials and AI nodes.', purpose:'Generate text, classify content, extract data, or answer questions.', params:'Credential, model, prompt, temperature, and response format.', related:'AI Agent, Basic LLM Chain', published:true }
  ],
  workflows: [
    { id:'demo1', title:'Manual → Edit Fields → IF', description:'Understand how JSON data moves through a simple decision workflow.', difficulty:'Beginner', time:'15 min', nodes:['Manual','Set','IF','Output'], accent:'peach', published:true, overview:'This workflow demonstrates n8n fundamentals: manually triggering a run, enriching data with Edit Fields, branching with IF, and inspecting the execution result.', steps:['Add a Manual Trigger to a new workflow.','Connect an Edit Fields node and set name to "Alex" and score to 82.','Connect an IF node and compare score greater than 70.','Execute the workflow and inspect both output branches.'] },
    { id:'demo2', title:'Schedule → API → IF', description:'Poll a public API, inspect its response, and route the result.', difficulty:'Beginner', time:'25 min', nodes:['Schedule','HTTP','IF','Output'], accent:'blue', published:true, overview:'This workflow polls a public demo endpoint on a schedule, checks a response value, and routes valid or invalid responses for further handling.', steps:['Add a Schedule Trigger and choose 1 hour as the interval.','Call https://dummyjson.com/products/1 with HTTP Request using GET.','Add an IF node that checks whether price is greater than 0.','Run once and inspect the response JSON.'] },
    { id:'demo3', title:'Webhook → Set → PostgreSQL', description:'Receive live JSON, validate it, and store records in PostgreSQL.', difficulty:'Intermediate', time:'35 min', nodes:['Webhook','Set','IF','Postgres'], accent:'green', published:true, overview:'This workflow accepts an incoming JSON event through a webhook, validates required fields, then inserts a valid record into PostgreSQL.', steps:['Create a Webhook node with POST and a unique path.','Add a Set node to map name and email values from the request body.','Use IF to ensure both values are present.','Configure PostgreSQL Insert in the true branch and test with Postman.'] }
  ],
  topics: [
    { id:'what-is-n8n', title:'What is n8n?', category:'Fundamentals', icon:'bi-lightning-charge', description:'Learn what n8n is and how visual workflow automation works.', published:true },
    { id:'workflows', title:'Understanding Workflows', category:'Fundamentals', icon:'bi-diagram-3', description:'Create, connect, execute, and organize your first workflow.', published:true },
    { id:'triggers-actions', title:'Triggers and Actions', category:'Fundamentals', icon:'bi-signpost-split', description:'Understand what starts a workflow and what happens next.', published:true },
    { id:'executions', title:'Executions and Data', category:'Data', icon:'bi-stack', description:'Inspect item lists, execution history, errors, and JSON data.', published:true },
    { id:'expressions', title:'Expressions', category:'Advanced', icon:'bi-braces', description:'Read and transform data using n8n expressions and inline values.', published:true },
    { id:'error-handling', title:'Error Handling', category:'Advanced', icon:'bi-bug', description:'Configure retries, continue rules, and error workflows.', published:true }
  ]
};

const storeKey = 'n8n-academy-data-v1';
const adminCredentialsKey = 'n8n-academy-admin-credentials';
const defaultAdminCredentials = { email: 'admin@n8n.academy', password: 'admin123' };
let data = loadData();
let isAdmin = sessionStorage.getItem('n8n-admin') === 'true';
let activeAdminTab = 'nodes';

function loadData(){
  try { const saved = JSON.parse(localStorage.getItem(storeKey)); return saved ? saved : structuredClone(seedData); }
  catch { return structuredClone(seedData); }
}
function saveData(){ localStorage.setItem(storeKey, JSON.stringify(data)); }
function escapeHtml(value=''){ return String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":"&#39;",'"':'&quot;'}[c])); }
function getAdminCredentials(){
  try {
    const saved = JSON.parse(localStorage.getItem(adminCredentialsKey));
    return saved?.email && saved?.password ? saved : defaultAdminCredentials;
  } catch {
    return defaultAdminCredentials;
  }
}

const app = document.getElementById('app');

function renderHome(){
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy"><div class="eyebrow">Welcome to n8n Academy</div><h1>Learn n8n — From Beginner to <span>Automation Expert</span></h1><p>Master workflow automation through clear lessons, practical nodes, and guided real-world projects.</p><div class="hero-actions"><button class="btn btn-accent btn-hero" data-route="roadmap">Start learning</button><button class="btn btn-glass btn-hero" data-route="workflows">Try a workflow</button></div></div>
      <div class="hero-visual"><div class="workflow-art"><div class="art-node"><i class="bi bi-play-fill"></i></div><div class="art-line a"></div><div class="art-dot a"></div><div class="art-node"><i class="bi bi-pencil-square"></i></div><div class="art-line b"></div><div class="art-dot b"></div><div class="art-node"><i class="bi bi-diagram-2"></i></div></div></div>
    </section>
    <div class="section-header"><h2>Learning overview</h2><button class="text-link" data-route="roadmap">View roadmap <i class="bi bi-arrow-right"></i></button></div>
    <div class="stats-grid">
      ${statCard('orange','bi-box-seam', `${data.nodes.length}`, 'n8n nodes')}
      ${statCard('blue','bi-diagram-3', `${data.workflows.length}`, 'demo workflows')}
      ${statCard('green','bi-journal-check', '6', 'learning topics')}
      ${statCard('purple','bi-trophy', '24%', 'course progress')}
    </div>
    <div class="dashboard-grid" style="margin-top:16px">
      <section class="panel panel-pad"><div class="panel-header"><h3>Your learning roadmap</h3><button class="text-link" data-route="roadmap">View all</button></div><div class="roadmap-mini">
        ${roadmapMini(true,'01','n8n Fundamentals','9 lessons','done')}${roadmapMini(false,'02','Core & Trigger Nodes','14 lessons','')}${roadmapMini(false,'03','Workflow Automation','8 lessons','')}
      </div></section>
      <section class="panel panel-pad"><div class="panel-header"><h3>Recently added</h3><button class="text-link" data-route="workflows">View all</button></div>
        ${activityItem('bi-braces','HTTP Request','Integration node')}${activityItem('bi-stars','AI Agent','Advanced AI node')}${activityItem('bi-diagram-3','Webhook workflow','New tutorial')}
      </section>
    </div>`;
}
function statCard(color,icon,value,label){ return `<article class="stat-card"><div class="stat-icon ${color}"><i class="bi ${icon}"></i></div><div class="stat-copy"><strong>${value}</strong><span>${label}</span></div></article>`; }
function roadmapMini(done,num,title,meta,status){ return `<div class="roadmap-row ${done?'done':''}"><div class="roadmap-num">${done?'<i class="bi bi-check-lg"></i>':num}</div><div class="roadmap-copy"><strong>${title}</strong><span>${meta}</span></div><i class="bi ${done?'bi-arrow-right-circle':'bi-lock'}"></i></div>`; }
function activityItem(icon,title,meta){return `<div class="activity-item"><div class="activity-icon"><i class="bi ${icon}"></i></div><div class="activity-copy"><strong>${title}</strong><span>${meta}</span></div></div>`;}

function renderRoadmap(){
  const levels=[
    {n:'1',title:'n8n Fundamentals',sub:'Start with the core concepts',items:['What is n8n?','Why use n8n?','Workflow automation basics','Triggers, actions, and executions','Installing n8n','Understanding the interface']},
    {n:'2',title:'Important n8n Nodes',sub:'Learn the building blocks',items:['Trigger nodes','Edit Fields and Code','IF and Switch','Merge and loops','HTTP Request','PostgreSQL and integrations']},
    {n:'3',title:'Advanced Workflows',sub:'Build reliable automations',items:['Expressions and variables','Error handling','Batches and pagination','API authentication','AI workflows','Production deployment']}
  ];
  app.innerHTML=`<div class="page-heading"><div><div class="eyebrow">Structured learning</div><h1>Learning Roadmap</h1><p>Move from n8n fundamentals to advanced automation.</p></div><span class="tag level">Intermediate track</span></div><div class="topic-grid">${levels.map((l,i)=>`<article class="topic-card"><div class="topic-icon"><span>${l.n}</span></div><h3>${l.title}</h3><p>${l.sub}</p><ul style="padding-left:16px;color:var(--muted);font-size:12px">${l.items.map(x=>`<li>${x}</li>`).join('')}</ul><button data-route="${i===1?'nodes':'topics'}">Explore level <i class="bi bi-arrow-right"></i></button></article>`).join('')}</div>`;
}

function renderNodes(category='All', query=''){
  const cats=['All','Trigger','Core','Integration','AI'];
  let nodes=data.nodes.filter(n=>n.published);
  if(category!=='All') nodes=nodes.filter(n=>n.category===category);
  if(query) nodes=nodes.filter(n=>(n.name+' '+n.description+' '+n.category).toLowerCase().includes(query.toLowerCase()));
  app.innerHTML=`<div class="page-heading"><div><div class="eyebrow">Node library</div><h1>Node Explorer</h1><p>Discover nodes, understand configurations, and learn practical patterns.</p></div></div>
    <div class="filter-bar"><input class="form-control search-inline" id="nodeSearch" value="${escapeHtml(query)}" placeholder="Search nodes..."><select class="form-select" id="categoryFilter" style="width:150px">${cats.map(c=>`<option ${c===category?'selected':''}>${c}</option>`).join('')}</select><select class="form-select" id="sortFilter" style="width:150px"><option value="az">Sort: A–Z</option><option value="difficulty">Sort: difficulty</option></select><button class="text-link ms-auto" data-route="nodes">Clear filters</button></div>
    <div class="node-grid">${nodes.sort((a,b)=>a.name.localeCompare(b.name)).map(nodeCard).join('')||'<p class="text-secondary">No nodes match your search.</p>'}</div>`;
  bindNodeControls();
}
function nodeCard(n){
 const cls=n.category==='AI'?'purple':n.category==='Integration'?'blue':n.category==='Trigger'?'orange':'green';
 const visual=n.image?`<img class="node-image" src="${escapeHtml(n.image)}" alt="${escapeHtml(n.name)}">`:`<div class="node-icon ${cls}"><i class="bi ${n.icon||'bi-box-seam'}"></i></div>`;
 return `<article class="node-card"><div class="node-card-top">${visual}<span class="node-category">${n.category}</span></div><h3>${n.name}</h3><p>${n.description}</p><div class="node-card-footer"><span class="difficulty ${n.difficulty.toLowerCase()}">${n.difficulty}</span><button data-node="${n.id}">Learn more <i class="bi bi-arrow-right"></i></button></div></article>`; }
function bindNodeControls(){ const search=document.getElementById('nodeSearch');search?.addEventListener('input',e=>renderNodes(document.getElementById('categoryFilter').value,e.target.value));document.getElementById('categoryFilter')?.addEventListener('change',e=>renderNodes(e.target.value,search?.value||''));document.getElementById('sortFilter')?.addEventListener('change',e=>{if(e.target.value==='difficulty') document.querySelectorAll('.node-card').length;}); }

function renderNodeDetail(id){
  const n=data.nodes.find(x=>x.id===id);if(!n){renderNodes();return;}
  const visual=n.image?`<img class="detail-node-image" src="${escapeHtml(n.image)}" alt="${escapeHtml(n.name)}">`:`<div class="node-icon"><i class="bi ${n.icon||'bi-box-seam'}"></i></div>`;
  app.innerHTML=`<div class="detail-layout"><article class="detail-main"><div class="detail-hero">${visual}<div><div class="eyebrow">${n.category} node</div><h1>${n.name}</h1><p>${n.description}</p></div></div>
    ${detailSection('What is this node?',`<p>${n.purpose||n.description||''}</p>`)}
    ${detailSection('Why and its main purpose?',`<p>${n.mainPurpose||n.description||''}</p>`)}
    ${detailSection('When should we use it?',`<p>${n.whenUse||`Use ${n.name} when this node fits the workflow decision or integration you are building.`}</p>`)}
    ${detailSection('How it works?',`<p>${n.howWorks||n.description||''}</p>`)}
    ${detailSection('Important parameters and configuration',`<p>${n.params||''}</p>`)}
    ${detailSection('Step-by-step setup',n.setupSteps?.length?`<ol>${n.setupSteps.map(s=>`<li>${escapeHtml(s)}</li>`).join('')}</ol>`:`<p>Use the node configuration panel, map the required fields, and execute one test item.</p>`)}
    ${detailSection('Input and output examples',`<p><strong>Input</strong></p><div class="code-block"><button class="copy-code">Copy</button><pre>${escapeHtml(n.inputJson||'{\n  "name": "Sample"\n}')}</pre></div><p class="mt-3"><strong>Output</strong></p><div class="code-block"><button class="copy-code">Copy</button><pre>${escapeHtml(n.outputJson||'{\n  "processed": true\n}')}</pre></div>`)}
    ${detailSection('Real-world example',`<p>${n.realExample||'Use this node as part of a data collection, integration, or decision workflow.'}</p>`)}
    ${detailSection('Common mistakes and troubleshooting',`<p>${n.troubleshooting||'Verify field names, credentials, expressions, and node input data before publishing.'}</p>`)}
    ${detailSection('Related nodes',`<p>${n.related||''}</p>`)}
    ${n.interview?.length?detailSection('Interview questions',`<ul>${n.interview.map(q=>`<li>${escapeHtml(q)}</li>`).join('')}</ul>`):''}
  </article><aside class="detail-side"><div class="info-card"><h3>On this page</h3><div class="toc"><a href="#">Overview</a><a href="#">Purpose</a><a href="#">Parameters</a><a href="#">Examples</a><a href="#">Troubleshooting</a></div></div><div class="info-card"><h3>Difficulty</h3><span class="difficulty ${n.difficulty.toLowerCase()}">${n.difficulty}</span><h3 class="mt-3">Category</h3><span class="tag">${n.category}</span></div></aside></div>`;
}
function detailSection(title,body){return `<section class="detail-section"><h2>${title}</h2>${body}</section>`}

function renderWorkflows(){
  app.innerHTML=`<div class="page-heading"><div><div class="eyebrow">Hands-on practice</div><h1>Workflow Library</h1><p>Follow practical tutorials and build confidence with real automation patterns.</p></div></div><div class="workflow-grid">${data.workflows.filter(w=>w.published).map(workflowCard).join('')}</div>`;
}
function workflowCard(w){const iconMap={Manual:'bi-play-fill',Schedule:'bi-clock',Webhook:'bi-braces',Set:'bi-pencil-square',IF:'bi-diagram-2',HTTP:'bi-cloud-arrow-up',Postgres:'bi-database',Output:'bi-check2-circle'}; return `<article class="workflow-card"><div class="workflow-preview ${w.accent||'peach'}"><div class="mini-flow">${w.nodes.map((n,i)=>`${i?'<span class="mini-arrow"></span>':''}<div class="mini-node ${i===1?'blue':i===2?'green':''}"><i class="bi ${iconMap[n]||'bi-box'}"></i></div>`).join('')}</div></div><div class="workflow-body"><div class="workflow-meta"><span class="tag level">${w.difficulty}</span><span class="tag">${w.time}</span></div><h3>${w.title}</h3><p>${w.description}</p><div class="workflow-footer"><span class="node-list"><i class="bi bi-grid"></i>${w.nodes.length} nodes</span><button data-workflow="${w.id}">View tutorial <i class="bi bi-arrow-right"></i></button></div></div></article>`; }

function renderWorkflowDetail(id){
 const w=data.workflows.find(x=>x.id===id);if(!w){renderWorkflows();return;}
 app.innerHTML=`<div class="detail-layout"><article class="detail-main"><div class="detail-hero"><div class="node-icon"><i class="bi bi-diagram-3"></i></div><div><div class="eyebrow">Hands-on workflow</div><h1>${w.title}</h1><p>${w.description}</p></div></div>
 ${detailSection('Workflow overview',`<p>${w.overview||w.description||''}</p>`)}
 ${detailSection('Workflow diagram',w.image?`<img class="workflow-screenshot" src="${escapeHtml(w.image)}" alt="${escapeHtml(w.title)} workflow diagram">`:`<div class="workflow-preview ${w.accent||'peach'}"><div class="mini-flow">${w.nodes.map((n,i)=>`${i?'<span class="mini-arrow"></span>':''}<div class="mini-node"><i class="bi bi-box"></i></div>`).join('')}</div></div>`)}
 ${detailSection('Step-by-step instructions',`<ol>${(w.steps||[]).map(s=>`<li>${escapeHtml(s)}</li>`).join('')}</ol>`)}
 ${w.configuration?detailSection('Node-by-node configuration',`<p>${w.configuration}</p>`):''}
 ${detailSection('Sample input',`<div class="code-block"><button class="copy-code">Copy</button><pre>${escapeHtml(w.inputJson||'{\n  "name": "Sample"\n}')}</pre></div>`)}
 ${detailSection('Expected output',`<div class="code-block"><button class="copy-code">Copy</button><pre>${escapeHtml(w.outputJson||'{\n  "result": "success"\n}')}</pre></div>`)}
 ${detailSection('How to execute',`<p>${w.execute||'Add the workflow to n8n, configure credentials, execute manually, and inspect each node.'}</p><div class="alert alert-warning mt-3">Execution is not available inside this portal unless n8n integration is implemented.</div>`)}
 ${detailSection('Common errors',`<ul>${(w.troubleshooting?.length?w.troubleshooting:['Missing credentials','Incorrect field names','API authorization failed']).map(s=>`<li>${escapeHtml(s)}</li>`).join('')}</ul>`)}
 ${w.applications?detailSection('Real-world applications',`<p>${w.applications}</p>`):''}
 </article><aside class="detail-side"><div class="info-card"><h3>Difficulty</h3><span class="difficulty ${w.difficulty.toLowerCase()}">${w.difficulty}</span><h3 class="mt-3">Estimated time</h3><p>${w.time}</p><h3>Nodes used</h3>${w.nodes.map(n=>`<span class="tag me-1 mb-1 d-inline-block">${n}</span>`).join('')}</div></aside></div>`;
}

function renderTopics(){
 app.innerHTML=`<div class="page-heading"><div><div class="eyebrow">Learning library</div><h1>Learning Topics</h1><p>Build a strong foundation before creating complex automations.</p></div></div><div class="topic-grid">${data.topics.filter(t=>t.published).map(t=>`<article class="topic-card"><div class="topic-icon"><i class="bi ${t.icon||'bi-journal-text'}"></i></div><h3>${t.title}</h3><span class="tag">${t.category}</span><p class="mt-2">${t.description}</p><button data-topic="${t.id}">Read lesson <i class="bi bi-arrow-right"></i></button></article>`).join('')}</div>`;
}
function renderTopicDetail(id){ const t=data.topics.find(x=>x.id===id);if(!t){renderTopics();return;}app.innerHTML=`<div class="detail-layout"><article class="detail-main"><div class="detail-hero"><div class="node-icon"><i class="bi ${t.icon||'bi-journal-text'}"></i></div><div><div class="eyebrow">${t.category}</div><h1>${t.title}</h1><p>${t.description}</p></div></div>
 ${detailSection('Lesson',`<div class="rich-content">${sanitizeRichHtml(t.content||'This lesson introduces '+t.title.toLowerCase()+'.')}</div>`)}
 ${detailSection('Practical exercise',`<div class="rich-content">${sanitizeRichHtml(t.exercise||'Recreate a minimal workflow and inspect each node execution.')}</div><button class="btn btn-accent mt-2" data-route="workflows">Open hands-on practice</button>`)}
 </article><aside class="detail-side"><div class="info-card"><h3>Lesson checklist</h3><label class="d-flex gap-2 mb-2"><input type="checkbox"> Read the lesson</label><label class="d-flex gap-2 mb-2"><input type="checkbox"> Review examples</label><label class="d-flex gap-2"><input type="checkbox"> Complete exercise</label></div></aside></div>`;}

function renderAdmin(){
 if(!isAdmin){ app.innerHTML=`<div class="panel panel-pad text-center py-5"><div class="node-icon mx-auto mb-3"><i class="bi bi-shield-lock"></i></div><h2 style="font-size:20px">Admin access required</h2><p class="text-secondary">Sign in to manage nodes, workflows, and learning topics.</p><button class="btn btn-accent" id="openLogin">Sign in to admin panel</button></div>`;document.getElementById('openLogin')?.addEventListener('click',openAdminLogin);return;}
 app.innerHTML=`<div class="admin-hero"><div><div class="eyebrow">Content management</div><h1 style="margin:5px 0 0;font-size:27px">Admin Panel</h1></div><div class="d-flex gap-2"><button class="btn btn-outline-secondary" id="changePassword"><i class="bi bi-key me-1"></i>Change password</button><button class="btn btn-outline-secondary" id="switchLearner"><i class="bi bi-person me-1"></i>Switch to learner view</button><button class="btn btn-accent" id="addContent"><i class="bi bi-plus-lg me-1"></i>Add ${activeAdminTab==='nodes'?'node':activeAdminTab==='workflows'?'workflow':'topic'}</button></div></div><div class="admin-tabs"><button class="${activeAdminTab==='nodes'?'active':''}" data-admin-tab="nodes">Nodes</button><button class="${activeAdminTab==='workflows'?'active':''}" data-admin-tab="workflows">Workflows</button><button class="${activeAdminTab==='topics'?'active':''}" data-admin-tab="topics">Topics</button></div><div class="table-scroll"><table class="admin-table"><thead><tr><th>Name</th><th>Category / Level</th><th>Status</th><th class="text-end">Actions</th></tr></thead><tbody>${renderAdminRows()}</tbody></table></div>`;
 document.getElementById('switchLearner')?.addEventListener('click',switchToLearner);
 document.getElementById('changePassword')?.addEventListener('click',()=>new bootstrap.Modal('#passwordModal').show());
 document.querySelectorAll('[data-admin-tab]').forEach(b=>b.addEventListener('click',()=>{activeAdminTab=b.dataset.adminTab;renderAdmin();}));
 document.getElementById('addContent')?.addEventListener('click',()=>openContentEditor(activeAdminTab));
}

function renderAdminRows(){
 const items=data[activeAdminTab]||[];
 return items.map(i=>`<tr><td><strong>${escapeHtml(i.name||i.title)}</strong></td><td>${escapeHtml(i.category||i.difficulty||'Fundamentals')}</td><td><span class="status ${i.published?'published':'draft'}">${i.published?'Published':'Draft'}</span></td><td><div class="table-actions"><button title="Preview" data-preview="${i.id}"><i class="bi bi-eye"></i></button><button title="Edit" data-edit="${i.id}"><i class="bi bi-pencil"></i></button><button title="Delete" data-delete="${i.id}"><i class="bi bi-trash"></i></button></div></td></tr>`).join('');
}

function openContentEditor(type,id){
 const plural=type==='nodes'?'nodes':type==='workflows'?'workflows':'topics';
 const item=id?data[plural].find(i=>i.id===id):null;
 const isNode=type==='nodes', isWorkflow=type==='workflows';
 const title=item?(item.name||item.title):'';

 let fields=`<div class="col-md-8"><label class="form-label">Name / title</label><input class="form-control" name="name" value="${escapeHtml(title)}" required></div><div class="col-md-4"><label class="form-label">Status</label><select class="form-select" name="published"><option value="true" ${item?.published!==false?'selected':''}>Published</option><option value="false" ${item?.published===false?'selected':''}>Draft</option></select></div>`;

 if(isNode){
  fields+=`<div class="col-md-4"><label class="form-label">Category</label><select class="form-select" name="category"><option ${item?.category==='Trigger'?'selected':''}>Trigger</option><option ${item?.category==='Core'?'selected':''}>Core</option><option ${item?.category==='Integration'?'selected':''}>Integration</option><option ${item?.category==='AI'?'selected':''}>AI</option></select></div><div class="col-md-4"><label class="form-label">Difficulty</label><select class="form-select" name="difficulty"><option ${item?.difficulty==='Beginner'||!item?'selected':''}>Beginner</option><option ${item?.difficulty==='Intermediate'?'selected':''}>Intermediate</option><option ${item?.difficulty==='Advanced'?'selected':''}>Advanced</option></select></div><div class="col-md-4"><label class="form-label">Icon class</label><input class="form-control" name="icon" value="${escapeHtml(item?.icon||'bi-box-seam')}"></div>
  <div class="col-md-8"><label class="form-label">Node image URL</label><input class="form-control" name="imageUrl" value="${escapeHtml(item?.image||'')}" placeholder="https://..."></div><div class="col-md-4"><label class="form-label">Upload node image</label><input class="form-control" name="imageFile" type="file" accept="image/*"></div>
  <div class="col-12"><label class="form-label">Short description</label><textarea class="form-control" name="description" rows="2">${escapeHtml(item?.description||'')}</textarea></div>
  <div class="col-md-6"><label class="form-label">What is this node?</label><textarea class="form-control" name="purpose" rows="3">${escapeHtml(item?.purpose||'')}</textarea></div><div class="col-md-6"><label class="form-label">Why / main purpose</label><textarea class="form-control" name="mainPurpose" rows="3">${escapeHtml(item?.mainPurpose||'')}</textarea></div>
  <div class="col-md-6"><label class="form-label">When should we use it?</label><textarea class="form-control" name="whenUse" rows="3">${escapeHtml(item?.whenUse||'')}</textarea></div><div class="col-md-6"><label class="form-label">How it works</label><textarea class="form-control" name="howWorks" rows="3">${escapeHtml(item?.howWorks||'')}</textarea></div>
  <div class="col-md-6"><label class="form-label">Important parameters</label><textarea class="form-control" name="params" rows="4">${escapeHtml(item?.params||'')}</textarea></div><div class="col-md-6"><label class="form-label">Step-by-step setup (one per line)</label><textarea class="form-control" name="setupSteps" rows="4">${escapeHtml(item?.setupSteps?.join('\n')||'')}</textarea></div>
  <div class="col-md-6"><label class="form-label">Input JSON example</label><textarea class="form-control font-monospace" name="inputJson" rows="5">${escapeHtml(item?.inputJson||'{\n  "name": "Sample",\n  "active": true\n}')}</textarea></div><div class="col-md-6"><label class="form-label">Output JSON example</label><textarea class="form-control font-monospace" name="outputJson" rows="5">${escapeHtml(item?.outputJson||'{\n  "processed": true\n}')}</textarea></div>
  <div class="col-md-6"><label class="form-label">Real-world example</label><textarea class="form-control" name="realExample" rows="3">${escapeHtml(item?.realExample||'')}</textarea></div><div class="col-md-6"><label class="form-label">Mistakes / troubleshooting</label><textarea class="form-control" name="troubleshooting" rows="3">${escapeHtml(item?.troubleshooting||'')}</textarea></div>
  <div class="col-md-6"><label class="form-label">Related nodes</label><input class="form-control" name="related" value="${escapeHtml(item?.related||'')}"></div><div class="col-md-6"><label class="form-label">Interview questions (one per line)</label><textarea class="form-control" name="interview" rows="3">${escapeHtml(item?.interview?.join('\n')||'')}</textarea></div>`;
 }else if(isWorkflow){
  fields+=`<div class="col-md-4"><label class="form-label">Difficulty</label><select class="form-select" name="difficulty"><option ${item?.difficulty==='Beginner'||!item?'selected':''}>Beginner</option><option ${item?.difficulty==='Intermediate'?'selected':''}>Intermediate</option><option ${item?.difficulty==='Advanced'?'selected':''}>Advanced</option></select></div><div class="col-md-4"><label class="form-label">Estimated time</label><input class="form-control" name="time" value="${escapeHtml(item?.time||'20 min')}"></div><div class="col-md-4"><label class="form-label">Nodes used</label><input class="form-control" name="nodes" value="${escapeHtml(item?.nodes?.join(', ')||'Manual, Set, IF')}"></div>
  <div class="col-md-8"><label class="form-label">Workflow screenshot / diagram URL</label><input class="form-control" name="imageUrl" value="${escapeHtml(item?.image||'')}" placeholder="https://..."></div><div class="col-md-4"><label class="form-label">Upload screenshot</label><input class="form-control" name="imageFile" type="file" accept="image/*"></div>
  <div class="col-12"><label class="form-label">Short description</label><textarea class="form-control" name="description" rows="2">${escapeHtml(item?.description||'')}</textarea></div><div class="col-12"><label class="form-label">Workflow overview</label><textarea class="form-control" name="overview" rows="3">${escapeHtml(item?.overview||'')}</textarea></div>
  <div class="col-md-6"><label class="form-label">Step-by-step instructions</label><textarea class="form-control" name="steps" rows="7">${escapeHtml(item?.steps?.join('\n')||'')}</textarea></div><div class="col-md-6"><label class="form-label">Node-by-node configuration</label><textarea class="form-control" name="configuration" rows="7">${escapeHtml(item?.configuration||'')}</textarea></div>
  <div class="col-md-6"><label class="form-label">Sample input JSON</label><textarea class="form-control font-monospace" name="inputJson" rows="5">${escapeHtml(item?.inputJson||'{\n  "name": "Sample"\n}')}</textarea></div><div class="col-md-6"><label class="form-label">Expected output JSON</label><textarea class="form-control font-monospace" name="outputJson" rows="5">${escapeHtml(item?.outputJson||'{\n  "result": "success"\n}')}</textarea></div>
  <div class="col-md-6"><label class="form-label">How to execute</label><textarea class="form-control" name="execute" rows="4">${escapeHtml(item?.execute||'')}</textarea></div><div class="col-md-6"><label class="form-label">Common errors (one per line)</label><textarea class="form-control" name="troubleshooting" rows="4">${escapeHtml(item?.troubleshooting?.join('\n')||'')}</textarea></div>
  <div class="col-12"><label class="form-label">Real-world applications</label><textarea class="form-control" name="applications" rows="3">${escapeHtml(item?.applications||'')}</textarea></div>`;
 }else{
  fields+=`<div class="col-md-6"><label class="form-label">Category</label><input class="form-control" name="category" value="${escapeHtml(item?.category||'Fundamentals')}"></div><div class="col-md-6"><label class="form-label">Icon class</label><input class="form-control" name="icon" value="${escapeHtml(item?.icon||'bi-journal-text')}"></div><div class="col-12"><label class="form-label">Short description</label><textarea class="form-control" name="description" rows="2">${escapeHtml(item?.description||'')}</textarea></div>${richTextField('Complete lesson content','content',item?.content||'', '300px')}${richTextField('Practical exercise','exercise',item?.exercise||'', '180px')}`;
 }

 document.getElementById('contentModalBody').innerHTML=`<div class="modal-header"><h5 class="modal-title">${item?'Edit':'Add'} ${isNode?'node':isWorkflow?'workflow':'topic'}</h5><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body"><form id="editorForm"><div class="row g-3">${fields}</div></form></div><div class="modal-footer"><button class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button><button class="btn btn-accent" id="saveContent">Save content</button></div>`;
 const modalElement=document.getElementById('contentModal');
 const contentModal=bootstrap.Modal.getInstance(modalElement)||new bootstrap.Modal(modalElement);
 contentModal.show();
 protectEditorShortcuts();
 initializeRichEditors();
 document.getElementById('saveContent').addEventListener('click',()=>{
  const form=document.getElementById('editorForm');if(!form.reportValidity())return;
  const fd=new FormData(form),file=form.elements.imageFile?.files?.[0];
  const finish=uploaded=>{
   const common={name:fd.get('name'),title:fd.get('name'),description:fd.get('description')||'',published:fd.get('published')==='true',image:uploaded||fd.get('imageUrl')||item?.image||''};
   if(isNode){const record={...common,id:item?.id||fd.get('name').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+Date.now(),category:fd.get('category'),difficulty:fd.get('difficulty'),icon:fd.get('icon'),purpose:fd.get('purpose'),mainPurpose:fd.get('mainPurpose'),whenUse:fd.get('whenUse'),howWorks:fd.get('howWorks'),params:fd.get('params'),setupSteps:fd.get('setupSteps').split('\n').filter(Boolean),inputJson:fd.get('inputJson'),outputJson:fd.get('outputJson'),realExample:fd.get('realExample'),troubleshooting:fd.get('troubleshooting'),related:fd.get('related'),interview:fd.get('interview').split('\n').filter(Boolean)};item?Object.assign(item,record):data.nodes.push(record);}
   else if(isWorkflow){const record={...common,id:item?.id||fd.get('name').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+Date.now(),difficulty:fd.get('difficulty'),time:fd.get('time'),nodes:fd.get('nodes').split(',').map(v=>v.trim()).filter(Boolean),accent:item?.accent||'peach',overview:fd.get('overview'),steps:fd.get('steps').split('\n').filter(Boolean),configuration:fd.get('configuration'),inputJson:fd.get('inputJson'),outputJson:fd.get('outputJson'),execute:fd.get('execute'),troubleshooting:fd.get('troubleshooting').split('\n').filter(Boolean),applications:fd.get('applications')};item?Object.assign(item,record):data.workflows.push(record);}
   else{const record={...common,id:item?.id||fd.get('name').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+Date.now(),category:fd.get('category'),icon:fd.get('icon'),content:getRichTextValue('content'),exercise:getRichTextValue('exercise')};item?Object.assign(item,record):data.topics.push(record);}
   saveData();
   closeModal('contentModal');
   renderAdmin();
   showToast('Content saved successfully');
  };
  if(file){const reader=new FileReader();reader.onload=()=>finish(reader.result);reader.readAsDataURL(file);}else finish('');
 });
}

function deleteContent(id){if(!confirm('Delete this item?'))return;data[activeAdminTab]=data[activeAdminTab].filter(i=>i.id!==id);saveData();renderAdmin();showToast('Item deleted');}

function switchToLearner(){isAdmin=false;sessionStorage.removeItem('n8n-admin');updateProfile(false);location.hash='home';showToast('Learner view is active');}
function openAdminLogin(){if(isAdmin){location.hash='admin';return;}const el=document.getElementById('loginModal');(bootstrap.Modal.getInstance(el)||new bootstrap.Modal(el)).show();}

function updateProfile(admin=false){document.getElementById('profileAvatar').textContent=admin?'A':'L';document.getElementById('profileName').textContent=admin?'Administrator':'Learner';document.getElementById('profileRole').textContent=admin?'Content manager':'n8n student';}

function navigate(){const route=location.hash.replace('#','')||'home';document.querySelectorAll('[data-route]').forEach(a=>a.classList.toggle('active',a.dataset.route===route));if(route==='home')renderHome();else if(route==='roadmap')renderRoadmap();else if(route==='nodes')renderNodes();else if(route==='workflows')renderWorkflows();else if(route==='topics')renderTopics();else if(route==='admin'){renderAdmin();if(!isAdmin)openAdminLogin();}else if(route.startsWith('node/'))renderNodeDetail(route.split('/')[1]);else if(route.startsWith('workflow/'))renderWorkflowDetail(route.split('/')[1]);else if(route.startsWith('topic/'))renderTopicDetail(route.split('/')[1]);else renderHome();window.scrollTo(0,0);}

function showToast(message){document.getElementById('toastMessage').textContent=message;new bootstrap.Toast('#appToast',{delay:2200}).show();}

document.addEventListener('click',e=>{const routeEl=e.target.closest('[data-route]');if(routeEl){e.preventDefault();location.hash=routeEl.dataset.route;}const nodeEl=e.target.closest('[data-node]');if(nodeEl)location.hash='node/'+nodeEl.dataset.node;const workflowEl=e.target.closest('[data-workflow]');if(workflowEl)location.hash='workflow/'+workflowEl.dataset.workflow;const topicEl=e.target.closest('[data-topic]');if(topicEl)location.hash='topic/'+topicEl.dataset.topic;const preview=e.target.closest('[data-preview]');if(preview){const item=data[activeAdminTab].find(i=>i.id===preview.dataset.preview);location.hash=(activeAdminTab==='nodes'?'node/':activeAdminTab==='workflows'?'workflow/':'topic/')+item.id;}const copy=e.target.closest('.copy-code');if(copy){navigator.clipboard?.writeText(copy.nextElementSibling?.textContent||'');showToast('Code copied');}const editEl=e.target.closest('[data-edit]');if(editEl)openContentEditor(activeAdminTab,editEl.dataset.edit);const deleteEl=e.target.closest('[data-delete]');if(deleteEl)deleteContent(deleteEl.dataset.delete);});

document.getElementById('loginForm').addEventListener('submit',e=>{
  e.preventDefault();
  const email=document.getElementById('loginEmail').value.trim().toLowerCase();
  const pass=document.getElementById('loginPassword').value;
  const credentials=getAdminCredentials();
  if(email===credentials.email.toLowerCase()&&pass===credentials.password){
    isAdmin=true;
    sessionStorage.setItem('n8n-admin','true');
    updateProfile(true);
    const modal=bootstrap.Modal.getInstance(document.getElementById('loginModal'));
    if(modal)modal.hide();
    location.hash='admin';
    renderAdmin();
    document.getElementById('loginPassword').value='';
    showToast('Welcome, Administrator');
  }else{
    showToast('Invalid admin credentials');
  }
});

document.getElementById('passwordForm').addEventListener('submit',e=>{
  e.preventDefault();
  const credentials=getAdminCredentials();
  const current=document.getElementById('currentPassword').value;
  const newPassword=document.getElementById('newPassword').value;
  const confirmPassword=document.getElementById('confirmPassword').value;
  if(current!==credentials.password){showToast('Current password is incorrect');return;}
  if(newPassword.length<6){showToast('New password must contain at least 6 characters');return;}
  if(newPassword!==confirmPassword){showToast('New passwords do not match');return;}
  localStorage.setItem(adminCredentialsKey,JSON.stringify({email:credentials.email,password:newPassword}));
  document.getElementById('passwordForm').reset();
  const modal=bootstrap.Modal.getInstance(document.getElementById('passwordModal'));
  if(modal)modal.hide();
  showToast('Administrator password updated');
});
document.getElementById('adminPanelLink').addEventListener('click',openAdminLogin);
document.getElementById('profileAction').addEventListener('click',()=>isAdmin?switchToLearner():openAdminLogin());
document.getElementById('profileAction').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();isAdmin?switchToLearner():openAdminLogin();}});
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('themeToggle').addEventListener('click',()=>{document.body.classList.toggle('dark');document.getElementById('themeToggle').querySelector('span').textContent=document.body.classList.contains('dark')?'Light mode':'Dark mode';});
document.getElementById('continueLearning').addEventListener('click',()=>location.hash='roadmap');
document.getElementById('globalSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){const q=e.target.value.trim();if(q){location.hash='nodes';setTimeout(()=>renderNodes('All',q),0);}}});
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    document.getElementById('globalSearch').focus();
  }
});
window.addEventListener('hashchange',navigate);
updateProfile(isAdmin);
navigate();

function closeModal(modalId){
  const modalElement=document.getElementById(modalId);
  if(!modalElement)return;
  const modal=bootstrap.Modal.getInstance(modalElement);
  if(modal)modal.hide();
  setTimeout(()=>{
    document.querySelectorAll('.modal-backdrop').forEach(backdrop=>backdrop.remove());
    document.body.classList.remove('modal-open');
    document.body.style.removeProperty('overflow');
    document.body.style.removeProperty('padding-right');
  },300);
}

['loginModal','contentModal','passwordModal'].forEach(modalId=>{
  const modalElement=document.getElementById(modalId);
  modalElement?.addEventListener('hidden.bs.modal',()=>{
    document.querySelectorAll('.modal-backdrop').forEach(backdrop=>backdrop.remove());
    document.body.classList.remove('modal-open');
  });
});

function protectEditorShortcuts(){
  const form=document.getElementById('editorForm');
  if(!form)return;
  form.addEventListener('keydown', event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='a'){
      event.stopPropagation();
      const field=event.target;
      if(typeof field?.select==='function'){
        field.select();
      }
    }
  }, true);
}

function sanitizeRichHtml(html){
  const template=document.createElement('template');
  template.innerHTML=html||'';
  const allowed=new Set(['B','STRONG','I','EM','U','S','SUB','SUP','P','DIV','BR','UL','OL','LI','H1','H2','H3','H4','BLOCKQUOTE','A','CODE','PRE']);
  template.content.querySelectorAll('*').forEach(element=>{
    if(!allowed.has(element.tagName)){
      element.replaceWith(...element.childNodes);
      return;
    }
    [...element.attributes].forEach(attribute=>{
      if(!(element.tagName==='A'&&attribute.name==='href'))element.removeAttribute(attribute.name);
    });
    if(element.tagName==='A'){
      const href=element.getAttribute('href');
      if(href&&/^https?:\/\//i.test(href)){
        element.setAttribute('href',href);
        element.setAttribute('target','_blank');
        element.setAttribute('rel','noopener noreferrer');
      }else{
        element.removeAttribute('href');
        element.removeAttribute('target');
        element.removeAttribute('rel');
      }
    }
  });
  return template.innerHTML;
}

function richTextField(label,name,value='',height='220px'){
  const safeValue=sanitizeRichHtml(value);
  return `<div class="col-12"><label class="form-label">${label}</label><div class="rich-editor" data-rich-name="${name}"><div class="rich-toolbar" role="toolbar" aria-label="Text formatting"><button type="button" data-command="bold" title="Bold"><strong>B</strong></button><button type="button" data-command="italic" title="Italic"><em>I</em></button><button type="button" data-command="underline" title="Underline"><u>U</u></button><button type="button" data-command="insertUnorderedList" title="Bulleted list"><i class="bi bi-list-ul"></i></button><button type="button" data-command="insertOrderedList" title="Numbered list"><i class="bi bi-list-ol"></i></button><button type="button" data-command="formatBlock" data-value="h3" title="Heading">H</button><button type="button" data-command="removeFormat" title="Clear formatting"><i class="bi bi-x-circle"></i></button></div><div class="rich-editor-content" contenteditable="true" style="min-height:${height}" aria-label="${label}">${safeValue}</div></div></div>`;
}

function getRichTextValue(name){
  return sanitizeRichHtml(document.querySelector(`[data-rich-name="${name}"] .rich-editor-content`)?.innerHTML||'');
}

function initializeRichEditors(){
  document.querySelectorAll('.rich-editor').forEach(editor=>{
    const content=editor.querySelector('.rich-editor-content');
    editor.querySelectorAll('[data-command]').forEach(button=>{
      button.addEventListener('mousedown',event=>event.preventDefault());
      button.addEventListener('click',()=>{
        content.focus();
        const command=button.dataset.command;
        document.execCommand(command,false,button.dataset.value||null);
      });
    });
    content.addEventListener('paste',event=>{
      event.preventDefault();
      const html=event.clipboardData?.getData('text/html')||'';
      const plain=event.clipboardData?.getData('text/plain')||'';
      const pasted=sanitizeRichHtml(html)||escapeHtml(plain).replace(/\n/g,'<br>');
      document.execCommand('insertHTML',false,pasted);
    });
  });
}
