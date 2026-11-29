(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '✕' : '☰';
  });
  document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
    if(menu) menu.textContent = '☰';
  }));

  const filters = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.project-card');
  filters.forEach(button => button.addEventListener('click', () => {
    const target = button.dataset.filter;
    filters.forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
    cards.forEach(card => { card.hidden = target !== 'all' && card.dataset.category !== target; });
  }));

  if ('IntersectionObserver' in window) {
    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
      }
    }, {rootMargin:'-30% 0px -50% 0px'});
    sections.forEach(section => observer.observe(section));
  }

  const canvas = document.getElementById('starfield');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stars = [], width = 0, height = 0, frame = 0;
  let pointerX = 0, pointerY = 0;
  const rand = (n) => { const x = Math.sin(n * 127.1 + 33.7) * 43758.5453; return x - Math.floor(x); };
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
    canvas.style.width = width+'px'; canvas.style.height = height+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count = Math.min(250,Math.floor(width*height/4200));
    stars = Array.from({length:count}, (_,i) => ({x:rand(i+1)*width,y:rand(i+1511)*height,r:.35+rand(i+13)*1.25,a:.22+rand(i+991)*.65,p:rand(i+97)*Math.PI*2,depth:.2+rand(i+331)}));
  }
  function draw() {
    ctx.clearRect(0,0,width,height);frame++;
    stars.forEach((s,i)=>{
      const pulse = reduced ? 1 : (.81+.19*Math.sin(frame*.012+s.p));
      const x = s.x + pointerX*s.depth*6, y = s.y + pointerY*s.depth*6;
      ctx.beginPath();ctx.arc(x,y,s.r,0,Math.PI*2);
      ctx.fillStyle = i%10===0 ? `rgba(188,144,255,${s.a*pulse})` : `rgba(232,231,255,${s.a*pulse})`;
      ctx.fill();
    });
    if (!reduced && !document.hidden) requestAnimationFrame(draw);
  }
  window.addEventListener('resize',()=>{resize();if(reduced)draw();},{passive:true});
  window.addEventListener('pointermove',e=>{pointerX=(e.clientX/Math.max(width,1)-.5)*2;pointerY=(e.clientY/Math.max(height,1)-.5)*2;},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden && !reduced)requestAnimationFrame(draw);});
  resize();draw();
})();
