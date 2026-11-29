const nav=document.querySelector('#main-nav');const menu=document.querySelector('#menu-toggle');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.querySelector('#year').textContent=new Date().getFullYear();
const filters=[...document.querySelectorAll('.filter')];const projects=[...document.querySelectorAll('.project-card')];
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});const filter=button.dataset.filter;projects.forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter})}));
const modal=document.querySelector('#interview-modal');const closeModal=document.querySelector('#close-interview');let previousFocus=null;
function openInterview(){previousFocus=document.activeElement;modal.hidden=false;document.body.classList.add('modal-open');closeModal.focus()}
function hideInterview(){modal.hidden=true;document.body.classList.remove('modal-open');previousFocus?.focus()}
document.querySelectorAll('[data-open-interview]').forEach(el=>el.addEventListener('click',e=>{if(e.target.closest('#dismiss-interview'))return;openInterview()}));
closeModal.addEventListener('click',hideInterview);document.querySelector('#modal-later').addEventListener('click',hideInterview);
modal.addEventListener('click',e=>{if(e.target===modal)hideInterview()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)hideInterview();if(e.key==='Tab'&&!modal.hidden){const els=[...modal.querySelectorAll('button,a[href]')];let i=els.indexOf(document.activeElement);if(e.shiftKey&&i===0){e.preventDefault();els.at(-1).focus()}else if(!e.shiftKey&&i===els.length-1){e.preventDefault();els[0].focus()}}});
const float=document.querySelector('#interview-float');const dismiss=document.querySelector('#dismiss-interview');dismiss.addEventListener('click',e=>{e.stopPropagation();float.hidden=true});
// Keep invitation unobtrusive and never auto-open a modal.
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}})},{threshold:.08});document.querySelectorAll('.skill-card,.project-card,.job,.edu-card,.achievement').forEach(el=>{el.classList.add('reveal');observer.observe(el)})}
