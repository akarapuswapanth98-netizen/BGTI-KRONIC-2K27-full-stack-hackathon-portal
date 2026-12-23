'use strict';

/**
 * BGTI KRONIC 2K27 (Kronohack 2K27) — Production API & Realtime Server
 *
 * Stack: Node.js + Express + embedded SQLite (node:sqlite) + Socket.IO +
 *        Multer file storage + JWT/bcrypt auth + Resend/SMTP email delivery.
 */

const path = require('node:path');
const fs = require('node:fs');
const crypto = require('node:crypto');
const http = require('node:http');

require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const express = require('express');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const { Server } = require('socket.io');

const { db, dbPath, uploadDir, rootDir } = require('./db');
const auth = require('./auth');
const emailService = require('./email');

const PORT = Number(process.env.PORT || 3000);
const ORGANIZER_EMAIL = emailService.ORGANIZER_EMAIL;
const MAX_UPLOAD_MB = Math.min(3, Math.max(1, Number(process.env.MAX_UPLOAD_MB || 3)));

const THEMES = [
  'AI, ML & Data Science',
  'Web & Mobile Applications',
  'IoT, Embedded Systems & Robotics',
  'Cybersecurity & Blockchain',
  'Sustainability & Smart Infrastructure',
  'Open Innovation'
];

const MENTOR_CATEGORIES = ['AI/ML', 'Backend', 'Frontend / UI', 'IoT / Hardware', 'Pitch'];
const PAYMENT_STATUSES = ['Pending Verification', 'Verified', 'Rejected'];

const MIME_EXTENSIONS = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif'
};

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: { origin: true, credentials: true }
});

// ---------- GLOBAL MIDDLEWARE ----------
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'same-origin');
  if (req.path.startsWith('/api/')) res.setHeader('Cache-Control', 'no-store');
  next();
});
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser());
app.use(express.static(path.join(rootDir, 'public'), { index: 'index.html' }));

// ---------- FILE UPLOAD ----------
const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
      const ext = MIME_EXTENSIONS[file.mimetype] || '.img';
      cb(null, `${crypto.randomBytes(12).toString('hex')}${ext}`);
    }
  }),
  limits: { fileSize: MAX_UPLOAD_MB * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (!MIME_EXTENSIONS[file.mimetype]) {
      const err = new Error('Upload a valid PNG, JPG, WebP or GIF payment screenshot.');
      err.status = 400;
      err.code = 'INVALID_FILE_TYPE';
      return cb(err);
    }
    return cb(null, true);
  }
});

const uploadScreenshot = (req, res, next) => {
  upload.single('screenshot')(req, res, (err) => {
    if (!err) return next();
    if (err.code === 'LIMIT_FILE_SIZE') {
      err.status = 400;
      err.message = `Payment screenshot exceeds the ${MAX_UPLOAD_MB} MB max limit. Please upload a smaller image.`;
    } else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      err.status = 400;
      err.message = 'Unexpected upload field. Send the screenshot as "screenshot".';
    }
    return next(err);
  });
};

function removeUpload(filePath) {
  if (!filePath) return;
  try {
    fs.promises.unlink(filePath).catch(() => {});
  } catch {
    /* ignore */
  }
}

function screenshotUrlFromFile(filename) {
  return `/api/admin/screenshots/${filename}`;
}

function screenshotFilenameFromUrl(url) {
  if (!url) return null;
  const name = String(url).split('/').pop();
  return /^[a-f0-9]{24}\.(png|jpg|jpeg|webp|gif)$/i.test(name) ? name : null;
}

/** Delete a registration together with its uploads, cascade submissions/scores, and email log rows. */
function deleteRegistrationAndData(row) {
  db.prepare('DELETE FROM registrations WHERE id = ?').run(row.id);
  db.prepare('DELETE FROM email_outbox WHERE subject LIKE ? OR to_email = ?')
    .run(`%${row.id}%`, row.leader_email || '');
  removeUpload(path.join(uploadDir, screenshotFilenameFromUrl(row.screenshot_url) || '__none__'));
}

// ---------- DATA MAPPERS & QUERIES ----------
function mapPublicRegistration(row) {
  return {
    id: row.id,
    teamName: row.team_name,
    collegeName: row.college_name,
    theme: row.theme,
    problemId: row.problem_id || '',
    problemTitle: row.problem_title,
    teamSize: Number(row.team_size),
    paymentStatus: row.payment_status,
    checkedIn: Boolean(row.checked_in),
    createdAt: row.created_at
  };
}

function mapAdminRegistration(row) {
  let members = [];
  try {
    const parsed = JSON.parse(row.members || '[]');
    if (Array.isArray(parsed)) members = parsed;
  } catch {
    members = [];
  }
  return {
    ...mapPublicRegistration(row),
    leaderName: row.leader_name,
    leaderEmail: row.leader_email,
    leaderPhone: row.leader_phone,
    members,
    feeAmount: Number(row.fee_amount),
    utrId: row.utr_id,
    screenshotUrl: row.screenshot_url || null,
    isTest: Boolean(row.is_test)
  };
}

function mapAnnouncement(row) {
  return {
    id: Number(row.id),
    message: row.message,
    postedBy: row.posted_by,
    createdAt: row.created_at
  };
}

