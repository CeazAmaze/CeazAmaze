(function(){
var c=document.getElementById('lights'),g=c.getContext('2d'),W=320,H=180;c.width=W;c.height=H;
var logo=document.querySelector('.logo'),sw=document.getElementById('sw');
var col=[[255,28,20],[40,70,255],[255,112,10],[150,36,240],[255,28,20],[40,70,255],[255,112,10],[150,36,240]];
var frame=0,SPIN=.15; // higher = faster
var t=0,last=0,on=!matchMedia('(prefers-reduced-motion: reduce)').matches,up=1;
function draw(){
 g.globalCompositeOperation='source-over';g.fillStyle='#050407';g.fillRect(0,0,W,H);
 g.globalCompositeOperation='lighter';var best=-1,lx=50,narrow=innerWidth<innerHeight;
 for(var i=0;i<8;i++){
  var a=t*SPIN+i*Math.PI/4,d=Math.cos(a);
  var x=W*(.5+(narrow?.95:.62)*Math.sin(a)),w=W*(narrow?.36:.2)*(.45+.55*Math.abs(d)),p=(d>0?.38+.6*d:.2+.16*-d)*up,k=col[i];
  var h=g.createLinearGradient(x-w,0,x+w,0);
  [[0,0],[.2,.12],[.38,.55],[.5,1],[.6,.6],[.8,.14],[1,0]].forEach(function(s){h.addColorStop(s[0],'rgba('+k+','+(s[1]*p)+')')});
  g.fillStyle=h;g.fillRect(x-w,0,w*2,H);
  if(d>best){best=d;lx=x/W*100}
 }
 g.globalCompositeOperation='source-over';
 var v=g.createLinearGradient(0,0,0,H);v.addColorStop(0,'rgba(5,4,7,.5)');v.addColorStop(.35,'rgba(5,4,7,.08)');v.addColorStop(1,'rgba(5,4,7,.86)');
 g.fillStyle=v;g.fillRect(0,0,W,H);
 // darker once you scroll down to the words
 var s=Math.min(1,scrollY/innerHeight)*.42;g.fillStyle='rgba(5,4,7,'+s+')';g.fillRect(0,0,W,H);
 logo.style.setProperty('--lx',lx+'%');
}
function loop(n){if(!on)return;var dt=Math.min(.05,(n-last)/1000||0);last=n;t+=dt;up=Math.min(1,up+dt/4);draw();frame=requestAnimationFrame(loop)}
function label(){sw.setAttribute('aria-pressed',String(on));sw.querySelector('span').textContent=on?'Pause lights':'Start lights';sw.title=sw.querySelector('span').textContent}
sw.onclick=function(){cancelAnimationFrame(frame);on=!on;label();if(on){last=performance.now();frame=requestAnimationFrame(loop)}};
addEventListener('scroll',function(){if(!on)draw()},{passive:true});
label();draw();if(on)frame=requestAnimationFrame(loop);
})();
