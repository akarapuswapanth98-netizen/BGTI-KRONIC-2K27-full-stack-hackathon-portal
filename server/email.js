'use strict';

/**
 * Email notifications for BGTI KRONIC 2K27.
 *
 * Provider selection (automatic):
 *   1. Resend HTTP API  -> when RESEND_API_KEY is set
 *   2. SMTP (Nodemailer) -> when SMTP_HOST + SMTP_USER are set
 *   3. Outbox fallback   -> every message is stored in `email_outbox` and logged
 *
 * Notifications never throw to the caller: failures are recorded in
 * `email_outbox` with status `failed` so registration is never blocked.
 */

const fs = require('node:fs');
const nodemailer = require('nodemailer');
const { db } = require('./db');

const ORGANIZER_EMAIL = String(process.env.ORGANIZER_EMAIL || 'akarapuswapanth98@gmail.com').trim();
const EMAIL_FROM = String(process.env.EMAIL_FROM || 'BGTI KRONO HACK 2K27 <onboarding@resend.dev>').trim();
const RESEND_API_KEY = String(process.env.RESEND_API_KEY || '').trim();

let smtpTransport = null;

function getEmailMode() {
  if (RESEND_API_KEY) return 'resend';
  if (String(process.env.SMTP_HOST || '').trim() && String(process.env.SMTP_USER || '').trim()) return 'smtp';
  return 'outbox';
}

function getSmtpTransport() {
  if (smtpTransport) return smtpTransport;
  const port = Number(process.env.SMTP_PORT || 587);
  smtpTransport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: String(process.env.SMTP_SECURE || '').toLowerCase() === 'true' || port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS || ''
    }
  });
  return smtpTransport;
}

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

/**
 * Low-level send. Always writes to email_outbox, then attempts delivery.
 * @param {{to:string, subject:string, html:string, text:string, attachments?: Array<{filename:string,path:string}>}} msg
 */