function mapMentorTicket(row) {
  return {
    id: Number(row.id),
    teamName: row.team_name,
    tableNumber: row.table_number,
    category: row.category,
    issue: row.issue,
    status: row.status,
    claimedBy: row.claimed_by || null,
    createdAt: row.created_at
  };
}

function getPublicRegistrations() {
  return db.prepare(
    `SELECT id, team_name, college_name, theme, problem_id, problem_title,
            team_size, payment_status, checked_in, created_at
     FROM registrations
     ORDER BY created_at DESC, id DESC`
  ).all().map(mapPublicRegistration);
}

function getAdminRegistrations() {
  return db.prepare('SELECT * FROM registrations ORDER BY created_at DESC, id DESC')
    .all().map(mapAdminRegistration);
}

function getAnnouncements() {
  return db.prepare('SELECT * FROM announcements ORDER BY created_at DESC, id DESC')
    .all().map(mapAnnouncement);
}

function getMentorTickets() {
  return db.prepare(
    `SELECT * FROM mentor_tickets
     ORDER BY CASE status WHEN 'Open' THEN 0 WHEN 'Claimed' THEN 1 ELSE 2 END,
              created_at DESC, id DESC`
  ).all().map(mapMentorTicket);
}

function getLeaderboard() {
  const submissions = db.prepare(
    `SELECT s.id AS submission_id, s.registration_id, s.github_url, s.demo_url,
            s.tech_stack, s.pitch_summary, s.submitted_at, s.updated_at,
            r.team_name, r.college_name, r.theme, r.problem_id, r.problem_title
     FROM submissions s
     JOIN registrations r ON r.id = s.registration_id`
  ).all();

  const scores = db.prepare('SELECT * FROM judging_scores ORDER BY created_at ASC, id ASC').all();
  const bySubmission = new Map();
  for (const score of scores) {
    if (!bySubmission.has(score.submission_id)) bySubmission.set(score.submission_id, []);
    bySubmission.get(score.submission_id).push(score);
  }

  const rows = submissions.map((sub) => {
    const list = bySubmission.get(sub.submission_id) || [];
    const avgScore = list.length
      ? Math.round((list.reduce((sum, s) => sum + Number(s.total_score), 0) / list.length) * 100) / 100
      : null;
    return {
      submissionId: Number(sub.submission_id),
      passId: sub.registration_id,
      teamName: sub.team_name,
      collegeName: sub.college_name,
      theme: sub.theme,
      problemId: sub.problem_id || '',
      problemTitle: sub.problem_title,
      githubUrl: sub.github_url,
      demoUrl: sub.demo_url || '',
      techStack: sub.tech_stack,
      pitchSummary: sub.pitch_summary,
      submittedAt: sub.submitted_at,
      updatedAt: sub.updated_at || null,
      avgScore,
      judgesCount: list.length,
      scores: list.map((s) => ({
        id: Number(s.id),
        judgeName: s.judge_name,
        innovation: Number(s.innovation),
        execution: Number(s.execution),
        uiUx: Number(s.ui_ux),
        impact: Number(s.impact),
        totalScore: Number(s.total_score),
        createdAt: s.created_at
      }))
    };
  });

  rows.sort((a, b) =>
    (b.avgScore == null ? -1 : b.avgScore) - (a.avgScore == null ? -1 : a.avgScore) ||
    b.judgesCount - a.judgesCount ||
    String(a.submittedAt).localeCompare(String(b.submittedAt))
  );
  rows.forEach((row, index) => { row.rank = index + 1; });
  return rows;
}

function emitRegistrations() { io.emit('registrations:update', getPublicRegistrations()); }
function emitAnnouncements() { io.emit('announcements:update', getAnnouncements()); }
function emitMentorTickets() { io.emit('mentor:update', getMentorTickets()); }
function emitLeaderboard() { io.emit('leaderboard:update', getLeaderboard()); }

io.on('connection', (socket) => {
  socket.emit('registrations:update', getPublicRegistrations());
  socket.emit('announcements:update', getAnnouncements());
  socket.emit('mentor:update', getMentorTickets());
  socket.emit('leaderboard:update', getLeaderboard());
});

// ---------- VALIDATION HELPERS ----------
const clean = (value) => (typeof value === 'string' ? value.trim() : '');
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isValidPassId = (value) => /^K27-[A-Z0-9]{4}$/.test(String(value || '').trim().toUpperCase());
const isValidUtr = (value) => /^[A-Z0-9]{12}$/.test(String(value || '').trim().toUpperCase());
const isUniqueViolation = (err) => /UNIQUE constraint failed/i.test(String(err && err.message || ''));

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function isGithubUrl(value) {
  try {
    const url = new URL(value);
    return (url.protocol === 'http:' || url.protocol === 'https:') &&
      /(^|\.)github\.com$/i.test(url.hostname);
  } catch {
    return false;
  }
}

function generatePassId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars[crypto.randomInt(0, chars.length)];
  }
  return `K27-${code}`;
}

