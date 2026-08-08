(function(){
  // preloader
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('preloader').classList.add('hide'), 300);
  });
 
  // AOS init
  AOS.init({ duration: 700, once: true, offset: 60 });
 
  // navbar scroll state
  const nav = document.getElementById('mainNav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
  document.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
 
  // active link highlight
  const sections = ['about','courses','mentors','pricing','faq','contact'].map(id => document.getElementById(id));
  const links = Array.from(document.querySelectorAll('#navMenu .nav-link[href^="#"]'));
  function setActive(){
    let cur = null;
    sections.forEach(s => { if(s && window.scrollY + 140 >= s.offsetTop) cur = s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+cur));
  }
  document.addEventListener('scroll', setActive, {passive:true});
  setActive();
 
  // animated counters
  const counters = document.querySelectorAll('[data-count]');
  const cIO = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const dur = 1500;
      const start = performance.now();
      function step(now){
        const p = Math.min((now-start)/dur, 1);
        const eased = 1 - Math.pow(1-p, 3);
        el.textContent = Math.round(eased*target).toLocaleString() + suffix;
        if(p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      cIO.unobserve(el);
    });
  }, {threshold:0.5});
  counters.forEach(el => cIO.observe(el));
 
  // typewriter code effect in hero
  const codeLines = [
    { t: 'const ', c: 'c1' }, { t: 'career', c: '' }, { t: ' = ', c: '' }, { t: 'new ', c: 'c1' }, { t: 'Skillset', c: 'c3' }, { t: '();\n', c: '' },
    { t: '\ncareer', c: '' }, { t: '.learn(', c: '' }, { t: "'javascript'", c: 'c2' }, { t: ');\n', c: '' },
    { t: 'career', c: '' }, { t: '.build(', c: '' }, { t: "'real projects'", c: 'c2' }, { t: ');\n', c: '' },
    { t: 'career', c: '' }, { t: '.getMentor(', c: '' }, { t: "'1:1'", c: 'c2' }, { t: ');\n\n', c: '' },
    { t: '// ', c: 'c4' }, { t: 'ship it →\n', c: 'c4' },
    { t: 'career', c: '' }, { t: '.deploy();\n\n', c: '' },
    { t: 'console', c: 'c1' }, { t: '.log(', c: '' }, { t: "'Hired ", c: 'c2' }, { t: '✓', c: 'c3' }, { t: "'", c: 'c2' }, { t: ');', c: '' }
  ];
  const typedEl = document.getElementById('typedCode');
  let li = 0, ci = 0;
  function typeStep(){
    if(li >= codeLines.length) return;
    const line = codeLines[li];
    if(ci === 0){
      const span = document.createElement('span');
      if(line.c) span.className = line.c;
      span.dataset.full = line.t;
      span.textContent = '';
      typedEl.appendChild(span);
    }
    const span = typedEl.lastChild;
    const full = span.dataset.full;
    ci++;
    span.textContent = full.slice(0, ci);
    if(ci >= full.length){ li++; ci = 0; setTimeout(typeStep, 40); }
    else setTimeout(typeStep, 18);
  }
  setTimeout(typeStep, 900);
 
  // back to top
  const backToTop = document.getElementById('backToTop');
  document.addEventListener('scroll', () => backToTop.classList.toggle('show', window.scrollY > 500), {passive:true});
  backToTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
 
  // contact form validation
  const form = document.getElementById('contactForm');
  const msgBox = document.getElementById('contactMsg');
  form.addEventListener('submit', () => {
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if(!name || !validEmail){
      msgBox.textContent = 'Please enter your name and a valid email address.';
      msgBox.style.color = '#E85D42';
      shakeEl(form);
      return;
    }
    msgBox.textContent = "Thanks! We'll reach out within one business day.";
    msgBox.style.color = '#00C08B';
    form.reset();
    burstConfetti();
  });
  function shakeEl(el){
    el.animate([
      {transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}
    ], {duration:300});
  }
 
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 
  // ============ SCROLL PROGRESS BAR ============
  const progressBar = document.getElementById('progressBar');
  function updateProgress(){
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (doc.scrollTop/max)*100 : 0;
    progressBar.style.width = pct + '%';
  }
  document.addEventListener('scroll', updateProgress, {passive:true});
  updateProgress();
 
  // ============ HERO PARTICLE FIELD ============
  const pCanvas = document.getElementById('particleCanvas');
  const pCtx = pCanvas.getContext('2d');
  const heroEl = document.querySelector('.hero-pc');
  let particles = [];
  function sizeCanvas(){
    pCanvas.width = heroEl.offsetWidth;
    pCanvas.height = heroEl.offsetHeight;
  }
  function makeParticles(){
    const count = Math.round((pCanvas.width * pCanvas.height) / 32000);
    particles = Array.from({length: Math.min(count, 70)}, () => ({
      x: Math.random()*pCanvas.width,
      y: Math.random()*pCanvas.height,
      r: Math.random()*1.8 + 0.6,
      vy: Math.random()*0.3 + 0.08,
      vx: (Math.random()-0.5)*0.2,
      hue: Math.random() > 0.5 ? '70,64,222' : '255,176,32',
      o: Math.random()*0.35 + 0.12
    }));
  }
  function drawParticles(){
    pCtx.clearRect(0,0,pCanvas.width,pCanvas.height);
    particles.forEach((p,i) => {
      p.y -= p.vy; p.x += p.vx;
      if(p.y < -10){ p.y = pCanvas.height+10; p.x = Math.random()*pCanvas.width; }
      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      pCtx.fillStyle = `rgba(${p.hue},${p.o})`;
      pCtx.fill();
      // connecting lines for a subtle "network" feel
      for(let j=i+1; j<particles.length; j++){
        const q = particles[j];
        const d = Math.hypot(p.x-q.x, p.y-q.y);
        if(d < 90){
          pCtx.beginPath();
          pCtx.moveTo(p.x,p.y); pCtx.lineTo(q.x,q.y);
          pCtx.strokeStyle = `rgba(70,64,222,${0.08*(1-d/90)})`;
          pCtx.lineWidth = 1;
          pCtx.stroke();
        }
      }
    });
    requestAnimationFrame(drawParticles);
  }
  if(!reducedMotion){
    sizeCanvas(); makeParticles(); drawParticles();
    window.addEventListener('resize', () => { sizeCanvas(); makeParticles(); });
  }
 
  // ============ CARD SPOTLIGHT / TILT ============
  const tiltCards = document.querySelectorAll('.feature-card, .pricing-card, .course-card, .mentor-card');
  if(!reducedMotion && window.matchMedia('(pointer:fine)').matches){
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left)/rect.width;
        const relY = (e.clientY - rect.top)/rect.height;
        card.style.setProperty('--mx', (relX*100)+'%');
        card.style.setProperty('--my', (relY*100)+'%');
        const rotX = (relY-0.5) * -6;
        const rotY = (relX-0.5) * 6;
        card.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }
 
  // ============ MAGNETIC BUTTONS ============
  const magnetic = document.querySelectorAll('.btn-brand, .btn-amber');
  if(!reducedMotion && window.matchMedia('(pointer:fine)').matches){
    magnetic.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - rect.left) - rect.width/2;
        const relY = (e.clientY - rect.top) - rect.height/2;
        btn.style.transform = `translate(${relX*0.18}px, ${relY*0.35}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }
 
  // ============ GALLERY LIGHTBOX ============
  const lightbox = document.getElementById('lightbox');
  const lbContent = lightbox.querySelector('.lb-content');
  const lbClose = lightbox.querySelector('.lb-close');
  document.querySelectorAll('.gal-item').forEach(item => {
    item.style.cursor = 'zoom-in';
    item.addEventListener('click', () => {
      const svg = item.querySelector('svg').cloneNode(true);
      const capText = item.querySelector('.ov span') ? item.querySelector('.ov span').textContent : '';
      lbContent.innerHTML = '';
      lbContent.appendChild(svg);
      let cap = lightbox.querySelector('.lb-cap');
      if(!cap){ cap = document.createElement('div'); cap.className = 'lb-cap'; lightbox.querySelector('.lb-inner').appendChild(cap); }
      cap.textContent = capText;
      lightbox.classList.add('show');
    });
  });
  function closeLightbox(){ lightbox.classList.remove('show'); }
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeLightbox(); });
 
  // ============ CONFETTI BURST (on successful form submit) ============
  const confettiCanvas = document.getElementById('confettiCanvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  function burstConfetti(){
    if(reducedMotion) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    const colors = ['#4640DE','#FFB020','#00C08B','#8B7CFF'];
    const pieces = Array.from({length: 90}, () => ({
      x: confettiCanvas.width/2,
      y: confettiCanvas.height/2,
      vx: (Math.random()-0.5) * 14,
      vy: (Math.random()-1.4) * 14,
      size: Math.random()*6+4,
      color: colors[Math.floor(Math.random()*colors.length)],
      rot: Math.random()*360,
      vr: (Math.random()-0.5)*12,
      life: 0
    }));
    function frame(){
      confettiCtx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
      let alive = false;
      pieces.forEach(p => {
        p.life++;
        p.vy += 0.35;
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if(p.life < 110){
          alive = true;
          confettiCtx.save();
          confettiCtx.translate(p.x,p.y);
          confettiCtx.rotate(p.rot*Math.PI/180);
          confettiCtx.fillStyle = p.color;
          confettiCtx.globalAlpha = Math.max(0, 1 - p.life/110);
          confettiCtx.fillRect(-p.size/2,-p.size/2,p.size,p.size);
          confettiCtx.restore();
        }
      });
      if(alive) requestAnimationFrame(frame);
      else confettiCtx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
    }
    requestAnimationFrame(frame);
  }
})();
