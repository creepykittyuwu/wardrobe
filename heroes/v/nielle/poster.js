/* Nielle — Down the Rabbit Hole. npPoster(base, live) returns the poster markup; base = folder with the assets. */
(function(){
const P=[ // name, x%, y%, width cqw, rotate deg, z, motion
  ['cards_top',5.5,-3,9.5,-18,2,'fall'],['cards_a',21,5,7,12,2,'fall'],['rose_s2',27.6,22,2.8,0,2,''],['rose_s5',71.5,23,3,20,2,''],
  ['bottle',2.4,13,8,-9,6,'bob'],['rose_white_s',90.5,4,6,-12,6,''],['rose_s4',87.5,14,2.6,0,6,''],['watch',74.75,5,7.5,0,6,'bob'],['lolly',63,7,4.2,-22,6,'bob'],
  ['key',69.4,31,2.9,24,7,'bob'],['cards_b',83.5,37.5,10,16,6,'fall'],['rose_red2',77.4,70,5.2,-10,8,''],
  ['bouquet',78.5,63,20,0,7,''],['tart',69.5,79.5,8.2,-6,8,''],['rose_white',61.8,63,6.2,8,7,''],['rose_s3',73.6,58,2.6,0,8,''],
  ['rose_red',23.2,64.5,5.6,10,7,''],['cherries',38.8,57.5,2.6,8,8,''],['rose_s1',33.5,61,2.8,-12,8,''],
  ['teapot',3.6,59.8,10,0,7,''],['cup_small',15.4,63.4,8,0,7,''],['sugar',24.2,67.6,3.4,0,7,''],['cookie_cherry',0.6,84.5,5,-8,8,''],
  ['chibi_daisy',26.6,24.5,8.4,-4,8,'bob'],['chibi_bunny',67.6,40.5,8.6,5,8,'bob'],['chibi_lie',41.6,57.8,15,0,8,'']
];
const ST=[[29.5,8,1.6],[46,4,1.1],[66.5,21,1.3],[95.5,24,1.4],[57,52,.9],[19.5,30,1.2],[35.5,45,.8],[63.6,88.5,1.1],[97,74,1],[10.5,35,.9],[50.5,93,1.3],[88,9,.8],[76,52,.7],[3,30,.7],[26,90,.9]];
function paws(){ // rabbit tracks curving from the bouquet into the hole
  const B=t=>{const p0=[1240,905],p1=[1170,790],p2=[1190,640],p3=[1050,520],u=1-t;
    return [0,1].map(i=>u*u*u*p0[i]+3*u*u*t*p1[i]+3*u*t*t*p2[i]+t*t*t*p3[i])};
  let o='';const n=9;
  for(let k=0;k<n;k++){const t=k/(n-1)*.96,[x,y]=B(t),[x2,y2]=B(Math.min(1,t+.02)),a=Math.atan2(y2-y,x2-x)*180/Math.PI+90,s=2.1-t*1.15;
    const foot=(dx)=>`<g transform="translate(${dx} 0)"><ellipse cx="0" cy="6" rx="5" ry="10"/><circle cx="-5" cy="-9" r="2.6"/><circle cx="0" cy="-11.5" r="2.8"/><circle cx="5" cy="-9" r="2.6"/></g>`;
    const front=`<g transform="translate(0 30) scale(.62)"><ellipse cx="-6" cy="0" rx="4" ry="5.5"/><ellipse cx="6" cy="4" rx="4" ry="5.5"/></g>`;
    o+=`<g style="--dl:${(k*.45).toFixed(2)}s" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${s.toFixed(2)})">${foot(-8)}${foot(8)}${front}</g>`}
  return `<svg class="np-paws" viewBox="0 0 1600 900" preserveAspectRatio="none">${o}</svg>`}
const star=(k)=>`<svg viewBox="-50 -50 100 100"><path d="M0-50C3-12 12-3 50 0C12 3 3 12 0 50C-3 12-12 3-50 0C-12-3-3-12 0-50Z"/></svg>`;
function ring(){const t='FOLLOW THE WHITE RABBIT · CURIOUSER & CURIOUSER · DOWN THE RABBIT HOLE · ';let tk='';
  for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r1=i%5?37:35;tk+=`<line class="tk" x1="${(50+Math.cos(a)*r1).toFixed(2)}" y1="${(50+Math.sin(a)*r1).toFixed(2)}" x2="${(50+Math.cos(a)*38.5).toFixed(2)}" y2="${(50+Math.sin(a)*38.5).toFixed(2)}"/>`}
  return `<svg viewBox="0 0 100 100"><defs><path id="npc" d="M50 50m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0"/></defs><circle class="c" cx="50" cy="50" r="49"/><circle class="c" cx="50" cy="50" r="41"/>${tk}<text><textPath href="#npc" textLength="281" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></svg>`}
window.npPoster=function(base,live){base=base.replace(/\/?$/,'/');const im=n=>base+n;
  const props=P.map(([n,x,y,w,r,z,m],i)=>`<div class="np-p ${m}${z<=2?' soft':''}" style="--x:${x};--y:${y};--w:${w};--r:${r};--z:${z};--dl:${(i*.37%3).toFixed(2)}s"><img src="${im(n+'.webp')}" alt="" loading="lazy" decoding="async"></div>`).join('');
  const stars=ST.map(([x,y,s],i)=>`<div class="np-st${i%3?'':' p'}" style="--x:${x};--y:${y};--s:${s};--d:${(2.4+i%4*.7).toFixed(1)}s;--dl:${(i*.53%3).toFixed(2)}s">${star(i)}</div>`).join('');
  return `<div class="np${live?' live':''}" role="img" aria-label="Nielle — Down the Rabbit Hole">
  <img class="np-bg" src="${im('bg.jpg')}" alt="">
  <div class="np-tone"></div>
  <div class="np-grid"></div>
  <svg class="np-svg" viewBox="0 0 1600 900" preserveAspectRatio="none" style="z-index:2">
    <circle class="lt" cx="800" cy="390" r="430"/><circle class="ld" cx="800" cy="390" r="372"/>
    <path class="l" d="M-20 610 C 300 520, 420 760, 760 690 S 1300 420, 1620 520"/>
    <path class="lt" d="M0 210 C 260 260, 380 120, 560 150"/>
  </svg>
  <div class="np-dots" style="left:11%;top:17%;width:16cqw;height:20cqw"></div>
  <div class="np-dots" style="left:73%;top:44%;width:14cqw;height:18cqw"></div>
  <div class="np-main"><img src="${im('main.jpg')}" alt=""></div>
  <svg class="np-svg" viewBox="0 0 1600 900" preserveAspectRatio="none" style="z-index:5">
    <path class="lc" d="M-30 742 C 170 700, 330 690, 470 712"/>
    <path class="lc" d="M1130 905 C 1210 820, 1330 760, 1630 742" style="stroke:var(--pink);stroke-width:3;opacity:.7"/>
    <path class="l" d="M1035 70 C 1090 140, 1190 300, 1350 330"/>
    <path class="lt" d="M1265 610 L 1600 610 M1265 616 L 1600 616"/>
  </svg>
  <div class="np-ring">${ring()}</div>
  ${props}
  <h2 class="np-name reg2" aria-hidden="true">NIELLE</h2><h2 class="np-name reg" aria-hidden="true">NIELLE</h2><h2 class="np-name">NIELLE</h2>
  <div class="np-cur">Curiouser &amp; Curiouser.</div>
  <div class="np-down">Down the <b>Rabbit</b> Hole</div>
  <div class="np-rule"></div>
  <div class="np-mono tl">Character archive — <i>001</i><br>Wonderland collection · vol.01</div>
  <div class="np-suits">♥ <b>♠</b> ♦ <b>♣</b></div>
  <div class="np-mono ml">A beautiful nonsense — fig.01 <i>the fall</i><br>51°45′N 1°15′W · 04.07.1862 · 12:00</div>
  <div class="np-mono tr">N° <i>001</i> / 006<br>late! late! late!</div>
  <div class="np-vt">THE WHITE RABBIT</div>
  <div class="np-vt2">Follow the White Rabbit.</div>
  <div class="np-num">001 — 012 · 7:46</div>
  <div class="np-mono br">Wonderland collection — <i>♥</i><br>Nielle · character archive 001</div>
  ${paws()}
  ${stars}
  <div class="np-frame"></div>
  <div class="np-grain"></div>
</div>`};
})();
