/* wspólne: menu, okna, formularze demo */
(function(){
var nav=document.getElementById('nav'),mb=nav&&nav.querySelector('.mb');
if(nav){addEventListener('scroll',function(){nav.classList.toggle('solid',scrollY>40)},{passive:true});nav.classList.toggle('solid',scrollY>40);
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nav.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.setAttribute('aria-expanded',false)})})}
document.querySelectorAll('dialog').forEach(function(d){d.querySelector('.x').addEventListener('click',function(){d.close()});d.addEventListener('click',function(e){if(e.target===d)d.close()})});
/* Formularze. Adres skryptu Google (kończy się na /exec). Pusty = wersja pokazowa, nic nie wychodzi. */
var API=window.GZ_API||'';
document.querySelectorAll('form[data-demo]').forEach(function(f){
var hp=document.createElement('div');hp.className='hp';hp.setAttribute('aria-hidden','true');hp.innerHTML='<label>Nie wypełniaj<input name="strona_www" tabindex="-1" autocomplete="off"></label>';f.append(hp);
var er=f.querySelector('.err');if(!er){er=document.createElement('p');er.className='err w';er.setAttribute('role','alert');f.insertBefore(er,f.querySelector('button:not([type])').closest('.w'))}
function done(t){var o=document.createElement('div');o.className='done';o.tabIndex=-1;var h=document.createElement('h3');h.className='big';h.textContent=f.dataset.demo;var p=document.createElement('p');p.textContent=t;var b=document.createElement('button');b.type='button';b.className='btn ghost';b.style.marginTop='22px';b.textContent='Wróć do formularza';b.onclick=function(){o.remove();f.hidden=false};o.append(h,p,b);f.hidden=true;f.after(o);o.focus({preventScroll:true})}
f.addEventListener('submit',function(e){e.preventDefault();er.textContent='';if(f.onCheck&&!f.onCheck())return;
if(!API){done('To wersja pokazowa, więc nic nie zostało wysłane. Na gotowej stronie zgłoszenie trafi do arkusza.');return}
var d={typ:f.dataset.typ};var cz=[];new FormData(f).forEach(function(v,k){if(v instanceof File){if(v.size)cz.push(new Promise(function(ok,zle){var r=new FileReader();r.onload=function(){d[k]={nazwa:v.name,typ:v.type,dane:String(r.result).split(',')[1]};ok()};r.onerror=zle;r.readAsDataURL(v)}))}else d[k]=v});
var bt=f.querySelector('button:not([type])'),tx=bt.textContent;bt.disabled=true;bt.textContent='Wysyłam';
Promise.all(cz).then(function(){return fetch(API,{method:'POST',body:JSON.stringify(d)})}).then(function(r){return r.json()}).then(function(r){if(!r.ok)throw 0;f.reset();f.dispatchEvent(new Event('gz-ok'));done('Dziękujemy, zgłoszenie do nas dotarło. Odezwiemy się telefonicznie lub mailem.')}).catch(function(){er.textContent='Nie udało się wysłać. Twoje dane zostały w formularzu. Spróbuj jeszcze raz albo zadzwoń: 663 330 106.'}).then(function(){bt.disabled=false;bt.textContent=tx})})});
/* Cookies. Zgoda na statystyki: sprawdzaj gzZgoda('statystyki') przed wczytaniem analityki. */
var K='gz_cookies',root=document.documentElement;
function get(){try{var v=JSON.parse(localStorage.getItem(K));return v&&Date.now()-v.kiedy<31536e6?v:null}catch(e){return null}}
window.gzZgoda=function(x){var v=get();return!!(v&&v[x])};
var bar,ds;
function save(s){try{localStorage.setItem(K,JSON.stringify({statystyki:s,kiedy:Date.now()}))}catch(e){}if(bar){ro.disconnect();bar.remove();bar=null}root.style.removeProperty('--ck');if(ds.open)ds.close();dispatchEvent(new CustomEvent('gz-zgoda',{detail:{statystyki:s}}))}
ds=document.createElement('dialog');ds.id='cks';ds.setAttribute('aria-labelledby','ckh');ds.innerHTML='<button class="x" type="button" aria-label="Zamknij"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button><h2 class="big" id="ckh">Ustawienia cookies</h2><label class="r"><div><b>Niezbędne</b><span>Zapamiętują Twój wybór w tym oknie przez 12 miesięcy.</span></div><input type="checkbox" checked disabled></label><label class="r"><div><b>Statystyki</b><span>Pokazują nam, ile osób zagląda na stronę i co czyta.</span></div><input type="checkbox" id="ckstat"></label><div class="b"><button class="btn" type="button" id="cksave">Zapisz wybór</button></div>';
document.body.append(ds);ds.querySelector('.x').onclick=function(){ds.close()};ds.addEventListener('click',function(e){if(e.target===ds)ds.close()});
ds.querySelector('#cksave').onclick=function(){save(ds.querySelector('#ckstat').checked)};
function openS(){ds.querySelector('#ckstat').checked=window.gzZgoda('statystyki');ds.showModal()}
document.querySelectorAll('[data-cookies]').forEach(function(b){b.addEventListener('click',openS)});
var ro=new ResizeObserver(function(){if(bar)root.style.setProperty('--ck',bar.offsetHeight+'px')});
if(!get()){bar=document.createElement('section');bar.id='ck';bar.setAttribute('aria-label','Zgoda na cookies');bar.innerHTML='<p>Używamy niezbędnych plików cookies, a za Twoją zgodą także statystycznych. Wybór zmienisz w każdej chwili w stopce. <button class="lnk" type="button">Ustawienia</button></p><div class="b"><button class="btn ghost" type="button">Tylko niezbędne</button><button class="btn ghost" type="button">Akceptuję wszystkie</button></div>';document.body.append(bar);bar.querySelector('.lnk').onclick=openS;var b=bar.querySelectorAll('.btn');b[0].onclick=function(){save(false)};b[1].onclick=function(){save(true)};ro.observe(bar)}
})();
