(() => {
  'use strict';
  const cfg = window.RK_CONFIG || {};
  const $ = id => document.getElementById(id);
  const modal = $('payment-dialog'), opener = $('open-payment');
  const plans = Object.freeze({'VIP Indian':2500,'NRI VIP':5000,'Premium':10000});
  const plan = $('pay-plan'), consent = $('pay-confirm'), instructions = $('pay-instructions');
  const vpa = String(cfg.upiId || '').trim(), payee = String(cfg.upiPayeeName || '').trim();
  const enabled = cfg.paymentsEnabled === true && /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/.test(vpa) && payee.length > 0;
  const wa = 'https://wa.me/' + String(cfg.whatsappNumber || '').replace(/\D/g,'');
  const money = n => '₹' + n.toLocaleString('en-IN');
  const amount = () => plans[plan.value];
  const enquiry = () => wa + '?text=' + encodeURIComponent(`Hello Radha Krishna Marriage Bureau, please confirm my ${plan.value} membership (${money(amount())}) and official payment instructions.`);
  function sync(){
    $('pay-amount').textContent = money(amount());
    $('pay-contact').href = enquiry();
    $('pay-unavailable').hidden = enabled;
    $('pay-live').hidden = !enabled;
    instructions.hidden = !enabled || !consent.checked;
    if(enabled){
      $('pay-recipient-name').textContent = payee;
      $('pay-upi-id').textContent = vpa;
      $('pay-upi').href = 'upi://pay?' + new URLSearchParams({pa:vpa,pn:payee,am:amount().toFixed(2),cu:'INR',tn:`RK ${plan.value} membership`}).toString();
    }
  }
  function resetConsent(){ consent.checked=false; $('pay-report-form').reset(); $('pay-report-status').textContent=''; $('pay-copy-status').textContent=''; sync(); }
  opener.addEventListener('click',()=>{const previous=$('plan').value;if(Object.hasOwn(plans,previous))plan.value=previous;resetConsent();modal.showModal();plan.focus();});
  modal.querySelector('.payment-close').addEventListener('click',()=>modal.close());
  modal.querySelector('.payment-dismiss').addEventListener('click',()=>modal.close());
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
  modal.addEventListener('close',()=>{resetConsent();opener.focus();});
  plan.addEventListener('change',resetConsent);
  consent.addEventListener('change',sync);
  if(enabled && /^assets\/images\/[a-zA-Z0-9_-]+\.(png|jpe?g|webp)$/i.test(String(cfg.upiQrPath||''))){
    const img=$('pay-qr');img.addEventListener('load',()=>{$('pay-qr-panel').hidden=false;});img.addEventListener('error',()=>{$('pay-qr-panel').hidden=true;});img.src=cfg.upiQrPath;
  }
  $('pay-copy').addEventListener('click',async()=>{if(!enabled||!consent.checked)return;try{await navigator.clipboard.writeText(vpa);$('pay-copy-status').textContent='UPI ID copied.';}catch{$('pay-copy-status').textContent='Copy is unavailable. Select the UPI ID shown above and copy it manually.';}});
  $('pay-report-form').addEventListener('submit',e=>{
    e.preventDefault();const form=e.currentTarget;if(!enabled||!consent.checked||!form.reportValidity())return;
    const data=Object.fromEntries(new FormData(form));
    const name=data.name.trim(), phone=data.phone.trim(), ref=data.reference.trim();
    const status=$('pay-report-status');status.replaceChildren();
    if(!name || !/^[+\d ()-]+$/.test(phone) || phone.replace(/\D/g,'').length<7 || phone.replace(/\D/g,'').length>15 || !/^[a-zA-Z0-9-]{6,40}$/.test(ref)){status.textContent='Please enter your name, valid phone number and transaction reference.';return;}
    const msg=['Hello Radha Krishna Marriage Bureau, please verify my membership payment.',`Plan: ${plan.value}`,`Expected amount: ${money(amount())}`,`Name: ${name}`,`Mobile: ${phone}`,`Transaction reference: ${ref}`,'I understand that membership activation is subject to actual payment verification.'].join('\n');
    const url=wa+'?text='+encodeURIComponent(msg);
    status.append('Your message is ready. Review and send it in WhatsApp. Payment is not verified. ');
    const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Open WhatsApp';status.append(link);
    window.open(url,'_blank','noopener,noreferrer');
  });
  sync();
})();
