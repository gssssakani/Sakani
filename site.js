const P=document.body.dataset.p||'';
const on=k=>P.startsWith(k)?' class="on"':'';
document.getElementById('hd').innerHTML = `<div class="top">राजकीय उच्च माध्यमिक विद्यालय, सकानी | Govt. Sr. Sec. School, Sakani</div>
<header><div class="bar"><a class="brand" href="index.html"><span><b>Govt. Sen. Sec. School- Sakani</b></span></a>
<button id="mb" aria-label="Menu">☰</button>
<nav id="nv"><ul>
<li><a href="index.html"${on('home')}>Home</a></li>
<li><a href="about.html"${on('about')}>About Us ▾</a><div class="sub"><a href="about.html">About Us</a><a href="principal.html">Principal Message</a><a href="teachers.html">Our Teachers</a><a href="why-sakani.html">Why Sakani</a></div></li>
<li><a href="infrastructure.html"${on('infra')}>Infrastructure</a></li>
<li><a href="gallery.html"${on('gal')}>Gallery</a></li>
<li><a href="contact.html"${on('contact')}>Contact Us</a></li>
<li><a class="alum" href="login.html">Alumni Portal</a></li></ul></nav></div></header>`;
document.getElementById('ft').innerHTML=`<footer><div class="grid"><div><h3>GSSS Sakani</h3><p>शिक्षा, संस्कार और सेवा – ग्रामीण प्रतिभा को नई उड़ान।</p></div>
<div><h3>Quick Links</h3><a href="index.html">Home</a><a href="about.html">About Us</a><a href="infrastructure.html">Infrastructure</a><a href="gallery.html">Gallery</a></div>
<div><h3>More</h3><a href="principal.html">Principal Message</a><a href="teachers.html">Our Teachers</a><a href="why-sakani.html">Why Sakani</a><a href="contact.html">Contact Us</a><a href="login.html">Alumni Portal</a></div></div>
<p class="cp">© ${new Date().getFullYear()} Govt. Sen. Sec. School, Sakani. All rights reserved. Created and managed by Mukesh Choubisa (Computer Anudeshak).</p></footer>`;
const mb=document.getElementById('mb'),nv=document.getElementById('nv');
mb.onclick=()=>nv.classList.toggle('show');
document.querySelectorAll('nav li').forEach(li=>{const s=li.querySelector('.sub');if(s)li.firstElementChild.addEventListener('click',e=>{if(innerWidth<=860&&!li.classList.contains('open')){e.preventDefault();li.classList.add('open')}})});
const sl=document.querySelectorAll('.slide');
if(sl.length){let i=0;const d=document.querySelector('.dots');
sl.forEach((_,k)=>{const x=document.createElement('i');x.onclick=()=>go(k);d.appendChild(x)});
function go(n){i=(n+sl.length)%sl.length;sl.forEach((s,k)=>{s.classList.toggle('on',k==i);d.children[k].classList.toggle('on',k==i)})}
document.querySelector('.arrow.l').onclick=()=>go(i-1);document.querySelector('.arrow.r').onclick=()=>go(i+1);
go(0);setInterval(()=>go(i+1),4500)}
document.querySelectorAll('.gal div').forEach(t=>t.onclick=()=>{const l=document.getElementById('lb');l.firstElementChild.style.background=t.style.background;l.classList.add('on')});
const lb=document.getElementById('lb');if(lb)lb.onclick=()=>lb.classList.remove('on');
const lf=document.getElementById('lf');
if(lf)lf.onsubmit=e=>{
e.preventDefault();
const email=document.getElementById('email').value;
const password=document.getElementById('password').value;
if(email==='Sakani'&&password==='Sakani@1234')window.location.href='alumni.html';
else document.getElementById('m').textContent='Email ID ya password galat hai.';
};
const cf=document.getElementById('cf');
if(cf)cf.onsubmit=e=>{e.preventDefault();cf.innerHTML='<h3>धन्यवाद! आपका संदेश मिल गया।</h3>'};