function validateRegistration(body, file) {
  const errors = {};
  const teamName = clean(body.team_name);
  const collegeName = clean(body.college_name);
  const theme = clean(body.theme);
  const problemRaw = clean(body.problem_title);
  const teamSize = Number(body.team_size);
  const leaderName = clean(body.leader_name);
  const leaderEmail = clean(body.leader_email).toLowerCase();
  let phoneDigits = String(body.leader_phone || '').replace(/\D/g, '');
  if (phoneDigits.length === 12 && phoneDigits.startsWith('91')) phoneDigits = phoneDigits.slice(2);
  const utrId = clean(body.utr_id).toUpperCase();

  if (teamName.length < 2 || teamName.length > 80) errors.team_name = 'Please enter a valid team name (2–80 characters).';
  if (collegeName.length < 2 || collegeName.length > 120) errors.college_name = 'Please enter your college or institution name.';
  if (!THEMES.includes(theme)) errors.theme = 'Please choose one of the six official hackathon themes.';
  if (problemRaw.length < 3 || problemRaw.length > 240) errors.problem_title = 'Please select or enter a problem statement.';

  const problemMatch = /^(KH27-[A-Z0-9-]+):\s*(.+)$/.exec(problemRaw);
  const problemId = problemMatch ? problemMatch[1] : '';
  const problemTitle = problemMatch ? problemMatch[2].trim() : problemRaw;
  if (problemId && !/^KH27-[A-Z0-9-]{1,30}$/.test(problemId)) errors.problem_id = 'Invalid official problem ID.';
  if (problemTitle.length < 3 || problemTitle.length > 200) errors.problem_title = 'Please select or enter a valid problem statement.';

  if (!Number.isInteger(teamSize) || teamSize < 2 || teamSize > 4) errors.team_size = 'Team size must be between 2 and 4 members.';
  if (leaderName.length < 2 || leaderName.length > 80) errors.leader_name = 'Please enter the team leader name.';
  if (!isValidEmail(leaderEmail)) errors.leader_email = 'Please enter a valid leader email address.';
  if (!/^\d{10}$/.test(phoneDigits)) errors.leader_phone = 'Enter a valid 10-digit phone number.';
  if (!isValidUtr(utrId)) errors.utr_id = 'Enter a valid 12-character alphanumeric UTR / Transaction ID.';
  if (!file) errors.screenshot = 'Please upload your payment screenshot.';

  let members = [];
  if (typeof body.members === 'string') {
    try {
      const parsed = JSON.parse(body.members);
      if (Array.isArray(parsed)) members = parsed.map(clean);
      else errors.members = 'Members list is malformed.';
    } catch {
      errors.members = 'Members list is malformed.';
    }
  } else if (Array.isArray(body.members)) {
    members = body.members.map(clean);
  } else {
    errors.members = 'Members list is required.';
  }

  if (!errors.members) {
    if (members.length !== teamSize) {
      errors.members = `Provide exactly ${teamSize} member names for a ${teamSize}-member team (including the leader).`;
    } else if (members.some((m) => m.length < 2 || m.length > 80)) {
      errors.members = 'Each member name must be between 2 and 80 characters.';
    } else if (!members.some((m) => m.toLowerCase() === leaderName.toLowerCase())) {
      errors.members = 'Member names must include the team leader.';
    }
  }

  return {
    errors,
    value: {
      teamName,
      collegeName,
      theme,
      problemId,
      problemTitle,
      teamSize,
      leaderName,
      leaderEmail,
      leaderPhone: phoneDigits,
      members,
      utrId
    }
  };
}

// ---------- CSV HELPERS ----------
function csvCell(value) {
  let text = String(value == null ? '' : value);
  // Neutralize spreadsheet formula injection (=, +, -, @, tab, CR) in user-supplied cells.
  if (/^[=+\-@\t\r]/.test(text.trimStart())) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

function buildCsv(headers, rows) {
  return '\uFEFF' + [headers.map(csvCell).join(','), ...rows.map((r) => r.map(csvCell).join(','))].join('\r\n');
}

function sendCsv(res, filename, headers, rows) {
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(buildCsv(headers, rows));
}

// ---------- LOGIN RATE LIMIT ----------
const loginAttempts = new Map();
function loginRateLimit(req, res, next) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  let entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    entry = { count: 0, resetAt: now + 10 * 60 * 1000 };
    loginAttempts.set(ip, entry);
  }
  if (entry.count >= 20) {
    return res.status(429).json({ error: 'Too many sign-in attempts. Please try again in 10 minutes.' });
  }
  res.on('finish', () => {
    if (res.statusCode === 401) {
      entry.count += 1;
    } else if (res.statusCode === 200) {
      loginAttempts.delete(ip);
    }
  });
  return next();
}

// ---------- PUBLIC POST RATE LIMITS (ABUSE protection for shared campus IPs) ----------
function publicPostRateLimit(maxRequests, windowMs, label) {
  const hits = new Map();
  return (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    let entry = hits.get(ip);
    if (!entry || now > entry.resetAt) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(ip, entry);
    }
    if (entry.count >= maxRequests) {
      return res.status(429).json({
        error: `Too many ${label} submissions from this network. Please try again in ${Math.ceil(windowMs / 60000)} minutes.`,
        code: 'RATE_LIMITED'
      });
    }
    entry.count += 1;
    return next();
  };
}

const registrationRateLimit = publicPostRateLimit(60, 15 * 60 * 1000, 'registration');
const mentorTicketRateLimit = publicPostRateLimit(40, 10 * 60 * 1000, 'mentor ticket');
const submissionRateLimit = publicPostRateLimit(60, 15 * 60 * 1000, 'project submission');

// ============================================================================
// PUBLIC API
// ============================================================================

