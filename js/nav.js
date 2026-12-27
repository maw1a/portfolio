/* Phone menu: the burger in the top bar opens a full-screen list of everything in the header.
   Runs right after the header, before resume.js and site.js, so its links get the same behaviour as the others. */
{
const here = document.currentScript.dataset.here || '', home = here ? 'index.html' : '';   // here: which page this is; empty on the main page
const bar = document.querySelector('.bar');

// solid shapes, the same family as the page and envelope icons
const BURGER = `<svg viewBox="0 0 24 24" aria-hidden="true">
<path class="lid" fill-rule="evenodd" d="M2.5 10.5C2.5 6 6.5 3.5 12 3.5S21.5 6 21.5 10.5ZM7.6 8.2L8.1 8.9L9.5 7.9L9 7.2ZM11.2 6V6.9H12.8V6ZM15 7.2L14.5 7.9L15.9 8.9L16.4 8.2Z"/>
<path class="filling" d="M2 12H22V14C20.3 14 20.3 15.5 18.7 15.5S17 14 15.3 14S13.7 15.5 12 15.5S10.3 14 8.7 14S7 15.5 5.3 15.5S3.7 14 2 14Z"/>
<path class="heel" d="M2.5 17H21.5V18C21.5 19.7 20.2 21 18.5 21H5.5C3.8 21 2.5 19.7 2.5 18Z"/>
<path class="cross" fill="none" d="M5 5L19 19M19 5L5 19"/>
</svg>`;

const ITEMS = [
  ['experience','Experience',`href="${home}#experience"`,'M9 3H15C16.1 3 17 3.9 17 5V7H22V12.5H14V11.5H10V12.5H2V7H7V5C7 3.9 7.9 3 9 3ZM9 5V7H15V5ZM2 14H10V15.5H14V14H22V21H2Z'],
  ['projects','Projects','href="work.html"','M2 4.5H9.5L11.5 7H22V9H2ZM2 10.5H22V20H2Z'],
  ['resume','Resume','data-resume href="Ahmed_Mawia_resume.pdf" download','M4 2H13V9H20V22H4ZM14.5 2L20 7.5H14.5ZM7.5 12.2V13.8H16.5V12.2ZM7.5 16.2V17.8H16.5V16.2Z'],
  ['email','Email','href="mailto:ahmedmawia.dev@gmail.com"','M2 4.5H22V6L12 13.6L2 6ZM2 8.2L12 15.8L22 8.2V19.5H2Z']
];

const BOOK = 'href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0Fi7PEQZPfK4N-TYior8D7bWUsqbrsN1MN9PXZyQ35t0LpebIKDsXsqLVpu2Wi4WnVBHRga_KW" target="_blank" rel="noopener" aria-label="Book a call (opens Google Calendar in a new tab)"';

const button = document.createElement('button');
button.type = 'button'; button.className = 'burger'; button.innerHTML = BURGER;
button.setAttribute('aria-controls','menu'); bar.append(button);

const menu = document.createElement('nav');
menu.id = 'menu'; menu.className = 'menu'; menu.setAttribute('aria-label','Menu');
menu.innerHTML = '<ul>'+ITEMS.map(([id,label,link,icon]) => `<li><a class="ico" ${id===here ? 'href="#top" aria-current="page"' : link}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${icon}"/></svg>${label}</a></li>`).join('')+`</ul><a class="btn" ${BOOK}>Book a call</a>`;
bar.after(menu);

let open = false;
function set(on){
  open = on; menu.classList.toggle('open',on); document.documentElement.classList.toggle('menu-open',on);
  button.setAttribute('aria-expanded',on); button.setAttribute('aria-label',on ? 'Close menu' : 'Open menu');
  document.querySelectorAll('main,.skip').forEach(e => e.inert = on);
}
set(false);
button.addEventListener('click',() => set(!open));
menu.addEventListener('click',e => { if(e.target.closest('a')) set(false); });
bar.querySelector('.me').addEventListener('click',() => { if(open) set(false); });
addEventListener('keydown',e => { if(open && e.key === 'Escape'){ set(false); button.focus(); } });
matchMedia('(max-width:599px)').addEventListener('change',() => { if(open) set(false); });
}
