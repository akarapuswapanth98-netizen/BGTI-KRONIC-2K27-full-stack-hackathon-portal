/* BGTI KRONIC 2K27 — Frontend Application */
'use strict';

    const THEMES = [
      { id: 'ai-ml', name: 'AI, ML & Data Science', icon: 'fa-brain', accent: 'from-blue-600 to-indigo-700', summary: 'Intelligent campus assistance, predictive analytics, automated document analysis, edge AI, multi-agent systems.', tags: ['On-Device AI', 'Multi-Agent', 'Edge ML'] },
      { id: 'web-mobile', name: 'Web & Mobile Applications', icon: 'fa-laptop-code', accent: 'from-sky-600 to-blue-700', summary: 'Campus service portals, smart attendance, accessibility tools, offline-first PWAs, real-time collaboration.', tags: ['Offline-First', 'PWA', 'WCAG AAA'] },
      { id: 'iot-robotics', name: 'IoT, Embedded Systems & Robotics', icon: 'fa-microchip', accent: 'from-emerald-600 to-teal-700', summary: 'Smart energy monitoring, automation, assistive devices, environmental sensing, low-power mesh networks.', tags: ['ESP32', 'LoRaWAN', 'Edge Logic'] },
      { id: 'cyber-blockchain', name: 'Cybersecurity & Blockchain', icon: 'fa-shield-halved', accent: 'from-red-600 to-rose-700', summary: 'Secure credential verification, privacy-preserving apps, defensive security tools, tamper-proof ledgers.', tags: ['Zero-Knowledge', 'Web3', 'AppSec'] },
      { id: 'sustainability', name: 'Sustainability & Smart Infrastructure', icon: 'fa-leaf', accent: 'from-lime-600 to-emerald-700', summary: 'Water conservation, waste management, smart transport, renewable energy monitoring, disaster resilience.', tags: ['Green Tech', 'Smart Campus', 'Climate'] },
      { id: 'open-innovation', name: 'Open Innovation', icon: 'fa-lightbulb', accent: 'from-amber-500 to-red-600', summary: 'Industry, agriculture, healthcare, financial inclusion, legal access, and community challenges.', tags: ['AgriTech', 'HealthTech', 'FinTech'] }
    ];

    // ---------- DATA: OFFICIAL PROBLEM STATEMENTS (FROM KRONOHACK 2K27 PDF BANK) ----------
    const PROBLEMS = [
      // DOMAIN 1: AI, ML & DATA SCIENCE
      {
        id: 'KH27-AIML-01',
        themeId: 'ai-ml',
        themeName: 'AI, ML & Data Science',
        title: 'Offline On-Device JNTU Campus Assistant',
        difficulty: 'Hard',
        desc: 'Build an intelligent campus assistant that answers JNTU syllabus, lab, and timetable queries using only on-device inference with zero cloud dependency.',
        criteria: ['Zero cloud dependency', 'Syllabus & timetable accuracy', 'Local latency & memory footprint', 'Live demo reliability']
      },
      {
        id: 'KH27-AIML-02',
        themeId: 'ai-ml',
        themeName: 'AI, ML & Data Science',
        title: 'Noisy/Handwritten PDF Exam-Paper Parser',
        difficulty: 'Hard',
        desc: 'Design an automated PDF exam-paper parser that extracts questions, marks, and unit mappings, built to remain accurate even with noisy or scanned handwritten layouts.',
        criteria: ['Extraction accuracy on noisy scans', 'Unit & marks mapping', 'Structured output quality']
      },
      {
        id: 'KH27-AIML-03',
        themeId: 'ai-ml',
        themeName: 'AI, ML & Data Science',
        title: 'Explainable Student Dropout-Risk Predictor',
        difficulty: 'Medium',
        desc: 'Create a student dropout-risk predictor from attendance and internal marks that is fully explainable, showing faculty the exact causal factors for every alert.',
        criteria: ['Explainability of risk alerts', 'Predictive validity', 'Actionable faculty dashboard']
      },
      {
        id: 'KH27-AIML-04',
        themeId: 'ai-ml',
        themeName: 'AI, ML & Data Science',
        title: 'Multi-Agent Placement-Prep Coach',
        difficulty: 'Hard',
        desc: 'Build a multi-agent placement-prep coach where Resume, DSA, and Mock-Interview agents negotiate autonomously to create a personalized 30-day study roadmap.',
        criteria: ['Multi-agent coordination', 'Roadmap personalization', 'End-to-end UX flow']
      },
      {
        id: 'KH27-AIML-05',
        themeId: 'ai-ml',
        themeName: 'AI, ML & Data Science',
        title: 'Sub-Second Paraphrased Logic Plagiarism Detector',
        difficulty: 'Medium',
        desc: 'Design an automated assignment plagiarism detector that highlights paraphrased logic rather than exact string matches, running with sub-second response on local CPU.',
        criteria: ['Semantic/logic similarity accuracy', 'Sub-second local CPU speed', 'Clear diff highlighting']
      },
      {
        id: 'KH27-AIML-07',
        themeId: 'ai-ml',
        themeName: 'AI, ML & Data Science',
        title: 'Offline Telugu/Hindi/English Lecture Transcriber',
        difficulty: 'Hard',
        desc: 'Build a regional-language (Telugu/Hindi/English) lecture transcriber and summarizer that runs offline on a mid-range student laptop.',
        criteria: ['Multilingual accuracy', 'Offline laptop performance', 'Summary conciseness']
      },
      {
        id: 'KH27-AIML-12',
        themeId: 'ai-ml',
        themeName: 'AI, ML & Data Science',
        title: 'Federated Classroom Engagement Estimator',
        difficulty: 'Hard',
        desc: 'Create a classroom attention and engagement estimator from aggregate seating posture (no face ID storage) using federated learning so raw video never leaves the room.',
        criteria: ['Privacy-preserving federated design', 'No face ID storage', 'Aggregate insight quality']
      },

      // DOMAIN 2: WEB & MOBILE APPLICATIONS
      {
        id: 'KH27-WEB-01',
        themeId: 'web-mobile',
        themeName: 'Web & Mobile Applications',
        title: 'Offline-First Unified Campus Service Portal',
        difficulty: 'Medium',
        desc: 'Build a unified campus service portal for leave requests, bonafide certificates, and lab bookings that works offline-first and syncs when online.',
        criteria: ['Offline-first sync reliability', 'Workflow clarity', 'Mobile responsiveness']
      },
      {
        id: 'KH27-WEB-02',
        themeId: 'web-mobile',
        themeName: 'Web & Mobile Applications',
        title: 'Dynamic QR + Bluetooth Smart Attendance App',
        difficulty: 'Hard',
        desc: 'Design a smart attendance mobile app using rotating dynamic QR codes + Bluetooth proximity to prevent proxy check-ins without internet dependency.',
        criteria: ['Anti-proxy robustness', 'Offline operation', 'Fast check-in UX']
      },
      {
        id: 'KH27-WEB-03',
        themeId: 'web-mobile',
        themeName: 'Web & Mobile Applications',
        title: 'WCAG AAA Screen-Reader PDF Notice Converter',
        difficulty: 'Medium',
        desc: 'Create a screen-reader-optimized web app that converts uploaded college PDFs and notices into audio-navigable pages with WCAG AAA compliance.',
        criteria: ['WCAG AAA accessibility', 'Audio navigation clarity', 'PDF conversion fidelity']
      },
      {
        id: 'KH27-WEB-04',
        themeId: 'web-mobile',
        themeName: 'Web & Mobile Applications',
        title: 'Low-Bandwidth Campus Lost-and-Found PWA',
        difficulty: 'Easy',
        desc: 'Build a progressive web app (PWA) for campus lost-and-found with photo matching and sub-second search on 3G networks.',
        criteria: ['3G performance', 'Photo matching accuracy', 'PWA installability']
      },
      {
        id: 'KH27-WEB-06',
        themeId: 'web-mobile',
        themeName: 'Web & Mobile Applications',
        title: 'Campus Canteen Pre-Order & Live Token Queue',
        difficulty: 'Easy',
        desc: 'Create a campus canteen pre-order and token-queue app that cuts peak lunch-break waiting times with live queue predictions.',
        criteria: ['Live queue estimation', 'Order-to-pickup flow', 'Clean mobile UI']
      },
      {
        id: 'KH27-WEB-14',
        themeId: 'web-mobile',
        themeName: 'Web & Mobile Applications',
        title: 'Local-Server Hackathon Organizer Platform',
        difficulty: 'Hard',
        desc: 'Design a hackathon-organizer platform (registration, team formation, lab allocation, live judging rubrics, leaderboard) running on a single local server.',
        criteria: ['Single-server resilience', 'Live judging & leaderboard', 'Role separation']
      },

      // DOMAIN 3: IOT, EMBEDDED SYSTEMS & ROBOTICS
      {
        id: 'KH27-IOT-01',
        themeId: 'iot-robotics',
        themeName: 'IoT, Embedded Systems & Robotics',
        title: 'Edge Smart-Classroom Energy Monitor',
        difficulty: 'Medium',
        desc: 'Build a smart-classroom energy monitor that automatically shuts off lights, fans, and projectors when occupancy drops to zero for 10 minutes, using local edge logic.',
        criteria: ['Local edge autonomy', 'Power-saving logic', 'Sensor/relay demo']
      },
      {
        id: 'KH27-IOT-02',
        themeId: 'iot-robotics',
        themeName: 'IoT, Embedded Systems & Robotics',
        title: 'Zero-Cloud Smart-Cane for Visually Impaired',
        difficulty: 'Medium',
        desc: 'Design an affordable smart-cane/assistive wearable for visually impaired users with ultrasonic obstacle alerts and zero cloud dependency.',
        criteria: ['Zero cloud dependency', 'Alert responsiveness', 'Low-cost BOM']
      },
      {
        id: 'KH27-IOT-03',
        themeId: 'iot-robotics',
        themeName: 'IoT, Embedded Systems & Robotics',
        title: 'Low-Power Indoor Air-Quality Sensing Node',
        difficulty: 'Medium',
        desc: 'Create an indoor air-quality sensing node (CO2, PM2.5, temp, humidity) for crowded labs that triggers ventilation alerts on low-power battery operation.',
        criteria: ['Battery efficiency', 'Threshold alerting', 'Sensor calibration']
      },
      {
        id: 'KH27-IOT-08',
        themeId: 'iot-robotics',
        themeName: 'IoT, Embedded Systems & Robotics',
        title: 'Auto-Sorting Dry/Wet Smart Waste Bin (LoRa/MQTT)',
        difficulty: 'Hard',
        desc: 'Design a smart-bin prototype that auto-sorts dry vs. wet waste using moisture/inductive sensors and broadcasts fill levels over LoRa/MQTT.',
        criteria: ['Sorting accuracy', 'LoRa/MQTT telemetry', 'Prototype build quality']
      },
      {
        id: 'KH27-IOT-23',
        themeId: 'iot-robotics',
        themeName: 'IoT, Embedded Systems & Robotics',
        title: 'Sign-Language-to-Speech Smart Glove',
        difficulty: 'Hard',
        desc: 'Design a sign-language-to-speech smart glove using flex sensors and an ESP32/Arduino with sub-second local translation.',
        criteria: ['Sub-second local translation', 'Gesture recognition accuracy', 'Wearability']
      },
      {
        id: 'KH27-IOT-50',
        themeId: 'iot-robotics',
        themeName: 'IoT, Embedded Systems & Robotics',
        title: 'LoRaWAN Mesh Emergency-Beacon Network',
        difficulty: 'Hard',
        desc: 'Design a rugged LoRaWAN mesh emergency-beacon network that keeps campus blocks connected when cellular towers fail.',
        criteria: ['Mesh resilience without cellular', 'Packet delivery rate', 'Emergency UX']
      },

      // DOMAIN 4: CYBERSECURITY & BLOCKCHAIN
      {
        id: 'KH27-CYB-01',
        themeId: 'cyber-blockchain',
        themeName: 'Cybersecurity & Blockchain',
        title: 'One-Scan Blockchain Certificate Verifier',
        difficulty: 'Medium',
        desc: 'Build a blockchain-based academic certificate and marksheet verification portal that lets employers verify authenticity in one QR scan without contacting the college.',
        criteria: ['Tamper-proof verification', 'Instant QR scan UX', 'Revocation handling']
      },
      {
        id: 'KH27-CYB-02',
        themeId: 'cyber-blockchain',
        themeName: 'Cybersecurity & Blockchain',
        title: 'Zero-Knowledge Anonymous Whistleblower Tool',
        difficulty: 'Hard',
        desc: 'Design a privacy-preserving anonymous campus whistleblower/grievance tool using zero-knowledge proofs so identity cannot be traced even by admins.',
        criteria: ['Cryptographic anonymity', 'Anti-spam rate limiting', 'Admin usability']
      },
      {
        id: 'KH27-CYB-03',
        themeId: 'cyber-blockchain',
        themeName: 'Cybersecurity & Blockchain',
        title: 'On-Device Phishing Login Page Detector Extension',
        difficulty: 'Easy',
        desc: 'Create a browser extension that detects phishing login pages mimicking college portals, LMS, or UPI banks using on-device heuristics.',
        criteria: ['On-device heuristics', 'Low false positives', 'Clear warning UX']
      },
      {
        id: 'KH27-CYB-05',
        themeId: 'cyber-blockchain',
        themeName: 'Cybersecurity & Blockchain',
        title: 'Tamper-Proof Hackathon Judging Ledger',
        difficulty: 'Medium',
        desc: 'Design a tamper-proof hackathon judging and voting ledger ensuring scores cannot be altered after submission.',
        criteria: ['Immutability proof', 'Audit trail clarity', 'Fast judge input UX']
      },
      {
        id: 'KH27-CYB-06',
        themeId: 'cyber-blockchain',
        themeName: 'Cybersecurity & Blockchain',
        title: 'Pre-Commit GitHub Secret & API-Key Scanner',
        difficulty: 'Easy',
        desc: 'Create an automated secret-scanner for student GitHub repos that detects leaked API keys, passwords, and env files before commits push.',
        criteria: ['Secret pattern coverage', 'Low noise', 'CI/pre-commit integration']
      },
      {
        id: 'KH27-CYB-36',
        themeId: 'cyber-blockchain',
        themeName: 'Cybersecurity & Blockchain',
        title: 'Adversarial-Prompt Firewall for Campus AI',
        difficulty: 'Hard',
        desc: 'Create an adversarial-prompt firewall protecting campus AI chatbots from jailbreaks and prompt-injection attacks.',
        criteria: ['Injection detection rate', 'Latency overhead', 'Explainable blocking']
      },

      // DOMAIN 5: SUSTAINABILITY & SMART INFRASTRUCTURE
      {
        id: 'KH27-SUS-01',
        themeId: 'sustainability',
        themeName: 'Sustainability & Smart Infrastructure',
        title: 'Zero-Waste Canteen Perishable Forecaster',
        difficulty: 'Medium',
        desc: 'Build a zero-waste canteen & grocery dashboard that forecasts short-term perishable demand and flags spoilage risk before expiry.',
        criteria: ['Forecast accuracy', 'Spoilage alert clarity', 'Waste reduction impact']
      },
      {
        id: 'KH27-SUS-02',
        themeId: 'sustainability',
        themeName: 'Sustainability & Smart Infrastructure',
        title: 'Overnight Water-Leak & Flow-Spike Monitor',
        difficulty: 'Medium',
        desc: 'Design a campus water-conservation monitor that detects abnormal overnight flow spikes and maps leak zones across blocks.',
        criteria: ['Anomaly detection accuracy', 'Block-level mapping', 'Actionable alerts']
      },
      {
        id: 'KH27-SUS-03',
        themeId: 'sustainability',
        themeName: 'Sustainability & Smart Infrastructure',
        title: 'Offline Smartphone Waste-Segregation Classifier',
        difficulty: 'Medium',
        desc: 'Create a smart waste-segregation classifier (recyclable vs. organic vs. e-waste) running offline on a smartphone camera.',
        criteria: ['Offline inference speed', 'Classification accuracy', 'Simple mobile UI']
      },
      {
        id: 'KH27-SUS-04',
        themeId: 'sustainability',
        themeName: 'Sustainability & Smart Infrastructure',
        title: 'Hyderabad Zone Student Commute Optimizer',
        difficulty: 'Hard',
        desc: 'Build a smart transport optimizer that pools student commutes across Hyderabad zones to cut empty bus runs and fuel costs.',
        criteria: ['Pooling efficiency', 'Route feasibility', 'Cost & CO2 savings']
      },
      {
        id: 'KH27-SUS-10',
        themeId: 'sustainability',
        themeName: 'Sustainability & Smart Infrastructure',
        title: 'Real-Time Surplus-Food NGO Redistribution Hub',
        difficulty: 'Easy',
        desc: 'Build a surplus-food redistribution platform matching college hostels/canteens with nearby NGOs in real time with freshness logs.',
        criteria: ['Real-time matching', 'Freshness logging', 'Donor/NGO UX']
      },
      {
        id: 'KH27-SUS-26',
        themeId: 'sustainability',
        themeName: 'Sustainability & Smart Infrastructure',
        title: 'Offline-Capable Flash-Flood Early-Warning Dashboard',
        difficulty: 'Hard',
        desc: 'Design a flash-flood early-warning dashboard fusing rainfall forecasts with local drainage topology for offline-capable alerts.',
        criteria: ['Offline alert delivery', 'Drainage risk mapping', 'Clarity under urgency']
      },

      // DOMAIN 6: OPEN INNOVATION
      {
        id: 'KH27-OPEN-01',
        themeId: 'open-innovation',
        themeName: 'Open Innovation',
        title: 'Multi-Agent Resilient Supply-Chain POC',
        difficulty: 'Hard',
        desc: 'Build a multi-agent resilient supply-chain POC reconciling demand, inventory, and logistics agents during a 7-day supplier shutdown.',
        criteria: ['Agent negotiation logic', 'Shutdown simulation clarity', 'Recovery metrics']
      },
      {
        id: 'KH27-OPEN-02',
        themeId: 'open-innovation',
        themeName: 'Open Innovation',
        title: 'Offline Crop-Disease Detector (Telugu/Hindi Voice)',
        difficulty: 'Hard',
        desc: 'Design an offline-first crop-disease detector scanning leaf photos on a budget smartphone with Telugu/Hindi voice remedies.',
        criteria: ['Offline mobile speed', 'Regional voice clarity', 'Disease accuracy']
      },
      {
        id: 'KH27-OPEN-03',
        themeId: 'open-innovation',
        themeName: 'Open Innovation',
        title: 'Low-Bandwidth Rural Telemedicine Triage Assistant',
        difficulty: 'Medium',
        desc: 'Create a rural telemedicine triage assistant that works over SMS/low-bandwidth networks to prioritize urgent clinic visits.',
        criteria: ['SMS/low-bandwidth resilience', 'Triage safety', 'Simplicity']
      },
      {
        id: 'KH27-OPEN-06',
        themeId: 'open-innovation',
        themeName: 'Open Innovation',
        title: 'Plain-Language Legal & RTI-Drafting Assistant',
        difficulty: 'Medium',
        desc: 'Create a plain-language legal & RTI-drafting assistant translating government notices into simple regional languages.',
        criteria: ['Plain-language fidelity', 'Regional translation quality', 'Actionable RTI draft']
      },
      {
        id: 'KH27-OPEN-10',
        themeId: 'open-innovation',
        themeName: 'Open Innovation',
        title: 'Voice-Based Anti-UPI-Scam Banking Assistant',
        difficulty: 'Medium',
        desc: 'Build a voice-based banking assistant helping illiterate or elderly users avoid UPI scams and read payment alerts aloud.',
        criteria: ['Voice clarity & simplicity', 'Scam detection logic', 'Accessibility']
      },
      {
        id: 'KH27-OPEN-13',
        themeId: 'open-innovation',
        themeName: 'Open Innovation',
        title: 'Emergency Blood-Donor & Ambulance Matcher',
        difficulty: 'Medium',
        desc: 'Build an emergency blood-donor and ambulance-routing matcher optimizing hospital arrival times in peak traffic.',
        criteria: ['Matching speed', 'Peak-traffic routing', 'Reliability']
      }
    ];

    // ---------- DATA: 12-HOUR SPRINT SCHEDULE ----------
    const SCHEDULE = [
      { time: '08:30 AM – 09:00 AM', title: 'Check-In & Badge Distribution', desc: 'Team verification at Main Auditorium Lobby, Bril Campus, Wi-Fi onboarding & swag kits.', icon: 'fa-id-badge', color: 'bg-blue-600' },
      { time: '09:00 AM – 09:45 AM', title: 'Opening Ceremony & Keynote', desc: 'Welcome address by BGTI Leadership, rule briefing, and official problem statement kickoff.', icon: 'fa-microphone-lines', color: 'bg-red-600' },
      { time: '09:45 AM – 01:00 PM', title: 'Hacking Sprint — Session 1', desc: 'Architecture planning, UI wireframing, repo setup, and initial prototype development.', icon: 'fa-code', color: 'bg-blue-700' },
      { time: '11:30 AM – 12:30 PM', title: 'Mentoring Round 1', desc: 'Industry & faculty mentors review problem fit, technical feasibility, and scope.', icon: 'fa-chalkboard-user', color: 'bg-indigo-600' },
      { time: '01:00 PM – 01:45 PM', title: 'Networking Lunch Break', desc: 'Lunch and refreshments served for all registered teams and mentors.', icon: 'fa-utensils', color: 'bg-emerald-600' },
      { time: '01:45 PM – 05:30 PM', title: 'Hacking Sprint — Session 2', desc: 'Core feature integration, testing, deployment, and pitch deck preparation.', icon: 'fa-fire', color: 'bg-red-600' },
      { time: '05:30 PM – 07:30 PM', title: 'Final Evaluation & Live Demos', desc: 'Jury evaluation across innovation, execution, technical depth, and real-world impact.', icon: 'fa-trophy', color: 'bg-amber-500' },
      { time: '07:30 PM – 08:30 PM', title: 'Prize Distribution & Closing', desc: 'Winner announcements, trophies, certificates, and group photo at Main Auditorium.', icon: 'fa-award', color: 'bg-gradient-to-r from-blue-600 to-red-600' }
    ];

    const FAQS = [
      { q: 'What should our team bring to Bril Campus?', a: 'Bring your own laptops, chargers, extension boards, and valid college ID cards for every team member.' },
      { q: 'Is food and Wi-Fi provided during the 12-hour sprint?', a: 'Yes! Lunch, evening refreshments, and high-speed campus Wi-Fi are included in the ₹600/- per team registration fee.' },
      { q: 'Can we use pre-built projects or templates?', a: 'No. Standard open-source libraries and starter boilerplates are allowed, but all core features and commits must be built during the hackathon on GitHub.' },
      { q: 'What is the refund policy?', a: 'The ₹600/- registration fee is non-refundable once payment is verified, but team member substitutions are allowed before Jan 20, 2027 by contacting the coordinators.' },
      { q: 'Who can participate in BGTI KRONO HACK 2K27?', a: 'This is an internal college hackathon exclusively for undergraduate and postgraduate students of Brilliant Group of Technical Institutions (KNRR | BRIL | BRIG). All team members must be BGTI students; form a team of 2 to 4 members.' }
    ];


    // ---------- CONFIGURATION & APPLICATION STATE ----------
    const ORGANIZER_EMAIL = 'akarapuswapanth98@gmail.com';
    const UPI_ID = '8332091729@superyes';
    const PAYEE_NAME = 'AKARAPU SWAPANTH KUM';
    const FEE_AMOUNT = 600;
    const MAX_SCREENSHOT_MB = 3;
    const UPI_URI = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${FEE_AMOUNT}&cu=INR&tn=${encodeURIComponent('BGTI KRONO HACK 2K27')}`;
    const UTR_RE = /^[A-Z0-9]{12}$/;
    const PASS_RE = /^K27-[A-Z0-9]{4}$/;
    const TARGET_DATE = new Date('2027-01-23T09:00:00+05:30').getTime();

    const state = {
      registrations: [],
      adminRegistrations: [],
      announcements: [],
      tickets: [],
      leaderboard: [],
      currentUser: null,
      organizerViewEnabled: false,
      pendingDraft: null,
      myPassId: null,
      uploadedScreenshotFile: null,
      activeThemeFilter: 'all',
      currentModalProblem: null,
      currentScoreSubmissionId: null,
      pendingAuthAction: null,
      socket: null,
      socketConnected: false,
      utrCheckTimer: null,
      utrAvailable: null,
      qrScanner: null,
      scannerActive: false
    };

    // ---------- SHARED UTILITIES ----------
    function escapeHtml(value) {
      return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[ch]));
    }

    function normalizeUtr(value) {
      return String(value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    }

    function normalizePassId(value) {
      const match = /\bK27-[A-Z0-9]{4}\b/i.exec(String(value || ''));
      return match ? match[0].toUpperCase() : '';
    }

    function formatTimestamp(iso) {
      const date = new Date(iso);
      if (Number.isNaN(date.getTime())) return '—';
      try {
        return date.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true });
      } catch {
        return date.toISOString();
      }
    }

    function isAdmin() {
      return Boolean(state.currentUser && state.currentUser.role === 'admin');
    }

    function isJudge() {
      return Boolean(state.currentUser && (state.currentUser.role === 'admin' || state.currentUser.role === 'judge'));
    }

    async function apiFetch(url, options = {}) {
      const opts = { credentials: 'same-origin', ...options };
      if (opts.body && !(opts.body instanceof FormData) && typeof opts.body !== 'string') {
        opts.headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
        opts.body = JSON.stringify(opts.body);
      }
      const response = await fetch(url, opts);
      let data = null;
      try { data = await response.json(); } catch { data = null; }
      if (!response.ok) {
        const error = new Error((data && data.error) || `Request failed (${response.status}). Please try again.`);
        error.status = response.status;
        error.data = data;
        throw error;
      }
      return data;
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const colors = {
        success: 'bg-emerald-950/95 border-emerald-500/50 text-emerald-100',
        error: 'bg-red-950/95 border-red-500/50 text-red-100',
        info: 'bg-slate-900/95 border-blue-500/50 text-blue-100'
      };
      const icons = {
        success: 'fa-circle-check text-emerald-400',
        error: 'fa-circle-exclamation text-red-400',
        info: 'fa-circle-info text-blue-400'
      };
      const el = document.createElement('div');
      el.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border text-xs font-medium shadow-xl transition-all duration-300 ${colors[type]}`;
      el.innerHTML = `<i class="fa-solid ${icons[type]}"></i><span>${escapeHtml(message)}</span>`;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(8px)';
        setTimeout(() => el.remove(), 300);
      }, 3600);
    }

    function copyTextSafe(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(`Copied: ${text}`, 'success');
      } catch {
        showToast('Copy failed. Please copy manually.', 'error');
      }
      ta.remove();
    }

    function scrollToSection(id) {
      const el = document.getElementById(id);
      if (!el) return;
      if (typeof window.__k27ScrollTo === 'function') window.__k27ScrollTo(el);
      else el.scrollIntoView({ behavior: 'smooth' });
    }

    function setFieldError(inputEl, message) {
      const errEl = inputEl.parentElement.querySelector('.field-error');
      if (message) {
        inputEl.classList.add('border-red-500');
        if (errEl) { errEl.textContent = message; errEl.classList.remove('hidden'); }
      } else {
        inputEl.classList.remove('border-red-500');
        if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
      }
    }

    // ---------- 1. LIVE COUNTDOWN TIMER ----------
    function updateCountdown() {
      const diff = TARGET_DATE - Date.now();
      const dEl = document.getElementById('cd-days');
      const hEl = document.getElementById('cd-hours');
      const mEl = document.getElementById('cd-minutes');
      const sEl = document.getElementById('cd-seconds');
      const statusEl = document.getElementById('countdown-status');
      if (!dEl || !hEl || !mEl || !sEl || !statusEl) return;

      if (diff <= 0) {
        dEl.textContent = hEl.textContent = mEl.textContent = sEl.textContent = '00';
        statusEl.innerHTML = '<i class="fa-solid fa-rocket mr-1"></i> Hackathon is LIVE!';
        return;
      }
      dEl.textContent = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0');
      hEl.textContent = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0');
      mEl.textContent = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0');
      sEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
    }

    // ---------- 2. THEMES, FILTERS & PROBLEM STATEMENTS ----------
    function renderThemes() {
      const grid = document.getElementById('themes-grid');
      const select = document.getElementById('themeSelect');
      if (!grid || !select) return;

      grid.innerHTML = THEMES.map((theme) => `
        <button type="button" data-theme-jump="${theme.id}" class="text-left glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/40 group cursor-pointer">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${theme.accent} flex items-center justify-center text-white text-xl shadow-lg mb-4 group-hover:scale-105 transition-transform">
            <i class="fa-solid ${theme.icon}"></i>
          </div>
          <h3 class="font-display font-bold text-lg text-white mb-2 group-hover:text-blue-300 transition">${escapeHtml(theme.name)}</h3>
          <p class="text-xs text-slate-400 leading-relaxed mb-4">${escapeHtml(theme.summary)}</p>
          <div class="flex flex-wrap gap-1.5">
            ${theme.tags.map((tag) => `<span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-800/90 text-slate-300 border border-slate-700/60">${escapeHtml(tag)}</span>`).join('')}
          </div>
        </button>
      `).join('');

      select.innerHTML = '<option value="">-- Select a Theme --</option>' +
        THEMES.map((t) => `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)}</option>`).join('');

      grid.querySelectorAll('[data-theme-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.activeThemeFilter = btn.dataset.themeJump;
          renderFilterBar();
          renderProblems();
          scrollToSection('problems');
        });
      });
    }

    function renderFilterBar() {
      const bar = document.getElementById('theme-filter-bar');
      if (!bar) return;
      const pill = (filter, label) => `
        <button type="button" data-filter="${filter}" class="px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
          state.activeThemeFilter === filter
            ? 'bg-gradient-to-r from-[#0A2E73] to-[#1D4ED8] text-white shadow'
            : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-blue-500/40'
        }">${escapeHtml(label)}</button>
      `;
      bar.innerHTML = pill('all', 'All Domains') + THEMES.map((t) => pill(t.id, t.name)).join('');
      bar.querySelectorAll('[data-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.activeThemeFilter = btn.dataset.filter;
          renderFilterBar();
          renderProblems();
        });
      });
    }

    function difficultyBadgeClass(diff) {
      if (diff === 'Easy') return 'bg-emerald-950 text-emerald-300 border border-emerald-700/50';
      if (diff === 'Medium') return 'bg-amber-950 text-amber-300 border border-amber-700/50';
      return 'bg-red-950 text-red-300 border border-red-700/50';
    }

    function renderProblems() {
      const grid = document.getElementById('problems-grid');
      const emptyMsg = document.getElementById('no-problems-msg');
      if (!grid || !emptyMsg) return;
      const query = (document.getElementById('problem-search').value || '').trim().toLowerCase();
      const filtered = PROBLEMS.filter((p) => {
        const matchTheme = state.activeThemeFilter === 'all' || p.themeId === state.activeThemeFilter;
        const matchQuery = !query ||
          p.title.toLowerCase().includes(query) ||
          p.desc.toLowerCase().includes(query) ||
          p.themeName.toLowerCase().includes(query) ||
          p.id.toLowerCase().includes(query);
        return matchTheme && matchQuery;
      });

      if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyMsg.classList.remove('hidden');
        return;
      }
      emptyMsg.classList.add('hidden');
      grid.innerHTML = filtered.map((p) => `
        <article data-problem-id="${p.id}" class="glass-card rounded-2xl p-5 flex flex-col justify-between transition hover:-translate-y-0.5 hover:border-blue-500/50 cursor-pointer group">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-blue-950/90 text-blue-300 border border-blue-700/40">${escapeHtml(p.id)}</span>
              <span class="px-2 py-0.5 rounded text-[11px] font-semibold ${difficultyBadgeClass(p.difficulty)}">${escapeHtml(p.difficulty)}</span>
            </div>
            <h3 class="font-display font-bold text-base text-white mb-2 group-hover:text-blue-300 transition">${escapeHtml(p.title)}</h3>
            <p class="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-3">${escapeHtml(p.desc)}</p>
          </div>
          <div class="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs">
            <span class="text-slate-400 truncate max-w-[65%]">${escapeHtml(p.themeName)}</span>
            <span class="text-blue-400 font-semibold group-hover:translate-x-0.5 transition">View Details &rarr;</span>
          </div>
        </article>
      `).join('');
      grid.querySelectorAll('[data-problem-id]').forEach((card) => {
        card.addEventListener('click', () => openProblemModal(card.dataset.problemId));
      });
    }

    function openProblemModal(id) {
      const p = PROBLEMS.find((item) => item.id === id);
      if (!p) return;
      state.currentModalProblem = p;
      document.getElementById('modal-problem-id').textContent = p.id;
      document.getElementById('modal-problem-theme').textContent = p.themeName;
      const diffEl = document.getElementById('modal-problem-difficulty');
      diffEl.textContent = p.difficulty;
      diffEl.className = `px-2.5 py-0.5 rounded-md text-xs font-semibold ${difficultyBadgeClass(p.difficulty)}`;
      document.getElementById('modal-problem-title').textContent = p.title;
      document.getElementById('modal-problem-desc').textContent = p.desc;
      document.getElementById('modal-problem-criteria').innerHTML = p.criteria.map((c) => `<li>${escapeHtml(c)}</li>`).join('');
      document.getElementById('problem-modal').classList.remove('hidden');
    }

    // ---------- 3. SCHEDULE & FAQ ----------
    function renderSchedule() {
      const container = document.getElementById('schedule-timeline');
      if (!container) return;
      container.innerHTML = SCHEDULE.map((item) => `
        <div class="relative pl-7 sm:pl-10">
          <span class="absolute -left-[13px] top-1.5 w-6 h-6 rounded-full ${item.color} ring-4 ring-slate-950 flex items-center justify-center text-[10px] text-white shadow">
            <i class="fa-solid ${item.icon}"></i>
          </span>
          <div class="glass-card rounded-2xl p-4 sm:p-5">
            <div class="text-xs font-mono font-bold text-blue-400 mb-1">${escapeHtml(item.time)}</div>
            <h4 class="font-display font-bold text-base sm:text-lg text-white">${escapeHtml(item.title)}</h4>
            <p class="text-xs sm:text-sm text-slate-400 mt-1">${escapeHtml(item.desc)}</p>
          </div>
        </div>
      `).join('');
    }

    function renderFaqs() {
      const container = document.getElementById('faq-accordion');
      if (!container) return;
      container.innerHTML = FAQS.map((item, idx) => `
        <div class="glass-card rounded-2xl border border-slate-800 overflow-hidden">
          <button type="button" data-faq-toggle="${idx}" class="w-full px-5 py-4 flex items-center justify-between gap-3 text-left font-display font-bold text-sm sm:text-base text-white hover:bg-slate-800/40 transition cursor-pointer">
            <span>${escapeHtml(item.q)}</span>
            <i class="fa-solid fa-chevron-down text-xs text-blue-400 transition-transform"></i>
          </button>
          <div class="faq-answer hidden px-5 pb-4 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3">${escapeHtml(item.a)}</div>
        </div>
      `).join('');
      container.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          btn.nextElementSibling.classList.toggle('hidden');
          btn.querySelector('i').classList.toggle('rotate-180');
        });
      });
    }

    // ---------- 4. REGISTRATION FORM & 3-STEP PAYMENT FLOW ----------
    function updateMemberFields() {
      const size = Number(document.getElementById('teamSize').value);
      const m3Wrap = document.getElementById('member3-wrapper');
      const m4Wrap = document.getElementById('member4-wrapper');
      const m3Input = document.getElementById('member3');
      const m4Input = document.getElementById('member4');
      document.getElementById('fee-team-size').textContent = String(size);

      if (size >= 3) {
        m3Wrap.classList.remove('hidden');
        m3Input.required = true;
      } else {
        m3Wrap.classList.add('hidden');
        m3Input.required = false;
        m3Input.value = '';
      }
      if (size >= 4) {
        m4Wrap.classList.remove('hidden');
        m4Input.required = true;
      } else {
        m4Wrap.classList.add('hidden');
        m4Input.required = false;
        m4Input.value = '';
      }
    }

    function validateForm() {
      let valid = true;
      const teamName = document.getElementById('teamName');
      const collegeName = document.getElementById('collegeName');
      const themeSelect = document.getElementById('themeSelect');
      const problemSelect = document.getElementById('problemSelect');
      const leaderName = document.getElementById('leaderName');
      const leaderEmail = document.getElementById('leaderEmail');
      const leaderPhone = document.getElementById('leaderPhone');
      const member2 = document.getElementById('member2');
      const member3 = document.getElementById('member3');
      const member4 = document.getElementById('member4');
      const size = Number(document.getElementById('teamSize').value);

      const checks = [
        [teamName, teamName.value.trim().length >= 2, 'Please enter a valid team name.'],
        [collegeName, collegeName.value.trim().length >= 2, 'Please enter your college name.'],
        [themeSelect, THEMES.some((t) => t.name === themeSelect.value), 'Please choose an official hackathon theme.'],
        [problemSelect, problemSelect.value.trim().length >= 3, 'Please enter or select a problem statement.'],
        [leaderName, leaderName.value.trim().length >= 2, 'Please enter the team leader name.'],
        [leaderEmail, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leaderEmail.value.trim()), 'Please enter a valid email address.'],
        [leaderPhone, /^\d{10}$/.test(leaderPhone.value.replace(/\D/g, '')), 'Enter a valid 10-digit phone number.'],
        [member2, member2.value.trim().length >= 2, 'Member 2 name is required.']
      ];
      if (size >= 3) checks.push([member3, member3.value.trim().length >= 2, 'Member 3 name is required.']);
      if (size >= 4) checks.push([member4, member4.value.trim().length >= 2, 'Member 4 name is required.']);

      checks.forEach(([el, ok, msg]) => {
        setFieldError(el, ok ? '' : msg);
        if (!ok) valid = false;
      });
      return valid;
    }

    function renderUpiQrCode() {
      const canvas = document.getElementById('upi-qr-canvas');
      if (!canvas || typeof QRious !== 'function') return;
      new QRious({
        element: canvas,
        value: UPI_URI,
        size: 210,
        level: 'M',
        foreground: '#0A2E73',
        background: '#FFFFFF'
      });
    }

    function setRegistrationStep(step) {
      const step1 = document.getElementById('registration-form');
      const step2 = document.getElementById('payment-step');
      const step3 = document.getElementById('verify-form');
      const inds = [
        document.getElementById('step-indicator-1'),
        document.getElementById('step-indicator-2'),
        document.getElementById('step-indicator-3')
      ];
      step1.classList.toggle('hidden', step !== 1);
      step2.classList.toggle('hidden', step !== 2);
      step3.classList.toggle('hidden', step !== 3);

      const updateInd = (el, num, status) => {
        const badge = el.querySelector('span');
        const label = el.querySelector('div > div');
        if (status === 'active') {
          el.className = 'flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-2xl bg-blue-950/80 border border-blue-500/60 transition';
          badge.className = 'w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#1D4ED8] to-[#0A2E73] text-white text-xs sm:text-sm font-bold flex items-center justify-center shrink-0';
          badge.textContent = String(num);
          label.className = 'text-[11px] sm:text-xs font-bold text-white truncate';
        } else if (status === 'done') {
          el.className = 'flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-2xl bg-emerald-950/50 border border-emerald-600/50 transition';
          badge.className = 'w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center shrink-0';
          badge.innerHTML = '<i class="fa-solid fa-check"></i>';
          label.className = 'text-[11px] sm:text-xs font-bold text-emerald-300 truncate';
        } else {
          el.className = 'flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-2xl bg-slate-900/60 border border-slate-800 transition';
          badge.className = 'w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-800 text-slate-400 text-xs sm:text-sm font-bold flex items-center justify-center shrink-0';
          badge.textContent = String(num);
          label.className = 'text-[11px] sm:text-xs font-bold text-slate-400 truncate';
        }
      };
      updateInd(inds[0], 1, step === 1 ? 'active' : 'done');
      updateInd(inds[1], 2, step === 2 ? 'active' : step > 2 ? 'done' : 'idle');
      updateInd(inds[2], 3, step === 3 ? 'active' : 'idle');

      if (step === 2) {
        const note = state.pendingDraft ? `BGTI KRONO HACK 2K27 - ${state.pendingDraft.team_name}` : 'BGTI KRONO HACK 2K27';
        const params = `pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${FEE_AMOUNT}&cu=INR&tn=${encodeURIComponent(note)}`;
        renderUpiQrCode();
        document.getElementById('open-upi-app-link').setAttribute('href', `upi://pay?${params}`);
        document.getElementById('upi-gpay-link').setAttribute('href', `tez://upi/pay?${params}`);
        document.getElementById('upi-phonepe-link').setAttribute('href', `phonepe://pay?${params}`);
        document.getElementById('upi-paytm-link').setAttribute('href', `paytmmp://pay?${params}`);
        if (state.pendingDraft) {
          document.getElementById('pay-draft-team').textContent = `${state.pendingDraft.team_name} (${state.pendingDraft.team_size} members)`;
        }
      }
      if (step === 3 && state.pendingDraft) {
        document.getElementById('verify-draft-team').textContent = state.pendingDraft.team_name;
      }
    }

    function resetScreenshotSelection() {
      state.uploadedScreenshotFile = null;
      const input = document.getElementById('screenshotInput');
      if (input) input.value = '';
      document.getElementById('screenshot-preview-wrap').classList.add('hidden');
      document.getElementById('dropzone-placeholder').classList.remove('hidden');
      document.getElementById('screenshot-error').classList.add('hidden');
    }

    function handleScreenshotFile(file) {
      return new Promise((resolve) => {
        const errEl = document.getElementById('screenshot-error');
        const showErr = (msg) => {
          errEl.textContent = msg;
          errEl.classList.remove('hidden');
          resetScreenshotSelection();
          resolve(false);
        };
        if (!file || !file.type.startsWith('image/')) {
          return showErr('Please upload a valid image file (PNG, JPG, WebP or GIF).');
        }
        if (file.size > MAX_SCREENSHOT_MB * 1024 * 1024) {
          return showErr(`Payment screenshot exceeds the ${MAX_SCREENSHOT_MB} MB max limit. Please upload a smaller image.`);
        }
        const reader = new FileReader();
        reader.onload = () => {
          state.uploadedScreenshotFile = file;
          document.getElementById('screenshot-preview-img').src = String(reader.result);
          document.getElementById('screenshot-file-name').textContent = file.name;
          document.getElementById('screenshot-file-size').textContent = `${(file.size / 1024).toFixed(1)} KB • Ready`;
          document.getElementById('dropzone-placeholder').classList.add('hidden');
          document.getElementById('screenshot-preview-wrap').classList.remove('hidden');
          errEl.classList.add('hidden');
          resolve(true);
        };
        reader.onerror = () => showErr('Could not read the image file. Please try another screenshot.');
        reader.readAsDataURL(file);
      });
    }

    function setUtrError(message) {
      const err = document.getElementById('utr-error');
      const status = document.getElementById('utr-status');
      if (message) {
        err.textContent = message;
        err.classList.remove('hidden');
        status.classList.add('hidden');
      } else {
        err.textContent = '';
        err.classList.add('hidden');
      }
    }

    function scheduleUtrAvailabilityCheck() {
      const input = document.getElementById('utrInput');
      const status = document.getElementById('utr-status');
      clearTimeout(state.utrCheckTimer);
      state.utrAvailable = null;
      setUtrError('');
      status.classList.add('hidden');
      const utr = normalizeUtr(input.value);
      if (!UTR_RE.test(utr)) return;
      state.utrCheckTimer = setTimeout(async () => {
        status.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1"></i> Checking UTR availability…';
        status.className = 'text-xs text-blue-300 mt-1';
        status.classList.remove('hidden');
        try {
          const data = await apiFetch(`/api/utr/${encodeURIComponent(utr)}/check`);
          if (normalizeUtr(input.value) !== utr) return;
          state.utrAvailable = Boolean(data.available);
          if (data.available) {
            status.innerHTML = '<i class="fa-solid fa-circle-check mr-1"></i> UTR available for submission.';
            status.className = 'text-xs text-emerald-400 mt-1';
            status.classList.remove('hidden');
          } else {
            setUtrError('This UTR ID has already been submitted. Each UPI transaction can only be used once.');
          }
        } catch {
          status.classList.add('hidden');
        }
      }, 450);
    }

    // ---------- 5. DIRECTORY & LIVE ANNOUNCEMENTS / MENTOR QUEUE ----------
    function switchTab(tab) {
      const isReg = tab === 'register';
      document.getElementById('tab-register-panel').classList.toggle('hidden', !isReg);
      document.getElementById('tab-directory-panel').classList.toggle('hidden', isReg);
      document.getElementById('tab-register-btn').className = isReg
        ? 'px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#0A2E73] to-[#1D4ED8] text-white shadow transition'
        : 'px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white transition';
      document.getElementById('tab-directory-btn').className = !isReg
        ? 'px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#0A2E73] to-[#1D4ED8] text-white shadow transition'
        : 'px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white transition';
      if (!isReg) renderDirectory();
    }

    function statusBadgeClass(status) {
      if (status === 'Verified') return 'bg-emerald-950 text-emerald-300 border-emerald-700/50';
      if (status === 'Rejected') return 'bg-red-950 text-red-300 border-red-700/50';
      return 'bg-amber-950 text-amber-300 border-amber-700/50';
    }

    function findRegistrationById(id) {
      // In organizer view prefer the full admin record (includes UTR + screenshotUrl),
      // otherwise the public record may shadow it and hide payment proof.
      if (state.organizerViewEnabled && isAdmin()) {
        const adminReg = state.adminRegistrations.find((r) => r.id === id);
        if (adminReg) return adminReg;
      }
      return state.registrations.find((r) => r.id === id) ||
        state.adminRegistrations.find((r) => r.id === id) || null;
    }

    function renderDirectory() {
      const adminMode = state.organizerViewEnabled && isAdmin();
      const list = adminMode ? state.adminRegistrations : state.registrations;
      const tbody = document.getElementById('directory-tbody');
      const emptyEl = document.getElementById('directory-empty');
      const tableWrap = document.getElementById('directory-table-wrapper');
      if (!tbody) return;

      document.getElementById('directory-count').textContent = String(list.length);
      document.querySelectorAll('.organizer-col').forEach((el) => el.classList.toggle('hidden', !adminMode));
      document.getElementById('export-csv-btn').classList.toggle('hidden', !adminMode);
      document.getElementById('open-checkin-btn').classList.toggle('hidden', !adminMode);
      document.getElementById('open-test-records-btn').classList.toggle('hidden', !adminMode);
      document.getElementById('organizer-stats-bar').classList.toggle('hidden', !adminMode);
      document.getElementById('organizer-view-state').textContent = adminMode ? 'ON' : 'OFF';

      if (adminMode) {
        const headcount = list.reduce((sum, r) => sum + Number(r.teamSize || 0), 0);
        const verified = list.filter((r) => r.paymentStatus === 'Verified').length;
        document.getElementById('stat-total-teams').textContent = String(list.length);
        document.getElementById('stat-headcount').textContent = `${headcount} ppl`;
        document.getElementById('stat-verified-rev').textContent = `₹${(verified * FEE_AMOUNT).toLocaleString('en-IN')}`;
        document.getElementById('stat-pending-rev').textContent = `₹${((list.length - verified) * FEE_AMOUNT).toLocaleString('en-IN')}`;
      }

      if (list.length === 0) {
        tableWrap.classList.add('hidden');
        emptyEl.classList.remove('hidden');
        return;
      }
      tableWrap.classList.remove('hidden');
      emptyEl.classList.add('hidden');

      tbody.innerHTML = list.map((reg) => {
        const status = reg.paymentStatus || 'Pending Verification';
        const statusCell = adminMode
          ? `<div class="space-y-1.5 min-w-[130px]">
               <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border ${statusBadgeClass(status)}">${escapeHtml(status)}</span>
               <div class="flex flex-wrap gap-1">
                 <button type="button" data-payment-status="${escapeHtml(reg.id)}" data-status="Verified" title="Mark payment Verified" class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-700 hover:bg-emerald-600 text-white cursor-pointer ${status === 'Verified' ? 'opacity-50' : ''}">Verify</button>
                 <button type="button" data-payment-status="${escapeHtml(reg.id)}" data-status="Rejected" title="Mark payment Rejected" class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-red-700 hover:bg-red-600 text-white cursor-pointer ${status === 'Rejected' ? 'opacity-50' : ''}">Reject</button>
                 <button type="button" data-payment-status="${escapeHtml(reg.id)}" data-status="Pending Verification" title="Reset to Pending Verification" class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-700 hover:bg-slate-600 text-white cursor-pointer ${status === 'Pending Verification' ? 'opacity-50' : ''}">Pending</button>
               </div>
             </div>`
          : `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${statusBadgeClass(status)}">${escapeHtml(status)}</span>`;
        const checkInCell = reg.checkedIn
          ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-700/50"><i class="fa-solid fa-check"></i> Checked In</span>`
          : adminMode
            ? `<button type="button" data-checkin-row="${escapeHtml(reg.id)}" class="px-2 py-0.5 rounded-lg text-[10px] font-semibold bg-blue-950 hover:bg-blue-900 text-blue-300 border border-blue-700/50 cursor-pointer">Check In</button>`
            : `<span class="text-xs text-slate-500">&mdash;</span>`;
        return `
          <tr class="hover:bg-slate-800/40 transition">
            <td class="py-3 px-3 font-mono text-xs font-bold text-blue-400">${escapeHtml(reg.id)}</td>
            <td class="py-3 px-3 font-semibold text-white">${escapeHtml(reg.teamName)}</td>
            <td class="py-3 px-3 text-slate-300 text-xs">${escapeHtml(reg.collegeName)}</td>
            <td class="py-3 px-3 text-slate-300 text-xs">${escapeHtml(reg.theme)}</td>
            <td class="py-3 px-3 text-slate-300 text-xs">${escapeHtml(reg.teamSize)}</td>
            <td class="py-3 px-3">${statusCell}</td>
            <td class="py-3 px-3">${checkInCell}</td>
            <td class="py-3 px-3 font-mono text-xs text-slate-300 ${adminMode ? '' : 'hidden'}">${adminMode ? escapeHtml(reg.utrId || '—') : ''}</td>
            <td class="py-3 px-3 ${adminMode ? '' : 'hidden'}">
              ${adminMode && reg.screenshotUrl
                ? `<button type="button" data-view-proof="${escapeHtml(reg.id)}" class="px-2 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 cursor-pointer">Screenshot</button>`
                : `<span class="text-xs text-slate-500">None</span>`}
            </td>
            <td class="py-3 px-3 text-right">
              ${reg.paymentStatus === 'Verified'
                ? `<button type="button" data-view-pass="${escapeHtml(reg.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-950 text-blue-300 border border-blue-700/50 hover:bg-blue-900 transition cursor-pointer">View Pass</button>`
                : `<span class="inline-block px-2 py-1 rounded-lg text-[10px] font-semibold bg-amber-950/60 text-amber-300 border border-amber-800/50" title="Digital Entry Pass unlocks after payment verification"><i class="fa-solid fa-lock mr-1"></i>${reg.paymentStatus === 'Rejected' ? 'Payment Rejected' : 'Awaiting Verification'}</span>`}
            </td>
          </tr>
        `;
      }).join('');

      tbody.querySelectorAll('[data-view-pass]').forEach((btn) => {
        btn.addEventListener('click', () => openVerifiedPass(btn.dataset.viewPass));
      });
      tbody.querySelectorAll('[data-payment-status]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const passId = btn.dataset.paymentStatus;
          const nextStatus = btn.dataset.status;
          const teamRow = list.find((r) => r.id === passId);
          if (nextStatus === 'Rejected') {
            const ok = window.confirm(
              `Reject payment for ${teamRow ? teamRow.teamName : passId} (${passId})?\n\n` +
              'This permanently deletes the team registration, payment screenshot, UTR, ' +
              'project submission and judge scores.'
            );
            if (!ok) return;
          }
          btn.disabled = true;
          try {
            const data = await apiFetch(`/api/admin/registrations/${encodeURIComponent(passId)}/status`, {
              method: 'PATCH',
              body: { payment_status: nextStatus }
            });
            if (data.deleted) {
              state.adminRegistrations = state.adminRegistrations.filter((r) => r.id !== passId);
              state.registrations = state.registrations.filter((r) => r.id !== passId);
              state.leaderboard = state.leaderboard.filter((s) => s.passId !== passId);
              if (state.myPassId === passId) state.myPassId = null;
              document.getElementById('ticket-modal').classList.add('hidden');
              document.getElementById('proof-modal').classList.add('hidden');
              renderDirectory();
              renderLeaderboard();
              renderJudgePanel();
              showToast(`Rejected ${data.teamName} (${passId}) — all team data deleted.`, 'info');
              return;
            }
            const idx = state.adminRegistrations.findIndex((r) => r.id === passId);
            if (idx >= 0) state.adminRegistrations[idx] = data.registration;
            const pubIdx = state.registrations.findIndex((r) => r.id === passId);
            if (pubIdx >= 0) state.registrations[pubIdx].paymentStatus = data.registration.paymentStatus;
            renderDirectory();
            showToast(`Marked ${data.registration.teamName} as ${data.registration.paymentStatus}`, 'success');
          } catch (err) {
            showToast(err.message, 'error');
            btn.disabled = false;
            renderDirectory();
          }
        });
      });
      tbody.querySelectorAll('[data-checkin-row]').forEach((btn) => {
        btn.addEventListener('click', () => checkInPassId(btn.dataset.checkinRow));
      });
      tbody.querySelectorAll('[data-view-proof]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = findRegistrationById(btn.dataset.viewProof);
          if (!item || !item.screenshotUrl) return;
          document.getElementById('proof-modal-title').textContent = `${item.id} • ${item.teamName} — UTR: ${item.utrId || 'N/A'}`;
          const img = document.getElementById('proof-modal-img');
          img.alt = `Payment screenshot for ${item.teamName} (${item.id})`;
          img.onerror = () => {
            img.removeAttribute('src');
            document.getElementById('proof-modal').classList.add('hidden');
            showToast('Could not load the payment screenshot. Please sign in as organizer again.', 'error');
          };
          img.src = item.screenshotUrl;
          document.getElementById('proof-modal').classList.remove('hidden');
        });
      });
    }

    function renderAnnouncements() {
      const list = state.announcements;
      const banner = document.getElementById('announcement-banner');
      const badge = document.getElementById('announcement-count-badge');
      const container = document.getElementById('announcements-list');
      if (!banner || !badge || !container) return;

      badge.textContent = `${list.length} Update${list.length === 1 ? '' : 's'}`;
      if (list.length > 0) {
        banner.classList.remove('hidden');
        document.getElementById('announcement-banner-text').textContent = list[0].message;
        document.getElementById('announcement-banner-time').textContent = `• ${formatTimestamp(list[0].createdAt)}`;
      } else {
        banner.classList.add('hidden');
      }

      if (list.length === 0) {
        container.innerHTML = '<div class="text-center py-8 text-xs text-slate-500">No announcements posted yet. Live organizer updates will appear here.</div>';
        return;
      }
      container.innerHTML = list.map((item) => `
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start justify-between gap-3">
          <div class="min-w-0">
            <p class="text-xs sm:text-sm text-white font-medium">${escapeHtml(item.message)}</p>
            <span class="text-[11px] text-slate-400">${escapeHtml(item.postedBy || 'Organizer')} &bull; ${escapeHtml(formatTimestamp(item.createdAt))}</span>
          </div>
          ${isAdmin() ? `<button type="button" data-del-ann="${item.id}" class="text-slate-500 hover:text-red-400 text-xs shrink-0 p-1" title="Delete"><i class="fa-solid fa-xmark"></i></button>` : ''}
        </div>
      `).join('');
      container.querySelectorAll('[data-del-ann]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try {
            await apiFetch(`/api/announcements/${encodeURIComponent(btn.dataset.delAnn)}`, { method: 'DELETE' });
            showToast('Announcement deleted.', 'info');
          } catch (err) {
            showToast(err.message, 'error');
          }
        });
      });
    }

    function renderMentorQueue() {
      const list = state.tickets;
      const openCount = list.filter((t) => t.status !== 'Resolved').length;
      document.getElementById('mentor-open-badge').textContent = `${openCount} Open`;
      const container = document.getElementById('mentor-queue-list');
      if (!container) return;

      if (list.length === 0) {
        container.innerHTML = '<div class="text-center py-8 text-xs text-slate-500">No mentor tickets yet. Raise a request above if your team needs help!</div>';
        return;
      }
      const statusStyles = {
        Open: 'bg-amber-950 text-amber-300 border-amber-700/50',
        Claimed: 'bg-blue-950 text-blue-300 border-blue-700/50',
        Resolved: 'bg-emerald-950 text-emerald-300 border-emerald-700/50'
      };
      container.innerHTML = list.map((t) => `
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-semibold text-xs sm:text-sm text-white">${escapeHtml(t.teamName)}</span>
                <span class="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-blue-300">${escapeHtml(t.tableNumber)}</span>
                <span class="px-1.5 py-0.5 rounded bg-indigo-950 text-[10px] font-semibold text-indigo-300">${escapeHtml(t.category)}</span>
              </div>
              <p class="text-xs text-slate-400 mt-1">${escapeHtml(t.issue)}</p>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold border shrink-0 ${statusStyles[t.status] || statusStyles.Open}">${escapeHtml(t.status)}</span>
          </div>
          <div class="flex items-center justify-between pt-1.5 border-t border-slate-800/80 text-[11px]">
            <span class="text-slate-500">${escapeHtml(formatTimestamp(t.createdAt))}${t.claimedBy ? ` &bull; Claimed by ${escapeHtml(t.claimedBy)}` : ''}</span>
            ${isAdmin() ? `<div class="flex items-center gap-1.5">
              ${t.status === 'Open' ? `<button type="button" data-claim-ticket="${t.id}" class="px-2 py-0.5 rounded bg-blue-700 hover:bg-blue-600 text-white font-semibold cursor-pointer">Claim</button>` : ''}
              ${t.status !== 'Resolved' ? `<button type="button" data-resolve-ticket="${t.id}" class="px-2 py-0.5 rounded bg-emerald-700 hover:bg-emerald-600 text-white font-semibold cursor-pointer">Resolve</button>` : ''}
            </div>` : ''}
          </div>
        </div>
      `).join('');

      container.querySelectorAll('[data-claim-ticket]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try {
            await apiFetch(`/api/mentor-tickets/${encodeURIComponent(btn.dataset.claimTicket)}`, {
              method: 'PATCH', body: { action: 'claim' }
            });
            showToast('Mentor ticket claimed!', 'info');
          } catch (err) { showToast(err.message, 'error'); }
        });
      });
      container.querySelectorAll('[data-resolve-ticket]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          try {
            await apiFetch(`/api/mentor-tickets/${encodeURIComponent(btn.dataset.resolveTicket)}`, {
              method: 'PATCH', body: { action: 'resolve' }
            });
            showToast('Ticket marked as Resolved!', 'success');
          } catch (err) { showToast(err.message, 'error'); }
        });
      });
    }

    // ---------- 6. DIGITAL ENTRY PASS & MAILTO BACKUP ----------
    function buildMailtoHref(reg) {
      const subject = `BGTI KRONO HACK 2K27 Registration: ${reg.teamName} (${reg.id})`;
      const body = [
        'New Hackathon Registration — BGTI KRONO HACK 2K27',
        '---------------------------------------------',
        `Pass ID: ${reg.id}`,
        `Team Name: ${reg.teamName}`,
        `College: ${reg.collegeName}`,
        `Theme: ${reg.theme}`,
        `Problem: ${reg.problemTitle || ''}`,
        `Team Size: ${reg.teamSize} members`,
        `Leader: ${reg.leaderName || '—'} | ${reg.leaderPhone || '—'} | ${reg.leaderEmail || '—'}`,
        `Amount: ₹${FEE_AMOUNT}/-`,
        `UTR / Transaction ID: ${reg.utrId || '—'}`,
        `Status: ${reg.paymentStatus || 'Pending Verification'}`,
        `Timestamp: ${reg.createdAt || ''}`
      ].join('\n');
      return `mailto:${encodeURIComponent(ORGANIZER_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    async function openVerifiedPass(passId) {
      try {
        const data = await apiFetch(`/api/passes/${encodeURIComponent(passId)}`);
        showTicketModal(data.pass);
      } catch (err) {
        if (err.data && err.data.code === 'PAYMENT_NOT_VERIFIED') {
          showToast('Payment is not verified yet. Your Digital Entry Pass will unlock after verification.', 'error');
        } else {
          showToast(err.message, 'error');
        }
      }
    }

    function showTicketModal(reg) {
      if (reg.paymentStatus && reg.paymentStatus !== 'Verified') {
        showToast('Digital Entry Pass unlocks only after payment verification.', 'error');
        return;
      }
      document.getElementById('ticket-team-id').textContent = reg.id;
      document.getElementById('ticket-team-name').textContent = reg.teamName || '';
      document.getElementById('ticket-leader-name').textContent = reg.leaderName || '—';
      document.getElementById('ticket-theme').textContent = reg.theme || '';
      document.getElementById('ticket-problem').textContent = reg.problemTitle || '';
      document.getElementById('ticket-size').textContent = `${reg.teamSize || '—'} Members`;
      document.getElementById('ticket-utr-id').textContent = reg.utrId
        ? `UTR: ${reg.utrId}`
        : 'UTR ID is visible to organizers only';

      const statusBadge = document.getElementById('ticket-status-badge');
      let html = '';
      let cls = 'text-amber-300 font-semibold';
      if (reg.paymentStatus === 'Verified') {
        html = '<i class="fa-solid fa-circle-check mr-1 text-emerald-400"></i> Payment Verified';
        cls = 'text-emerald-300 font-semibold';
      } else if (reg.paymentStatus === 'Rejected') {
        html = '<i class="fa-solid fa-circle-xmark mr-1 text-red-400"></i> Payment Rejected — Contact Organizers';
        cls = 'text-red-300 font-semibold';
      } else {
        html = '<i class="fa-solid fa-clock mr-1"></i> Payment Verification Pending';
      }
      if (reg.checkedIn) {
        html += ' &bull; <i class="fa-solid fa-check-double mr-1 text-emerald-400"></i> Checked In';
      }
      statusBadge.innerHTML = html;
      statusBadge.className = cls;

      document.getElementById('ticket-mailto-btn').setAttribute('href', buildMailtoHref(reg));
      const qrCanvas = document.getElementById('ticket-qr-canvas');
      if (qrCanvas && typeof QRious === 'function') {
        new QRious({
          element: qrCanvas,
          value: reg.id, // Encodes the K27-XXXX ID for instant venue check-in
          size: 96,
          level: 'M',
          foreground: '#0A2E73',
          background: '#FFFFFF'
        });
      }
      document.getElementById('ticket-modal').classList.remove('hidden');
    }

    // ---------- 7. PROJECT SUBMISSION & LIVE LEADERBOARD ----------
    function renderLeaderboard() {
      const list = state.leaderboard || [];
      const badge = document.getElementById('leaderboard-count-badge');
      const empty = document.getElementById('leaderboard-empty');
      const container = document.getElementById('leaderboard-list');
      if (!badge || !empty || !container) return;

      badge.textContent = `${list.length} Project${list.length === 1 ? '' : 's'}`;
      if (list.length === 0) {
        empty.classList.remove('hidden');
        container.classList.add('hidden');
        return;
      }
      empty.classList.add('hidden');
      container.classList.remove('hidden');

      const rankColors = [
        'bg-amber-400 text-slate-950 shadow-amber-500/40',
        'bg-slate-300 text-slate-950 shadow-slate-400/30',
        'bg-orange-500 text-white shadow-orange-600/30'
      ];
      container.innerHTML = list.map((item) => {
        const rankClass = rankColors[item.rank - 1] || 'bg-slate-800 text-blue-300 border border-slate-700';
        const scoreText = item.avgScore == null
          ? '<span class="text-slate-500 text-sm font-semibold">Awaiting jury score</span>'
          : `<span class="font-display font-extrabold text-2xl text-white">${Number(item.avgScore).toFixed(1)}</span><span class="text-xs text-slate-400"> / 100</span>`;
        return `
          <article class="glass-card rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-4 border ${item.rank <= 3 ? 'border-blue-500/40' : 'border-slate-800'}">
            <div class="flex items-center gap-3 md:w-16 shrink-0">
              <span class="w-11 h-11 rounded-xl flex items-center justify-center font-display font-extrabold text-lg shadow-lg ${rankClass}">#${item.rank}</span>
            </div>
            <div class="flex-1 min-w-0 space-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="font-display font-bold text-base text-white">${escapeHtml(item.teamName)}</h3>
                <span class="font-mono text-[11px] font-bold text-blue-300">${escapeHtml(item.passId)}</span>
                <span class="text-[11px] text-slate-500">${escapeHtml(item.collegeName)}</span>
              </div>
              <p class="text-xs text-slate-400"><strong class="text-slate-300">${escapeHtml(item.problemTitle)}</strong> &bull; ${escapeHtml(item.theme)}</p>
              <p class="text-[11px] text-slate-500 truncate"><i class="fa-solid fa-layer-group text-blue-400 mr-1"></i>${escapeHtml(item.techStack)}</p>
              <div class="flex flex-wrap gap-2 pt-1 text-[11px]">
                <a href="${escapeHtml(item.githubUrl)}" target="_blank" rel="noopener" class="text-blue-300 hover:text-white"><i class="fa-brands fa-github mr-1"></i>GitHub Repo</a>
                ${item.demoUrl ? `<a href="${escapeHtml(item.demoUrl)}" target="_blank" rel="noopener" class="text-emerald-300 hover:text-white"><i class="fa-solid fa-arrow-up-right-from-square mr-1"></i>Live Demo</a>` : ''}
                <span class="text-slate-500">${item.judgesCount} judge${item.judgesCount === 1 ? '' : 's'}</span>
              </div>
            </div>
            <div class="md:text-right shrink-0 flex md:flex-col items-center md:items-end justify-between gap-1 border-t md:border-t-0 border-slate-800 pt-3 md:pt-0">
              ${scoreText}
              <span class="text-[10px] text-slate-500 uppercase tracking-wider">Average Jury Score</span>
            </div>
          </article>
        `;
      }).join('');
    }

    function renderJudgePanel() {
      const hint = document.getElementById('judge-hint');
      const actions = document.getElementById('judge-auth-actions');
      const panel = document.getElementById('judge-panel');
      if (!hint || !actions || !panel) return;

      if (!isJudge()) {
        hint.innerHTML = 'Innovation 30 &bull; Technical Execution 30 &bull; UI/UX 20 &bull; Impact 20. Sign in with your judge code or organizer password to score teams.';
        actions.innerHTML = '<button id="judge-login-btn" type="button" class="px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#DC2626] to-[#EF4444] hover:from-[#B91C1C] hover:to-[#DC2626] transition cursor-pointer"><i class="fa-solid fa-right-to-bracket mr-1"></i> Judge Sign In</button>';
        document.getElementById('judge-login-btn').addEventListener('click', () => requestAuth('judge', () => {}));
        panel.classList.add('hidden');
        panel.innerHTML = '';
        return;
      }

      const roleLabel = state.currentUser.role === 'admin' ? `Organizer (${state.currentUser.username})` : 'Judge';
      hint.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-400 mr-1"></i> Signed in as <strong class="text-white">${escapeHtml(roleLabel)}</strong>. Select a project to score out of 100.`;
      actions.innerHTML = '<button id="judge-logout-btn" type="button" class="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"><i class="fa-solid fa-right-from-bracket mr-1"></i> Sign Out</button>';
      document.getElementById('judge-logout-btn').addEventListener('click', logout);
      panel.classList.remove('hidden');

      const submissions = [...(state.leaderboard || [])].sort((a, b) =>
        String(b.submittedAt).localeCompare(String(a.submittedAt))
      );
      if (submissions.length === 0) {
        panel.innerHTML = '<div class="text-center py-8 text-xs text-slate-500">No project submissions to score yet.</div>';
        return;
      }
      panel.innerHTML = submissions.map((sub) => `
        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-semibold text-xs text-white">${escapeHtml(sub.teamName)}</span>
                <span class="font-mono text-[10px] text-blue-300">${escapeHtml(sub.passId)}</span>
              </div>
              <p class="text-[11px] text-slate-400 truncate mt-0.5">${escapeHtml(sub.problemTitle)}</p>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${sub.avgScore == null ? 'bg-slate-800 text-slate-400' : 'bg-blue-950 text-blue-300'}">
              ${sub.avgScore == null ? 'Unscored' : `${Number(sub.avgScore).toFixed(1)} avg`}
            </span>
          </div>
          <div class="flex items-center justify-between pt-1.5 border-t border-slate-800/80 text-[11px]">
            <span class="text-slate-500">${sub.judgesCount} judge score${sub.judgesCount === 1 ? '' : 's'}</span>
            <button type="button" data-score-submission="${sub.submissionId}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-gradient-to-r from-[#0A2E73] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#DC2626] text-white cursor-pointer">
              <i class="fa-solid fa-pen mr-1"></i> Score
            </button>
          </div>
        </div>
      `).join('');
      panel.querySelectorAll('[data-score-submission]').forEach((btn) => {
        btn.addEventListener('click', () => openScoreModal(Number(btn.dataset.scoreSubmission)));
      });
    }

    function openScoreModal(submissionId) {
      const sub = (state.leaderboard || []).find((s) => s.submissionId === submissionId);
      if (!sub) return;
      state.currentScoreSubmissionId = submissionId;
      document.getElementById('score-team-info').textContent = `${sub.teamName} (${sub.passId}) — ${sub.problemTitle}`;
      document.getElementById('score-judge-name').value = localStorage.getItem('k27_judge_name') || '';
      ['score-innovation', 'score-execution', 'score-ui-ux', 'score-impact'].forEach((id) => {
        document.getElementById(id).value = '0';
      });
      document.getElementById('score-error').classList.add('hidden');
      updateScoreTotal();
      document.getElementById('score-modal').classList.remove('hidden');
    }

    function updateScoreTotal() {
      const total = ['score-innovation', 'score-execution', 'score-ui-ux', 'score-impact']
        .reduce((sum, id) => sum + (Number(document.getElementById(id).value) || 0), 0);
      document.getElementById('score-total').innerHTML = `${total} <span class="text-xs text-slate-500">/ 100</span>`;
    }

    // ---------- 8. AUTHENTICATION & ORGANIZER CONSOLE ----------
    function requestAuth(requiredRole, onSuccess) {
      if (state.currentUser && (state.currentUser.role === 'admin' || state.currentUser.role === requiredRole)) {
        onSuccess();
        return;
      }
      state.pendingAuthAction = { requiredRole, onSuccess };
      document.getElementById('admin-username-input').value = 'swapanth kumar';
      document.getElementById('admin-pin-input').value = '';
      document.getElementById('admin-pin-error').classList.add('hidden');
      document.getElementById('admin-pin-modal').classList.remove('hidden');
      setTimeout(() => document.getElementById('admin-pin-input').focus(), 60);
    }

    function updateAuthUI() {
      const user = state.currentUser;
      const label = !user ? 'Organizer Login' : user.role === 'admin' ? `Organizer: ${user.username}` : 'Judge Mode';
      document.getElementById('account-btn-label').textContent = label;
      document.getElementById('account-btn-icon').className = user
        ? 'fa-solid fa-user-check text-emerald-400'
        : 'fa-solid fa-user-shield text-red-400';
      document.getElementById('mobile-account-btn').innerHTML = user
        ? `<i class="fa-solid fa-user-check mr-2 text-emerald-400"></i> ${escapeHtml(label)}`
        : '<i class="fa-solid fa-user-shield mr-2"></i> Organizer / Judge Login';

      if (!isAdmin() && state.organizerViewEnabled) state.organizerViewEnabled = false;
      document.getElementById('announcement-form').classList.toggle('hidden', !isAdmin());
      document.getElementById('announcement-lock').classList.toggle('hidden', isAdmin());
      renderDirectory();
      renderAnnouncements();
      renderMentorQueue();
      renderJudgePanel();
    }

    async function logout() {
      try { await apiFetch('/api/auth/logout', { method: 'POST' }); } catch { /* ignore */ }
      state.currentUser = null;
      state.organizerViewEnabled = false;
      state.pendingAuthAction = null;
      stopScanner();
      document.getElementById('admin-console-modal').classList.add('hidden');
      updateAuthUI();
      showToast('Signed out successfully.', 'info');
    }

    async function loadAdminRegistrations() {
      if (!isAdmin()) return;
      try {
        const data = await apiFetch('/api/admin/registrations');
        state.adminRegistrations = data.registrations || [];
      } catch (err) {
        showToast(err.message, 'error');
      }
      renderDirectory();
    }

    async function loadTestRecords() {
      if (!isAdmin()) return;
      const countEl = document.getElementById('test-records-count');
      const listEl = document.getElementById('test-records-list');
      const clearBtn = document.getElementById('clear-test-records-btn');
      try {
        const data = await apiFetch('/api/admin/test-records');
        const records = data.records || [];
        countEl.textContent = `${records.length} record${records.length === 1 ? '' : 's'}`;
        clearBtn.disabled = records.length === 0;
        listEl.innerHTML = records.length === 0
          ? '<p class="text-slate-500 py-2">No test records found.</p>'
          : records.map((r) => `<div class="p-2 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
               <span class="font-mono text-blue-300">${escapeHtml(r.id)}</span>
               <span class="text-slate-300 truncate flex-1">${escapeHtml(r.teamName)}</span>
               <span class="font-mono text-slate-500">${escapeHtml(r.utrId)}</span>
             </div>`).join('');
      } catch (err) {
        showToast(err.message, 'error');
      }
    }

    async function loadEmailStatus() {
      if (!isAdmin()) return;
      try {
        const data = await apiFetch('/api/admin/email/status');
        const badge = document.getElementById('email-mode-badge');
        const labels = { resend: 'Resend Live', smtp: 'SMTP Live', outbox: 'Outbox (Not Sending)' };
        badge.textContent = labels[data.mode] || data.mode;
        badge.className = data.mode === 'outbox'
          ? 'px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-950 text-amber-300 border border-amber-800/60'
          : 'px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-950 text-emerald-300 border border-emerald-700/60';
        const list = document.getElementById('email-outbox-list');
        list.innerHTML = data.recent.length === 0
          ? '<p class="text-slate-500 py-1">No emails logged yet.</p>'
          : data.recent.map((e) => `<div class="p-2 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
               <span class="truncate text-slate-300">${escapeHtml(e.to)} — ${escapeHtml(e.subject)}</span>
               <span class="shrink-0 font-bold ${e.status === 'sent' ? 'text-emerald-400' : e.status === 'failed' ? 'text-red-400' : 'text-amber-400'}">${escapeHtml(e.status)}</span>
             </div>`).join('');
      } catch (err) {
        showToast(err.message, 'error');
      }
    }

    function openAdminConsole() {
      requestAuth('admin', async () => {
        document.getElementById('console-role-line').textContent = `Signed in as ${state.currentUser.username} • Full organizer access`;
        document.getElementById('admin-console-modal').classList.remove('hidden');
        await Promise.all([loadTestRecords(), loadEmailStatus()]);
      });
    }

    function loadHtml5QrcodeScript() {
      return new Promise((resolve, reject) => {
        if (window.Html5Qrcode) return resolve();
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js';
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Could not load the camera scanner library. Check your internet connection or use manual Pass ID entry.'));
        document.head.appendChild(script);
        return undefined;
      });
    }

    async function startScanner() {
      const resultEl = document.getElementById('checkin-result');
      try {
        await loadHtml5QrcodeScript();
        document.getElementById('qr-reader').classList.remove('hidden');
        document.getElementById('start-scanner-btn').classList.add('hidden');
        document.getElementById('stop-scanner-btn').classList.remove('hidden');
        state.qrScanner = new window.Html5Qrcode('qr-reader');
        state.scannerActive = true;
        await state.qrScanner.start(
          { facingMode: 'environment' },
          { fps: 10, qrbox: { width: 220, height: 220 } },
          (decodedText) => {
            const passId = normalizePassId(decodedText);
            if (passId) {
              stopScanner();
              checkInPassId(passId);
            } else {
              resultEl.textContent = `Scanned "${decodedText}" — expected a K27-XXXX Digital Entry Pass QR.`;
              resultEl.className = 'text-xs text-amber-300';
              resultEl.classList.remove('hidden');
            }
          },
          () => { /* ignore non-QR frames */ }
        );
      } catch (err) {
        stopScanner();
        resultEl.textContent = `Camera unavailable: ${err.message || 'Check camera permission and HTTPS.'} Use manual Pass ID entry below.`;
        resultEl.className = 'text-xs text-red-300';
        resultEl.classList.remove('hidden');
        showToast('Could not start camera scanner. Use manual Pass ID entry.', 'error');
      }
    }

    function stopScanner() {
      if (state.qrScanner && state.scannerActive) {
        try { state.qrScanner.stop().catch(() => {}); } catch { /* ignore */ }
      }
      state.qrScanner = null;
      state.scannerActive = false;
      const reader = document.getElementById('qr-reader');
      if (reader) { reader.classList.add('hidden'); reader.innerHTML = ''; }
      const startBtn = document.getElementById('start-scanner-btn');
      const stopBtn = document.getElementById('stop-scanner-btn');
      if (startBtn) startBtn.classList.remove('hidden');
      if (stopBtn) stopBtn.classList.add('hidden');
    }

    async function checkInPassId(rawValue) {
      const passId = normalizePassId(rawValue);
      const resultEl = document.getElementById('checkin-result');
      if (!PASS_RE.test(passId)) {
        resultEl.textContent = 'Enter a valid Pass ID in the format K27-XXXX.';
        resultEl.className = 'text-xs text-red-300';
        resultEl.classList.remove('hidden');
        showToast('Invalid Pass ID.', 'error');
        return false;
      }
      try {
        const data = await apiFetch('/api/admin/checkin', { method: 'POST', body: { pass_id: passId } });
        const message = data.alreadyCheckedIn
          ? `${data.registration.teamName} (${passId}) was already checked in.`
          : `Checked in ${data.registration.teamName} (${passId}) at Main Auditorium!`;
        resultEl.textContent = message;
        resultEl.className = 'text-xs text-emerald-300';
        resultEl.classList.remove('hidden');
        showToast(message, 'success');
        if (state.organizerViewEnabled && isAdmin()) await loadAdminRegistrations();
        return true;
      } catch (err) {
        resultEl.textContent = err.message;
        resultEl.className = 'text-xs text-red-300';
        resultEl.classList.remove('hidden');
        showToast(err.message, 'error');
        return false;
      }
    }

    // ---------- 9. REALTIME SYNC ----------
    function setSyncStatus(kind) {
      const badge = document.getElementById('sync-status-badge');
      if (!badge) return;
      if (kind === 'live') {
        badge.innerHTML = '<i class="fa-solid fa-cloud text-emerald-400 text-[10px]"></i> Sync: Live Multi-Device';
        badge.className = 'inline-flex items-center gap-1.5 text-emerald-400';
      } else if (kind === 'reconnecting') {
        badge.innerHTML = '<i class="fa-solid fa-rotate text-amber-400 text-[10px]"></i> Sync: Reconnecting&hellip;';
        badge.className = 'inline-flex items-center gap-1.5 text-amber-400';
      } else {
        badge.innerHTML = '<i class="fa-solid fa-arrows-rotate text-blue-400 text-[10px]"></i> Sync: Polling Fallback';
        badge.className = 'inline-flex items-center gap-1.5 text-blue-300';
      }
    }

    async function refreshPublicData() {
      try {
        const [regs, anns, tickets, lb] = await Promise.all([
          apiFetch('/api/registrations'),
          apiFetch('/api/announcements'),
          apiFetch('/api/mentor-tickets'),
          apiFetch('/api/leaderboard')
        ]);
        state.registrations = regs.registrations || [];
        state.announcements = anns.announcements || [];
        state.tickets = tickets.tickets || [];
        state.leaderboard = lb.leaderboard || [];
        renderDirectory();
        renderAnnouncements();
        renderMentorQueue();
        renderLeaderboard();
        renderJudgePanel();
      } catch (err) {
        console.warn('Data refresh failed:', err);
      }
    }

    function initRealtime() {
      if (typeof window.io !== 'function') {
        setSyncStatus('fallback');
        return;
      }
      // On Vercel, /socket.io/* is HTTP-rewritten to the Render backend, so WebSocket
      // upgrades are unavailable there; Socket.IO long-polling keeps realtime sync alive.
      const behindVercelProxy = /\.vercel\.app$/i.test(window.location.hostname) ||
        window.__K27_PROXY_REALTIME__ === true;
      state.socket = window.io({
        transports: behindVercelProxy ? ['polling'] : ['websocket', 'polling']
      });
      state.socket.on('connect', () => { state.socketConnected = true; setSyncStatus('live'); refreshPublicData(); });
      state.socket.on('disconnect', () => { state.socketConnected = false; setSyncStatus('reconnecting'); });
      state.socket.on('connect_error', () => { state.socketConnected = false; setSyncStatus('reconnecting'); });
      state.socket.on('registrations:update', (list) => {
        const prevMine = state.myPassId
          ? (state.registrations || []).find((r) => r.id === state.myPassId)
          : null;
        state.registrations = list || [];
        const nextMine = state.myPassId
          ? state.registrations.find((r) => r.id === state.myPassId)
          : null;
        if (prevMine && nextMine && prevMine.paymentStatus !== 'Verified' && nextMine.paymentStatus === 'Verified') {
          showToast('Payment verified! Your Digital Entry Pass is now available in Registered Teams → View Pass.', 'success');
        }
        if (document.getElementById('ticket-modal').classList.contains('hidden') === false && nextMine && nextMine.paymentStatus !== 'Verified') {
          document.getElementById('ticket-modal').classList.add('hidden');
        }
        renderDirectory();
        if (state.organizerViewEnabled && isAdmin()) loadAdminRegistrations();
      });
      state.socket.on('announcements:update', (list) => {
        state.announcements = list || [];
        renderAnnouncements();
      });
      state.socket.on('mentor:update', (list) => {
        state.tickets = list || [];
        renderMentorQueue();
      });
      state.socket.on('leaderboard:update', (list) => {
        state.leaderboard = list || [];
        renderLeaderboard();
        renderJudgePanel();
      });
    }

    // ---------- 10. BUILT-IN FUNCTIONAL TEST SUITE ----------
    const PORTAL_TESTS = [
      {
        id: 'countdown',
        name: 'Countdown Timer Active',
        desc: 'Verifies live IST timer is rendering valid digits for Jan 23, 2027.',
        run: () => {
          const d = document.getElementById('cd-days').textContent;
          return /^\d{2,}$/.test(d) && d !== '--';
        }
      },
      {
        id: 'theme-filter',
        name: 'Theme & Problem Filter Working',
        desc: 'Verifies all 6 themes, 30+ official KH27-* statements and domain filtering.',
        run: () => {
          const themeCards = document.querySelectorAll('#themes-grid [data-theme-jump]').length;
          if (themeCards !== 6 || PROBLEMS.length < 30) return false;
          const original = state.activeThemeFilter;
          state.activeThemeFilter = 'ai-ml';
          renderProblems();
          const expected = PROBLEMS.filter((p) => p.themeId === 'ai-ml').length;
          const actual = document.querySelectorAll('#problems-grid [data-problem-id]').length;
          state.activeThemeFilter = original;
          renderProblems();
          return actual === expected && expected > 0;
        }
      },
      {
        id: 'dynamic-members',
        name: 'Dynamic Member Fields (2–4)',
        desc: 'Tests toggling team size between 2 and 4 updates Member 3 & 4 visibility.',
        run: () => {
          const sel = document.getElementById('teamSize');
          const orig = sel.value;
          sel.value = '2';
          updateMemberFields();
          const hiddenFor2 = document.getElementById('member3-wrapper').classList.contains('hidden') &&
                             document.getElementById('member4-wrapper').classList.contains('hidden');
          sel.value = '4';
          updateMemberFields();
          const shownFor4 = !document.getElementById('member3-wrapper').classList.contains('hidden') &&
                            !document.getElementById('member4-wrapper').classList.contains('hidden');
          sel.value = orig;
          updateMemberFields();
          return hiddenFor2 && shownFor4;
        }
      },
      {
        id: 'form-validation',
        name: 'Form Validation Guardrails',
        desc: 'Confirms invalid/empty registration fields are properly caught.',
        run: () => {
          const origEmail = document.getElementById('leaderEmail').value;
          document.getElementById('leaderEmail').value = 'not-an-email';
          const isValid = validateForm();
          document.getElementById('leaderEmail').value = origEmail;
          document.querySelectorAll('.field-error').forEach((e) => e.classList.add('hidden'));
          document.querySelectorAll('.border-red-500').forEach((e) => e.classList.remove('border-red-500'));
          return isValid === false;
        }
      },
      {
        id: 'upi-payment-qr',
        name: 'Payment QR & UPI Deep-Link',
        desc: 'Confirms UPI ID 8332091729@superyes & ₹600 URI are configured and QR renders.',
        run: () => {
          renderUpiQrCode();
          const href = document.getElementById('open-upi-app-link').getAttribute('href') || '';
          const upiText = document.getElementById('upi-id-text').textContent.trim();
          return upiText === UPI_ID && href.includes(`pa=${UPI_ID}`) && href.includes('am=600');
        }
      },
      {
        id: 'utr-validation',
        name: 'UTR 12-Char Validation',
        desc: 'Verifies 12-character alphanumeric normalization & invalid UTR rejection.',
        run: () => UTR_RE.test('435612345678') && UTR_RE.test('AB12CD34EF56') &&
          !UTR_RE.test('12345') && normalizeUtr('ab12-cd34 ef56') === 'AB12CD34EF56'
      },
      {
        id: 'duplicate-utr',
        name: 'Duplicate UTR Rejection (DB)',
        desc: 'Runs a rolled-back server transaction proving the UNIQUE UTR constraint blocks duplicates.',
        run: async () => {
          const data = await apiFetch('/api/self-test/duplicate-utr', { method: 'POST' });
          return Boolean(data && data.rejected === true);
        }
      },
      {
        id: 'screenshot-upload',
        name: 'Screenshot Upload Handling',
        desc: 'Feeds a valid PNG through the upload handler and verifies the preview state.',
        run: async () => {
          const base64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
          const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
          const file = new File([bytes], 'selftest.png', { type: 'image/png' });
          const ok = await handleScreenshotFile(file);
          const previewVisible = !document.getElementById('screenshot-preview-wrap').classList.contains('hidden');
          resetScreenshotSelection();
          return ok && previewVisible;
        }
      },
      {
        id: 'api-connectivity',
        name: 'Backend API & Database Health',
        desc: 'Checks /api/health, SQLite connectivity, UNIQUE UTR index and upload directory.',
        run: async () => {
          const data = await apiFetch('/api/health');
          return Boolean(data && data.ok && data.checks.database &&
            data.checks.uniqueUtrConstraint && data.checks.uploadsWritable);
        }
      },
      {
        id: 'realtime-sync',
        name: 'Real-Time Multi-Device Sync',
        desc: 'Verifies the Socket.IO live sync channel is connected.',
        run: () => state.socketConnected === true
      },
      {
        id: 'pass-id-format',
        name: 'Digital Pass QR / ID Format',
        desc: 'Verifies K27-XXXX Pass ID format used by QR check-in and project submission.',
        run: () => PASS_RE.test('K27-9X4M') && !PASS_RE.test('K27-12') && normalizePassId('BGTI-K27|ID:K27-9X4M') === 'K27-9X4M'
      }
    ];

    function renderTestSuiteInitial() {
      const listEl = document.getElementById('test-results-list');
      if (!listEl) return;
      listEl.innerHTML = PORTAL_TESTS.map((t) => `
        <div id="test-row-${t.id}" class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start justify-between gap-3">
          <div>
            <div class="text-sm font-semibold text-white">${escapeHtml(t.name)}</div>
            <div class="text-xs text-slate-400 mt-0.5">${escapeHtml(t.desc)}</div>
          </div>
          <span class="test-status px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800 text-slate-400 shrink-0">PENDING</span>
        </div>
      `).join('');
      const badge = document.getElementById('nav-test-badge');
      if (badge) badge.textContent = `${PORTAL_TESTS.length} Checks`;
    }

    async function runAllPortalChecks() {
      const button = document.getElementById('run-all-checks-btn');
      button.disabled = true;
      let passed = 0;
      for (const t of PORTAL_TESTS) {
        const row = document.getElementById(`test-row-${t.id}`);
        const statusEl = row ? row.querySelector('.test-status') : null;
        if (statusEl) {
          statusEl.className = 'test-status px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800 text-slate-400 shrink-0';
          statusEl.textContent = 'RUN…';
        }
        let ok = false;
        try { ok = Boolean(await t.run()); } catch { ok = false; }
        if (ok) {
          passed++;
          if (row) row.className = 'p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-700/50 flex items-start justify-between gap-3';
          if (statusEl) {
            statusEl.className = 'test-status px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-900/70 text-emerald-300 shrink-0';
            statusEl.textContent = 'PASS';
          }
        } else {
          if (row) row.className = 'p-3.5 rounded-xl bg-red-950/30 border border-red-700/50 flex items-start justify-between gap-3';
          if (statusEl) {
            statusEl.className = 'test-status px-2 py-0.5 rounded text-[11px] font-mono bg-red-900/70 text-red-300 shrink-0';
            statusEl.textContent = 'FAIL';
          }
        }
      }
      const summary = document.getElementById('test-summary-text');
      summary.textContent = `${passed} / ${PORTAL_TESTS.length} checks passed`;
      summary.className = passed === PORTAL_TESTS.length ? 'font-semibold text-emerald-400' : 'font-semibold text-amber-400';
      let hint = document.getElementById('test-offline-hint');
      if (hint) hint.remove();
      if (passed < PORTAL_TESTS.length) {
        let apiReachable = false;
        try { apiReachable = (await fetch('/api/health')).ok; } catch { apiReachable = false; }
        if (!apiReachable) {
          hint = document.createElement('p');
          hint.id = 'test-offline-hint';
          hint.className = 'mt-2 text-[11px] text-red-300 bg-red-950/40 border border-red-800/50 rounded-lg p-2.5 leading-relaxed';
          hint.innerHTML = '<i class="fa-solid fa-triangle-exclamation mr-1"></i> Backend is not reachable. Start it with <code class="font-mono text-white">npm start</code> and open <code class="font-mono text-white">http://localhost:3000</code> (not the HTML file directly), then re-run the checks.';
          summary.insertAdjacentElement('afterend', hint);
        }
      }
      showToast(`Test Suite: ${passed}/${PORTAL_TESTS.length} passed`, passed === PORTAL_TESTS.length ? 'success' : 'error');
      button.disabled = false;
    }

    function openTestDrawer() {
      document.getElementById('test-suite-backdrop').classList.remove('hidden');
      document.getElementById('test-suite-drawer').classList.remove('translate-x-full');
    }

    function closeTestDrawer() {
      document.getElementById('test-suite-backdrop').classList.add('hidden');
      document.getElementById('test-suite-drawer').classList.add('translate-x-full');
    }

    // ---------- 11. EVENT BINDINGS & INITIALIZATION ----------
    function bindEvents() {
      document.getElementById('mobile-menu-btn').addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.toggle('hidden');
      });
      document.querySelectorAll('#mobile-menu a').forEach((link) => {
        link.addEventListener('click', () => document.getElementById('mobile-menu').classList.add('hidden'));
      });

      document.getElementById('problem-search').addEventListener('input', renderProblems);
      document.getElementById('reset-filters-btn').addEventListener('click', () => {
        state.activeThemeFilter = 'all';
        document.getElementById('problem-search').value = '';
        renderFilterBar();
        renderProblems();
      });
      document.getElementById('close-problem-modal').addEventListener('click', () => {
        document.getElementById('problem-modal').classList.add('hidden');
      });
      document.getElementById('select-problem-btn').addEventListener('click', () => {
        if (state.currentModalProblem) {
          document.getElementById('themeSelect').value = state.currentModalProblem.themeName;
          document.getElementById('problemSelect').value = `${state.currentModalProblem.id}: ${state.currentModalProblem.title}`;
          showToast(`Selected ${state.currentModalProblem.id} for registration!`, 'success');
        }
        document.getElementById('problem-modal').classList.add('hidden');
        switchTab('register');
        scrollToSection('register');
      });

      document.getElementById('tab-register-btn').addEventListener('click', () => switchTab('register'));
      document.getElementById('tab-directory-btn').addEventListener('click', () => switchTab('directory'));
      document.getElementById('teamSize').addEventListener('change', updateMemberFields);

      // Step 1 -> Step 2
      document.getElementById('registration-form').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateForm()) {
          showToast('Please fix the highlighted fields.', 'error');
          return;
        }
        const size = Number(document.getElementById('teamSize').value);
        const members = [
          document.getElementById('leaderName').value.trim(),
          document.getElementById('member2').value.trim()
        ];
        if (size >= 3) members.push(document.getElementById('member3').value.trim());
        if (size >= 4) members.push(document.getElementById('member4').value.trim());
        let phone = document.getElementById('leaderPhone').value.replace(/\D/g, '');
        if (phone.length === 12 && phone.startsWith('91')) phone = phone.slice(2);
        const problemVal = document.getElementById('problemSelect').value.trim();
        const match = /^(KH27-[A-Z0-9-]+):\s*(.+)$/.exec(problemVal);

        state.pendingDraft = {
          team_name: document.getElementById('teamName').value.trim(),
          college_name: document.getElementById('collegeName').value.trim(),
          theme: document.getElementById('themeSelect').value,
          problem_id: match ? match[1] : '',
          problem_title: match ? match[2].trim() : problemVal,
          team_size: size,
          leader_name: document.getElementById('leaderName').value.trim(),
          leader_email: document.getElementById('leaderEmail').value.trim().toLowerCase(),
          leader_phone: phone,
          members,
          fee_amount: FEE_AMOUNT
        };
        setRegistrationStep(2);
        scrollToSection('register');
        showToast('Team details saved! Please scan QR or tap a UPI app to pay ₹600.', 'info');
      });

      document.getElementById('back-to-step1-btn').addEventListener('click', () => setRegistrationStep(1));
      document.getElementById('copy-upi-btn').addEventListener('click', () => copyTextSafe(UPI_ID));
      document.getElementById('complete-payment-btn').addEventListener('click', () => {
        setRegistrationStep(3);
        scrollToSection('register');
      });
      document.getElementById('back-to-step2-btn').addEventListener('click', () => setRegistrationStep(2));

      // UTR input & availability
      const utrInput = document.getElementById('utrInput');
      utrInput.addEventListener('input', () => {
        const normalized = normalizeUtr(utrInput.value);
        if (utrInput.value !== normalized) utrInput.value = normalized;
        scheduleUtrAvailabilityCheck();
      });

      // Screenshot dropzone
      const dropzone = document.getElementById('screenshot-dropzone');
      const fileInput = document.getElementById('screenshotInput');
      dropzone.addEventListener('click', (e) => {
        if (e.target.closest('#remove-screenshot-btn')) return;
        fileInput.click();
      });
      fileInput.addEventListener('change', (e) => handleScreenshotFile(e.target.files[0]));
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('border-blue-500');
      });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('border-blue-500'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('border-blue-500');
        handleScreenshotFile(e.dataTransfer.files[0]);
      });
      document.getElementById('remove-screenshot-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        resetScreenshotSelection();
      });

      // Step 3 -> Real API submission
      document.getElementById('verify-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const utrVal = normalizeUtr(utrInput.value);
        let ok = true;
        if (!UTR_RE.test(utrVal)) {
          setUtrError('Enter a valid 12-character alphanumeric UTR / Transaction ID.');
          ok = false;
        } else if (state.utrAvailable === false) {
          setUtrError('This UTR ID has already been submitted. Each UPI transaction can only be used once.');
          ok = false;
        } else {
          setUtrError('');
        }
        if (!state.uploadedScreenshotFile) {
          const errEl = document.getElementById('screenshot-error');
          errEl.textContent = 'Please upload your payment screenshot before submitting.';
          errEl.classList.remove('hidden');
          ok = false;
        }
        if (!ok || !state.pendingDraft) {
          showToast('Please provide a valid UTR and payment screenshot.', 'error');
          return;
        }

        const submitBtn = document.getElementById('submit-verification-btn');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Submitting...';
        try {
          const formData = new FormData();
          Object.entries(state.pendingDraft).forEach(([key, value]) => {
            formData.append(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
          });
          formData.append('utr_id', utrVal);
          formData.append('screenshot', state.uploadedScreenshotFile);
          const data = await apiFetch('/api/registrations', { method: 'POST', body: formData });
          const reg = data.registration;
          if (!state.registrations.some((r) => r.id === reg.id)) state.registrations.unshift(reg);
          if (state.organizerViewEnabled && isAdmin()) await loadAdminRegistrations();
          renderDirectory();
          state.myPassId = reg.id;
          document.getElementById('pending-pass-id').textContent = reg.id;
          document.getElementById('pending-utr-id').textContent = reg.utrId || '—';
          document.getElementById('payment-pending-modal').classList.remove('hidden');
          const delivered = data.notifications && data.notifications.organizer === 'sent';
          showToast(
            `Pass ${reg.id} created! ` + (delivered
              ? 'Organizer & confirmation emails sent.'
              : 'Emails logged to server outbox (configure RESEND_API_KEY to deliver).'),
            'success'
          );

          document.getElementById('registration-form').reset();
          document.getElementById('verify-form').reset();
          resetScreenshotSelection();
          state.pendingDraft = null;
          state.utrAvailable = null;
          document.getElementById('utr-status').classList.add('hidden');
          updateMemberFields();
          setRegistrationStep(1);
        } catch (err) {
          if (err.data && err.data.code === 'DUPLICATE_UTR') setUtrError(err.message);
          else if (err.data && err.data.fields && err.data.fields.screenshot) {
            const shotErr = document.getElementById('screenshot-error');
            shotErr.textContent = err.data.fields.screenshot;
            shotErr.classList.remove('hidden');
          }
          showToast(err.message, 'error');
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane mr-2"></i> Submit Verification';
        }
      });

      // Payment-pending modal (no pass issued until verified)
      document.getElementById('close-pending-modal').addEventListener('click', () => {
        document.getElementById('payment-pending-modal').classList.add('hidden');
      });
      document.getElementById('pending-view-directory-btn').addEventListener('click', () => {
        document.getElementById('payment-pending-modal').classList.add('hidden');
        switchTab('directory');
        scrollToSection('register');
      });

      // Ticket modal
      document.getElementById('close-ticket-modal').addEventListener('click', () => {
        document.getElementById('ticket-modal').classList.add('hidden');
      });
      document.getElementById('ticket-done-btn').addEventListener('click', () => {
        document.getElementById('ticket-modal').classList.add('hidden');
        switchTab('directory');
      });
      document.getElementById('copy-ticket-id-btn').addEventListener('click', () => {
        copyTextSafe(document.getElementById('ticket-team-id').textContent);
      });
      document.getElementById('print-ticket-btn').addEventListener('click', () => window.print());

      // Proof modal
      document.getElementById('close-proof-modal').addEventListener('click', () => {
        document.getElementById('proof-modal').classList.add('hidden');
      });

      // Account / login modal
      const openLogin = () => requestAuth('admin', () => openAdminConsole());
      document.getElementById('account-btn').addEventListener('click', () => {
        if (!state.currentUser) openLogin();
        else if (isAdmin()) openAdminConsole();
        else {
          scrollToSection('projects');
          showToast('Signed in as Judge — use the Jury Dashboard to score submissions.', 'info');
        }
      });
      document.getElementById('mobile-account-btn').addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.add('hidden');
        document.getElementById('account-btn').click();
      });
      document.getElementById('close-admin-pin-modal').addEventListener('click', () => {
        document.getElementById('admin-pin-modal').classList.add('hidden');
        state.pendingAuthAction = null;
      });
      document.getElementById('admin-pin-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('admin-username-input').value.trim() || 'swapanth kumar';
        const password = document.getElementById('admin-pin-input').value;
        const err = document.getElementById('admin-pin-error');
        const btn = document.getElementById('admin-login-submit-btn');
        btn.disabled = true;
        err.classList.add('hidden');
        try {
          const data = await apiFetch('/api/auth/login', { method: 'POST', body: { username, password } });
          state.currentUser = data.user;
          document.getElementById('admin-pin-modal').classList.add('hidden');
          updateAuthUI();
          showToast(`Signed in as ${data.user.role === 'admin' ? 'Organizer' : 'Judge'} (${data.user.username})`, 'success');
          const pending = state.pendingAuthAction;
          state.pendingAuthAction = null;
          // Make team & payment verification immediately visible after organizer sign-in
          if (data.user.role === 'admin' && !(pending && pending.requiredRole === 'judge')) {
            state.organizerViewEnabled = true;
            switchTab('directory');
            await loadAdminRegistrations();
            scrollToSection('register');
          }
          if (pending) {
            if (state.currentUser.role === 'admin' || state.currentUser.role === pending.requiredRole) {
              pending.onSuccess();
            } else {
              showToast('Organizer access is required for that action.', 'error');
            }
          }
        } catch (loginErr) {
          err.textContent = loginErr.message;
          err.classList.remove('hidden');
        } finally {
          btn.disabled = false;
        }
      });

      // Announcements
      document.getElementById('announcement-login-btn').addEventListener('click', () => {
        requestAuth('admin', () => showToast('Organizer mode active — you can now post announcements.', 'success'));
      });
      document.getElementById('announcement-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!isAdmin()) return;
        const input = document.getElementById('announcement-input');
        const text = input.value.trim();
        if (text.length < 2) return;
        const btn = document.getElementById('announcement-post-btn');
        btn.disabled = true;
        try {
          await apiFetch('/api/announcements', { method: 'POST', body: { message: text } });
          input.value = '';
          showToast('Live announcement posted!', 'success');
        } catch (err) { showToast(err.message, 'error'); }
        finally { btn.disabled = false; }
      });

      // Mentor request form
      document.getElementById('mentor-request-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const teamName = document.getElementById('mentor-team-input').value.trim();
        const tableNumber = document.getElementById('mentor-table-input').value.trim();
        const category = document.getElementById('mentor-category-input').value;
        const issue = document.getElementById('mentor-issue-input').value.trim();
        try {
          await apiFetch('/api/mentor-tickets', {
            method: 'POST',
            body: { team_name: teamName, table_number: tableNumber, category, issue }
          });
          e.target.reset();
          showToast(`Mentor ticket raised for ${teamName} (${tableNumber})!`, 'success');
        } catch (err) { showToast(err.message, 'error'); }
      });

      // Organizer directory controls
      document.getElementById('toggle-organizer-view-btn').addEventListener('click', () => {
        if (state.organizerViewEnabled) {
          state.organizerViewEnabled = false;
          renderDirectory();
          showToast('Organizer view hidden.', 'info');
        } else {
          requestAuth('admin', async () => {
            state.organizerViewEnabled = true;
            await loadAdminRegistrations();
            showToast('Organizer view unlocked!', 'success');
          });
        }
      });
      document.getElementById('export-csv-btn').addEventListener('click', () => {
        window.location.href = '/api/admin/export/registrations.csv';
      });
      document.getElementById('open-checkin-btn').addEventListener('click', openAdminConsole);
      document.getElementById('open-test-records-btn').addEventListener('click', openAdminConsole);

      // Organizer console
      document.getElementById('close-admin-console').addEventListener('click', () => {
        stopScanner();
        document.getElementById('admin-console-modal').classList.add('hidden');
      });
      document.getElementById('console-verify-payments-btn').addEventListener('click', async () => {
        state.organizerViewEnabled = true;
        document.getElementById('admin-console-modal').classList.add('hidden');
        stopScanner();
        switchTab('directory');
        await loadAdminRegistrations();
        scrollToSection('register');
        showToast('Payment verification controls are now visible in Organizer View.', 'success');
      });
      document.getElementById('console-export-reg-csv').addEventListener('click', () => {
        window.location.href = '/api/admin/export/registrations.csv';
      });
      document.getElementById('console-export-sub-csv').addEventListener('click', () => {
        window.location.href = '/api/admin/export/submissions.csv';
      });
      document.getElementById('console-logout-btn').addEventListener('click', logout);
      document.getElementById('refresh-email-status-btn').addEventListener('click', loadEmailStatus);
      document.getElementById('send-test-email-btn').addEventListener('click', async () => {
        const btn = document.getElementById('send-test-email-btn');
        const resEl = document.getElementById('email-test-result');
        btn.disabled = true;
        resEl.classList.add('hidden');
        try {
          const data = await apiFetch('/api/admin/email/test', { method: 'POST' });
          const status = data.result.status;
          resEl.textContent = status === 'sent'
            ? `✓ Test email delivered to ${data.result.to} via ${data.result.provider}.`
            : `⚠ Email logged to outbox (status: ${status}). Set RESEND_API_KEY or SMTP_* in .env to deliver real emails.`;
          resEl.className = status === 'sent' ? 'text-xs text-emerald-300' : 'text-xs text-amber-300';
          resEl.classList.remove('hidden');
          showToast(status === 'sent' ? 'Test email delivered!' : 'Email not delivered — check provider config.', status === 'sent' ? 'success' : 'error');
          await loadEmailStatus();
        } catch (err) {
          resEl.textContent = `✕ ${err.message}`;
          resEl.className = 'text-xs text-red-300';
          resEl.classList.remove('hidden');
          showToast(err.message, 'error');
        } finally {
          btn.disabled = false;
        }
      });
      document.getElementById('start-scanner-btn').addEventListener('click', startScanner);
      document.getElementById('stop-scanner-btn').addEventListener('click', stopScanner);
      document.getElementById('manual-checkin-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = document.getElementById('manual-checkin-input');
        const ok = await checkInPassId(input.value);
        if (ok) input.value = '';
      });
      document.getElementById('clear-test-records-btn').addEventListener('click', async () => {
        if (!window.confirm('Delete all test registrations, their screenshots and submissions?')) return;
        try {
          const data = await apiFetch('/api/admin/test-records', { method: 'DELETE' });
          showToast(`Cleared ${data.deleted} test record${data.deleted === 1 ? '' : 's'}.`, 'success');
          await loadTestRecords();
          if (state.organizerViewEnabled && isAdmin()) await loadAdminRegistrations();
          await refreshPublicData();
        } catch (err) { showToast(err.message, 'error'); }
      });

      // Project submission form
      const subPassInput = document.getElementById('sub-pass-id');
      subPassInput.addEventListener('input', () => {
        subPassInput.value = subPassInput.value.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 8);
      });
      document.getElementById('submission-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const errEl = document.getElementById('submission-error');
        const btn = document.getElementById('submission-submit-btn');
        errEl.classList.add('hidden');
        const payload = {
          pass_id: subPassInput.value.trim().toUpperCase(),
          github_url: document.getElementById('sub-github').value.trim(),
          demo_url: document.getElementById('sub-demo').value.trim(),
          tech_stack: document.getElementById('sub-stack').value.trim(),
          pitch_summary: document.getElementById('sub-pitch').value.trim()
        };
        btn.disabled = true;
        try {
          const data = await apiFetch('/api/submissions', { method: 'POST', body: payload });
          showToast(`Project submitted for ${data.submission.teamName} (${data.submission.passId})!`, 'success');
          e.target.reset();
          await refreshPublicData();
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove('hidden');
          showToast(err.message, 'error');
        } finally { btn.disabled = false; }
      });

      // Judge scoring modal
      ['score-innovation', 'score-execution', 'score-ui-ux', 'score-impact'].forEach((id) => {
        document.getElementById(id).addEventListener('input', updateScoreTotal);
      });
      document.getElementById('close-score-modal').addEventListener('click', () => {
        document.getElementById('score-modal').classList.add('hidden');
      });
      document.getElementById('score-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const errEl = document.getElementById('score-error');
        errEl.classList.add('hidden');
        const judgeName = document.getElementById('score-judge-name').value.trim();
        const payload = {
          submission_id: state.currentScoreSubmissionId,
          judge_name: judgeName,
          innovation: Number(document.getElementById('score-innovation').value),
          execution: Number(document.getElementById('score-execution').value),
          ui_ux: Number(document.getElementById('score-ui-ux').value),
          impact: Number(document.getElementById('score-impact').value)
        };
        const btn = document.getElementById('score-submit-btn');
        btn.disabled = true;
        try {
          const data = await apiFetch('/api/judge/scores', { method: 'POST', body: payload });
          localStorage.setItem('k27_judge_name', judgeName);
          document.getElementById('score-modal').classList.add('hidden');
          showToast(`Score saved: ${data.score.totalScore}/100 by ${data.score.judgeName}`, 'success');
          await refreshPublicData();
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove('hidden');
          showToast(err.message, 'error');
        } finally { btn.disabled = false; }
      });

      // Test suite drawer
      document.getElementById('open-test-suite-nav').addEventListener('click', openTestDrawer);
      document.getElementById('open-test-suite-float').addEventListener('click', openTestDrawer);
      document.getElementById('close-test-suite').addEventListener('click', closeTestDrawer);
      document.getElementById('test-suite-backdrop').addEventListener('click', closeTestDrawer);
      document.getElementById('run-all-checks-btn').addEventListener('click', runAllPortalChecks);
    }

    document.addEventListener('DOMContentLoaded', async () => {
      updateCountdown();
      setInterval(updateCountdown, 1000);
      renderThemes();
      renderFilterBar();
      renderProblems();
      renderSchedule();
      updateMemberFields();
      renderFaqs();
      renderTestSuiteInitial();
      renderUpiQrCode();
      bindEvents();

      try {
        const me = await apiFetch('/api/auth/me');
        state.currentUser = me.user || null;
      } catch { state.currentUser = null; }
      updateAuthUI();
      await refreshPublicData();
      initRealtime();
      setInterval(() => {
        if (!state.socketConnected) refreshPublicData();
      }, 20000);
      window.dispatchEvent(new Event('k27:portal-ready'));
    });
