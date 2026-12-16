'use strict';
const $ = (q, root=document) => root.querySelector(q);
const all = (q, root=document) => [...root.querySelectorAll(q)];
const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const motion = () => !reduced.matches && !html.classList.contains('paused');
const remember = (key, value) => { try { localStorage.setItem(key, value) } catch {} };
const theme = $('.theme');
function themeLabel(){
  theme.setAttribute('aria-label',html.dataset.theme==='dark'?'Use light theme':'Use dark theme');
}
themeLabel();
theme.onclick = () => {
  html.dataset.theme = html.dataset.theme==='dark'?'light':'dark';
  remember('portfolioTheme',html.dataset.theme);
  themeLabel();
};

const menu = $('button.menu');
const nav = $('nav');
function toggleMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  if(open) $('a',nav).focus({preventScroll:true});
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => {if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && nav.classList.contains('open')){toggleMenu(false);menu.focus()}
});
document.addEventListener('focusin',e=>{
  if(nav.classList.contains('open')&&!$('header').contains(e.target))toggleMenu(false);
});
const bar = $('header');
const progress = $('.progress');
const scrollTimeline = CSS.supports('animation-timeline: scroll(root block)');
const sections = all('nav a[href^="#"]').map(link=>({link,section:$(link.hash)})).filter(item=>item.section);
const contactLink = sections.find(item=>item.link.hash==='#contact')?.link;
let last, ticking=false, viewHeight=0, scrollRange=0, stuck=false;

// Cache document coordinates, including changes from filters, details and fonts.
function measurePage(){
  viewHeight=innerHeight;
  scrollRange=Math.max(1,html.scrollHeight-viewHeight);
  const y=scrollY;
  for(const item of sections)item.top=item.section.getBoundingClientRect().top+y;
  syncNavigation();
}
function syncNavigation(){
  const y=scrollY;
  const threshold=y+viewHeight*.34;
  let current;
  for(const item of sections)if(item.top<threshold)current=item.link;
  if(contactLink && y>=scrollRange-4)current=contactLink;
  if(stuck!==(y>10)){
    stuck=y>10;
    bar.classList.toggle('stuck',stuck);
  }
  if(!scrollTimeline || !motion()){
    progress.style.transform='scaleX('+Math.min(1,Math.max(0,y/scrollRange))+')';
  }
  if(current!==last){
    last?.removeAttribute('aria-current');
    current?.setAttribute('aria-current','location');
    last=current;
  }
}
function queueNavigation(){
  if(ticking)return;
  ticking=true;
  requestAnimationFrame(()=>{
    ticking=false;
    syncNavigation();
  });
}
measurePage();
addEventListener('scroll',queueNavigation,{passive:true});
addEventListener('resize',measurePage);
addEventListener('pageshow',measurePage);
if('ResizeObserver' in window){
  const layout = new ResizeObserver(measurePage);
  layout.observe(document.body);
  for(const {section} of sections)layout.observe(section);
}else{
  addEventListener('load',measurePage);
  document.addEventListener('toggle',measurePage,true);
  document.addEventListener('click',()=>requestAnimationFrame(measurePage));
}
const hero=$('#hero');
if(hero && 'IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
    hero.classList.toggle('out-of-view',!entry.isIntersecting);
  },{rootMargin:'60px 0px'}).observe(hero);
}

// The title itself stays stationary as a hit target; only its inner lines move.
const heroName = $('.hero-name');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
let resetName = () => {};
if(heroName){
  const words=all('.name-word',heroName);
  let frame=0, pointer=null;
  resetName=()=>{
    if(frame)cancelAnimationFrame(frame);
    frame=0;pointer=null;
    heroName.classList.remove('name-active');
    heroName.style.removeProperty('--name-x');
    heroName.style.removeProperty('--name-y');
    for(const word of words){
      word.style.removeProperty('--spot-x');
      word.style.removeProperty('--spot-y');
    }
  };
  const paint=()=>{
    frame=0;
    if(!pointer || !motion() || !finePointer.matches){resetName();return}
    const {x,y}=pointer;
    const bounds=heroName.getBoundingClientRect();
    if(!bounds.width || !bounds.height)return;
    const clamp=v=>Math.max(-1,Math.min(1,v));
    heroName.style.setProperty('--name-x',clamp((x-bounds.left)/bounds.width*2-1)*6+'px');
    heroName.style.setProperty('--name-y',clamp((y-bounds.top)/bounds.height*2-1)*5+'px');
    for(const word of words){
      const box=word.getBoundingClientRect();
      word.style.setProperty('--spot-x',x-box.left+'px');
      word.style.setProperty('--spot-y',y-box.top+'px');
    }
    heroName.classList.add('name-active');
  };
  heroName.addEventListener('pointermove',e=>{
    if(!motion() || !finePointer.matches || e.pointerType==='touch')return;
    pointer={x:e.clientX,y:e.clientY};
    if(!frame)frame=requestAnimationFrame(paint);
  },{passive:true});
  heroName.addEventListener('pointerleave',resetName);
  heroName.addEventListener('pointercancel',resetName);
  finePointer.addEventListener('change',resetName);
  addEventListener('blur',resetName);
  addEventListener('scroll',resetName,{passive:true});
}

