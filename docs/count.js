// Counts visits, without cookies: which page, which version, which download, and that the game started. Nothing from inside the
// game and nothing of a save. The game never waits for this and never hears of it if it fails.
(()=>{try{
if(location.hostname!=="sirtanta.github.io")return;
const ID="G-569E8R3X4N",me=document.currentScript,V=me&&me.dataset.v||"",P=me&&me.dataset.page||"";
// Google's own setting for "no cookies" (client_storage) does nothing here: it set two all the same. So the page takes none: what it writes goes in a jar in
// memory, which is gone when the page is.
// If that cannot be done, nothing is counted at all.
const jar={};Object.defineProperty(document,"cookie",{configurable:true,get:()=>Object.entries(jar).map(e=>e.join("=")).join("; "),set:v=>{const [k,...x]=String(v).split(";")[0].split("=");if(/(max-age=0|1970)/i.test(v))delete jar[k.trim()];else jar[k.trim()]=x.join("=")}});if(document.cookie!=="")return;
try{Object.defineProperty(window,"cookieStore",{configurable:true,value:undefined})}catch(e){}
window.dataLayer=window.dataLayer||[];const g=function(){window.dataLayer.push(arguments)},say=(n,o)=>{try{g("event",n,Object.assign({game:"ironbound",version:V},o))}catch(e){}};
const from=[...new URLSearchParams(location.search)].filter(([k])=>/^utm_(source|medium|campaign|content)$/.test(k)).map(e=>e.map(encodeURIComponent).join("=")).join("&");      // where a link of ours was posted, and nothing else of the address
g("js",new Date());
g("config",ID,{allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false,page_location:location.origin+location.pathname+(from?"?"+from:"")});
const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;s.onerror=()=>{};document.head.appendChild(s);
say({demo:"demo_open",play:"play_open",wiki:"wiki_open"}[P]);
if(P==="demo")document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href]"),m=a&&a.href.match(/\/downloads\/ironbound-demo-[\d.]+-(android|linux|mac|windows)\./);if(m)say("download",{system:m[1]})});
// The loading picture is taken away once the game has drawn, and stays where it is if the game could not start.
if(P==="play"){const t=setInterval(()=>{if(document.getElementById("load"))return;clearInterval(t);say("play_start")},1000)}
}catch(e){}})();