app.get('/api/health', (_req, res) => {
  let database = false;
  let uniqueUtrConstraint = false;
  let uploadsWritable = false;
  try {
    db.prepare('SELECT COUNT(*) AS count FROM registrations').get();
    database = true;
    const table = db.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'registrations'").get();
    uniqueUtrConstraint = Boolean(table && /utr_id\s+TEXT\s+NOT\s+NULL\s+UNIQUE/i.test(table.sql || ''));
    fs.accessSync(uploadDir, fs.constants.W_OK);
    uploadsWritable = true;
  } catch (err) {
    console.error('[health] check failed:', err);
  }
  const checks = { database, uniqueUtrConstraint, uploadsWritable };
  res.status(Object.values(checks).every(Boolean) ? 200 : 503).json({
    ok: Object.values(checks).every(Boolean),
    service: 'bgti-kronic-2k27',
    version: '2.0.0',
    time: new Date().toISOString(),
    checks,
    realtime: 'socket.io',
    email: emailService.getEmailMode(),
    organizerEmail: ORGANIZER_EMAIL
  });
});

app.get('/api/registrations', (_req, res) => {
  res.json({ registrations: getPublicRegistrations() });
});

app.get('/api/utr/:utr/check', (req, res) => {
  const utr = clean(req.params.utr).toUpperCase();
  const valid = isValidUtr(utr);
  if (!valid) return res.json({ valid: false, available: false });
  const existing = db.prepare('SELECT 1 FROM registrations WHERE utr_id = ?').get(utr);
  return res.json({ valid: true, available: !existing });
});

/** A scannable Digital Entry Pass is issued ONLY after payment is Verified. */
app.get('/api/passes/:passId', (req, res) => {
  const passId = clean(req.params.passId).toUpperCase();
  if (!isValidPassId(passId)) return res.status(400).json({ error: 'Invalid Pass ID format.' });
  const row = db.prepare('SELECT * FROM registrations WHERE id = ?').get(passId);
  if (!row) return res.status(404).json({ error: 'No registration found for this Pass ID.' });
  if (row.payment_status !== 'Verified') {
    return res.status(403).json({
      error: 'Your Digital Entry Pass unlocks after your payment is verified by the organizers.',
      code: 'PAYMENT_NOT_VERIFIED',
      paymentStatus: row.payment_status
    });
  }
  return res.json({ pass: mapPublicRegistration(row) });
});

app.post('/api/registrations', registrationRateLimit, uploadScreenshot, async (req, res, next) => {
  const { errors, value } = validateRegistration(req.body, req.file);
  if (Object.keys(errors).length > 0) {
    removeUpload(req.file && req.file.path);
    return res.status(400).json({ error: 'Please fix the highlighted fields.', code: 'VALIDATION_ERROR', fields: errors });
  }

  try {
    if (db.prepare('SELECT 1 FROM registrations WHERE utr_id = ?').get(value.utrId)) {
      removeUpload(req.file.path);
      return res.status(409).json({
        error: 'This UTR ID has already been submitted. Each UPI transaction can only be used once.',
        code: 'DUPLICATE_UTR'
      });
    }

    const createdAt = new Date().toISOString();
    const storedFilename = path.basename(req.file.filename);
    const screenshotUrl = screenshotUrlFromFile(storedFilename);
    const isTest = value.utrId.startsWith('TEST') ? 1 : 0;
    const feeAmount = 600;

    let inserted = null;
    for (let attempt = 0; attempt < 25; attempt++) {
      const candidateId = generatePassId();
      if (db.prepare('SELECT 1 FROM registrations WHERE id = ?').get(candidateId)) continue;
      try {
        db.prepare(
          `INSERT INTO registrations (
             id, team_name, college_name, theme, problem_id, problem_title,
             team_size, leader_name, leader_email, leader_phone, members,
             fee_amount, utr_id, screenshot_url, payment_status, checked_in, is_test, created_at
           ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`
        ).run(
          candidateId,
          value.teamName,
          value.collegeName,
          value.theme,
          value.problemId || null,
          value.problemTitle,
          value.teamSize,
          value.leaderName,
          value.leaderEmail,
          value.leaderPhone,
          JSON.stringify(value.members),
          feeAmount,
          value.utrId,
          screenshotUrl,
          'Pending Verification',
          isTest,
          createdAt
        );
        inserted = candidateId;
        break;
      } catch (err) {
        if (!isUniqueViolation(err)) throw err;
        if (/utr_id/i.test(err.message)) {
          removeUpload(req.file.path);
          return res.status(409).json({
            error: 'This UTR ID has already been submitted. Each UPI transaction can only be used once.',
            code: 'DUPLICATE_UTR'
          });
        }
        if (/registrations\.id/i.test(err.message)) continue;
        throw err;
      }
    }

    if (!inserted) {
      removeUpload(req.file.path);
      return res.status(503).json({ error: 'Could not allocate a unique Pass ID. Please try again.' });
    }

    const row = db.prepare('SELECT * FROM registrations WHERE id = ?').get(inserted);
    const registration = mapAdminRegistration(row);
    const baseUrl = String(process.env.APP_BASE_URL || `${req.protocol}://${req.get('host')}`).replace(/\/+$/, '');

    const notifications = await emailService.sendRegistrationEmails(registration, {
      screenshotPath: req.file.path,
      baseUrl
    });

    emitRegistrations();
    return res.status(201).json({
      registration,
      notifications: {
        mode: notifications.organizer.provider,
        organizer: notifications.organizer.status,
        leader: notifications.leader.status
      }
    });
  } catch (err) {
    removeUpload(req.file && req.file.path);
    return next(err);
  }
});

