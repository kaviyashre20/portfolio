document.querySelectorAll('.copy').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var el = document.getElementById(btn.dataset.copy);
    var text = el.textContent.trim();
    var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1600); };
    var fallback = function () {
      var r = document.createRange(); r.selectNodeContents(el);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      btn.textContent = 'Selected'; setTimeout(function () { btn.textContent = 'Copy'; }, 1600);
    };
    try { navigator.clipboard.writeText(text).then(done, fallback); } catch (e) { fallback(); }
  });
});

(function(){
  var burger=document.querySelector('.burger'),nav=document.getElementById('nav');
  burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}});
  if('IntersectionObserver' in window){
    var links={};nav.querySelectorAll('a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a;});
    var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){Object.keys(links).forEach(function(k){links[k].classList.toggle('active',k===e.target.id);});}});},{rootMargin:'-45% 0px -50% 0px'});
    document.querySelectorAll('section[id]').forEach(function(sec){spy.observe(sec);});
    var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target);}});},{threshold:.06});
    document.querySelectorAll('section').forEach(function(sec){sec.classList.add('reveal');rv.observe(sec);});
  }
  var f=document.getElementById('cform'),st=document.getElementById('fstatus');
  f.addEventListener('submit',function(e){
    e.preventDefault();var d=new FormData(f);
    var body=d.get('message')+'\n\n— '+d.get('name')+' ('+d.get('email')+')';
    window.location.href='mailto:kaviyashree0520@gmail.com?subject='+encodeURIComponent('Portfolio message from '+d.get('name'))+'&body='+encodeURIComponent(body);
    st.textContent='Opening your email app to send this message…';
  });
})();

(function(){
  var root=document.documentElement,$=function(q,c){return (c||document).querySelector(q)},$$=function(q,c){return Array.prototype.slice.call((c||document).querySelectorAll(q))};
  /* theme */
  try{var t=localStorage.getItem('theme');if(t)root.setAttribute('data-theme',t);}catch(e){}
  $('.theme').addEventListener('click',function(){
    var cur=root.getAttribute('data-theme')||('dark');
    var nx=cur==='dark'?'light':'dark';root.setAttribute('data-theme',nx);
    try{localStorage.setItem('theme',nx);}catch(e){}
  });
  /* progress + back to top */
  var prog=$('#prog'),top=$('#totop');
  function onS(){var h=root.scrollHeight-innerHeight;prog.style.width=(h>0?scrollY/h*100:0)+'%';top.classList.toggle('show',scrollY>600);}
  addEventListener('scroll',onS,{passive:true});onS();
  top.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'});});
  /* typing */
  var ty=$('#typed'),words=['Software Developer','Full-Stack Developer','Java and Python Developer','AI and ML Developer'];
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var wi=0,ci=words[0].length,del=true;
    (function tick(){var w=words[wi];
      if(del){ci--;if(ci<=0){del=false;wi=(wi+1)%words.length;ci=0;}}else{ci++;if(ci>=words[wi].length)del=null;}
      ty.textContent=words[wi].slice(0,ci)||'\u00a0';
      setTimeout(tick,del===null?(del=true,1800):del?45:80);
    })();
  }
  /* filters */
  function filters(box,labels,apply){
    labels.forEach(function(l,i){var b=document.createElement('button');b.type='button';b.className='fbtn';b.textContent=l[0];b.setAttribute('aria-pressed',i===0);
      b.addEventListener('click',function(){$$('.fbtn',box).forEach(function(x){x.setAttribute('aria-pressed',x===b)});apply(l[1]);});box.appendChild(b);});
  }
  /* projects */
  var cats={'AI Chatbot':'data','Smart Job Portal System':'web','E-Commerce Website':'web','Movie Recommendation System':'data codsoft','Image Captioning':'data codsoft','Face Detection and Recognition':'data codsoft','Tic-Tac-Toe AI':'codsoft','Rule-Based Chatbot':'codsoft'};
  var projs=$$('.proj'),pd=$('#pd'),pdc=$('#pdc');
  projs.forEach(function(a){
    var name=$('h3',a).textContent;a.dataset.cat=cats[name]||'';
    var btn=document.createElement('button');btn.type='button';btn.className='more';btn.textContent='View details';
    a.insertBefore(btn,$('.foot',a));
    btn.addEventListener('click',function(){
      var d=$('.data',a),repo=a.dataset.cat.indexOf('codsoft')>-1?'https://github.com/kaviyashre20/CODSOFT':'https://github.com/kaviyashre20';
      pdc.innerHTML='<h3>'+name+'</h3><h4>What it does</h4><p>'+$('.what',a).innerHTML+'</p>'+(d?'<h4>Technical focus</h4><p>'+d.innerHTML.replace(/<b>Technical focus<\/b>\s*/,'')+'</p>':'')+'<h4>Built with</h4>'+$('.chips',a).outerHTML+'<p style="margin-top:20px"><a class="btn" href="'+repo+'" target="_blank" rel="noopener">View on GitHub</a></p>';
      pd.showModal();
    });
  });
  var sub=$('.projects .sub'),repoP=$('.projects .repo');
  filters($('#pfilters'),[['All','all'],['Data & ML','data'],['Web','web'],['CodSoft','codsoft']],function(f){
    projs.forEach(function(a){a.hidden=!(f==='all'||a.dataset.cat.indexOf(f)>-1);});
    var show=f==='all'||f==='codsoft';if(sub)sub.hidden=!show;if(repoP)repoP.hidden=!show;
  });
  /* certificates + lightbox */
  var certs=$$('.cert'),lb=$('#lb'),lbi=$('#lbi');
  certs.forEach(function(c){var t=$('figcaption',c).textContent;
    c.dataset.src=/Infosys/.test(t)?'Infosys':/Naan Mudhalvan/.test(t)?'Naan Mudhalvan':/Microsoft/.test(t)?'Microsoft':'Other';
    $('img',c).addEventListener('click',function(){lbi.src=this.src;lbi.alt=this.alt;lb.showModal();});});
  filters($('#cfilters'),[['All','all'],['Infosys','Infosys'],['Naan Mudhalvan','Naan Mudhalvan'],['Microsoft','Microsoft'],['Other','Other']],function(f){
    certs.forEach(function(c){c.hidden=!(f==='all'||c.dataset.src===f);});});
  $('#paperbtn').addEventListener('click',function(){var im=certs.map(function(c){return $('img',c)}).filter(function(i){return /ICGMRFT/.test(i.alt)})[0];if(im){lbi.src=im.src;lbi.alt=im.alt;lb.showModal();}});
  $$('dialog').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d||e.target.hasAttribute('data-close'))d.close();});});
})();

(function(){
  var cards=Array.prototype.slice.call(document.querySelectorAll('.acard')),panel=document.getElementById('apanel');
  function show(id){
    cards.forEach(function(c){c.setAttribute('aria-expanded',String(c.dataset.t===id));});
    panel.hidden=!id;
    Array.prototype.forEach.call(panel.querySelectorAll('.adetail'),function(d){d.hidden=d.id!=='ad-'+id;});
  }
  cards.forEach(function(c){c.addEventListener('click',function(){show(c.getAttribute('aria-expanded')==='true'?null:c.dataset.t);});});
  var hb=document.getElementById('aboutbtn');
  if(hb)hb.addEventListener('click',function(){show('profile');});
})();
