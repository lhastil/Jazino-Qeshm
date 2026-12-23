const fs = require("fs"),
  read = (p) => fs.readFileSync(p),
  b = (p) => read(p).toString("base64");
const slides = [
  [
    "کشتی",
    "جزینو قشم",
    "از آب‌های قشم،",
    "تا سفرهٔ شما",
    "ماهی، میگو و خرچنگ تازهٔ خلیج فارس را از جزینو سفارش دهید.",
    "خرید از جزینو",
    "shop",
  ],
  [
    "ماهی فروشی",
    "بازار ماهی جزینو",
    "صید روز",
    "خلیج فارس",
    "ماهی دلخواهتان را انتخاب کنید. ما آن را با دقت و رعایت اصول بهداشتی آماده می‌کنیم.",
    "انتخاب ماهی",
    "product-category/ماهی-جنوب",
  ],
  [
    "سه ماهی",
    "آشپزخانهٔ جزینو",
    "برای هر ماهی،",
    "یک دستور پخت",
    "از قلیهٔ ماهی تا کباب زعفرانی، برای صید امروزتان یک طعم تازه پیدا کنید.",
    "دیدن دستور پخت‌ها",
    "recipes",
  ],
];
const count = ["۰۱", "۰۲", "۰۳"],
  wave =
    '<svg viewBox="0 0 42 14" width="38" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M1 4q5-5 10 0t10 0t10 0t10 0M1 10q5-5 10 0t10 0t10 0t10 0"/></svg>';