// ---------- ANNOUNCEMENTS ----------
app.get('/api/announcements', (_req, res) => {
  res.json({ announcements: getAnnouncements() });
});

app.post('/api/announcements', auth.requireAdmin, (req, res) => {
  const message = clean(req.body && req.body.message);
  if (message.length < 2 || message.length > 400) {
    return res.status(400).json({ error: 'Announcement must be between 2 and 400 characters.' });
  }
  const postedBy = req.user.username || 'Organizer';
  const createdAt = new Date().toISOString();
  const info = db.prepare(
    'INSERT INTO announcements (message, posted_by, created_at) VALUES (?, ?, ?)'
  ).run(message, postedBy, createdAt);
  const announcement = mapAnnouncement(
    db.prepare('SELECT * FROM announcements WHERE id = ?').get(Number(info.lastInsertRowid))
  );
  emitAnnouncements();
  return res.status(201).json({ announcement });
});

app.delete('/api/announcements/:id', auth.requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid announcement ID.' });
  const result = db.prepare('DELETE FROM announcements WHERE id = ?').run(id);
  if (!result.changes) return res.status(404).json({ error: 'Announcement not found.' });
  emitAnnouncements();
  return res.json({ ok: true, id });
});

// ---------- MENTOR HELP QUEUE ----------
app.get('/api/mentor-tickets', (_req, res) => {
  res.json({ tickets: getMentorTickets() });
});

app.post('/api/mentor-tickets', mentorTicketRateLimit, (req, res) => {
  const body = req.body || {};
  const teamName = clean(body.team_name);
  const tableNumber = clean(body.table_number);
  const category = clean(body.category);
  const issue = clean(body.issue);
  const errors = {};
  if (teamName.length < 2 || teamName.length > 80) errors.team_name = 'Enter a valid team name.';
  if (tableNumber.length < 1 || tableNumber.length > 24) errors.table_number = 'Enter a table number (e.g., T-12).';
  if (!MENTOR_CATEGORIES.includes(category)) errors.category = 'Choose a valid help category.';
  if (issue.length < 3 || issue.length > 500) errors.issue = 'Describe your issue in 3–500 characters.';
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'Please fix the highlighted fields.', fields: errors });
  }
  const createdAt = new Date().toISOString();
  const info = db.prepare(
    `INSERT INTO mentor_tickets (team_name, table_number, category, issue, status, claimed_by, created_at)
     VALUES (?, ?, ?, ?, 'Open', NULL, ?)`
  ).run(teamName, tableNumber, category, issue, createdAt);
  const ticket = mapMentorTicket(
    db.prepare('SELECT * FROM mentor_tickets WHERE id = ?').get(Number(info.lastInsertRowid))
  );
  emitMentorTickets();
  return res.status(201).json({ ticket });
});

app.patch('/api/mentor-tickets/:id', auth.requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const action = clean(req.body && req.body.action).toLowerCase();
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid ticket ID.' });
  if (action !== 'claim' && action !== 'resolve') {
    return res.status(400).json({ error: 'Action must be "claim" or "resolve".' });
  }
  const existing = db.prepare('SELECT * FROM mentor_tickets WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Mentor ticket not found.' });
  if (action === 'claim' && existing.status === 'Resolved') {
    return res.status(409).json({ error: 'This ticket is already resolved.' });
  }
  if (action === 'claim') {
    db.prepare("UPDATE mentor_tickets SET status = 'Claimed', claimed_by = ? WHERE id = ?")
      .run(req.user.username, id);
  } else {
    db.prepare("UPDATE mentor_tickets SET status = 'Resolved', claimed_by = COALESCE(claimed_by, ?) WHERE id = ?")
      .run(req.user.username, id);
  }
  const ticket = mapMentorTicket(db.prepare('SELECT * FROM mentor_tickets WHERE id = ?').get(id));
  emitMentorTickets();
  return res.json({ ticket });
});

// ---------- PROJECT SUBMISSIONS & LEADERBOARD ----------
app.post('/api/submissions', submissionRateLimit, (req, res) => {
  const body = req.body || {};
  const passId = clean(body.pass_id).toUpperCase();
  const githubUrl = clean(body.github_url);
  const demoUrl = clean(body.demo_url);
  const techStack = clean(body.tech_stack);
  const pitchSummary = clean(body.pitch_summary);
  const errors = {};

  if (!isValidPassId(passId)) errors.pass_id = 'Enter a valid Pass ID in the format K27-XXXX.';
  if (!isGithubUrl(githubUrl)) errors.github_url = 'Enter a valid GitHub repository URL (https://github.com/...).';
  if (demoUrl && !isHttpUrl(demoUrl)) errors.demo_url = 'Enter a valid live demo URL starting with http:// or https://.';
  if (techStack.length < 2 || techStack.length > 300) errors.tech_stack = 'List the technologies used (2–300 characters).';
  if (pitchSummary.length < 10 || pitchSummary.length > 2000) errors.pitch_summary = 'Write a pitch summary of 10–2000 characters.';
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'Please fix the highlighted fields.', fields: errors });
  }

  const registration = db.prepare('SELECT id FROM registrations WHERE id = ?').get(passId);
  if (!registration) {
    return res.status(404).json({
      error: `No registration found for Pass ID ${passId}. Check your Digital Entry Pass.`,
      code: 'PASS_NOT_FOUND'
    });
  }

  const now = new Date().toISOString();
  const existing = db.prepare('SELECT id FROM submissions WHERE registration_id = ?').get(passId);
  let submissionId;
  if (existing) {
    db.prepare(
      `UPDATE submissions
       SET github_url = ?, demo_url = ?, tech_stack = ?, pitch_summary = ?, updated_at = ?
       WHERE id = ?`
    ).run(githubUrl, demoUrl || null, techStack, pitchSummary, now, existing.id);
    submissionId = existing.id;
  } else {
    const info = db.prepare(
      `INSERT INTO submissions (registration_id, github_url, demo_url, tech_stack, pitch_summary, submitted_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, NULL)`
    ).run(passId, githubUrl, demoUrl || null, techStack, pitchSummary, now);
    submissionId = Number(info.lastInsertRowid);
  }

  const submission = getLeaderboard().find((s) => s.submissionId === submissionId);
  emitLeaderboard();
  return res.status(existing ? 200 : 201).json({ submission });
});

