const fs = require("fs");
let s = fs.readFileSync("dist/optimized.txt", "utf8");
let js = `(function(){
const x=document.getElementById('jzslides');
if(!x||x.dataset.ready)return;
x.dataset.ready='1';
const slides=Array.from(x.querySelectorAll('.jz-slide'));
let i=0,start,timer;
function schedule(){clearTimeout(timer);if(!document.hidden&&x.isConnected)timer=setTimeout(()=>move(i+1,false),3000)}
function move(n,focus){
i=(n+slides.length)%slides.length;
slides.forEach((a,j)=>{a.inert=j!==i;a.style.pointerEvents=j===i?'auto':'none';a.style.zIndex=j===i?'2':'1';a.style.opacity=j===i?'1':'0'});
if(focus)slides[i].querySelector('.on').focus({preventScroll:true});
schedule()
}
slides.forEach((a,j)=>{a.style.gridArea='1 / 1';a.style.opacity=j?'0':'1';a.hidden=false});
x.style.display='grid';x.style.gridTemplateColumns='minmax(0,1fr)';
move(0,false);
requestAnimationFrame(()=>slides.forEach(a=>a.style.transition='opacity 700ms ease-in-out'));
document.addEventListener('visibilitychange',schedule);
x.addEventListener('click',e=>{let b=e.target.closest('[data-slide]');if(b)move(+b.dataset.slide,true)});
x.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(i+(e.key==='ArrowLeft'?1:-1),true)}});
x.addEventListener('touchstart',e=>{start=e.touches[0];clearTimeout(timer)},{passive:true});
x.addEventListener('touchcancel',schedule);
x.addEventListener('touchend',e=>{if(!start)return;let t=e.changedTouches[0],d=t.clientX-start.clientX;if(Math.abs(d)>55&&Math.abs(d)>Math.abs(t.clientY-start.clientY)*1.5)move(i+Math.sign(d));else schedule();start=null},{passive:true});
})();`;
new Function(js);
s = s
  .replace(/<script>[\s\S]*?<\/script>/, "<script>" + js + "</script>")
  .replace('aria-live="polite"', 'aria-live="off"');
if (!s.includes("3000)") || !s.includes("700ms")) throw Error();
fs.writeFileSync("dist/elementor.html", s);
console.log(s.length);
