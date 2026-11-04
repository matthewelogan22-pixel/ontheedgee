(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Owner slots (the bracketed facts) are hidden by the inline script at the end of each page, before first paint.

  // Open now: her hours, read in Queensland time (no daylight saving)
  var hours={1:[8,19],2:[8,19],3:[8,19],4:[8,19],5:[8,19],6:[8,14],0:null};
  function openNow(){
    var parts; try{ parts=new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Brisbane',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date()); }catch(e){ return ''; }
    var get=function(k){ var p=parts.filter(function(x){return x.type===k;})[0]; return p?p.value:''; };
    var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(get('weekday').slice(0,3)); var h=parseInt(get('hour'),10)+parseInt(get('minute'),10)/60;
    var fmt=function(x){ return x>12?(x-12)+'pm':x===12?'12pm':x+'am'; };
    var today=hours[day];
    if(today&&h>=today[0]&&h<today[1]) return 'Open now, by appointment, until '+fmt(today[1])+'.';
    for(var i=0;i<7;i++){ var d=(day+i)%7, hr=hours[d]; if(!hr) continue; if(i===0&&h>=hr[1]) continue; var when=i===0?'today':i===1?'tomorrow':['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d]; return 'Closed now. Opens '+fmt(hr[0])+' '+when+'.'; }
    return '';
  }
  var on=openNow(); [].forEach.call(document.querySelectorAll('#open-now,[data-open-now]'),function(el){ el.textContent=on; });

  // The phone menu: a full-screen sheet; Escape or any link closes it
  var mo=document.getElementById('menu-open'), mc=document.getElementById('menu-close'), sheet=document.getElementById('menu');
  function menu(open){ if(!sheet) return; sheet.hidden=!open; if(mo) mo.setAttribute('aria-expanded',String(open)); document.documentElement.style.overflow=open?'hidden':''; var f=open?mc:mo; if(f) f.focus(); }
  if(mo) mo.addEventListener('click',function(){ menu(true); });
  if(mc) mc.addEventListener('click',function(){ menu(false); });
  if(sheet){ sheet.addEventListener('click',function(e){ if(e.target.closest('a')) menu(false); }); document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!sheet.hidden) menu(false); }); }

  // Home: my place or yours sets the price line and what the booking form starts with
  var where='studio';
  var lines={
    studio:'<strong>60 min $105 · 90 min $150.</strong> A quiet room at my home in Burleigh Waters, parking at the door.',
    mobile:'<strong>60 min from $130 · 90 min from $175,</strong> travel included. My table, your lounge room, anywhere from Coolangatta to Coomera.'
  };
  function setWhere(w){
    where=w;
    [].forEach.call(document.querySelectorAll('[data-where]'),function(b){ b.setAttribute('aria-pressed',String(b.dataset.where===w)); });
    var line=document.getElementById('where-line'); if(line) line.innerHTML=lines[w];
    [].forEach.call(document.querySelectorAll('a[data-book]'),function(a){ a.href='book-now.html?where='+w; });
  }
  [].forEach.call(document.querySelectorAll('[data-where]'),function(b){ b.addEventListener('click',function(){ setWhere(b.dataset.where); }); });

  // Pricing: the suburb sets the exact price
  var zonePrice={'1':[130,175],'2':[145,190],'3':[145,190],'4':[165,210]};
  var pick=document.getElementById('suburb-pick'), out=document.getElementById('pick-out');
  if(pick){
    pick.addEventListener('change',function(){
      var z=pick.value, name=pick.options[pick.selectedIndex].text;
      var big=document.getElementById('yours-60'), ninety=document.getElementById('yours-90'), from=document.getElementById('yours-from');
      if(!z){ out.textContent=''; big.textContent='$130'; ninety.textContent='$175'; from.textContent='from, 60 minutes'; return; }
      if(z==='5'){ out.textContent=name+' is in the hinterland. Text me the address and I\'ll quote the travel the same day.'; big.textContent='ask me'; ninety.textContent='ask me'; from.textContent='60 minutes'; return; }
      var p=zonePrice[z];
      big.textContent='$'+p[0]; ninety.textContent='$'+p[1]; from.textContent='60 minutes';
      out.textContent=name+': $'+p[0]+' for 60 minutes, $'+p[1]+' for 90, travel included.';
      [].forEach.call(document.querySelectorAll('a[data-book]'),function(a){ a.href='book-now.html?where=mobile&suburb='+encodeURIComponent(name); });
    });
  }

  // Contact: the travel bands open their suburbs
  var rows=[].slice.call(document.querySelectorAll('.zrow'));
  function setZone(z){
    rows.forEach(function(r){ var on=r.dataset.z===z; r.setAttribute('aria-expanded',String(on)); var d=document.getElementById(r.getAttribute('aria-controls')); if(d) d.classList.toggle('open',on); });
  }
  rows.forEach(function(r){ r.addEventListener('click',function(){ setZone(r.dataset.z); }); });
  if(rows.length) setZone('1');

  // Book now: the button opens her booking page once the address is in; the form reads what the visitor chose on the way here
  var bl=document.getElementById('booking-link'), bn=document.getElementById('booking-note');
  if(bl){
    var url=(bl.getAttribute('data-booking')||'').trim();
    if(/^https?:\/\//.test(url)){ bl.href=url; bl.target='_blank'; bl.rel='noopener'; bl.lastChild.nodeValue='Open my booking page'; if(bn) bn.textContent='Opens in a new tab. Or build the session below and I\'ll text you back.'; }
    else if(bn){ bn.textContent='Three quick steps, about a minute. I text you back today with the time.'; }
  }
  // Book now: the session builder prices what the visitor picks, and the form reads what they chose on the way here
  var form=document.getElementById('enquiry'), status=document.getElementById('form-status');
  var q={}; location.search.replace(/^\?/,'').split('&').forEach(function(kv){ var p=kv.split('='); if(p[0]) q[decodeURIComponent(p[0])]=decodeURIComponent((p[1]||'').replace(/\+/g,' ')); });
  function pickRadio(name,test){ var hit=null; [].forEach.call(form.querySelectorAll('input[name="'+name+'"]'),function(r){ if(!hit&&test(r.value)) hit=r; }); if(hit) hit.checked=true; return !!hit; }
  function selectByText(sel,text){ if(!sel||!text) return; var t=text.toLowerCase(); [].forEach.call(sel.options,function(o){ if(o.text.toLowerCase()===t) sel.value=o.value; }); }
  function suburbName(sel){ return sel&&sel.value?sel.options[sel.selectedIndex].text:''; }
  if(form&&form.elements.kind){
    var base={'45':90,'60':105,'90':150}, travel={'1':25,'2':40,'3':40,'4':60}, addPrice={'Extra 15 minutes':25};
    var val=function(n){ var el=form.querySelector('input[name="'+n+'"]:checked'); return el?el.value:''; };
    var sumUp=function(){
      var kind=val('kind'), where=val('where'), len=val('length'), pressure=val('pressure');
      var adds=[].map.call(form.querySelectorAll('input[name="addons"]:checked'),function(c){ return c.value; });
      var price=base[len]||0; adds.forEach(function(a){ price+=addPrice[a]||0; });
      var sub=form.elements.suburb, z=sub?sub.value:'', zname=suburbName(sub);
      var text=(kind==='Not sure yet'?'A massage':kind)+(where==='Your place'?' at your place'+(zname?' in '+zname:''):' at my studio')+', '+len+' minutes'+(adds.length?', '+adds.join(', ').toLowerCase():'')+(pressure&&pressure!=="Let's see"?', '+pressure.toLowerCase()+' pressure':'')+'.';
      var pr;
      if(where==='Your place'){ if(z==='5') pr='$'+price+' plus travel, quoted by text.'; else if(!z) pr='From $'+(price+25)+', travel included.'; else pr='$'+(price+travel[z])+', travel included.'; }
      else pr='$'+price+'.';
      if(adds.indexOf('Dry needling')>=0||adds.indexOf('Cupping')>=0) pr+=' Needling or cupping priced when I confirm.';
      var vch=form.elements.voucher; if(vch&&vch.checked) pr+=' Paying with a gift voucher.';
      document.getElementById('sum-text').textContent=text; document.getElementById('sum-price').textContent=pr;
      form.elements.session.value=text+' '+pr;
      [].forEach.call(form.querySelectorAll('.pills label'),function(l){ var i=l.querySelector('input'); l.classList.toggle('on',!!(i&&i.checked)); });
    };
    form.addEventListener('change',sumUp);
    if(q.where) pickRadio('where',function(v){ return v===(q.where==='mobile'?'Your place':'My studio'); });
    if(q.service) pickRadio('kind',function(v){ return q.service.toLowerCase().indexOf(v.toLowerCase().split(' ')[0])===0&&v!=='Not sure yet'; }) || (q.service.toLowerCase().indexOf('at your place')===0&&pickRadio('where',function(v){ return v==='Your place'; }));
    if(q.length) pickRadio('length',function(v){ return v===q.length; });
    if(q.addon) [].forEach.call(form.querySelectorAll('input[name="addons"]'),function(c){ if(c.value.toLowerCase()===q.addon.toLowerCase()) c.checked=true; });
    selectByText(form.elements.suburb,q.suburb);
    if(q.notes&&form.elements.notes) form.elements.notes.value=q.notes;
    // A draft is kept for this tab, so a look at the prices and back doesn't lose the picks
    var DK='enquiry-draft', fromQuery=!!(q.where||q.service||q.length||q.addon||q.suburb||q.notes);
    var save=function(){ try{ var d={}; ['kind','where','length','pressure'].forEach(function(n){ d[n]=val(n); }); ['suburb','date','time','name','phone','notes'].forEach(function(n){ if(form.elements[n]) d[n]=form.elements[n].value; }); d.voucher=!!(form.elements.voucher&&form.elements.voucher.checked); d.addons=[].map.call(form.querySelectorAll('input[name="addons"]:checked'),function(c){ return c.value; }); sessionStorage.setItem(DK,JSON.stringify(d)); }catch(e){} };
    if(!fromQuery){ try{ var d=JSON.parse(sessionStorage.getItem(DK)||'null'); if(d){ ['kind','where','length','pressure'].forEach(function(n){ if(d[n]) pickRadio(n,function(v){ return v===d[n]; }); }); [].forEach.call(form.querySelectorAll('input[name="addons"]'),function(c){ c.checked=(d.addons||[]).indexOf(c.value)>=0; }); ['suburb','date','time','name','phone','notes'].forEach(function(n){ if(d[n]&&form.elements[n]) form.elements[n].value=d[n]; }); if(form.elements.voucher) form.elements.voucher.checked=!!d.voucher; } }catch(e){} }
    form.addEventListener('input',save); form.addEventListener('change',save);
    var dt=form.elements.date; if(dt){ var n=new Date(); dt.min=n.getFullYear()+'-'+('0'+(n.getMonth()+1)).slice(-2)+'-'+('0'+n.getDate()).slice(-2);
      var dn=document.getElementById('f-date-note');
      var checkDay=function(){ if(!dn) return; dn.textContent=''; if(!dt.value) return; var hr=hours[new Date(dt.value+'T12:00:00').getDay()]; if(!hr) dn.textContent='I\'m closed that day. Pick another and I\'ll find you a time.'; else if(hr[1]<17) dn.textContent='I finish at '+(hr[1]>12?hr[1]-12:hr[1])+'pm that day.'; };
      dt.addEventListener('change',checkDay); checkDay(); }
    sumUp();
  }
  if(form){
    var mark=function(el,on){ el.setAttribute('aria-invalid',on?'true':'false'); var f=el.closest('.field'); if(f) f.classList.toggle('err',on); };
    [].forEach.call(form.querySelectorAll('[required]'),function(i){ i.addEventListener('input',function(){ mark(i,false); }); });
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var key=form.elements.access_key.value;
      var name=form.elements.name.value.trim(), phone=form.elements.phone.value.trim(), shortPhone=phone.replace(/\D/g,'').length<8;
      mark(form.elements.name,!name); mark(form.elements.phone,!phone||shortPhone);
      if(!name||!phone){ status.className='form-status err'; status.innerHTML='I need your name and mobile so I can text you back.'; (name?form.elements.phone:form.elements.name).focus(); return; }
      if(shortPhone){ status.className='form-status err'; status.textContent='That mobile number looks short. Check it and I\'ll text you back.'; form.elements.phone.focus(); return; }
      if(key==='WEB3FORMS_ACCESS_KEY_NOT_SET'){ status.className='form-status err'; status.innerHTML='The form isn\'t connected yet. <a href="sms:+61491570156">Text 0491 570 156</a> or <a href="tel:+61491570156">call</a> instead.'; return; }
      var btn=form.querySelector('.btn'); btn.disabled=true; status.className='form-status'; status.textContent='Sending';
      var data=new FormData(form), sname=suburbName(form.elements.suburb);
      if(form.elements.suburb&&form.elements.suburb.tagName==='SELECT') data.set('suburb',sname);
      data.set('subject','Booking request: '+name+(sname?' in '+sname:'')+' ('+phone+')'+(form.elements.session&&form.elements.session.value?' - '+form.elements.session.value:''));
      var ctl=('AbortController' in window)?new AbortController():null; var t=setTimeout(function(){ if(ctl) ctl.abort(); },15000);
      fetch(form.action,{method:'POST',body:data,headers:{'Accept':'application/json'},signal:ctl?ctl.signal:undefined})
        .then(function(r){ return r.json().then(function(j){ return {ok:r.ok&&j.success,j:j}; }); })
        .then(function(res){ clearTimeout(t); btn.disabled=false;
          if(res.ok){ status.className='form-status'; status.textContent='Sent. I\'ll text you back today to confirm the time.'; form.reset(); try{ sessionStorage.removeItem('enquiry-draft'); }catch(e2){} if(form.elements.kind) form.dispatchEvent(new Event('change')); }
          else { throw new Error('nope'); } })
        .catch(function(){ clearTimeout(t); btn.disabled=false; status.className='form-status err';
          status.innerHTML='That didn\'t send. <a href="sms:+61491570156">Text 0491 570 156</a> or <a href="tel:+61491570156">call</a> and I\'ll book you in.'; });
    });
  }

  // This week: today's date on each day, today marked, in Queensland time
  var week=document.getElementById('week');
  if(week){
    try{
      var wp=new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Brisbane',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());
      var g=function(k){ return parseInt(wp.filter(function(x){ return x.type===k; })[0].value,10); };
      var today=new Date(Date.UTC(g('year'),g('month')-1,g('day'))), dow=today.getUTCDay(), mon=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      [].forEach.call(week.querySelectorAll('li'),function(li){
        var d=parseInt(li.dataset.d,10), off=(d===0?7:d)-(dow===0?7:dow), dt=new Date(today.getTime()+off*864e5);
        li.querySelector('[data-wn]').textContent=dt.getUTCDate()+' '+mon[dt.getUTCMonth()];
        if(off===0){ li.classList.add('today'); li.setAttribute('aria-current','date'); }
      });
      var todayLi=week.querySelector('.today'); if(todayLi&&week.scrollWidth>week.clientWidth) week.scrollLeft=Math.max(0,todayLi.getBoundingClientRect().left-week.getBoundingClientRect().left-20);
    }catch(e){}
  }

  // Gift vouchers: the amount on the card follows the pick, and the text link carries it
  var pillset=document.querySelector('.voucher-grid .pillset');
  if(pillset&&document.getElementById('voucher-link')){
    var vl=document.getElementById('voucher-link'), vn=document.getElementById('voucher-note'), vurl=(vl.getAttribute('data-voucher')||'').trim();
    if(/^https?:\/\//.test(vurl)){ vl.href=vurl; vl.target='_blank'; vl.rel='noopener'; if(vn) vn.textContent='Opens in a new tab. Or text me and I\'ll do it by hand.'; }
    else if(vn){ vn.textContent='Online voucher sales are being connected. Until then, text or email me and I\'ll email the voucher the same day.'; }
    var setV=function(b){
      [].forEach.call(pillset.querySelectorAll('.pill'),function(x){ x.setAttribute('aria-pressed',String(x===b)); });
      var v=b.dataset.v, l=b.dataset.l;
      document.getElementById('v-amt').textContent=v?'$'+v:'$';
      document.getElementById('v-len').textContent=v?l:'any amount';
      document.getElementById('v-sum').innerHTML=v?'A '+l.replace(' minutes',' minute').replace('90 minute at','90-minute massage at').replace(/^(\d+) minute$/,'$1-minute massage')+', <b>$'+v+'</b>.':'Any amount you like. Tell me the number and the name.';
      var body='Hi Nat, I\'d like a gift voucher for '+(v?l+' ($'+v+')':'$___')+' for ';
      var href='sms:+61491570156?&body='+encodeURIComponent(body);
      document.getElementById('v-text').href=href; if(!/^https?:\/\//.test(vurl)) vl.href=href;
    };
    [].forEach.call(pillset.querySelectorAll('.pill'),function(b){ b.addEventListener('click',function(){ setV(b); }); });
    try{ var u=new Date(); u.setFullYear(u.getFullYear()+3); document.getElementById('v-until').textContent=new Intl.DateTimeFormat('en-AU',{day:'numeric',month:'long',year:'numeric'}).format(u); }catch(e){}
  }

  // The studio: photos open large (GLightbox, loaded only on that page)
  if(window.GLightbox&&document.querySelector('.glightbox')) GLightbox({selector:'.glightbox',loop:true,touchNavigation:true,moreLength:0});

  // The health form: print
  [].forEach.call(document.querySelectorAll('#print-form,[data-print]'),function(b){ b.addEventListener('click',function(){ window.print(); }); });

  // On this page: the row of section links marks the one you're reading
  var jump=document.querySelector('.jump');
  if(jump&&'IntersectionObserver' in window){
    var jl=[].slice.call(jump.querySelectorAll('a')), jm={};
    jl.forEach(function(a){ var t=document.getElementById(a.getAttribute('href').slice(1)); if(t) jm[t.id]=a; });
    var jcur=null, setCur=function(id){ if(jcur===id) return; jcur=id; jl.forEach(function(a){ if(id&&a===jm[id]){ a.setAttribute('aria-current','true'); if(jump.scrollWidth>jump.clientWidth) jump.scrollTo({left:Math.max(0,a.offsetLeft-20),behavior:reduce?'auto':'smooth'}); } else a.removeAttribute('aria-current'); }); if(!id&&jump.scrollLeft) jump.scrollTo({left:0,behavior:reduce?'auto':'smooth'}); };
    var vis={}, spy=new IntersectionObserver(function(es){ es.forEach(function(e){ vis[e.target.id]=e.isIntersecting; }); var first=null; Object.keys(jm).forEach(function(id){ if(first===null&&vis[id]) first=id; }); setCur(first); },{rootMargin:'-20% 0px -60% 0px',threshold:0});
    Object.keys(jm).forEach(function(id){ spy.observe(document.getElementById(id)); });
  }

  // Back to top, once you're a screen and a half down
  var tt=document.getElementById('totop');
  if(tt){
    var ttOn=false, ttTick=false;
    var ttHide=null, ttLast=window.scrollY, ttCheck=function(){ ttTick=false; var y=window.scrollY, up=y<ttLast-2, down=y>ttLast+2; if(up||down) ttLast=y; var on=y>innerHeight*1.5&&(innerWidth>760||(up?true:(down?false:ttOn))); if(on===ttOn) return; ttOn=on; clearTimeout(ttHide);
      if(on){ tt.hidden=false; requestAnimationFrame(function(){ tt.classList.add('show'); }); } else { tt.classList.remove('show'); ttHide=setTimeout(function(){ tt.hidden=true; },260); } };
    window.addEventListener('scroll',function(){ if(!ttTick){ ttTick=true; requestAnimationFrame(ttCheck); } },{passive:true}); ttCheck();
    tt.addEventListener('click',function(){ window.scrollTo({top:0,behavior:reduce?'auto':'smooth'}); var top=document.getElementById('top'); if(top) try{ top.focus({preventScroll:true}); }catch(e){} });
  }

  // FAQ: type a word and only the matching questions stay
  var qf=document.getElementById('qa-q');
  if(qf){
    var qItems=[].map.call(document.querySelectorAll('.qa-group details'),function(d){ return {d:d,slot:d.hidden,text:(d.textContent+' '+(d.getAttribute('data-k')||'')).toLowerCase()}; });
    var qGroups=[].slice.call(document.querySelectorAll('.qa-group')), qNone=document.getElementById('qa-none'), qOpened=[];
    var qRun=function(){
      var t=qf.value.trim().toLowerCase(), any=false;
      if(!t){ qOpened.forEach(function(d){ d.open=false; }); qOpened=[]; }
      qItems.forEach(function(it){ var on=!t||it.text.indexOf(t)>=0; it.d.hidden=it.slot||!on; if(on&&!it.slot){ any=true; if(t.length>2&&!it.d.open){ it.d.open=true; qOpened.push(it.d); } } });
      qGroups.forEach(function(g){ g.hidden=!!t&&![].some.call(g.querySelectorAll('details'),function(d){ return !d.hidden; }); });
      if(qNone) qNone.hidden=any;
    };
    qf.addEventListener('input',qRun);
  }

  // Services: tap what's going on and the one that fits answers
  var which=document.querySelector('.which');
  if(which){
    var WHICH={'remedial':['Remedial massage','service=Remedial+massage','remedial-massage-gold-coast.html'],'sports':['Sports massage','service=Sports+massage','sports-massage-gold-coast.html'],'dry-needling':['Dry needling','addon=Dry+needling','dry-needling-gold-coast.html'],'cupping':['Cupping','addon=Cupping','cupping-gold-coast.html']};
    var wout=document.getElementById('which-out');
    [].forEach.call(which.querySelectorAll('.pill'),function(b){ b.addEventListener('click',function(){
      [].forEach.call(which.querySelectorAll('.pill'),function(x){ x.setAttribute('aria-pressed',String(x===b)); });
      var k=b.dataset.which, w=WHICH[k];
      if(k==='at-your-place') wout.innerHTML='Any of the four, on my table at your place. <a href="mobile-massage-gold-coast.html">How it works</a> or <a href="book-now.html?where=mobile">book at your place</a>.';
      else if(w) wout.innerHTML='<b>'+w[0]+'</b> is the one. <a href="'+w[2]+'">Read about it</a> or <a href="book-now.html?'+w[1]+'">book it</a>.';
    }); });
  }

  // Entrances, once each. Printing and reduced motion get everything at once; screenshot tools get a safety net. Nothing is ever left blank.
  var els=[].slice.call(document.querySelectorAll('.reveal,.gallery,.rev-list,.zlist'));
  var showAll=function(){ els.forEach(function(el){ el.classList.add('in'); }); };
  window.addEventListener('beforeprint',showAll);
  if(reduce){ showAll(); }
  else if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); },{rootMargin:'0px 0px -10% 0px',threshold:0.1});
    els.forEach(function(el){ io.observe(el); });
    if(navigator.webdriver) setTimeout(showAll,2500);
  } else { showAll(); }
})();