app.get('/api/leaderboard', (_req, res) => {
  res.json({ leaderboard: getLeaderboard() });
});

// ---------- JURY SCORING (AUTHENTICATED: JUDGE OR ADMIN) ----------
app.get('/api/judge/submissions', auth.requireJudge, (_req, res) => {
  const submissions = [...getLeaderboard()].sort((a, b) =>
    String(b.submittedAt).localeCompare(String(a.submittedAt))
  );
  res.json({ submissions });
});

app.post('/api/judge/scores', auth.requireJudge, (req, res) => {
  const body = req.body || {};
  const submissionId = Number(body.submission_id);
  const judgeName = clean(body.judge_name);
  const errors = {};

  if (!Number.isInteger(submissionId) || submissionId <= 0) errors.submission_id = 'Invalid submission ID.';
  if (judgeName.length < 2 || judgeName.length > 60) errors.judge_name = 'Enter your name as jury member (2–60 characters).';

  function scoreValue(raw, min, max, label) {
    if (raw === undefined || raw === null || String(raw).trim() === '') return { error: `${label} is required.` };
    const n = Number(raw);
    if (!Number.isInteger(n) || n < min || n > max) return { error: `${label} must be a whole number from ${min} to ${max}.` };
    return { value: n };
  }

  const innovation = scoreValue(body.innovation, 0, 30, 'Innovation');
  const execution = scoreValue(body.execution, 0, 30, 'Technical Execution');
  const uiUx = scoreValue(body.ui_ux, 0, 20, 'UI/UX');
  const impact = scoreValue(body.impact, 0, 20, 'Impact');

  for (const part of [innovation, execution, uiUx, impact]) {
    if (part.error) errors.score = part.error;
  }
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: Object.values(errors)[0], fields: errors });
  }

  const exists = db.prepare('SELECT id FROM submissions WHERE id = ?').get(submissionId);
  if (!exists) return res.status(404).json({ error: 'Submission not found.' });

  const totalScore = innovation.value + execution.value + uiUx.value + impact.value;
  const createdAt = new Date().toISOString();
  db.prepare(
    `INSERT INTO judging_scores
       (submission_id, judge_name, innovation, execution, ui_ux, impact, total_score, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(submission_id, judge_name) DO UPDATE SET
       innovation = excluded.innovation,
       execution  = excluded.execution,
       ui_ux      = excluded.ui_ux,
       impact     = excluded.impact,
       total_score = excluded.total_score,
       created_at = excluded.created_at`
  ).run(submissionId, judgeName, innovation.value, execution.value, uiUx.value, impact.value, totalScore, createdAt);

  const saved = db.prepare(
    'SELECT * FROM judging_scores WHERE submission_id = ? AND judge_name = ?'
  ).get(submissionId, judgeName);

  emitLeaderboard();
  return res.status(200).json({
    score: {
      id: Number(saved.id),
      submissionId,
      judgeName: saved.judge_name,
      innovation: Number(saved.innovation),
      execution: Number(saved.execution),
      uiUx: Number(saved.ui_ux),
      impact: Number(saved.impact),
      totalScore: Number(saved.total_score),
      createdAt: saved.created_at
    }
  });
});

// ---------- AUTHENTICATION ----------
app.post('/api/auth/login', loginRateLimit, async (req, res) => {
  const body = req.body || {};
  const user = await auth.verifyLogin(body.password, body.username);
  if (!user) {
    return res.status(401).json({ error: 'Incorrect password or judge code. Please try again.' });
  }
  const token = auth.signToken(user);
  auth.setAuthCookie(res, token);
  return res.json({ user, token });
});

app.post('/api/auth/logout', (_req, res) => {
  auth.clearAuthCookie(res);
  return res.json({ ok: true });
});

app.get('/api/auth/me', (req, res) => {
  const user = auth.getUserFromRequest(req);
  return res.json({ user: user || null });
});

// ---------- ADMIN API ----------
app.get('/api/admin/registrations', auth.requireAdmin, (_req, res) => {
  res.json({ registrations: getAdminRegistrations() });
});

