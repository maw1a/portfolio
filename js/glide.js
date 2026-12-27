/* Smooth, gliding scroll (Lenis), and on the main page a soft snap.
   Mouse and trackpad only: phones and tablets keep their own scroll, with a light snap set in css/site.css.
   Off for anyone whose device asks for less motion. */
if(window.Lenis && !matchMedia('(prefers-reduced-motion:reduce)').matches){
  const GLIDE = .085;       // how quickly the page catches up: smaller = longer glide
  const PAUSE = 180;        // snap this many ms after the last turn of the wheel
  const REACH = .3;         // snap only when a resting place is this close, in screen heights
  const NUDGE = 40;         // px of overshoot it quietly corrects
  const SNAP_SECONDS = 1.1;
  const STOPS = '.cover,.about,.burn,.job,.contact,.last,.foot';   // things worth stopping at

  const menuOpen = () => document.documentElement.classList.contains('menu-open');
  const glide = new Lenis({autoRaf:true, lerp:GLIDE, anchors:true, smoothKeyboard:true, stopInertiaOnNavigate:true, prevent:menuOpen});

  const stops = [...document.querySelectorAll('body:not(.long) :is('+STOPS+')')];
  const topOf = e => { let y = 0; for(; e; e = e.offsetParent) y += e.offsetTop; return y; };   // ignores entrance animations
  // where the page rests for each stop: centred under the header if it fits, otherwise its top edge just under the header
  const rests = () => { const bar = 70, room = innerHeight-bar;
    return stops.map(e => { const h = e.offsetHeight, y = topOf(e)-bar; return Math.min(Math.max(Math.round(h < room ? y-(room-h)/2 : y),0),glide.limit); }); };

  // only ever glides on in the direction of travel, so a small turn of the wheel never pulls you back
  let timer = 0, way = 1;
  const settle = () => {
    if(menuOpen()) return;
    const here = glide.targetScroll, ahead = rests().map(y => (y-here)*way).filter(d => d > -NUDGE && d < innerHeight*REACH);
    if(!ahead.length) return;
    const gap = ahead.reduce((a,b) => Math.abs(b) < Math.abs(a) ? b : a);
    if(Math.abs(gap) > 2) glide.scrollTo(here+gap*way,{duration:SNAP_SECONDS,easing:t => 1-Math.pow(1-t,4)});
  };
  if(stops.length) glide.on('virtual-scroll',({event,deltaY}) => { clearTimeout(timer); if(event.type === 'wheel' && !event.ctrlKey && deltaY){ way = Math.sign(deltaY); timer = setTimeout(settle,PAUSE); } });
}
