const fs=require('fs'),s=fs.readFileSync('outputs/Jazino-Hero.html','utf8'),read=p=>fs.readFileSync(p,'utf8')
let css=s.split('</style>')[0].split('section{container-type:')[1].split('main.phone')[0]+s.split('@container')[1].split('@media')[0]
css=css.replace(/^inline-size;margin:0 auto 28px}/,'').replace('(max-width:680px)','@container jazino (max-width:680px)').replace(/(^|})([^{}@]+)\{/g,(m,d,sel)=>d+sel.split(',').map(a=>'#jzslides '+a).join(',')+'{').replace('{article{height:','{#jzslides article{height:')
css=css.replace(/footer/g,'.jz-foot').replace(/article/g,'.jz-slide').replace(/h2/g,'.jz-title')
let cards=s.split('<main>')[1].split('</main>')[0].replaceAll('<section>','').replaceAll('</section>','').replaceAll('<article class="','<div class="jz-slide ').replaceAll('</article>','</div>').replaceAll('<footer>','<div class="jz-foot">').replaceAll('</footer>','</div>').replaceAll('<h2>','<h2 class="jz-title">').replace(/ onclick="show\(2,(\d)\)"/g,' type="button" data-slide="$1"').replaceAll('target="_blank" rel="noopener" ','').replace(/<img alt="([^"]+)"/g,'<img decoding="async" alt="$1"').replaceAll('class="jz-slide s2"','class="jz-slide s2" hidden').replaceAll('class="jz-slide s3"','class="jz-slide s3" hidden')
let js=`(function(){var x=document.getElementById('jzslides');if(!x||x.dataset.ready)return;x.dataset.ready='1';var slides=x.querySelectorAll('.jz-slide'),i=0,start;function move(n,focus){i=(n+3)%3;slides.forEach(function(a,j){a.hidden=i!==j});if(focus)slides[i].querySelector('.on').focus({preventScroll:true})}x.addEventListener('click',function(e){var b=e.target.closest('[data-slide]');if(b)move(+b.dataset.slide,true)});x.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(i+(e.key==='ArrowLeft'?1:-1),true)}});x.addEventListener('touchstart',function(e){start=e.touches[0]},{passive:true});x.addEventListener('touchend',function(e){if(!start)return;var t=e.changedTouches[0],d=t.clientX-start.clientX;if(Math.abs(d)>55&&Math.abs(d)>Math.abs(t.clientY-start.clientY)*1.5)move(i+Math.sign(d));start=null},{passive:true});})();`
let font=s.split('<style>')[1].split('*{box-sizing')[0].replace('font-family:V','font-family:JazinoHero')
let code=`<style>/* ${read('work/font-license.txt').replaceAll('*/','* /')} */${font}
#jzslides{container:jazino / inline-size;width:100%;direction:rtl;font-family:JazinoHero,Tahoma,sans-serif;line-height:1.55}
#jzslides *{box-sizing:border-box;font-family:inherit}
#jzslides [hidden]{display:none!important}
#jzslides .jz-slide{margin:0;padding:0}
#jzslides .jz-title,#jzslides p{color:inherit;padding:0}
#jzslides button,#jzslides a{cursor:pointer;color:inherit;text-decoration:none;box-shadow:none;border:0}
#jzslides button{background:transparent;min-width:0;height:auto;margin:0}
#jzslides img{max-width:none;border-radius:0}
#jzslides .jz-foot{line-height:1.4}
#jzslides .jz-foot button:focus-visible{outline:2px solid currentColor}
${css}
</style><section id="jzslides" aria-label="جزینو قشم" aria-roledescription="اسلایدر" aria-live="polite">${cards}</section><script>${js}</script>`
fs.writeFileSync('work/widget.txt',code)
fs.writeFileSync('work/widget.html','<!doctype html><meta charset=utf-8><body dir=rtl>'+code+'<textarea id=source style="width:100%;height:90px">'+code.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</textarea>')
console.log(code.length,css.slice(0,200),css.match(/@container.{0,110}/)?.[0])