app.patch('/api/admin/registrations/:id/status', auth.requireAdmin, (req, res) => {
  const passId = clean(req.params.id).toUpperCase();
  const status = clean(req.body && req.body.payment_status);
  if (!PAYMENT_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid payment status.' });
  }
  const row = db.prepare('SELECT * FROM registrations WHERE id = ?').get(passId);
  if (!row) return res.status(404).json({ error: 'Registration not found.' });
  if (status === 'Rejected') {
    // Rejected payments are removed completely: registration, screenshot,
    // submissions/scores (FK cascade) and related notification logs.
    deleteRegistrationAndData(row);
    emitRegistrations();
    emitLeaderboard();
    return res.json({ deleted: true, id: passId, teamName: row.team_name });
  }
  db.prepare('UPDATE registrations SET payment_status = ? WHERE id = ?').run(status, passId);
  const updated = mapAdminRegistration(db.prepare('SELECT * FROM registrations WHERE id = ?').get(passId));
  emitRegistrations();
  return res.json({ registration: updated });
});

app.post('/api/admin/checkin', auth.requireAdmin, (req, res) => {
  const raw = String((req.body && req.body.pass_id) || '');
  const match = /K27-[A-Z0-9]{4}/i.exec(raw);
  const passId = match ? match[0].toUpperCase() : '';
  if (!isValidPassId(passId)) {
    return res.status(400).json({ error: 'Scan or enter a valid Pass ID (K27-XXXX).' });
  }
  const row = db.prepare('SELECT * FROM registrations WHERE id = ?').get(passId);
  if (!row) return res.status(404).json({ error: `No registration found for ${passId}.` });
  if (row.payment_status !== 'Verified') {
    return res.status(409).json({
      error: `Cannot check in ${passId}: payment status is "${row.payment_status}". Verify the payment first.`,
      code: 'PAYMENT_NOT_VERIFIED'
    });
  }
  const alreadyCheckedIn = Boolean(row.checked_in);
  if (!alreadyCheckedIn) {
    db.prepare('UPDATE registrations SET checked_in = 1 WHERE id = ?').run(passId);
  }
  const updated = mapPublicRegistration(db.prepare('SELECT * FROM registrations WHERE id = ?').get(passId));
  emitRegistrations();
  return res.json({ ok: true, alreadyCheckedIn, registration: updated });
});

app.get('/api/admin/export/registrations.csv', auth.requireAdmin, (_req, res) => {
  const rows = getAdminRegistrations();
  const headers = [
    'Pass ID', 'Team Name', 'College', 'Theme', 'Problem ID', 'Problem Title',
    'Team Size', 'Leader Name', 'Leader Email', 'Leader Phone', 'Members',
    'Fee Amount', 'UTR ID', 'Payment Status', 'Checked In', 'Is Test', 'Screenshot URL', 'Created At'
  ];
  return sendCsv(
    res,
    'BGTI_KRONIC_2K27_Registrations.csv',
    headers,
    rows.map((r) => [
      r.id, r.teamName, r.collegeName, r.theme, r.problemId, r.problemTitle,
      r.teamSize, r.leaderName, r.leaderEmail, r.leaderPhone, r.members.join(' | '),
      r.feeAmount, r.utrId, r.paymentStatus, r.checkedIn ? 'Yes' : 'No',
      r.isTest ? 'Yes' : 'No', r.screenshotUrl || '', r.createdAt
    ])
  );
});

app.get('/api/admin/export/submissions.csv', auth.requireAdmin, (_req, res) => {
  const rows = getLeaderboard();
  const headers = [
    'Rank', 'Pass ID', 'Team Name', 'College', 'Theme', 'Problem Title',
    'GitHub URL', 'Demo URL', 'Tech Stack', 'Pitch Summary',
    'Average Score', 'Judges Count', 'Judge Scores', 'Submitted At'
  ];
  return sendCsv(
    res,
    'BGTI_KRONIC_2K27_Submissions.csv',
    headers,
    rows.map((r) => [
      r.rank, r.passId, r.teamName, r.collegeName, r.theme, r.problemTitle,
      r.githubUrl, r.demoUrl, r.techStack, r.pitchSummary,
      r.avgScore == null ? '' : r.avgScore, r.judgesCount,
      r.scores.map((s) => `${s.judgeName}: ${s.totalScore}/100`).join(' | '),
      r.submittedAt
    ])
  );
});

app.get('/api/admin/test-records', auth.requireAdmin, (_req, res) => {
  const records = db.prepare(
    `SELECT * FROM registrations
     WHERE is_test = 1 OR utr_id LIKE 'TEST%'
     ORDER BY created_at DESC, id DESC`
  ).all().map(mapAdminRegistration);
  res.json({ records, count: records.length });
});

app.delete('/api/admin/test-records', auth.requireAdmin, (_req, res) => {
  const rows = db.prepare(
    `SELECT * FROM registrations
     WHERE is_test = 1 OR utr_id LIKE 'TEST%'`
  ).all();
  if (rows.length) {
    db.exec('BEGIN IMMEDIATE');
    try {
      for (const row of rows) deleteRegistrationAndData(row);
      db.exec('COMMIT');
    } catch (err) {
      try { db.exec('ROLLBACK'); } catch { /* ignore */ }
      throw err;
    }
    for (const row of rows) {
      removeUpload(path.join(uploadDir, screenshotFilenameFromUrl(row.screenshot_url) || '__none__'));
    }
  }
  emitRegistrations();
  emitLeaderboard();
  res.json({ ok: true, deleted: rows.length });
});

