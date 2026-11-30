(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* mobile menu */
var b=document.getElementById('burger'),L=document.getElementById('links');
b.onclick=function(){var o=L.classList.toggle('open');b.setAttribute('aria-expanded',o)};
L.addEventListener('click',function(e){if(e.target.tagName==='A'){L.classList.remove('open');b.setAttribute('aria-expanded',false)}});
/* timeline accordion */
document.querySelectorAll('.job button').forEach(function(btn){btn.onclick=function(){var j=btn.parentNode,o=j.classList.toggle('open');btn.setAttribute('aria-expanded',o)}});
/* reveal + counters */
function count(el){var t=+el.dataset.to,s=performance.now();if(rm){el.textContent=t;return}
 (function f(n){var p=Math.min((n-s)/1400,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('.cnt').forEach(count);io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
/* nav highlight + back to top */
var secs=[].slice.call(document.querySelectorAll('main section[id]')),top=document.getElementById('top');
function sc(){var y=scrollY+140,cur='';secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id});
 document.querySelectorAll('.links a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)});
 top.classList.toggle('show',scrollY>700)}
addEventListener('scroll',sc,{passive:true});sc();
top.onclick=function(){scrollTo({top:0,behavior:rm?'auto':'smooth'})};
/* hero diagnostic loop */
var rows=document.querySelectorAll('.row'),df=document.getElementById('df');
var msg=['Checking Bluetooth pairing…','Checking VBUS connection…','Syncing Hours of Service data…','All systems connected. Issue resolved.'];
function reset(){rows.forEach(function(r){r.className='row';r.querySelector('.st').textContent='Waiting'})}
function step(i){
 if(i>2){df.textContent=msg[3];setTimeout(function(){reset();step(0)},3800);return}
 rows[i].className='row work';rows[i].querySelector('.st').textContent='Checking';df.textContent=msg[i];
 setTimeout(function(){rows[i].className='row ok';rows[i].querySelector('.st').textContent='Connected';step(i+1)},1300)}
if(rm){rows.forEach(function(r){r.className='row ok';r.querySelector('.st').textContent='Connected'});df.textContent=msg[3]}else{setTimeout(function(){step(0)},700)}
/* custom cursor (desktop, fine pointer only) */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!rm){
 var c=document.getElementById('cur'),x=0,y=0,cx=0,cy=0;
 addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;c.style.opacity=1});
 document.addEventListener('mouseleave',function(){c.style.opacity=0});
 (function f(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;c.style.left=cx+'px';c.style.top=cy+'px';requestAnimationFrame(f)})();
 document.querySelectorAll('a,button,input,textarea').forEach(function(e){e.addEventListener('mouseenter',function(){c.classList.add('h')});e.addEventListener('mouseleave',function(){c.classList.remove('h')})});
}
/* contact form → opens the visitor's email app addressed to Eyad */
document.getElementById('cf').addEventListener('submit',function(e){
 e.preventDefault();
 var n=document.getElementById('fn').value.trim(),m=document.getElementById('fe').value.trim(),t=document.getElementById('fm').value.trim(),note=document.getElementById('note');
 if(!n||!/^\S+@\S+\.\S+$/.test(m)||!t){note.textContent='Please enter your name, a valid email address and a message.';return}
 note.textContent='Opening your email app to send this message…';
 location.href='mailto:eyadtamer2003@yahoo.com?subject='+encodeURIComponent('Portfolio enquiry from '+n)+'&body='+encodeURIComponent(t+'\n\n— '+n+' ('+m+')');
});
})();
