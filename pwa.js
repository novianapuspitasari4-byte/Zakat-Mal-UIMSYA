if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
// tombol kembali ke beranda di halaman kalkulator
if(!document.getElementById('home')){const a=document.createElement('a');a.href='index.html';a.setAttribute('aria-label','Kembali ke beranda');
a.innerHTML='<img src="uimsya.png" alt="" width="44" height="44">';
a.style.cssText='position:fixed;left:12px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:999;border-radius:50%;line-height:0;box-shadow:0 4px 14px #0005';
document.body.appendChild(a)}
