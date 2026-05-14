
/* =========================================
   LOADER
========================================= */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
  }, 2200);
});

/* =========================================
   CURSOR
========================================= */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});
function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('a,button,.project-card,.skill-card,.achieve-card,.lead-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '20px'; cursor.style.height = '20px';
    cursor.style.background = 'var(--neon-gold-light)';
    ring.style.width = '50px'; ring.style.height = '50px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '10px'; cursor.style.height = '10px';
    cursor.style.background = 'var(--neon-cyan)';
    ring.style.width = '38px'; ring.style.height = '38px';
  });
});

/* =========================================
   SCROLL PROGRESS
========================================= */
window.addEventListener('scroll', () => {
  const st = window.scrollY;
  const dh = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('scroll-bar').style.width = (st / dh * 100) + '%';
  // Nav scroll
  document.getElementById('navbar').classList.toggle('scrolled', st > 60);
});

/* =========================================
   PARTICLE BACKGROUND
========================================= */
(function () {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['rgba(37,99,235,', 'rgba(59,130,246,', 'rgba(96,165,250,', 'rgba(0,191,255,'];
  for (let i = 0; i < 120; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - .5) * .25,
      vy: (Math.random() - .5) * .25,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      a: Math.random() * .5 + .1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    // Draw lines between nearby
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.strokeStyle = `rgba(59,130,246,${.03 * (1 - d / 120)})`;
          ctx.lineWidth = .5;
          ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke();
        }
      }
    }
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c + p.a + ')';
      ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* =========================================
   HERO PARTICLES (denser in hero)