app.get('/api/admin/screenshots/:filename', auth.requireAdmin, (req, res) => {
  const filename = screenshotFilenameFromUrl(`/api/admin/screenshots/${req.params.filename}`);
  if (!filename) return res.status(400).json({ error: 'Invalid screenshot filename.' });
  const fullPath = path.join(uploadDir, filename);
  if (!fs.existsSync(fullPath)) return res.status(404).json({ error: 'Screenshot file not found.' });
  res.setHeader('Cache-Control', 'private, no-store');
  return res.sendFile(fullPath);
});

// ---------- EMAIL DELIVERY DIAGNOSTICS (ADMIN ONLY) ----------
app.get('/api/admin/email/status', auth.requireAdmin, (_req, res) => {
  const recent = db.prepare(
    `SELECT id, to_email, subject, status, provider, error, created_at
     FROM email_outbox ORDER BY id DESC LIMIT 10`
  ).all().map((row) => ({
    id: Number(row.id),
    to: row.to_email,
    subject: row.subject,
    status: row.status,
    provider: row.provider,
    error: row.error || null,
    createdAt: row.created_at
  }));
  res.json({
    mode: emailService.getEmailMode(),
    organizerEmail: ORGANIZER_EMAIL,
    from: String(process.env.EMAIL_FROM || 'BGTI KRONO HACK 2K27 <onboarding@resend.dev>').trim(),
    recent
  });
});

app.post('/api/admin/email/test', auth.requireAdmin, async (_req, res) => {
  const result = await emailService.sendEmail({
    to: ORGANIZER_EMAIL,
    subject: 'BGTI KRONO HACK 2K27 — Email Delivery Test',
    text: `This is a test email from the BGTI KRONO HACK 2K27 portal (provider: ${emailService.getEmailMode()}).`,
    html: `<div style="font-family:Inter,Arial,sans-serif;padding:20px;color:#0f172a;">
      <h2 style="color:#0A2E73;">BGTI KRONO HACK 2K27 — Email Delivery Test</h2>
      <p>This confirms that registration and payment notifications will be delivered to <strong>${ORGANIZER_EMAIL}</strong>.</p>
      <p style="color:#64748b;font-size:12px;">Provider: ${emailService.getEmailMode()}</p>
    </div>`
  });
  res.status(result.status === 'failed' ? 502 : 200).json({ result });
});

// ---------- BUILT-IN API SELF-TEST (ROLLBACK-ONLY, NO DATA WRITTEN) ----------
app.post('/api/self-test/duplicate-utr', (req, res) => {
  if (String(process.env.ENABLE_SELF_TEST || 'true').toLowerCase() === 'false') {
    return res.status(403).json({ error: 'Self-test endpoints are disabled.' });
  }
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let suffix = '';
  for (let i = 0; i < 8; i++) suffix += chars[crypto.randomInt(0, chars.length)];
  const utr = `TEST${suffix}`;
  const firstId = generatePassId();
  const secondId = generatePassId();
  const now = new Date().toISOString();
  const insert = db.prepare(
    `INSERT INTO registrations (
       id, team_name, college_name, theme, problem_id, problem_title,
       team_size, leader_name, leader_email, leader_phone, members,
       fee_amount, utr_id, screenshot_url, payment_status, checked_in, is_test, created_at
     ) VALUES (?, 'Self Test', 'Self Test', 'Open Innovation', NULL, 'Self-test statement',
               2, 'Self Test', 'selftest@example.invalid', '0000000000', '["Self Test","Self Test Two"]',
               600, ?, NULL, 'Pending Verification', 0, 1, ?)`
  );

  let rejected = false;
  db.exec('BEGIN IMMEDIATE');
  try {
    insert.run(firstId, utr, now);
    try {
      insert.run(secondId, utr, now);
    } catch (err) {
      if (isUniqueViolation(err) && /utr_id/i.test(err.message)) rejected = true;
      else throw err;
    }
    db.exec('ROLLBACK');
    return res.json({ ok: true, rejected, note: 'Transaction rolled back; no records persisted.' });
  } catch (err) {
    try { db.exec('ROLLBACK'); } catch { /* ignore */ }
    return res.status(500).json({ error: 'Duplicate UTR self-test failed: ' + err.message });
  }
});

// ---------- 404 & ERROR HANDLER ----------
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.use((err, _req, res, next) => {
  if (res.headersSent) return next(err);
  let status = err.status || err.statusCode || 500;
  let message = err.message || 'Internal server error';
  if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Malformed JSON request body.';
  }
  if (status >= 500) console.error('[server] unhandled error:', err);
  return res.status(status).json({ error: message });
});

// ---------- START ----------
async function start() {
  await auth.initializeAuth();
  httpServer.listen(PORT, () => {
    console.log('===============================================================');
    console.log('  BGTI KRONIC 2K27 — Hackathon Portal is running');
    console.log(`  URL        : http://localhost:${PORT}`);
    console.log(`  Database   : ${dbPath}`);
    console.log(`  Uploads    : ${uploadDir}`);
    console.log(`  Email mode : ${emailService.getEmailMode()} (organizer: ${ORGANIZER_EMAIL})`);
    console.log(`  Realtime   : Socket.IO enabled`);
    console.log('===============================================================');
  });
}

start().catch((err) => {
  console.error('[server] failed to start:', err);
  process.exit(1);
});

process.on('SIGINT', () => httpServer.close(() => process.exit(0)));
process.on('SIGTERM', () => httpServer.close(() => process.exit(0)));
