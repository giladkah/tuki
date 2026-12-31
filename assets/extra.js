const CONTACT={email:'gilad.kahala@gmail.com'};

function extraUi(){toysUi();const t=texts[lang];
 document.querySelectorAll('[data-art]').forEach(e=>e.src=ROOT+e.dataset.art.replace('{l}',lang));
 document.querySelectorAll('a[href*="class/index.html"],a[href*="detectives/index.html"]').forEach(a=>{const u=a.getAttribute('href').replace(/[?&]lang=\w+/,'');a.setAttribute('href',u+(u.includes('?')?'&':'?')+'lang='+lang)});
 $('reach').innerHTML = '<a class="sun" href="mailto:'+CONTACT.email+'?subject='+encodeURIComponent(t.cSub)+'">'+t.cM+'</a>';
}
extraUi();
// the bar with the games stays at the top once the first screen has scrolled away
if ('IntersectionObserver' in window) new IntersectionObserver(l=>{$('bar').hidden=l[l.length-1].isIntersecting},{rootMargin:'-90px 0px 0px'}).observe($('cover'));