========================================= */
(function () {
  const canvas = document.getElementById('hero-particles');
  const ctx = canvas.getContext('2d');
  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const stars = Array.from({ length: 200 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * .8 + .1,
    a: Math.random() * .7 + .1,
    t: Math.random() * Math.PI * 2
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.t += .008;
      const a = s.a * (0.5 + 0.5 * Math.sin(s.t));
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(96,165,250,${a})`; ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* =========================================
   3D CARD TILT
========================================= */
const card = document.getElementById('profile-card');
if (card) {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg) scale3d(1.03,1.03,1.03)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)';
  });
}

/* =========================================
   TYPING ANIMATION
========================================= */
const roles = [
  'Full Stack Developer',
  'UI/UX Designer',
  'CSE Student',
  'Creative Technologist',
  'Python Developer'
];
let ri = 0, ci = 0, del = false;
const typedEl = document.getElementById('typed-text');
function typeLoop() {
  const current = roles[ri];
  if (!del) {
    typedEl.textContent = current.slice(0, ++ci);
    if (ci === current.length) { del = true; setTimeout(typeLoop, 1800); return; }
  } else {
    typedEl.textContent = current.slice(0, --ci);
    if (ci === 0) { del = false; ri = (ri + 1) % roles.length; }
  }
  setTimeout(typeLoop, del ? 60 : 90);
}
setTimeout(typeLoop, 2500);

/* =========================================
   SCROLL REVEAL
========================================= */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // Animate skill bars
      e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        const pct = bar.getAttribute('data-width');
        if (pct != null && pct !== '') bar.style.width = pct + '%';
      });
    }
  });
}, { threshold: .15, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* =========================================
   MOBILE MENU
========================================= */
function toggleMenu() {
  const h = document.getElementById('hamburger');
  const m = document.getElementById('mobile-menu');
  h.classList.toggle('open');
  m.classList.toggle('open');
}

/* =========================================
   FORM SUBMIT
========================================= */
function handleFormSubmit(btn) {
  const orig = btn.textContent;
  btn.textContent = '⏳ Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '✅ Message Sent!';
    btn.style.background = 'linear-gradient(135deg,#2563eb,#1d4ed8)';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1500);
}

/* =========================================
   SMOOTH NAV SCROLL
========================================= */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* =========================================
   MOUSE PARALLAX ON HERO
========================================= */
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - .5) * 20;
  const y = (e.clientY / window.innerHeight - .5) * 20;
  document.querySelectorAll('.floating-orb').forEach((o, i) => {
    const factor = (i + 1) * 0.4;
    o.style.transform = `translate(${x * factor}px,${y * factor}px)`;
  });
});


/* =========================================================
   LIVE CLOCK (Intl + ISO week + semantic time)
========================================================= */
function isoWeekNumber(d) {
  const utc = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - day);
  const y1 = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  return Math.ceil(((utc - y1) / 86400000 + 1) / 7);
}

function updateClock() {
  const elTime = document.getElementById('clock-time');
  const elDate = document.getElementById('clock-date');
  const elMeta = document.getElementById('clock-meta');
  const elGreet = document.getElementById('clock-greeting');
  const elSync = document.getElementById('clock-sync');
  if (!elTime || !elDate || !elMeta || !elGreet) return;

  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const h = pad(now.getHours());
  const m = pad(now.getMinutes());
  const s = pad(now.getSeconds());
  elTime.innerHTML = `${h}:${m}<span class="clock-tick">:${s}</span>`;
  elTime.setAttribute('datetime', now.toISOString());
  const tick = elTime.querySelector('.clock-tick');
  if (tick && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    tick.classList.remove('tick-flash');
    void tick.offsetWidth;
    tick.classList.add('tick-flash');
    tick.addEventListener('animationend', () => tick.classList.remove('tick-flash'), { once: true });
  }

  const locale = navigator.language || 'en-IN';
  try {
    elDate.textContent = new Intl.DateTimeFormat(locale, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(now);
  } catch {
    elDate.textContent = now.toDateString();
  }

  let tzShort = '';
  try {
    const parts = new Intl.DateTimeFormat(locale, { timeZoneName: 'short' }).formatToParts(now);
    tzShort = parts.find(p => p.type === 'timeZoneName')?.value || '';
  } catch { /* ignore */ }
  const q = Math.floor(now.getMonth() / 3) + 1;
  const wk = isoWeekNumber(now);
  const metaBits = [tzShort, `W${wk}`, `Q${q}`].filter(Boolean);
  elMeta.textContent = metaBits.join(' · ');

  const hr = now.getHours();
  const greet =
    hr < 5 ? 'Late night — pace yourself.' :
      hr < 12 ? 'Good morning — make it count.' :
        hr < 17 ? 'Good afternoon — stay focused.' :
          hr < 21 ? 'Good evening — wind down well.' :
            'Good night — rest well.';
  elGreet.textContent = greet;

  if (elSync) {
    const off = -now.getTimezoneOffset();
    const sign = off >= 0 ? '+' : '-';
    const abs = Math.abs(off);
    const oh = Math.floor(abs / 60);
    const om = abs % 60;
    elSync.textContent = `UTC${sign}${String(oh).padStart(2, '0')}:${String(om).padStart(2, '0')}`;
  }
}
updateClock();
setInterval(updateClock, 1000);

/* =========================================================
   CHATBOT
========================================================= */
let chatOpen = false;
const botKnowledge = {
  greet: ['Hi! I\'m KM\'s portfolio assistant ✨', 'Hey there! Ask me about Karthikeyeni!', 'Hello! I\'m here to help you explore this portfolio 🚀'],
  name: 'Karthikeyeni M is a CSE student at Chendhuran College of Engineering & Technology. She\'s passionate about Full Stack Development and UI/UX Design! 💫',
  skills: 'Top skills include: Python 🐍, JavaScript, HTML/CSS, Full Stack Dev, UI/UX Design, MongoDB, Firebase, Canva & Blender! ⚡',
  projects: '3 featured projects:\n1. 🧁 Popssy Bakery Website\n2. 🚗 Car Service Website\n3. 🪪 College ID Card Generator with QR Code',
  experience: '2 internships: BHEL (Trichy) for industrial training & SGS IT Park for Full Stack Development! 🏢',
  achievements: 'Key achievements: 1st Prize in Presentation & Quiz 🏆, SAE Member, Tire One Participant & Tire Two at JJ Engineering College!',
  contact: 'Reach KM at: karthikeyeni175@gmail.com 📧 or call +91 9363699227 📱',
  cgpa: 'Currently pursuing BE in CSE with strong academic progress and practical project experience. 🎓',
  college: 'Studying at Chendhuran College of Engineering and Technology, CSE Department 🎓',
  default: ['Great question! Try asking about Skills, Projects, Experience, or Contact info 😊', 'I\'m best at answering about Karthikeyeni\'s portfolio — try Skills or Projects!', 'Interesting! Ask me about her Projects or Achievements 🌟']
};
const quickReplies = ['Skills ⚡', 'Projects 🚀', 'Experience 🏢', 'Contact 📧', 'Academics 🎓'];

function toggleChat() {
  chatOpen = !chatOpen;
  const panel = document.getElementById('chat-panel');
  if (chatOpen) {
    panel.style.display = 'flex';
    setTimeout(() => { panel.style.transform = 'scale(1) translateY(0)'; panel.style.opacity = '1' }, 10);
    if (document.getElementById('chat-messages').children.length === 0) {
      setTimeout(() => addBotMsg(botKnowledge.greet[Math.floor(Math.random() * 3)]), 400);
      setTimeout(() => addBotMsg('Ask me about Skills, Projects, Contact or anything else! 👇'), 1000);
      setTimeout(renderQuickReplies, 1400);
    }
  } else {
    panel.style.transform = 'scale(0.9) translateY(20px)'; panel.style.opacity = '0';
    setTimeout(() => panel.style.display = 'none', 350);
  }
}
function addBotMsg(text) {
  const msgs = document.getElementById('chat-messages');
  const d = document.createElement('div');
  d.className = 'chat-msg bot';
  d.textContent = text;
  msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
}
function addUserMsg(text) {
  const msgs = document.getElementById('chat-messages');
  const d = document.createElement('div');
  d.className = 'chat-msg user';
  d.textContent = text;
  msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
}
function renderQuickReplies() {
  const qr = document.getElementById('quick-replies');
  qr.innerHTML = '';
  quickReplies.forEach(q => {
    const b = document.createElement('button');
    b.className = 'qr-btn'; b.textContent = q;
    b.onclick = () => handleChat(q);
    qr.appendChild(b);
  });
}
function sendChat() {
  const inp = document.getElementById('chat-input');
  const txt = inp.value.trim();
  if (!txt) return;
  inp.value = '';
  handleChat(txt);
}
function handleChat(txt) {
  addUserMsg(txt);
  document.getElementById('quick-replies').innerHTML = '';
  const lower = txt.toLowerCase();
  let reply;
  if (lower.match(/hi|hello|hey|namaste/)) reply = botKnowledge.greet[Math.floor(Math.random() * 3)];
  else if (lower.match(/name|who|karthik/)) reply = botKnowledge.name;
  else if (lower.match(/skill|tech|know|language|program/)) reply = botKnowledge.skills;
  else if (lower.match(/project|work|built|create/)) reply = botKnowledge.projects;
  else if (lower.match(/experience|intern|job|work/)) reply = botKnowledge.experience;
  else if (lower.match(/achieve|award|prize|win|competition/)) reply = botKnowledge.achievements;
  else if (lower.match(/contact|email|phone|reach|call/)) reply = botKnowledge.contact;
  else if (lower.match(/cgpa|grade|mark|score|gpa/)) reply = botKnowledge.cgpa;
  else if (lower.match(/college|university|study|student/)) reply = botKnowledge.college;
  else reply = botKnowledge.default[Math.floor(Math.random() * 3)];
  setTimeout(() => {
    addBotMsg('⏳');
    setTimeout(() => {
      const msgs = document.getElementById('chat-messages');
      msgs.lastChild.remove();
      addBotMsg(reply);
      setTimeout(renderQuickReplies, 500);
    }, 900);
  }, 300);
}

/* =========================================================
   SKILL CONSTELLATION
========================================================= */
(function () {
  const canvas = document.getElementById('constellation-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = 800, H = 480;
  canvas.width = W; canvas.height = H;

  const skills = [
    { name: 'Python', level: 'Expert', x: 400, y: 240, r: 22, color: '#2563eb', ring: true, connected: ['JavaScript', 'HTML/CSS', 'Firebase'] },
    { name: 'JavaScript', level: 'Advanced', x: 250, y: 140, r: 18, color: '#60a5fa', connected: ['HTML/CSS', 'Full Stack', 'Node.js'] },
    { name: 'HTML/CSS', level: 'Expert', x: 550, y: 140, r: 18, color: '#3b82f6', connected: ['UI/UX', 'Canva'] },
    { name: 'Full Stack', level: 'Advanced', x: 150, y: 260, r: 16, color: '#93c5fd', connected: ['MongoDB', 'Firebase', 'MySQL'] },
    { name: 'UI/UX', level: 'Advanced', x: 640, y: 260, r: 16, color: '#38bdf8', connected: ['Canva', 'Blender'] },
    { name: 'MongoDB', level: 'Intermediate', x: 120, y: 380, r: 13, color: '#60a5fa', connected: [] },
    { name: 'Firebase', level: 'Intermediate', x: 280, y: 380, r: 13, color: '#2563eb', connected: [] },
    { name: 'MySQL', level: 'Intermediate', x: 400, y: 410, r: 12, color: '#1d4ed8', connected: [] },
    { name: 'Node.js', level: 'Learning', x: 200, y: 80, r: 11, color: '#7dd3fc', connected: [] },
    { name: 'Canva', level: 'Expert', x: 600, y: 380, r: 14, color: '#93c5fd', connected: [] },
    { name: 'Blender', level: 'Intermediate', x: 700, y: 350, r: 12, color: '#2563eb', connected: [] },
    { name: 'C', level: 'Intermediate', x: 520, y: 410, r: 12, color: '#3b82f6', connected: [] },
    { name: 'Java', level: 'Basic', x: 680, y: 160, r: 11, color: '#1e40af', connected: [] },
  ];

  // Build connection map
  const connections = [];
  skills.forEach(s => {
    (s.connected || []).forEach(t => {
      const target = skills.find(x => x.name === t);
      if (target) connections.push([s, target]);
    });
  });

  let hovered = null, time = 0;
  const tooltip = document.getElementById('const-tooltip');

  function draw() {
    ctx.clearRect(0, 0, W, H);
    time += 0.012;

    // Grid dots
    ctx.fillStyle = 'rgba(37,99,235,0.06)';
    for (let gx = 0; gx < W; gx += 40) for (let gy = 0; gy < H; gy += 40) {
      ctx.beginPath(); ctx.arc(gx, gy, 1, 0, Math.PI * 2); ctx.fill();
    }

    // Draw connections
    connections.forEach(([a, b]) => {
      const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      grad.addColorStop(0, a.color + '44');
      grad.addColorStop(1, b.color + '22');
      ctx.strokeStyle = grad; ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]); ctx.lineDashOffset = -time * 8;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.setLineDash([]);
    });

    // Draw center glow
    const cg = ctx.createRadialGradient(400, 240, 0, 400, 240, 80);
    cg.addColorStop(0, 'rgba(37,99,235,0.08)'); cg.addColorStop(1, 'transparent');
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(400, 240, 80, 0, Math.PI * 2); ctx.fill();

    // Draw skills
    skills.forEach((s, i) => {
      const pulse = Math.sin(time * 1.2 + i * 0.7) * 0.15;
      const r = s.r * (1 + pulse);
      const isHov = (hovered === s);

      // Outer glow
      const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 2.8);
      glow.addColorStop(0, s.color + (isHov ? '55' : '22'));
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(s.x, s.y, r * 2.8, 0, Math.PI * 2); ctx.fill();

      // Main circle
      ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
      ctx.fillStyle = s.color + (isHov ? '55' : '22');
      ctx.fill();
      ctx.strokeStyle = s.color + (isHov ? 'ff' : '99');
      ctx.lineWidth = isHov ? 2 : 1.2; ctx.stroke();

      // Ring for center node
      if (s.ring || isHov) {
        ctx.beginPath(); ctx.arc(s.x, s.y, r + 5 + Math.sin(time * 2) * 2, 0, Math.PI * 2);
        ctx.strokeStyle = s.color + '44'; ctx.lineWidth = 1; ctx.stroke();
      }

      // Label
      ctx.fillStyle = isHov ? '#fff' : 'rgba(220,230,255,0.85)';
      ctx.font = `${isHov ? '600' : '400'} ${Math.max(10, r * 0.65)}px Orbitron,sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(s.name, s.x, s.y);
    });
    requestAnimationFrame(draw);
  }
  draw();

  // Hover detection
  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = W / rect.width, scaleY = H / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;
    hovered = null;
    skills.forEach(s => {
      const dx = s.x - mx, dy = s.y - my;
      if (Math.sqrt(dx * dx + dy * dy) < s.r + 8) hovered = s;
    });
    if (hovered) {
      tooltip.style.opacity = '1';
      tooltip.style.left = (e.clientX + 16) + 'px';
      tooltip.style.top = (e.clientY - 10) + 'px';
      document.getElementById('const-tt-name').textContent = hovered.name;
      document.getElementById('const-tt-level').textContent = '◈ ' + hovered.level;
    } else {
      tooltip.style.opacity = '0';
    }
  });
  canvas.addEventListener('mouseleave', () => { hovered = null; tooltip.style.opacity = '0' });
})();

