(() => {
  'use strict';
  const cfg = window.RK_CONFIG || {whatsappNumber:'918355885286', enquiryMode:'whatsapp'};
  const $ = (q, root=document) => root.querySelector(q);
  const $$ = (q, root=document) => Array.from(root.querySelectorAll(q));
  const header = $('#site-header');
  const nav = $('#nav');
  const menu = $('.menu-toggle');
  const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)');
  const setHeaderHeight = () => document.documentElement.style.setProperty('--header', `${header.offsetHeight}px`);
  setHeaderHeight(); window.addEventListener('resize', setHeaderHeight, {passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(setHeaderHeight).observe(header);
  function closeMenu(){ nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open menu'); }
  menu.addEventListener('click', () => {const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');});
  $$('#nav a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown', e=>{if(e.key==='Escape' && nav.classList.contains('open')){closeMenu();menu.focus();}});
  document.addEventListener('click', e=>{if(!header.contains(e.target))closeMenu();});
  matchMedia('(min-width: 1051px)').addEventListener('change',closeMenu);
  const sections = $$('.section-anchor'); let scheduled=false;
  function updateScroll(){
    scheduled=false;const pos=header.offsetHeight+110;let active=sections[0]?.id;
    for(const s of sections){if(s.getBoundingClientRect().top<=pos)active=s.id;}
    $$('#nav a').forEach(a=>{const yes=a.hash===`#${active}`;a.classList.toggle('active',yes);if(yes)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    const max=document.documentElement.scrollHeight-innerHeight;$('#progress').style.width=`${max>0?Math.min(100,scrollY/max*100):0}%`;
    $('#backtop').hidden=scrollY<500;
  }
  window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll);}},{passive:true});updateScroll();
  $('#backtop').addEventListener('click',()=>window.scrollTo({top:0,behavior:prefersReduced.matches?'instant':'smooth'}));
  if('IntersectionObserver' in window && !prefersReduced.matches){
    document.documentElement.classList.add('js-motion');
    const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}},{rootMargin:'0px 0px -24px 0px',threshold:0.06});
    $$('.reveal').forEach(el=>observer.observe(el));
    // Keep large blocks visible if their initial intersection is unusually small.
    window.addEventListener('load',()=>{$$('.reveal').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight && el.getBoundingClientRect().bottom>0){el.classList.add('visible');observer.unobserve(el);}});});
    prefersReduced.addEventListener('change',e=>{if(e.matches){document.documentElement.classList.remove('js-motion');observer.disconnect();}});
  }
  $$('.filter').forEach(btn=>btn.addEventListener('click',()=>{
    $$('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
    $$('.faq-group').forEach(group=>{group.hidden=btn.dataset.faq!=='all'&&btn.dataset.faq!==group.dataset.category;});
  }));
  const dialog=$('#policy-dialog');let previousFocus;
  $$('[data-policy]').forEach(btn=>btn.addEventListener('click',()=>{
    const article=document.getElementById(`policy-${btn.dataset.policy}`); if(!article)return;
    previousFocus=btn;$('#policy-title').textContent=$('h2',article).textContent;$('#policy-body').replaceChildren(...Array.from(article.children).filter(x=>x.tagName!=='H2').map(x=>x.cloneNode(true)));
    if(!dialog.open)dialog.showModal();$('.close-dialog').focus();
  }));
  $$('.close-dialog,.close-policy').forEach(b=>b.addEventListener('click',()=>dialog.close()));
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>previousFocus?.focus());
  $('#year').textContent=new Date().getFullYear();
  if(cfg.facebookUrl){try{const url=new URL(cfg.facebookUrl);if(url.protocol==='https:'){const f=$('#facebook-link');f.href=url.href;f.hidden=false;}}catch{}}
  // Phone is stored in international digits; links are kept consistent with the config.
  const whatsappBase=`https://wa.me/${String(cfg.whatsappNumber).replace(/\D/g,'')}`;
  $$('a[href^="https://wa.me/"]').forEach(a=>a.href=whatsappBase);
  if(cfg.email)$$('a[href^="mailto:"]').forEach(a=>{a.href=`mailto:${cfg.email}`;});
  $$('[data-plan]').forEach(a=>a.addEventListener('click',()=>{$('#plan').value=a.dataset.plan;}));
  const form=$('#enquiry'), status=$('#form-status'), submit=$('.submit',form), note=$('#form-note');
  const emailMode=cfg.enquiryMode==='email';
  if(emailMode){$('#submit-label').textContent='Submit Enquiry';note.textContent='Your enquiry will be sent to our bureau using the configured email service.';}
  function showStatus(text, fallback){status.textContent=text;if(fallback){status.append(' ');const a=document.createElement('a');a.href=fallback;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Open WhatsApp enquiry';status.append(a);}}
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(!form.reportValidity())return;
    const data=Object.fromEntries(new FormData(form).entries());
    if(data.website){showStatus('Unable to prepare this enquiry.');return;}
    if((data.phone.match(/\d/g)||[]).length<7||(data.phone.match(/\d/g)||[]).length>15){showStatus('Please enter a valid phone number with country code.');form.elements.phone.focus();return;}
    const message=['Hello Radha Krishna Marriage Bureau, I would like to enquire about matrimonial services.',`Name: ${data.name}`,`Phone: ${data.phone}`,data.email?`Email: ${data.email}`:'',`Enquiring for: ${data.for}`,`Interested in: ${data.plan}`,data.location?`Preferred location: ${data.location}`:'',data.message?`Message: ${data.message}`:'','I agree to be contacted regarding this enquiry.'].filter(Boolean).join('\n');
    const url=`${whatsappBase}?text=${encodeURIComponent(message)}`;
    if(!emailMode){showStatus('Your message is ready. Review it in WhatsApp and press Send. Nothing has been submitted yet.',url);window.open(url,'_blank','noopener,noreferrer');return;}
    submit.disabled=true;showStatus('Submitting your enquiry…');
    try{const response=await fetch(cfg.enquiryEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data),credentials:'same-origin'});const result=await response.json();if(!response.ok||!result.ok)throw new Error(result.message||'Enquiry delivery is unavailable.');showStatus('Thank you! Your enquiry has been accepted for email delivery. Our bureau will contact you.');form.reset();}
    catch(error){showStatus('We could not submit your enquiry by email. Please try again or continue through WhatsApp.',url);}
    finally{submit.disabled=false;}
  });
})();
