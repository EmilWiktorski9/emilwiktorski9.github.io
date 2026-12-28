/* wspólne: menu, okna, formularze demo */
(function(){
var nav=document.getElementById('nav'),mb=nav&&nav.querySelector('.mb');
if(nav){addEventListener('scroll',function(){nav.classList.toggle('solid',scrollY>40)},{passive:true});nav.classList.toggle('solid',scrollY>40);
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nav.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.setAttribute('aria-expanded',false)})})}
document.querySelectorAll('dialog').forEach(function(d){d.querySelector('.x').addEventListener('click',function(){d.close()});d.addEventListener('click',function(e){if(e.target===d)d.close()})});
document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();if(f.onCheck&&!f.onCheck())return;
var o=document.createElement('div');o.className='done';o.tabIndex=-1;var h=document.createElement('h3');h.className='big';h.textContent=f.dataset.demo;var p=document.createElement('p');p.textContent='To wersja pokazowa, więc nic nie zostało wysłane. Na gotowej stronie zgłoszenie przyjdzie na maila, a Ty zobaczysz potwierdzenie.';var b=document.createElement('button');b.type='button';b.className='btn ghost';b.style.marginTop='22px';b.textContent='Wróć do formularza';b.onclick=function(){o.remove();f.hidden=false};o.append(h,p,b);f.hidden=true;f.after(o);o.focus({preventScroll:true})})});
})();
