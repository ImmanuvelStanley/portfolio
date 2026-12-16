// A rotating bundle of light trails. Geometry stays in a 720-unit square.
(() => {
  'use strict';
  // Mount after the shared script has initialized the diagnostic lab.
  const pauseButton = document.querySelector('.motion');
  const canvas = document.createElement('canvas');
  canvas.id = 'orbit';
  canvas.setAttribute('aria-hidden','true');
  pauseButton.before(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {sin,cos,PI} = Math;
  const tau = PI*2;
  let frame=0, visible=true, elapsed=0, previous=0, ink, dark;
  let targetX=0, targetY=0, tiltX=0, tiltY=0;
  const size=720;
  const motes=Array.from({length:580}, () => ({
    x:Math.random()*size, y:Math.random()*size,
    r:Math.random()**4*1.25+.35, phase:Math.random()*tau
  }));
  const count=192;
  const ring=Array.from({length:count},(_,i)=>{
    const a=i*tau/count;
    return {a,x:cos(a),y:sin(a)};
  });

  function palette(){
    dark=document.documentElement.dataset.theme==='dark';
    ink=ctx.createLinearGradient(-220,180,205,-185);
    const colors=dark?['#235cff','#3786ff','#8c59ff','#da65ff','#ffe6ff']:
      ['#1445ee','#1768fa','#6033e7','#9f30f0','#e331a2'];
    colors.forEach((c,i)=>ink.addColorStop(i/4,c));
    draw();
  }

  function satellite(angle,ratio,t,front){
    ctx.save();
    ctx.rotate(angle);
    ctx.strokeStyle=dark?'#cec5ff':'#664acf';
    ctx.globalAlpha=front ? .37 : .19;
    ctx.lineWidth=.9;
    ctx.beginPath();
    ctx.ellipse(0,0,341,ratio,0,front?0:PI,front?PI:tau);
    ctx.stroke();
    if ((sin(t)>0)===front){
      const x=341*cos(t),y=ratio*sin(t);
      const glow=ctx.createRadialGradient(x,y,0,x,y,20);
      glow.addColorStop(0,dark?'#b489ff':'#8052f8');
      glow.addColorStop(1,'#885aff00');
      ctx.globalAlpha=.85;
      ctx.fillStyle=glow;
      ctx.fillRect(x-20,y-20,40,40);
      ctx.globalAlpha=1;
      ctx.fillStyle=dark?'white':'#602eff';
      ctx.beginPath();
      ctx.arc(x,y,3.6,0,tau);
      ctx.fill();
    }
    ctx.restore();
  }

  function draw(){
    const t=elapsed*.00036;
    ctx.clearRect(0,0,size,size);
    ctx.save();
    ctx.fillStyle=dark?'#e4daff':'#7441ce';
    for(const p of motes){
      const distance=Math.hypot(p.x-360,p.y-360);
      ctx.globalAlpha=Math.max(0,Math.min(1,(360-distance)/70))*(.42+.33*sin(p.phase+t*2));
      ctx.fillRect(p.x+sin(t+p.phase)*5,p.y+cos(t+p.phase)*7,p.r,p.r);
    }
    ctx.translate(360,360);
    const angle=-.48+tiltX*.18+.06*sin(t);
    satellite(angle,90,t*.8+.42,false);
    satellite(angle-1.31,157,3.93-t*.55,false);

    // Precompute the moving centreline and local axes once per frame.
    const pitch=.83+sin(t*.84)*.15+tiltY*.36;
    const cp=cos(pitch),sp=sin(pitch);
    for(const p of ring){
      const phase=2*p.a-t+tiltX;
      p.radius=182+24*cos(3*p.a+t*.64);
      p.height=103*sin(phase);
      p.u=cos(1.5*p.a+t*.51);
      p.v=sin(1.5*p.a+t*.51);
    }
    ctx.save();
    ctx.rotate(-.37+.13*cos(t*.5)+tiltX*.25);
    ctx.globalCompositeOperation=dark?'lighter':'source-over';
    ctx.strokeStyle=ink;
    ctx.fillStyle=ink;
    const strands=canvas.width<490?84:124;
    for(let i=0;i<strands;i++){
      const a=tau*i/strands;
      const u=103*cos(a),v=46*sin(a);
      ctx.beginPath();
      for(const p of ring){
        const radius=p.radius+u*p.u-v*p.v;
        const height=p.height+u*p.v+v*p.u;
        const x=radius*p.x, y=radius*p.y*cp-height*sp;
        ctx.lineTo(x,y);
      }
      // The half twist joins the opposite strand at the seam.
      const start=ring[0];
      ctx.lineTo(start.radius-u*start.u+v*start.v,-(start.height-u*start.v-v*start.u)*sp);
      ctx.globalAlpha=(dark ? .39 : .36)*(.75+.24*sin(a*7+t))*(i%9===0?1.8:1);
      ctx.lineWidth=i%9===0?1.65:1.05;
      ctx.stroke();
    }
    ctx.restore();
    satellite(angle,90,t*.8+.42,true);
    satellite(angle-1.31,157,3.93-t*.55,true);
    ctx.restore();
  }
  function tick(now){
    if(!previous || now-previous>=32){
      elapsed+=previous?Math.min(65,now-previous):0;
      previous=now;
      tiltX+=(targetX-tiltX)*.08;
      tiltY+=(targetY-tiltY)*.08;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function refresh(){
    cancelAnimationFrame(frame);
    previous=0;
    if(visible && !document.hidden && motion())frame=requestAnimationFrame(tick);
    else draw();
  }
  function resize(){
    const pixels=Math.min(1440,Math.ceil(canvas.clientWidth*Math.min(2,devicePixelRatio)));
    canvas.width=canvas.height=pixels;
    ctx.setTransform(pixels/size,0,0,pixels/size,0,0);
    palette();
  }
  canvas.addEventListener('pointermove',event=>{
    if(!motion() || event.pointerType==='touch')return;
    const box=canvas.getBoundingClientRect();
    targetX=(event.clientX-box.left)/box.width*2-1;
    targetY=(event.clientY-box.top)/box.height*2-1;
  });
  canvas.addEventListener('pointerleave',()=>{targetX=targetY=0});
  function syncMotion(){
    pauseButton.hidden=reduced.matches;
    const label=motion()?'Pause animations':'Play animations';
    pauseButton.setAttribute('aria-label',label);
    pauseButton.title=label;
    refresh();
  }
  pauseButton.addEventListener('click',()=>{
    html.classList.toggle('paused');
    remember('portfolioMotion',motion()?'on':'off');
    updateMotion();
    syncMotion();
  });
  reduced.addEventListener('change',syncMotion);
  document.addEventListener('visibilitychange',refresh);
  theme.addEventListener('click',palette);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    refresh();
  }).observe(canvas);
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize',resize);
  resize();
  syncMotion();
})();