const ribbon = $('.ribbon');
if(ribbon){
  // Tap to reveal the technologies. Pointer movement tilts the ribbon.
  ribbon.onclick=()=>{
    const show=ribbon.getAttribute('aria-pressed')!=='true';
    ribbon.setAttribute('aria-pressed',String(show));
    ribbon.setAttribute('aria-label',show?'Hide technology names: React, TypeScript, Python':'Show technology names');
  };
  ribbon.onpointermove=e=>{
    if(!motion() || e.pointerType==='touch')return;
    const box=ribbon.getBoundingClientRect();
    ribbon.style.setProperty('--tilt',(0.5-(e.clientY-box.top)/box.height)*13+'deg');
    ribbon.style.setProperty('--turn',((e.clientX-box.left)/box.width-0.5)*15+'deg');
  };
  ribbon.onpointerleave=()=>ribbon.removeAttribute('style');
}
// Give each content group a short entrance when it comes into view.
const effects = [
  ['.filters, .sub .links, .sub .actions, .sub .back', 'settle'],
  ['.summary h3, .brief h3, .modal-inner h3', 'slide'],
  ['.summary p, .sub p, .lab p, .brief p, .modal-inner p', 'enter'],
  ['.skill .tags li, .summary .tags li, .brief .tags li, .demo label', 'pop'],
  ['.meta, .summary .links > *, .textlink, .email', 'sweep'],
  ['form label, form button, .scope, .demo', 'fieldIn'],
  ['.timeline strong, .timeline p', 'slide'],
  ['.social a, footer .wrap > span, footer .wrap > a', 'settle']
];
if('IntersectionObserver' in window){
  const reveal = new IntersectionObserver(entries => {
    let stagger=0;
    for(const {target:el,isIntersecting} of entries){
      if(!isIntersecting)continue;
      reveal.unobserve(el);
      if(!motion() || el.matches(':focus-within'))continue;
      const fx=el.dataset.fx;
      el.style.setProperty('--fx',fx==='rise'?'enter':fx);
      el.style.setProperty('--delay',Math.min(4,stagger++)*30+'ms');
      el.classList.add('played');
      const finish=event=>{
        if(event.target!==el)return;
        el.classList.remove('played');
        el.removeEventListener('animationend',finish);
        el.removeEventListener('animationcancel',finish);
      };
      el.addEventListener('animationend',finish);
      el.addEventListener('animationcancel',finish);
    }
  },{rootMargin:'80px 0px 96px',threshold:0});
  for(const [selector,fx] of effects) {
    all(selector).forEach(el=>{if(!el.dataset.fx)el.dataset.fx=fx});
  }
  all('[data-fx]').forEach(el=>reveal.observe(el));
}

