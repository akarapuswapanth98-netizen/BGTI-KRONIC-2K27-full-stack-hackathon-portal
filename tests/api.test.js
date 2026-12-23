'use strict';

/**
 * End-to-end API test suite for BGTI KRONIC 2K27.
 * Runs against a real server process with an isolated temporary SQLite DB and
 * upload directory; no production data is touched.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const net = require('node:net');
const { spawn } = require('node:child_process');
const { DatabaseSync } = require('node:sqlite');

const rootDir = path.resolve(__dirname, '..');
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'k27-api-test-'));
const dbFile = path.join(tempDir, 'test.db');
const uploadDir = path.join(tempDir, 'uploads');
const PNG_BYTES = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
  'base64'
);

const ADMIN_PASSWORD = 'TestAdmin!2027#Strong';
const JUDGE_CODE = 'TestJudgeCode2027';

let serverProc;
let baseUrl;
let adminToken;
let judgeToken;
let passId;
let screenshotFilename;

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.once('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

async function waitForHealth(url, timeoutMs = 20000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(url + '/api/health');
      if (res.ok) return;
    } catch { /* server booting */ }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error('Server did not become healthy in time');
}

async function api(route, opts = {}) {
  const headers = { ...(opts.headers || {}) };
  if (opts.token) headers.Authorization = `Bearer ${opts.token}`;
  let body = opts.form || opts.body;
  if (body && typeof body === 'object' && !(body instanceof FormData) && !(body instanceof Blob)) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }
  const res = await fetch(baseUrl + route, {
    method: opts.method || 'GET',
    headers,
    body
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* non-JSON response */ }
  return { status: res.status, json, text, headers: res.headers };
}

function makeRegistrationForm({ utr = '435612345678', team = 'Quantum Builders' } = {}) {
  const form = new FormData();
  form.append('team_name', team);
  form.append('college_name', 'BGTI, Abdullapurmet, Hyderabad');
  form.append('theme', 'AI, ML & Data Science');
  form.append('problem_id', 'KH27-AIML-01');
  form.append('problem_title', 'KH27-AIML-01: Offline On-Device JNTU Campus Assistant');
  form.append('team_size', '3');
  form.append('leader_name', 'Sai Kiran Reddy');
  form.append('leader_email', 'leader@example.edu.in');
  form.append('leader_phone', '+91 98765 43210');
  form.append('members', JSON.stringify(['Sai Kiran Reddy', 'Priya Sharma', 'Arjun Rao']));
  form.append('utr_id', utr);
  form.append('screenshot', new Blob([PNG_BYTES], { type: 'image/png' }), 'payment.png');
  return form;
}

