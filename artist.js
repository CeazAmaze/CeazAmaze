const menu=document.querySelector('#menu'), nav=document.querySelector('#nav');
function expand(open){
 menu.setAttribute('aria-expanded',String(open)); nav.classList.toggle('open',open);
}
menu.addEventListener('click',()=>expand(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){expand(false);menu.focus()}});
// Confirmed shows only. Format: {date:'YYYY-MM-DD', title:'Event', venue:'Venue, city', link:'https://...'}
const appearances=[];
const listing=document.querySelector('#dates');
const clock=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York'}).format(new Date());
for(const show of appearances.filter(d=>d.date>=clock).sort((a,b)=>a.date.localeCompare(b.date))){
 const row=document.createElement(show.link?'a':'p');
 if(show.link)row.href=show.link;
 row.className='track';
 row.textContent=[new Date(show.date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),show.title,show.venue].join('  ·  ');
 listing.querySelector('div').append(row); listing.hidden=false;
}

// Mixes play at the bottom of the page. Ctrl or Cmd click still opens Mixcloud.
const player=document.querySelector('#player'), frame=player.querySelector('iframe'), mixes=document.querySelectorAll('[data-mix]');
function room(){document.body.style.paddingBottom=player.hidden?'':player.offsetHeight+'px'}
function current(url){mixes.forEach(m=>m.classList.toggle('on',m.href===url))}
mixes.forEach(m=>m.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey)return;
 e.preventDefault();
 frame.src='https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&mini=1&autoplay=1&feed='+encodeURIComponent(new URL(m.href).pathname);
 player.querySelector('a').href=m.href; player.hidden=false; current(m.href); room();
}));
player.querySelector('button').addEventListener('click',()=>{frame.src='about:blank';player.hidden=true;current('');room()});
addEventListener('resize',room);