/* =========================================================
   MATRIX RAIN EASTER EGG
========================================================= */
let matrixInterval = null;
function openMatrix() {
  document.getElementById('matrix-overlay').style.display = 'block';
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const chars = 'KARTHIKEYENIM01アイウエオカキクケコサシスセソタチツテトBCDEFGHIJKL';
  const cols = Math.floor(canvas.width / 18);
  const drops = Array(cols).fill(1);
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  matrixInterval = setInterval(() => {
    ctx.fillStyle = 'rgba(0,0,0,0.05)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    drops.forEach((y, i) => {
      const c = chars[Math.floor(Math.random() * chars.length)];
      const bright = Math.random() > .97;
      ctx.fillStyle = bright ? '#fff' : i % 7 === 0 ? '#93c5fd' : '#60a5fa';
      ctx.font = '14px Orbitron,monospace';
      ctx.fillText(c, i * 18, y * 18);
      if (y * 18 > canvas.height && Math.random() > .97) drops[i] = 0;
      drops[i]++;
    });
  }, 45);
}
function closeMatrix() {
  document.getElementById('matrix-overlay').style.display = 'none';
  if (matrixInterval) { clearInterval(matrixInterval); matrixInterval = null; }
}

/* =========================================================
   KONAMI CODE SECRET
========================================================= */
const konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
let konamiIdx = 0;
document.addEventListener('keydown', e => {
  if (e.keyCode === konami[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === konami.length) {
      konamiIdx = 0;
      openMatrix();
      setTimeout(() => {
        const el = document.querySelector('#matrix-overlay div div:first-child');
        if (el) el.textContent = '🎮 CHEAT CODE ACTIVATED!';
      }, 200);
    }
  } else { konamiIdx = 0; }
});

/* =========================================================
   FLOATING DOCK
========================================================= */
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}
// Hide dock while in matrix