test.before(async () => {
  const port = await getFreePort();
  baseUrl = `http://127.0.0.1:${port}`;
  serverProc = spawn(process.execPath, [path.join(rootDir, 'server', 'index.js')], {
    cwd: rootDir,
    env: {
      ...process.env,
      PORT: String(port),
      NODE_ENV: 'test',
      DATABASE_URL: `file:${dbFile}`,
      UPLOAD_DIR: uploadDir,
      ADMIN_USERNAME: 'swapanth kumar',
      ADMIN_PASSWORD,
      JWT_SECRET: 'test-jwt-secret-with-at-least-32-characters',
      JUDGE_CODE,
      ORGANIZER_EMAIL: 'organizer@test.local',
      ENABLE_SELF_TEST: 'true'
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let logs = '';
  serverProc.stdout.on('data', (d) => { logs += d.toString(); });
  serverProc.stderr.on('data', (d) => { logs += d.toString(); });
  try {
    await waitForHealth(baseUrl);
  } catch (err) {
    throw new Error(`${err.message}\nServer logs:\n${logs}`);
  }
});

test.after(async () => {
  if (serverProc && serverProc.exitCode == null) {
    serverProc.kill('SIGTERM');
    await Promise.race([
      new Promise((resolve) => serverProc.once('exit', resolve)),
      new Promise((resolve) => setTimeout(() => { serverProc.kill('SIGKILL'); resolve(); }, 3000))
    ]);
  }
  try { fs.rmSync(tempDir, { recursive: true, force: true }); } catch { /* ignore */ }
});

test('serves the portal HTML with app.js and Socket.IO client', async () => {
  const res = await api('/');
  assert.equal(res.status, 200);
  assert.match(res.text, /BGTI KRONO HACK 2K27/);
  assert.match(res.text, /\/socket\.io\/socket\.io\.js/);
  assert.match(res.text, /\/app\.js/);
});

test('Socket.IO realtime channel is live', async () => {
  const clientJs = await api('/socket.io/socket.io.js');
  assert.equal(clientJs.status, 200);
  assert.match(clientJs.text, /io/);
  const handshake = await api('/socket.io/?EIO=4&transport=polling');
  assert.equal(handshake.status, 200);
  assert.match(handshake.text, /"sid":/);
});

test('health reports database, unique UTR constraint and writable uploads', async () => {
  const res = await api('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.json.ok, true);
  assert.equal(res.json.checks.database, true);
  assert.equal(res.json.checks.uniqueUtrConstraint, true);
  assert.equal(res.json.checks.uploadsWritable, true);
  assert.equal(res.json.organizerEmail, 'organizer@test.local');
});

test('duplicate UTR self-test rejects duplicates and rolls back', async () => {
  const before = new DatabaseSync(dbFile).prepare('SELECT COUNT(*) AS c FROM registrations').get().c;
  const res = await api('/api/self-test/duplicate-utr', { method: 'POST' });
  const after = new DatabaseSync(dbFile).prepare('SELECT COUNT(*) AS c FROM registrations').get().c;
  assert.equal(res.status, 200);
  assert.equal(res.json.rejected, true);
  assert.equal(after, before);
});

test('privileged routes require authentication', async () => {
  const routes = [
    ['/api/admin/registrations', 'GET'],
    ['/api/announcements', 'POST', { message: 'Unauthorized post' }],
    ['/api/admin/checkin', 'POST', { pass_id: 'K27-AAAA' }],
    ['/api/judge/submissions', 'GET'],
    ['/api/admin/export/registrations.csv', 'GET']
  ];
  for (const [route, method, body] of routes) {
    const res = await api(route, { method, body });
    assert.equal(res.status, 401, `${method} ${route} must require auth`);
  }
});

test('admin login enforces exact username and issues httpOnly JWT cookie', async () => {
  const bad = await api('/api/auth/login', { method: 'POST', body: { username: 'swapanth kumar', password: 'wrong' } });
  assert.equal(bad.status, 401);

  const wrongUser = await api('/api/auth/login', { method: 'POST', body: { username: 'admin', password: ADMIN_PASSWORD } });
  assert.equal(wrongUser.status, 401);

  const ok = await api('/api/auth/login', { method: 'POST', body: { username: '  SWAPANTH KUMAR  ', password: ADMIN_PASSWORD } });
  assert.equal(ok.status, 200);
  assert.equal(ok.json.user.role, 'admin');
  assert.equal(ok.json.user.username, 'swapanth kumar');
  assert.ok(ok.json.token);
  assert.match(ok.headers.get('set-cookie') || '', /HttpOnly/i);
  adminToken = ok.json.token;
});

test('registration stores screenshot, sends 2 emails and returns K27-XXXX pass', async () => {
  const res = await api('/api/registrations', { method: 'POST', form: makeRegistrationForm() });
  assert.equal(res.status, 201, res.text);
  const reg = res.json.registration;
  assert.match(reg.id, /^K27-[A-Z0-9]{4}$/);
  assert.equal(reg.utrId, '435612345678');
  assert.equal(reg.paymentStatus, 'Pending Verification');
  assert.equal(reg.checkedIn, false);
  assert.equal(reg.teamSize, 3);
  assert.equal(reg.members.length, 3);
  assert.equal(reg.feeAmount, 600);
  assert.match(reg.screenshotUrl, /^\/api\/admin\/screenshots\/[a-f0-9]{24}\.png$/);
  screenshotFilename = reg.screenshotUrl.split('/').pop();
  passId = reg.id;

  const db = new DatabaseSync(dbFile);
  const outbox = db.prepare('SELECT to_email, status FROM email_outbox ORDER BY id ASC').all();
  assert.equal(outbox.length, 2);
  assert.equal(outbox[0].to_email, 'organizer@test.local');
  assert.equal(outbox[1].to_email, 'leader@example.edu.in');
  db.close();
});

test('Digital Entry Pass and check-in are blocked until payment is Verified', async () => {
  const blockedPass = await api(`/api/passes/${passId}`);
  assert.equal(blockedPass.status, 403);
  assert.equal(blockedPass.json.code, 'PAYMENT_NOT_VERIFIED');

  const blockedCheckin = await api('/api/admin/checkin', {
    method: 'POST', token: adminToken, body: { pass_id: passId }
  });
  assert.equal(blockedCheckin.status, 409);
  assert.equal(blockedCheckin.json.code, 'PAYMENT_NOT_VERIFIED');

  const unknown = await api('/api/passes/K27-ZZZZ');
  assert.equal(unknown.status, 404);
});

test('screenshot is protected behind organizer authentication', async () => {
  const denied = await api(`/api/admin/screenshots/${screenshotFilename}`);
  assert.equal(denied.status, 401);
  const allowed = await api(`/api/admin/screenshots/${screenshotFilename}`, { token: adminToken });
  assert.equal(allowed.status, 200);
  assert.match(allowed.headers.get('content-type') || '', /image\/png/);
});

test('duplicate UTR registration is rejected with 409 and cleans up its upload', async () => {
  const filesBefore = fs.readdirSync(uploadDir).length;
  const res = await api('/api/registrations', {
    method: 'POST',
    form: makeRegistrationForm({ utr: '435612345678', team: 'Duplicate Team' })
  });
  assert.equal(res.status, 409);
  assert.equal(res.json.code, 'DUPLICATE_UTR');
  assert.equal(fs.readdirSync(uploadDir).length, filesBefore);
});

test('invalid UTR and invalid file type are rejected', async () => {
  const badUtr = await api('/api/registrations', { method: 'POST', form: makeRegistrationForm({ utr: 'SHORT' }) });
  assert.equal(badUtr.status, 400);
  assert.ok(badUtr.json.fields.utr_id);

  const badFileForm = makeRegistrationForm({ utr: '998877665544' });
  badFileForm.set('screenshot', new Blob(['not an image'], { type: 'text/plain' }), 'note.txt');
  const badFile = await api('/api/registrations', { method: 'POST', form: badFileForm });
  assert.equal(badFile.status, 400);
});

test('public directory and UTR availability hide sensitive data', async () => {
  const res = await api('/api/registrations');
  assert.equal(res.status, 200);
  assert.equal(res.json.registrations.length, 1);
  const reg = res.json.registrations[0];
  assert.equal(reg.id, passId);
  assert.equal(reg.utrId, undefined);
  assert.equal(reg.leaderEmail, undefined);
  assert.equal(reg.leaderPhone, undefined);
  assert.equal(reg.screenshotUrl, undefined);

  const used = await api('/api/utr/435612345678/check');
  assert.deepEqual(used.json, { valid: true, available: false });
  const fresh = await api('/api/utr/AAAA1111BBBB/check');
  assert.deepEqual(fresh.json, { valid: true, available: true });
  const invalid = await api('/api/utr/abc/check');
  assert.deepEqual(invalid.json, { valid: false, available: false });
});

test('organizer can view full details, verify payments and check in teams', async () => {
  const list = await api('/api/admin/registrations', { token: adminToken });
  assert.equal(list.status, 200);
  assert.equal(list.json.registrations[0].utrId, '435612345678');
  assert.equal(list.json.registrations[0].leaderPhone, '9876543210');

  const verified = await api(`/api/admin/registrations/${passId}/status`, {
    method: 'PATCH', token: adminToken, body: { payment_status: 'Verified' }
  });
  assert.equal(verified.status, 200);
  assert.equal(verified.json.registration.paymentStatus, 'Verified');

  const unlockedPass = await api(`/api/passes/${passId}`);
  assert.equal(unlockedPass.status, 200);
  assert.equal(unlockedPass.json.pass.id, passId);
  assert.equal(unlockedPass.json.pass.utrId, undefined);
  assert.equal(unlockedPass.json.pass.screenshotUrl, undefined);

  const checkin = await api('/api/admin/checkin', {
    method: 'POST', token: adminToken, body: { pass_id: `BGTI-K27|ID:${passId}|TEAM:Test` }
  });
  assert.equal(checkin.status, 200);
  assert.equal(checkin.json.alreadyCheckedIn, false);
  assert.equal(checkin.json.registration.checkedIn, true);

  const again = await api('/api/admin/checkin', {
    method: 'POST', token: adminToken, body: { pass_id: passId }
  });
  assert.equal(again.json.alreadyCheckedIn, true);
});

test('announcements and mentor tickets support public reads and admin actions', async () => {
  const posted = await api('/api/announcements', {
    method: 'POST', token: adminToken, body: { message: 'Lunch served in Block A' }
  });
  assert.equal(posted.status, 201);
  assert.equal(posted.json.announcement.postedBy, 'swapanth kumar');
  const id = posted.json.announcement.id;
  assert.equal((await api('/api/announcements')).json.announcements.length, 1);

  const ticket = await api('/api/mentor-tickets', {
    method: 'POST',
    body: { team_name: 'Quantum Builders', table_number: 'T-12', category: 'AI/ML', issue: 'Need help with offline model' }
  });
  assert.equal(ticket.status, 201);
  const ticketId = ticket.json.ticket.id;

  const claimed = await api(`/api/mentor-tickets/${ticketId}`, {
    method: 'PATCH', token: adminToken, body: { action: 'claim' }
  });
  assert.equal(claimed.json.ticket.status, 'Claimed');
  assert.equal(claimed.json.ticket.claimedBy, 'swapanth kumar');

  const resolved = await api(`/api/mentor-tickets/${ticketId}`, {
    method: 'PATCH', token: adminToken, body: { action: 'resolve' }
  });
  assert.equal(resolved.json.ticket.status, 'Resolved');

  const deleted = await api(`/api/announcements/${id}`, { method: 'DELETE', token: adminToken });
  assert.equal(deleted.status, 200);
  assert.equal((await api('/api/announcements')).json.announcements.length, 0);
});

test('projects require a real pass ID and support jury scoring + leaderboard', async () => {
  const missing = await api('/api/submissions', {
    method: 'POST',
    body: { pass_id: 'K27-ZZZZ', github_url: 'https://github.com/team/repo', tech_stack: 'React', pitch_summary: 'A helpful campus project' }
  });
  assert.equal(missing.status, 404);
  assert.equal(missing.json.code, 'PASS_NOT_FOUND');

  const payload = {
    pass_id: passId,
    github_url: 'https://github.com/quantum-builders/campus-assistant',
    demo_url: 'https://demo.example.invalid',
    tech_stack: 'Node.js, React, SQLite',
    pitch_summary: 'An offline campus assistant for JNTU students built during the 12-hour sprint.'
  };
  const created = await api('/api/submissions', { method: 'POST', body: payload });
  assert.equal(created.status, 201);
  const submissionId = created.json.submission.submissionId;

  const updated = await api('/api/submissions', { method: 'POST', body: { ...payload, tech_stack: 'Node.js, React, SQLite, Tailwind' } });
  assert.equal(updated.status, 200);
  assert.equal(updated.json.submission.submissionId, submissionId);

  const judgeLogin = await api('/api/auth/login', { method: 'POST', body: { password: JUDGE_CODE } });
  assert.equal(judgeLogin.status, 200);
  assert.equal(judgeLogin.json.user.role, 'judge');
  judgeToken = judgeLogin.json.token;

  const denied = await api('/api/admin/registrations', { token: judgeToken });
  assert.equal(denied.status, 403);
  assert.equal((await api('/api/judge/submissions', { token: judgeToken })).status, 200);

  const score = await api('/api/judge/scores', {
    method: 'POST', token: judgeToken,
    body: { submission_id: submissionId, judge_name: 'Judge One', innovation: 25, execution: 24, ui_ux: 16, impact: 15 }
  });
  assert.equal(score.status, 200);
  assert.equal(score.json.score.totalScore, 80);

  const score2 = await api('/api/judge/scores', {
    method: 'POST', token: adminToken,
    body: { submission_id: submissionId, judge_name: 'Judge Two', innovation: 30, execution: 28, ui_ux: 18, impact: 16 }
  });
  assert.equal(score2.status, 200);
  assert.equal(score2.json.score.totalScore, 92);

  const leaderboard = await api('/api/leaderboard');
  assert.equal(leaderboard.status, 200);
  assert.equal(leaderboard.json.leaderboard.length, 1);
  const top = leaderboard.json.leaderboard[0];
  assert.equal(top.rank, 1);
  assert.equal(top.judgesCount, 2);
  assert.equal(top.avgScore, 86);
});

test('organizer CSV exports include registrations, UTRs and submission scores', async () => {
  const regsCsv = await api('/api/admin/export/registrations.csv', { token: adminToken });
  assert.equal(regsCsv.status, 200);
  assert.match(regsCsv.headers.get('content-type') || '', /text\/csv/);
  assert.match(regsCsv.text, new RegExp(passId));
  assert.match(regsCsv.text, /435612345678/);
  assert.match(regsCsv.text, /Verified/);

  const subsCsv = await api('/api/admin/export/submissions.csv', { token: adminToken });
  assert.equal(subsCsv.status, 200);
  assert.match(subsCsv.text, /Quantum Builders/);
  assert.match(subsCsv.text, /Judge One: 80\/100/);
});

test('test records can be viewed and cleared without deleting real registrations', async () => {
  const testReg = await api('/api/registrations', {
    method: 'POST',
    form: makeRegistrationForm({ utr: 'TEST12345678', team: 'Test Only Team' })
  });
  assert.equal(testReg.status, 201);
  assert.equal(testReg.json.registration.isTest, true);

  const records = await api('/api/admin/test-records', { token: adminToken });
  assert.equal(records.status, 200);
  assert.equal(records.json.count, 1);

  const cleared = await api('/api/admin/test-records', { method: 'DELETE', token: adminToken });
  assert.equal(cleared.status, 200);
  assert.equal(cleared.json.deleted, 1);
  assert.equal((await api('/api/admin/registrations', { token: adminToken })).json.registrations.length, 1);
});

test('screenshots larger than 3 MB are rejected with a clear error', async () => {
  const form = makeRegistrationForm({ utr: '777888999000' });
  const oversized = Buffer.concat([PNG_BYTES, Buffer.alloc(3 * 1024 * 1024)]);
  form.set('screenshot', new Blob([oversized], { type: 'image/png' }), 'huge.png');
  const res = await api('/api/registrations', { method: 'POST', form });
  assert.equal(res.status, 400);
  assert.match(res.json.error || '', /3 MB/);
});

test('CSV export neutralizes spreadsheet formula injection in user fields', async () => {
  const formulaTeam = '=HYPERLINK("https://evil.example","click")';
  const created = await api('/api/registrations', {
    method: 'POST',
    form: makeRegistrationForm({ utr: 'TEST98765432', team: formulaTeam })
  });
  assert.equal(created.status, 201);
  const csv = await api('/api/admin/export/registrations.csv', { token: adminToken });
  assert.equal(csv.status, 200);
  assert.ok(csv.text.includes(`"'${formulaTeam.replace(/"/g, '""')}"`), 'formula cell must be prefixed with an apostrophe');
  assert.ok(!csv.text.includes(`"${formulaTeam.replace(/"/g, '""')}"`), 'raw formula must not appear unescaped');
  const cleared = await api('/api/admin/test-records', { method: 'DELETE', token: adminToken });
  assert.equal(cleared.json.deleted, 1);
});

test('rejecting a payment automatically deletes all data for that team', async () => {
  const created = await api('/api/registrations', {
    method: 'POST',
    form: makeRegistrationForm({ utr: 'TEST11223344', team: 'Reject Me Team' })
  });
  assert.equal(created.status, 201);
  const reg = created.json.registration;
  const shotFile = reg.screenshotUrl.split('/').pop();
  assert.equal(fs.existsSync(path.join(uploadDir, shotFile)), true);

  const sub = await api('/api/submissions', {
    method: 'POST',
    body: {
      pass_id: reg.id,
      github_url: 'https://github.com/reject/me',
      tech_stack: 'Node.js',
      pitch_summary: 'A submission that must be deleted when payment is rejected.'
    }
  });
  assert.equal(sub.status, 201);

  const result = await api(`/api/admin/registrations/${reg.id}/status`, {
    method: 'PATCH', token: adminToken, body: { payment_status: 'Rejected' }
  });
  assert.equal(result.status, 200);
  assert.equal(result.json.deleted, true);
  assert.equal(result.json.id, reg.id);

  assert.equal((await api('/api/admin/registrations', { token: adminToken }))
    .json.registrations.some((r) => r.id === reg.id), false);
  assert.equal((await api('/api/registrations')).json.registrations.some((r) => r.id === reg.id), false);
  assert.equal((await api(`/api/passes/${reg.id}`)).status, 404);
  assert.equal((await api('/api/leaderboard')).json.leaderboard.some((s) => s.passId === reg.id), false);
  assert.equal(fs.existsSync(path.join(uploadDir, shotFile)), false);

  const db = new DatabaseSync(dbFile);
  assert.equal(db.prepare('SELECT COUNT(*) AS c FROM email_outbox WHERE subject LIKE ? OR to_email = ?')
    .get(`%${reg.id}%`, 'leader@example.edu.in').c, 0);
  assert.equal(db.prepare('SELECT COUNT(*) AS c FROM submissions WHERE registration_id = ?').get(reg.id).c, 0);
  db.close();
});

test('public POST submissions are rate limited with HTTP 429', async () => {
  let lastStatus = null;
  let lastError = null;
  for (let i = 0; i < 61; i++) {
    const res = await api('/api/submissions', { method: 'POST', body: {} });
    lastStatus = res.status;
    lastError = res.json && res.json.error;
    if (res.status === 429) break;
  }
  assert.equal(lastStatus, 429);
  assert.match(lastError || '', /try again/i);
});
