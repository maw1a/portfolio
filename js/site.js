/* Page behaviour: entrances, words filling in, top bar, denim patch, loading the drink */
{
const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));

// things rise in as they arrive
const seen = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); seen.unobserve(e.target); } }),{rootMargin:'99999px 0px -12% 0px'});
document.querySelectorAll('.rise').forEach(e => seen.observe(e));

// the burnt word stands on the same line as the words beside it: find where its letters end
const hot = $('.hot img');
const sit = () => { try{
  const c = document.createElement('canvas'), w = c.width = 90, h = c.height = 103, x = c.getContext('2d'); x.drawImage(hot,0,0,w,h);
  const d = x.getImageData(0,0,w,h).data, rows = Array(h).fill(0); for(let i=0;i<w*h;i++) rows[Math.floor(i/w)] += (d[i*4]+2*d[i*4+1])*d[i*4+3];
  const most = Math.max(...rows); let y = h-1; while(y>0 && rows[y]<most*.4) y--;
  if(most) hot.parentNode.style.setProperty('--base',((h-1-y)/h).toFixed(3));
}catch(e){} };
if(hot.complete && hot.naturalWidth) sit(); else hot.addEventListener('load',sit);

// the burn heading plays once, when most of it is on screen and its picture is ready
const lit = new IntersectionObserver(([e]) => { if(e.isIntersecting && e.intersectionRatio >= .6){ e.target.classList.add('in'); lit.disconnect(); } },{rootMargin:'99999px 0px 0px 0px',threshold:.6});
hot.decode().catch(() => {}).then(() => lit.observe(hot.parentNode));


// load the drink shortly before it is reached
const glass = $('#glass');
const near = new IntersectionObserver(([e]) => { if(e.isIntersecting){ near.disconnect(); const s=document.createElement('script'); s.src=document.body.dataset.drink; document.body.append(s); } },{rootMargin:'1400px'});
near.observe(glass);

// the preview nearest the middle of the screen shows in colour
const mid = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on',e.isIntersecting)),{rootMargin:'-42% 0px -42% 0px'});
if(!matchMedia('(hover:hover)').matches) document.querySelectorAll('.job').forEach(e => mid.observe(e));

// companies: on phones, one and a half to start with and the rest after "Show all". wider screens list them all
const list = $('.list'), peek = $('.peek'), rest = [...list.children].slice(1);
const cut = () => { list.style.setProperty('--one',rest[0].offsetTop-list.children[0].offsetTop+'px'); list.style.setProperty('--half',rest[0].offsetHeight/2+'px'); };
const sizes = new ResizeObserver(cut); [list.children[0],rest[0]].forEach(e => sizes.observe(e));
const phone = matchMedia('(max-width:599px)'); let all = false;
const fold = () => { const on = phone.matches && !all; list.classList.toggle('shut',on); peek.hidden = !on; rest.forEach(e => e.inert = on); };
cut(); fold(); phone.addEventListener('change',fold);
$('.peek .btn').addEventListener('click',() => {
  const from = list.offsetHeight; sizes.disconnect(); all = true; fold();
  rest[0].querySelector('a').focus({preventScroll:true});
  if(!calm){ list.animate([{height:from+'px',overflow:'clip'},{height:list.offsetHeight+'px',overflow:'clip'}],{duration:800,easing:'cubic-bezier(.2,.8,.2,1)'}); rest[0].animate([{opacity:.35},{opacity:1}],{duration:500,easing:'ease-out'}); }
});

// about: one span per word, so they can fill in with the scroll
const fill = $('#fill'); let words = [];
if(!calm){ const t = fill.textContent.split(' '); fill.textContent = ''; words = t.map((w,i) => { const s = document.createElement('i'); s.textContent = w; fill.append(s, i<t.length-1?' ':''); return s; }); }

// scroll: words fill, denim swing
const patch = $('.patch img'), cover = $('.cover'), frog = $('.frog');
let was = scrollY, ticking = false, push = 0;
function onScroll(){
  ticking = false; const y = scrollY, d = y-was;
  if(Math.abs(d)>4) was = y;
  if(!calm){
    const f = frog.getBoundingClientRect(); frog.style.setProperty('--o',clamp((innerHeight*.86-f.top)/(f.height+innerHeight*.3),.16,1).toFixed(2));   // same pace as the words, without moving
    const r = fill.getBoundingClientRect(); if(r.top < innerHeight*1.2 && r.bottom > -200){ const p = clamp((innerHeight*.86-r.top)/(r.height+innerHeight*.3),0,1)*(words.length+6); words.forEach((w,i) => w.style.setProperty('--o',clamp((p-i)/6,.16,1).toFixed(2))); }
    push = clamp(push+d*.025,-4,4); wake(); }
}
addEventListener('scroll',() => { if(!ticking){ ticking = true; requestAnimationFrame(onScroll); } },{passive:true});

// denim patch: hangs like cloth, swings with the scroll, tilts towards the pointer
let ang=0, vel=0, tx=0, ty=0, rx=0, ry=0, run=0;
function hang(){
  vel += (push-ang)*.045 - vel*.06; ang += vel; push *= .9; rx += (tx-rx)*.1; ry += (ty-ry)*.1;
  patch.style.setProperty('--swing',ang.toFixed(3)+'deg'); patch.style.setProperty('--rx',rx.toFixed(2)+'deg'); patch.style.setProperty('--ry',ry.toFixed(2)+'deg'); patch.style.setProperty('--lit',(1+ry*-.012+rx*.01).toFixed(3));
  run = Math.abs(vel)+Math.abs(ang)+Math.abs(tx-rx)+Math.abs(ty-ry)+Math.abs(push) > .02 ? requestAnimationFrame(hang) : 0;
}
let hanging = false; new IntersectionObserver(([e]) => hanging = e.isIntersecting).observe(patch);
const wake = () => { if(hanging && !run) run = requestAnimationFrame(hang); };
if(!calm){
  const box = $('.patch');
  box.addEventListener('pointermove',e => { const r=box.getBoundingClientRect(); ty=((e.clientX-r.left)/r.width-.5)*18; tx=(.5-(e.clientY-r.top)/r.height)*14; hanging=true; wake(); });
  box.addEventListener('pointerleave',() => { tx=ty=0; push=vel>0?2:-2; wake(); });
}
onScroll();
}