const filters=all('[data-filter]');
for(const filter of filters) filter.onclick=()=>{
  const key=filter.dataset.filter;
  filters.forEach(f=>f.setAttribute('aria-pressed',String(f===filter)));
  for(const card of all('.project')){
    card.hidden=key!=='all'&&!card.dataset.kind.includes(key);
    if(!card.hidden&&motion())card.animate([{opacity:.4,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
  }
};
function showCase(key){
  const dialog=document.getElementById('case-'+key);
  if(!(dialog instanceof HTMLDialogElement))return;
  $('dialog[open]')?.close();
  dialog.showModal();
  dialog.scrollTop=0;
}
all('[data-open]').forEach(btn=>btn.onclick=()=>showCase(btn.dataset.open));
all('[data-next]').forEach(btn=>btn.onclick=()=>showCase(btn.dataset.next));
for(const dialog of all('dialog')){
  $('.dismiss',dialog).onclick=()=>dialog.close();
  dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const b=dialog.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) dialog.close();
  };
}
if(location.hash.startsWith('#case-') && $('#projects')){
  $('#projects').scrollIntoView({behavior:'instant'});
  showCase(location.hash.slice(6));
  history.replaceState(null,'','#projects');
}
if($('.demo')){
  $('.demo').oninput=()=>{
    const sample=$('#sample'),hex=$('#samplecolor').value;
    sample.textContent=$('#sampletext').value||'Button';
    sample.style.padding=$('#samplepad').value+'px 18px';
    sample.style.background=hex;
    const [r,g,b]=hex.slice(1).match(/../g).map(c=>parseInt(c,16));
    sample.style.color=(r*299+g*587+b*114)>140000?'#080e1e':'white';
  };
}

const form=$('#message');
if(form){
  const email=$('.email a').textContent;
  $('#copy').onclick=async()=>{
    try{await navigator.clipboard.writeText(email);$('#copied').textContent='Email address copied.'}
    catch{const range=document.createRange();range.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(range);$('#copied').textContent='Select Copy to save the address.'}
  };
  const EMAILJS_CONFIG = {
        serviceId: 'service_83sfj9i',
        templateId: 'template_gzvcsyn',
        publicKey: 'xg4j8v9Zazc16qDWn'
      };
  form.onsubmit=async e=>{
    e.preventDefault();
    const btn=$('button',form),status=$('#response');
    if(btn.disabled)return;
    const fields=Object.fromEntries(new FormData(form));
    if(!fields.name.trim()||!fields.message.trim()){status.textContent='Please enter your name and a message.';return}
    const subject='[Portfolio Enquiry] '+fields.reason+' from '+fields.name.trim();
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),15000);
    btn.disabled=true;status.textContent='Sending…';
    try{
      const res=await fetch('https://api.emailjs.com/api/v1.0/email/send',{
        method:'POST',signal:controller.signal,headers:{'Content-Type':'application/json'},
        body:JSON.stringify({service_id:EMAILJS_CONFIG.serviceId,template_id:EMAILJS_CONFIG.templateId,user_id:EMAILJS_CONFIG.publicKey,
          template_params:{name:fields.name.trim(),email:fields.email,inquiry_type:fields.reason,message:fields.message.trim(),subject}})
      });
      if(!res.ok)throw Error('Email service unavailable');
      status.textContent='Message sent. Thank you for getting in touch!';
      form.reset();
    }catch{
      const a=document.createElement('a');
      a.href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(fields.message+'\n\n'+fields.name+' · '+fields.email);
      a.textContent='Open in your email app';
      status.textContent='Couldn’t confirm delivery. ';
      status.append(a);
    }finally{clearTimeout(timer);btn.disabled=false}
  };
}

const canvas=$('canvas');
let refreshScope=()=>{};
if(canvas){
  const pen=canvas.getContext('2d');
  const notes={
    normal:'Normal signal. The two traces move in opposite directions and settle between pulses.',
    noise:'Signal noise. Look for short spikes between the pulses on both lines.',
    loss:'Termination fault. Notice the oscillations immediately after each transition.'
  };
  let mode='normal',frame=0,visible=true,motionUntil=0;
  function plot(time){
    const phase=motion()?Math.floor(time/45):0;
    pen.clearRect(0,0,1200,320);
    pen.lineWidth=1;pen.strokeStyle='#21334c';pen.beginPath();
    for(let x=0;x<=1200;x+=40){pen.moveTo(x,0);pen.lineTo(x,320)}
    for(let y=0;y<=320;y+=40){pen.moveTo(0,y);pen.lineTo(1200,y)}
    pen.stroke();
    for(const dir of [-1,1]){
      pen.strokeStyle=dir<0?'#72e8df':'#ffd084';pen.lineWidth=4;pen.beginPath();
      for(let x=0;x<=1200;x++){
        const t=x+phase,segment=t%200,active=segment<82;
        let v=active?76:0;
        if(mode==='noise')v+=Math.sin(t*3.8)*5+(t%131<6?32:0);
        if(mode==='loss'){
          const dt=active?segment:segment-82;
          v+=Math.sin(dt*.44)*Math.exp(-dt/24)*53;
        }
        pen.lineTo(x,160+dir*(v+6));
      }
      pen.stroke();
    }
    if(motion()&&visible&&time<motionUntil)frame=requestAnimationFrame(plot);
  }
  refreshScope=()=>{cancelAnimationFrame(frame);const now=performance.now();motionUntil=now+4400;plot(now)};
  function select(modeName){
    mode=modeName;
    $('#explain').textContent=notes[mode];
    all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(mode===b.dataset.mode)));
    refreshScope();
  }
  all('[data-mode]').forEach(b=>b.onclick=()=>select(b.dataset.mode));
  select(mode);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refreshScope()}).observe(canvas);
}
function updateMotion(){
  syncNavigation();
  if(!motion()){
    resetName();
    ribbon?.removeAttribute('style');
    all('.played').forEach(el=>el.classList.remove('played'));
  }
  refreshScope();
}
reduced.addEventListener('change',updateMotion);
updateMotion();
