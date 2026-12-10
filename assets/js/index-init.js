(function(d){d.classList.add('js');
try{var t=localStorage.getItem('sidzi-theme');if(t)d.setAttribute('data-theme',t);
if(localStorage.getItem('sidzi-lang')==='fa'){d.lang='fa';d.dir='rtl';var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;600;800&display=swap';document.head.appendChild(l)}}catch(e){}
try{if(!sessionStorage.getItem('seen')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)d.classList.add('intro-lock')}catch(e){}
})(document.documentElement);