let html = `<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>جزینو قشم | پیش‌نمایش اسلایدها</title>
<style>@font-face{font-family:V;src:url(data:font/woff2;base64,${b("assets/fonts/vazir.woff2")});font-weight:100 900}
*{box-sizing:border-box}body{margin:0;background:#f5f4ef;color:#103646;font-family:V,Tahoma,sans-serif}main,header{width:min(94%,1440px);margin:auto}header{display:flex;align-items:center;justify-content:space-between;padding:24px 0;gap:12px;flex-wrap:wrap}strong{font-size:19px}small{font-size:13px;font-weight:450;color:#526c73;margin-inline-start:13px}button,a{font:inherit;cursor:pointer;color:inherit;text-decoration:none}button{border:none;background:none}nav{background:#e5e9e6;border-radius:28px;padding:4px}nav button{padding:7px 17px;font-size:14px;border-radius:24px}nav [aria-pressed=true]{background:white;box-shadow:0 2px 6px #143b4215;font-weight:700}
section{container-type:inline-size;margin:0 auto 28px}article{position:relative;isolation:isolate;overflow:hidden;border-radius:1.55cqw;background:var(--bg);height:43cqw;color:var(--ink);--ink:#fffcf4;--accent:#94e4e6;--bg:#052333;--cta:#fbf8ef;--btn:#092f3c}
img,article:after{position:absolute;inset:0;height:100%;width:77%;object-fit:cover;right:auto;z-index:-2}article:after{content:'';width:100%;z-index:-1;background:linear-gradient(90deg,transparent 12%,#05233329 28%,#052333e6 60%,var(--bg) 77%)}
.s1{--bg:#e6f4f4;--ink:#073847;--accent:#096d78;--cta:#073847;--btn:white}.s1 img{right:0;left:auto;width:76%;object-position:center 55%}.s1:after{background:linear-gradient(90deg,var(--bg) 24%,#e6f4f4f7 29%,#e6f4f4d9 35%,transparent 46%)}.s3{--bg:#0e1618;--accent:#f3d288;--cta:#f8e6ba}.s3 img{width:69%;object-position:center}.s3:after{background:linear-gradient(90deg,transparent 35%,#0e16184d 48%,var(--bg) 69%)}
.copy{position:absolute;right:6%;top:46%;transform:translateY(-50%);width:32%;text-align:right}.s1 .copy{right:auto;left:4%;width:33%}.tag{display:flex;align-items:center;gap:1cqw;color:var(--accent);font-weight:650;font-size:1.32cqw}h2{font-size:4.15cqw;line-height:1.34;font-weight:850;margin:1.2cqw 0 1cqw;letter-spacing:-.04em}p{font-size:1.49cqw;font-weight:420;line-height:1.95;margin:0 0 1.95cqw;max-width:31cqw}a{display:inline-flex;align-items:center;gap:1.9cqw;padding:.9cqw 1.85cqw;background:var(--cta);color:var(--btn);font-size:1.24cqw;font-weight:740;border-radius:3cqw}a:hover{filter:brightness(.92)}a svg{width:1.6cqw}footer{position:absolute;right:6%;bottom:3.1cqw;display:flex;align-items:center;gap:1cqw;font-size:1.12cqw;font-weight:600}.s1 footer{right:auto;left:37%;transform:translateX(-100%)}footer span{opacity:.68}footer button{padding:10px 0;width:2.55cqw}footer button:after{content:'';display:block;height:3px;border-radius:4px;background:currentColor;opacity:.28}footer button.on:after{opacity:1}footer div{display:flex;gap:.45cqw}
main.phone section{max-width:390px}main.phone{display:flex;justify-content:center;flex-wrap:wrap;gap:20px}main.phone section{flex:1 1 320px;margin:0 0 30px}
@container(max-width:680px){article{height:clamp(590px,151cqw,690px);border-radius:20px}article img,.s1 img,.s3 img{width:100%;height:52%;object-position:center 44%}article:after,.s1:after,.s3:after{background:linear-gradient(180deg,transparent 26%,var(--bg) 52%)}.copy,.s1 .copy{top:44%;right:7%;left:auto;transform:none;width:86%}.tag{font-size:14px;gap:12px}.tag svg{width:32px}h2{font-size:clamp(30px,8.5cqw,42px);margin:8px 0;line-height:1.28}p{max-width:100%;font-size:clamp(14px,3.8cqw,18px);line-height:1.75;margin-bottom:15px}a{font-size:14px;padding:11px 20px;gap:20px;border-radius:30px}a svg{width:19px}footer,.s1 footer{right:7%;left:auto;transform:none;bottom:12px;font-size:13px;gap:12px}footer div{gap:6px}footer button{width:30px}}
@media(max-width:700px){header{padding:16px 0}nav button{padding:6px 12px}nav button:nth-child(2){display:none}section{margin-bottom:16px}}
</style><header><strong>جزینو قشم<small>پیش‌نمایش اسلایدهای صفحهٔ اصلی</small></strong><nav>${["هر سه طرح", "نمای موبایل", "اسلایدر"].map((x, i) => '<button aria-pressed="' + !i + '">' + x + "</button>").join("")}</nav></header><main>${slides.map(([pic, tag, a, c, d, e, url], i) => `<section><article class="s${i + 1}"><img alt="${pic}" src="data:image/jpeg;base64,${b("assets/" + pic + ".JPEG")}"><div class="copy"><div class="tag">${wave}${tag}</div><h2>${a}<br>${c}</h2><p>${d}</p><a target="_blank" rel="noopener" href="https://jazinoqeshm.com/${url}/">${e}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12H3m8-8-8 8 8 8"/></svg></a></div><footer>${count[i]}<div>${count.map((x, j) => '<button aria-label="اسلاید ' + x + '" class="' + (i === j ? "on" : "") + '" onclick="show(2,' + j + ')"></button>').join("")}</div><span>۰۳</span></footer></article></section>`).join("")}</main>
<script>let idx=0,mode=0;const controls=[...document.querySelectorAll('nav button')];function show(m,i=idx){idx=(i+3)%3;mode=m;controls.forEach((b,k)=>b.setAttribute('aria-pressed',k===m));document.querySelector('main').className=m===1?'phone':'';document.querySelectorAll('section').forEach((el,k)=>el.hidden=m===2&&k!==idx);scrollTo(0,0)}controls.forEach((b,k)=>b.onclick=()=>show(k));onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')show(2,idx+(e.key==='ArrowLeft'?1:-1))};if(location.hash==='#mobile')show(1);let x;ontouchstart=e=>x=e.touches[0].clientX;ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(mode===2&&Math.abs(dx)>55)show(2,idx+Math.sign(dx))}</script><!--${read("assets/fonts/LICENSE.txt")}--></html>`;
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/preview.html", html);
