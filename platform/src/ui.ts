import { marketingPanel, marketingScript } from "./marketing-ui.js";
import { contactsPanel, contactsScript } from "./contacts-ui.js";
export const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Leadivor · Workspace</title><link rel="icon" href="/brand/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/app.css"><script src="/app.js" defer></script></head>
<body><header><a class="brand" href="/" aria-label="Leadivor home"><img src="/brand/logo.svg" alt="Leadivor" width="186" height="36"></a><button id="logout" hidden>Sign out</button></header>
<main><div class="page-heading"><p class="eyebrow">Your communication workspace</p><h1>Make every message count.</h1><p class="intro">Manage your audience, campaigns and team in one place.</p></div><p id="status" role="status" aria-live="polite"></p>
<section id="identity"><h2>Access your workspace</h2>
<form id="identity-form"><label>Email<input name="email" type="email" required></label>
<label>Password<input name="password" type="password" minlength="12" maxlength="128" required></label>
<div class="actions"><button name="action" value="login">Sign in</button><button name="action" value="signup" class="secondary">Create account</button></div></form></section>
<nav id="workspace-nav" hidden aria-label="Workspace sections"><button type="button" id="nav-workspaces">Workspaces</button><button type="button" id="nav-contacts" disabled>Contacts</button><button type="button" id="nav-campaigns" disabled>Campaigns</button><button type="button" id="nav-team" disabled>Team</button></nav><section id="workspace" hidden><h2>Your workspaces</h2><ul id="list"></ul>
<form id="workspace-form"><label>Workspace name<input name="name" maxlength="100" required></label><button>Create workspace</button></form></section>
<section id="management" hidden><h2 id="selected"></h2><h3>Members</h3><ul id="members"></ul>
<form id="member-form" hidden><label>Existing account email<input name="email" type="email" required></label>
<label>Role<select name="role"><option>viewer</option><option>marketer</option><option>developer</option><option>admin</option></select></label>
<button>Save member</button></form><h3>Audit history</h3><ul id="audit"></ul></section>${contactsPanel}${marketingPanel}</main></body></html>`;

export const assets = {
  css: `