async function sendEmail({ to, subject, html, text, attachments = [] }) {
  const mode = getEmailMode();
  const createdAt = new Date().toISOString();
  const inserted = db.prepare(
    `INSERT INTO email_outbox (to_email, subject, html, text, status, provider, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(to, subject, html, text, 'pending', mode, createdAt);
  const outboxId = Number(inserted.lastInsertRowid);

  let status = 'logged';
  let error = null;

  try {
    if (mode === 'resend') {
      const payload = {
        from: EMAIL_FROM,
        to: [to],
        subject,
        html,
        text
      };
      if (attachments.length) {
        payload.attachments = attachments
          .filter((att) => att && att.path && fs.existsSync(att.path))
          .map((att) => ({
            filename: att.filename || 'payment-screenshot.png',
            content: fs.readFileSync(att.path).toString('base64')
          }));
      }
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000)
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        throw new Error(`Resend API ${response.status}: ${detail.slice(0, 400)}`);
      }
      status = 'sent';
    } else if (mode === 'smtp') {
      await getSmtpTransport().sendMail({
        from: EMAIL_FROM,
        to,
        subject,
        html,
        text,
        attachments: attachments.filter((att) => att && att.path && fs.existsSync(att.path))
      });
      status = 'sent';
    } else {
      status = 'logged';
      console.log(`[email:outbox] to=${to} subject="${subject}" (set RESEND_API_KEY or SMTP_* to deliver)`);
    }
  } catch (err) {
    status = 'failed';
    error = String(err && err.message ? err.message : err);
    console.error(`[email] delivery failed via ${mode}: ${error}`);
  }

  db.prepare('UPDATE email_outbox SET status = ?, error = ? WHERE id = ?').run(status, error, outboxId);
  return { id: outboxId, to, subject, status, provider: mode, error };
}

function formatIst(isoString) {
  const date = new Date(isoString || Date.now());
  try {
    return date.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }) + ' IST';
  } catch {
    return date.toISOString();
  }
}

function detailsTable(reg) {
  const rows = [
    ['Pass ID', reg.id],
    ['Team Name', reg.teamName],
    ['College / Institution', reg.collegeName],
    ['Theme', reg.theme],
    ['Problem Statement', `${reg.problemId ? reg.problemId + ' — ' : ''}${reg.problemTitle}`],
    ['Team Size', `${reg.teamSize} members`],
    ['Team Leader', reg.leaderName],
    ['Leader Email', reg.leaderEmail],
    ['Leader Phone', reg.leaderPhone],
    ['Registration Fee', `₹${reg.feeAmount || 600}/-`],
    ['UTR / Transaction ID', reg.utrId],
    ['Payment Status', reg.paymentStatus || 'Pending Verification'],
    ['Submitted At', formatIst(reg.createdAt)]
  ];
  return rows.map(([label, value]) => `
    <tr>
      <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#475569;font-size:13px;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:13px;font-weight:600;">${escapeHtml(value)}</td>
    </tr>
  `).join('');
}

function organizerEmailTemplate(reg, baseUrl) {
  const members = Array.isArray(reg.members) ? reg.members : [];
  const screenshotLink = `${baseUrl}${reg.screenshotUrl || ''}`;
  return {
    subject: `New Registration: ${reg.teamName} (${reg.id}) — UTR ${reg.utrId}`,
    text: [
      'NEW HACKATHON REGISTRATION — BGTI KRONO HACK 2K27',
      '============================================',
      `Pass ID            : ${reg.id}`,
      `Team Name          : ${reg.teamName}`,
      `College            : ${reg.collegeName}`,
      `Theme              : ${reg.theme}`,
      `Problem            : ${reg.problemId ? reg.problemId + ' - ' : ''}${reg.problemTitle}`,
      `Team Size          : ${reg.teamSize} members`,
      `Team Leader        : ${reg.leaderName}`,
      `Leader Email       : ${reg.leaderEmail}`,
      `Leader Phone       : ${reg.leaderPhone}`,
      `Members            : ${members.join(', ')}`,
      `Registration Fee   : ₹${reg.feeAmount || 600}/-`,
      `UTR / Transaction  : ${reg.utrId}`,
      `Payment Status     : ${reg.paymentStatus || 'Pending Verification'}`,
      `Screenshot (login) : ${screenshotLink}`,
      'Payment screenshot is attached to this email.',
      '',
      `Review & verify in the Organizer Console: ${baseUrl}`
    ].join('\n'),
    html: `
      <div style="font-family:Inter,Arial,sans-serif;background:#f1f5f9;padding:24px;">
        <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #dbe3f0;">
          <div style="background:linear-gradient(135deg,#0A2E73,#1D4ED8 60%,#DC2626);padding:22px 24px;color:#ffffff;">
            <div style="font-size:12px;letter-spacing:1.5px;text-transform:uppercase;opacity:.9;">BGTI KRONO HACK 2K27 • New Registration</div>
            <div style="font-size:22px;font-weight:800;margin-top:4px;">${escapeHtml(reg.teamName)}</div>
            <div style="font-size:14px;margin-top:4px;">Pass ID: <strong>${escapeHtml(reg.id)}</strong> • UTR: <strong>${escapeHtml(reg.utrId)}</strong></div>
          </div>
          <div style="padding:22px 24px;">
            <p style="margin:0 0 14px;color:#334155;font-size:14px;">A team has submitted registration and UPI payment proof. Please verify the UTR against the attached screenshot in the Organizer Console.</p>
            <table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">${detailsTable(reg)}</table>
            <div style="margin-top:18px;">
              <div style="font-size:12px;font-weight:700;color:#0A2E73;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Team Members</div>
              <ol style="margin:0;padding-left:20px;color:#0f172a;font-size:13px;line-height:1.8;">${members.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}</ol>
            </div>
            <div style="margin-top:18px;padding:12px 14px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;font-size:12px;color:#1e3a8a;line-height:1.6;">
              <strong>Payment screenshot:</strong> attached to this email.<br />
              <strong>Direct link (organizer login required):</strong><br />
              <a href="${escapeHtml(screenshotLink)}" style="color:#1D4ED8;word-break:break-all;">${escapeHtml(screenshotLink)}</a>
            </div>
            <p style="margin:18px 0 0;font-size:12px;color:#64748b;">Manage registrations, check-ins, announcements and CSV exports in the Organizer Console at <a href="${escapeHtml(baseUrl)}" style="color:#1D4ED8;">${escapeHtml(baseUrl)}</a>.</p>
          </div>
        </div>
      </div>
    `
  };
}

function leaderEmailTemplate(reg, baseUrl) {
  return {
    subject: `Registration Received — BGTI KRONO HACK 2K27 • Pass ${reg.id}`,
    text: [
      `Hi ${reg.leaderName},`,
      '',
      `Your team "${reg.teamName}" is registered for BGTI KRONO HACK 2K27, the BGTI internal college hackathon!`,
      `PASS ID: ${reg.id}`,
      '',
      'Event details:',
      '- Date: Saturday, January 23, 2027',
      '- Time: 9:00 AM IST onwards (12-hour sprint)',
      '- Venue: Main Auditorium, Bril Campus, Brilliant Group of Technical Institutions, Abdullapurmet, Hyderabad',
      '- Team size: 2 to 4 members',
      '- Registration fee: Rs.600/- per team',
      '',
      `Theme: ${reg.theme}`,
      `Problem Statement: ${reg.problemId ? reg.problemId + ' - ' : ''}${reg.problemTitle}`,
      `Team members: ${(reg.members || []).join(', ')}`,
      `UTR / Transaction ID: ${reg.utrId}`,
      `Payment status: ${reg.paymentStatus || 'Pending Verification'} (organizer will verify your UTR)`,
      '',
      'What to bring: laptops, chargers, extension boards, and a valid college ID card for every member.',
      `View your Digital Entry Pass (QR check-in code) on the portal: ${baseUrl} (Registered Teams → View Pass)`,
      '',
      'Questions? Contact the coordinators: +91 83320 91729 | akarapuswapanth98@gmail.com',
      '',
      'See you at Bril Campus!',
      'Team BGTI KRONO HACK 2K27'
    ].join('\n'),
    html: `
      <div style="font-family:Inter,Arial,sans-serif;background:#f1f5f9;padding:24px;">
        <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #dbe3f0;">
          <div style="background:linear-gradient(135deg,#0A2E73,#1D4ED8 60%,#DC2626);padding:22px 24px;color:#ffffff;">
            <div style="font-size:12px;letter-spacing:1.5px;text-transform:uppercase;opacity:.9;">BGTI KRONO HACK 2K27 • Registration Confirmed</div>
            <div style="font-size:22px;font-weight:800;margin-top:4px;">Welcome, ${escapeHtml(reg.teamName)}!</div>
            <div style="font-size:14px;margin-top:6px;">Your Digital Entry Pass ID is <strong style="font-size:16px;">${escapeHtml(reg.id)}</strong></div>
          </div>
          <div style="padding:22px 24px;">
            <p style="margin:0 0 14px;color:#334155;font-size:14px;">Hi <strong>${escapeHtml(reg.leaderName)}</strong>, thanks for registering your team for the 12-hour national-level innovation sprint. Here are your registration details:</p>
            <table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">${detailsTable(reg)}</table>
            <div style="margin-top:18px;padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;font-size:13px;color:#0f172a;line-height:1.7;">
              <strong style="color:#0A2E73;">Event Details</strong><br />
              <strong>Date:</strong> Saturday, January 23, 2027<br />
              <strong>Time:</strong> 9:00 AM IST onwards (12-hour sprint)<br />
              <strong>Venue:</strong> Main Auditorium, Bril Campus, Brilliant Group of Technical Institutions, Abdullapurmet, Hyderabad
            </div>
            <div style="margin-top:14px;padding:12px 14px;background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;font-size:12px;color:#9a3412;line-height:1.6;">
              Your payment is currently <strong>${escapeHtml(reg.paymentStatus || 'Pending Verification')}</strong>. The organizer will verify your UTR (<strong>${escapeHtml(reg.utrId)}</strong>) and mark your pass as Verified.
            </div>
            <p style="margin:16px 0 0;font-size:13px;color:#334155;line-height:1.7;">
              <strong style="color:#0A2E73;">What to bring:</strong> laptops, chargers, extension boards and a valid college ID card for every member.<br />
              <strong style="color:#0A2E73;">Your Entry Pass:</strong> open the portal at <a href="${escapeHtml(baseUrl)}" style="color:#1D4ED8;">${escapeHtml(baseUrl)}</a> → Registered Teams → View Pass and print or save the QR pass.
            </p>
            <p style="margin:16px 0 0;font-size:12px;color:#64748b;">Need help? Call <strong>+91 83320 91729</strong> or email <a href="mailto:akarapuswapanth98@gmail.com" style="color:#1D4ED8;">akarapuswapanth98@gmail.com</a>.</p>
          </div>
        </div>
      </div>
    `
  };
}

/**
 * Send the organizer notification (with screenshot attachment) and the team
 * leader confirmation email.
 * @param {object} reg camelCase registration
 * @param {{screenshotPath?: string, baseUrl?: string}} options
 */
async function sendRegistrationEmails(reg, { screenshotPath, baseUrl } = {}) {
  const appBase = String(baseUrl || process.env.APP_BASE_URL || `http://localhost:${process.env.PORT || 3000}`).replace(/\/+$/, '');
  const organizer = organizerEmailTemplate(reg, appBase);
  const leader = leaderEmailTemplate(reg, appBase);

  const organizerAttachments = [];
  if (screenshotPath && fs.existsSync(screenshotPath)) {
    const ext = (screenshotPath.split('.').pop() || 'png').toLowerCase();
    organizerAttachments.push({ filename: `${reg.id}-payment-screenshot.${ext}`, path: screenshotPath });
  }

  const [organizerResult, leaderResult] = await Promise.all([
    sendEmail({
      to: ORGANIZER_EMAIL,
      subject: organizer.subject,
      html: organizer.html,
      text: organizer.text,
      attachments: organizerAttachments
    }),
    sendEmail({
      to: reg.leaderEmail,
      subject: leader.subject,
      html: leader.html,
      text: leader.text
    })
  ]);

  return { organizer: organizerResult, leader: leaderResult };
}

module.exports = {
  ORGANIZER_EMAIL,
  getEmailMode,
  sendEmail,
  sendRegistrationEmails
};