:root {color-scheme:light;font-family:Inter,system-ui,sans-serif;--ink:#151B33;--muted:#536078;--paper:#F7F8FC;--line:#DCE1ED;--accent:#4338CA;--mint:#B7F5D8;--control:#727C94;}
*{box-sizing:border-box} [hidden]{display:none!important}
body{margin:0;background:var(--paper);color:var(--ink);line-height:1.5}
header{display:flex;align-items:center;justify-content:space-between;min-height:80px;padding:16px max(24px,calc((100vw - 1120px)/2));background:white;border-bottom:1px solid var(--line)}
.brand{display:inline-flex;align-items:center}.brand img{display:block;max-width:100%;height:auto}
main{width:min(100% - 48px,1120px);margin:48px auto 80px}
.page-heading{max-width:760px;margin-bottom:32px}.eyebrow{color:var(--accent);font-size:13px;letter-spacing:.1em;text-transform:uppercase;font-weight:750;margin:0 0 12px}
h1{font-size:clamp(32px,4.6vw,52px);line-height:1.1;letter-spacing:-.045em;margin:0 0 16px;font-weight:750}
.intro{font-size:18px;color:var(--muted);margin:0}h2{font-size:24px;line-height:32px;margin:0 0 24px;letter-spacing:-.02em}h3{margin:32px 0 16px;font-size:18px}h4{margin:20px 0 12px}
section{margin:24px 0;background:white;border:1px solid var(--line);border-radius:16px;padding:clamp(24px,4vw,40px)}
#identity{max-width:600px;border-top:4px solid var(--accent)}form{display:grid;gap:16px;max-width:540px;margin:20px 0 28px}label{display:grid;gap:8px;font-size:14px;font-weight:650}
input,select,textarea,button{font:inherit;min-height:44px;border:1px solid var(--control);border-radius:8px;padding:10px 14px}
input,select,textarea{background:white;color:var(--ink);width:100%;min-width:0}textarea{resize:vertical}
input:hover,select:hover,textarea:hover{border-color:var(--accent)}
button{width:fit-content;cursor:pointer;background:var(--accent);border-color:var(--accent);color:white;font-size:14px;font-weight:650;transition:background .15s}
button:hover{background:#3730A3}button.secondary,header button{color:var(--accent);background:white;border-color:var(--line)}button.secondary:hover,header button:hover{background:#EEF0FF}button:disabled{opacity:.55;cursor:wait}
a{color:var(--accent);text-underline-offset:3px}:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
nav[aria-label="Workspace sections"]{display:flex;gap:8px;flex-wrap:wrap;margin:24px 0}
.actions{display:flex;flex-wrap:wrap;gap:8px}
ul{list-style:none;padding:0;margin:16px 0 24px}li{padding:16px 0;border-bottom:1px solid var(--line);overflow-wrap:anywhere}li:last-child{border-bottom:0}li button{margin:8px 0 0 12px}
pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:480px;overflow:auto;background:var(--paper);padding:16px;border-radius:8px;font-size:13px}
#status,#result{color:var(--ink);min-height:24px}#status:not(:empty),#result:not(:empty){padding:16px;border-left:4px solid var(--accent);background:#EEF0FF;border-radius:0 8px 8px 0}
#workspace-actions{display:flex;gap:8px;flex-wrap:wrap}#signin{background:white;padding:32px;border:1px solid var(--line);border-radius:16px}
.owner-header{background:var(--ink);color:white}.owner-header .owner-label{font-size:13px;font-weight:600;background:#B7F5D8;color:var(--ink);padding:6px 12px;border-radius:24px}
@media(min-width:900px){#audience-actions{display:grid;grid-template-columns:1fr 1fr;gap:0 32px}#audience-actions form{margin-top:0}#audience-actions #new-group{grid-column:1/-1}}
@media(max-width:600px){main{width:calc(100% - 32px);margin-top:32px}header{padding:16px}section{padding:24px 20px}li button{margin-left:0;margin-right:8px}.actions button{flex-grow:1}h1{font-size:36px}}`,
  js: `
const get = id => document.getElementById(id);
const report = message => { get('status').textContent = message; };
async function api(path, method = 'GET', data) {
  const response = await fetch('/api/v1/' + path, { method, headers: data ? {'content-type':'application/json'} : {}, body: data ? JSON.stringify(data) : undefined });
  const result = response.status === 204 ? null : await response.json();
  if (!response.ok) throw Object.assign(new Error(result.error), { status: response.status });
  return result;
}
function item(list, text) {
  const row = document.createElement('li');
  row.textContent = text;
  list.append(row);
  return row;
}
function action(row, text, handler) {
  const button = document.createElement('button');
  button.textContent = text;
  button.addEventListener('click', () => perform(handler));
  row.append(button);
}
async function perform(handler) {
  report('');
  try { await handler(); }
  catch (error) { report(error.message || 'Request failed'); }
}
let active, navigationWorkspace;
function showPanel(id) {
 for(const panel of ['workspace','management','audience','marketing']) get(panel).hidden = panel !== id;
}
function chooseWorkspace(workspace,section) {
 navigationWorkspace=workspace;
 get('nav-contacts').disabled = get('nav-campaigns').disabled = !['owner','admin','marketer','viewer'].includes(workspace.role);
 get('nav-team').disabled = !['owner','admin'].includes(workspace.role);
 showPanel(section);
 return section === 'audience' ? openAudience(workspace) : section === 'marketing' ? openMarketing(workspace) : select(workspace);
}
get('nav-workspaces').onclick = () => showPanel('workspace');
get('nav-contacts').onclick = () => perform(() => chooseWorkspace(navigationWorkspace,'audience'));
get('nav-campaigns').onclick = () => perform(() => chooseWorkspace(navigationWorkspace,'marketing'));
get('nav-team').onclick = () => perform(() => chooseWorkspace(navigationWorkspace,'management'));
async function select(workspace) {
  active = workspace;
  get('selected').textContent = workspace.name;
  get('members').replaceChildren();
  get('audit').replaceChildren();
  get('member-form').hidden = workspace.role !== 'owner';
  const canManage = ['owner', 'admin'].includes(workspace.role);
  get('management').hidden = !canManage;
  if (!canManage) return;
  const prefix = 'workspaces/' + workspace.id;
  const [members, audit] = await Promise.all([api(prefix + '/members'), api(prefix + '/audit')]);
  if (active !== workspace) return;
  for (const member of members) {
    const row = item(get('members'), member.email + ' · ' + member.role);
    if (workspace.role === 'owner' && member.role !== 'owner') action(row, 'Remove', async () => {
      await api(prefix + '/members/' + member.id, 'DELETE');
      await select(workspace);
    });
  }
  for (const entry of audit) item(get('audit'), new Date(entry.occurred_at).toLocaleString() + ' · ' + entry.action);
}
async function refresh() {
  try {
    const workspaces = await api('workspaces');
    get('identity').hidden = true; get('workspace-nav').hidden=false;
    get('workspace').hidden = get('logout').hidden = false;
    const list = get('list');
    list.replaceChildren();
    for (const workspace of workspaces) {
      const row = item(list, workspace.name + ' · ' + workspace.role);
      if (['owner','admin','marketer','viewer'].includes(workspace.role)) action(row, 'Contacts', () => chooseWorkspace(workspace,'audience'));
      if (['owner','admin','marketer','viewer'].includes(workspace.role)) action(row, 'Campaigns', () => chooseWorkspace(workspace,'marketing'));
      if (['owner', 'admin'].includes(workspace.role)) action(row, 'Manage', () => chooseWorkspace(workspace,'management'));
    }
    if (!workspaces.length) item(list, 'Create your first workspace below.');
  } catch (error) {
    if (error.status !== 401) throw error;
    get('identity').hidden = false;
    get('workspace').hidden = get('management').hidden = get('logout').hidden = true;
    active = undefined; navigationWorkspace=undefined; get('workspace-nav').hidden=true; hideAudience(); hideMarketing();
  }
}
function form(id, handler) {
  get(id).addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const submitter = event.submitter;
    if (submitter) submitter.disabled = true;
    void perform(() => handler(values, submitter?.value)).finally(() => {
      if (submitter) submitter.disabled = false;
    });
  });
}
form('identity-form', async (values, operation) => {
  if (operation === 'signup') await api('signup', 'POST', values);
  await api('login', 'POST', values);
  get('identity-form').reset();
  await refresh();
});
form('workspace-form', async values => {
  await api('workspaces', 'POST', values);
  get('workspace-form').reset();
  await refresh();
});
form('member-form', async values => {
  const workspace = active;
  await api('workspaces/' + workspace.id + '/members', 'PUT', values);
  get('member-form').reset();
  await select(workspace);
});
get('logout').addEventListener('click', () => perform(async () => { await api('logout', 'POST'); await refresh(); }));
${contactsScript}
${marketingScript}
void perform(refresh);`,
};
