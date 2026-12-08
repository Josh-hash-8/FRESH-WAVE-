(() => {
  const login=document.getElementById('riderLogin');const app=document.getElementById('riderApp');if(!login||!app)return;
  let session=FreshWavePlatform.getSession();let watchId=null;let lastSent=0;
  const message=document.getElementById('riderMessage');const note=value=>{message.textContent=value;};
  const api=(action,data={})=>FreshWavePlatform.api(action,{...data,token:session.token});
  const escape=value=>String(value||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function setSession(value){session=value;FreshWavePlatform.setSession(value);}
  function showApp(){login.hidden=true;app.hidden=false;document.getElementById('riderGreeting').textContent=session.user.full_name;loadJobs();}
  if(session&&session.user&&session.user.role==='rider')showApp();else if(session){session=null;FreshWavePlatform.setSession(null);}
  let email='';
  document.getElementById('riderLoginForm').addEventListener('submit',async event=>{event.preventDefault();email=document.getElementById('riderLoginEmail').value.trim();const button=document.getElementById('riderSendCode');button.disabled=true;note('Sending your code…');try{await FreshWavePlatform.api('sendOtp',{email,mode:'login'});document.getElementById('riderLoginForm').hidden=true;document.getElementById('riderVerifyForm').hidden=false;note('Check your email for a six-digit code.');document.getElementById('riderCode').focus();}catch(error){note(error.message);}finally{button.disabled=false;}});
  document.getElementById('riderVerifyForm').addEventListener('submit',async event=>{event.preventDefault();const button=document.getElementById('riderVerifyCode');button.disabled=true;note('Verifying…');try{const result=await FreshWavePlatform.api('verifyOtp',{email,code:document.getElementById('riderCode').value.trim()});if(result.user.role!=='rider'){FreshWavePlatform.setSession(null);throw new Error('This account does not have rider access. Ask an administrator to add you.');}setSession({token:result.token,user:result.user});showApp();}catch(error){note(error.message);}finally{button.disabled=false;}});
  document.getElementById('riderUseAnother').addEventListener('click',()=>{document.getElementById('riderVerifyForm').hidden=true;document.getElementById('riderLoginForm').hidden=false;note('');});
  document.getElementById('riderRefresh').addEventListener('click',loadJobs);
  document.getElementById('riderLogout').addEventListener('click',logout);document.getElementById('riderSignOut').addEventListener('click',event=>{event.preventDefault();logout();});
  async function logout(){stopSharing();try{await api('logout');}catch(_){}setSession(null);location.reload();}
  function renderCard(order){
    const card=document.createElement('article');card.className='job-card';
    const available=!!order.available;
    const title=document.createElement('h2');title.textContent=available?'Available delivery':`Order ${order.order_number}`;card.appendChild(title);
    const code=document.createElement('p');code.textContent='Tracking code: '+order.order_number;card.appendChild(code);
    const items=document.createElement('p');let list=[];try{list=JSON.parse(order.items_json||'[]');}catch(_){}items.textContent=list.map(x=>x.name+' × '+x.quantity).join(', ');card.appendChild(items);
    const amount=document.createElement('p');amount.textContent='Order total: UGX '+Number(order.total||0).toLocaleString();card.appendChild(amount);
    if(available){const accept=document.createElement('button');accept.className='primary-button';accept.type='button';accept.textContent='Accept delivery';accept.addEventListener('click',async()=>{accept.disabled=true;try{await api('riderAccept',{order_number:order.order_number});note('Delivery assigned to you.');await loadJobs();}catch(error){note(error.message);accept.disabled=false;}});card.appendChild(accept);return card;}
    const status=document.createElement('p');status.textContent='Status: '+String(order.order_status||'').replaceAll('_',' ');card.appendChild(status);
    const phone=document.createElement('a');phone.href='tel:'+String(order.customer_phone||'').replace(/[^+0-9]/g,'');phone.textContent=order.customer_name+' · '+order.customer_phone;card.appendChild(phone);
    const address=document.createElement('p');address.textContent=order.address||'Delivery address not provided';card.appendChild(address);
    if(order.delivery_lat&&order.delivery_lng){const map=document.createElement('a');map.href='https://maps.google.com/?q='+encodeURIComponent(order.delivery_lat+','+order.delivery_lng);map.target='_blank';map.rel='noopener';map.textContent='Open customer pin in Google Maps';card.appendChild(map);}else{const map=document.createElement('a');map.href='https://maps.google.com/?q='+encodeURIComponent(order.address||'Kampala Uganda');map.target='_blank';map.rel='noopener';map.textContent='Search this address in Google Maps';card.appendChild(map);}
    if(['preparing','ready','on_the_way'].includes(order.order_status)){
      const actions=document.createElement('div');actions.className='rider-status';
      const transitions={preparing:['ready','Ready'],ready:['on_the_way','On the way'],on_the_way:['delivered','Delivered']};const next=transitions[order.order_status];
      if(next){const button=document.createElement('button');button.type='button';button.textContent=next[1];button.addEventListener('click',()=>updateStatus(order,next[0],''));actions.appendChild(button);}
      if(order.order_status==='on_the_way'){const share=document.createElement('button');share.type='button';share.textContent=watchId===null?'Share my location':'Stop sharing';share.addEventListener('click',()=>watchId===null?startSharing():stopSharing());actions.appendChild(share);}
      card.appendChild(actions);
    }
    const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Send a delivery update';details.appendChild(summary);const field=document.createElement('textarea');field.rows=2;field.maxLength=300;field.placeholder='Optional note for dispatch';field.style.cssText='width:100%;padding:9px;border:1px solid #cbd7ce;border-radius:8px;margin-top:8px;font:inherit';details.appendChild(field);const send=document.createElement('button');send.type='button';send.className='quiet-button';send.textContent='Send update';send.addEventListener('click',()=>updateStatus(order,order.order_status,field.value.trim()));details.appendChild(send);card.appendChild(details);
    return card;
  }
  async function loadJobs(){if(!session)return;note('Loading delivery jobs…');try{const result=await api('riderJobs');const assigned=result.orders.filter(x=>!x.available);const available=result.orders.filter(x=>x.available);document.getElementById('assignedCount').textContent=assigned.length;document.getElementById('availableCount').textContent=available.length;const grid=document.getElementById('riderJobs');grid.replaceChildren();[...assigned,...available].forEach(order=>grid.appendChild(renderCard(order)));if(!result.orders.length){const empty=document.createElement('div');empty.className='panel';empty.textContent='No assigned or available deliveries right now. Refresh later for new jobs.';grid.appendChild(empty);}note('Updated '+new Date().toLocaleTimeString());}catch(error){note(error.message);if(error.message.includes('sign-in expired'))logout();}}
  async function updateStatus(order,status,noteText){try{await api('riderUpdateStatus',{order_number:order.order_number,order_status:status,notes:noteText});note('Delivery update saved.');await loadJobs();}catch(error){note(error.message);}}
  function startSharing(){if(!navigator.geolocation){note('This browser does not provide location sharing.');return;}note('Your browser will ask whether to share your location. Sharing stops when you press Stop sharing or leave this page.');watchId=navigator.geolocation.watchPosition(async position=>{const now=Date.now();if(now-lastSent<25000)return;lastSent=now;try{await api('riderLocation',{lat:position.coords.latitude,lng:position.coords.longitude,accuracy:position.coords.accuracy});note('Location shared with dispatch · '+new Date().toLocaleTimeString());}catch(error){stopSharing();note(error.message);}},error=>{stopSharing();note(error.code===1?'Location access was declined. You can still update the order status.':'Could not read your location. Check the device location setting.');},{enableHighAccuracy:true,maximumAge:10000,timeout:15000});}
  function stopSharing(){if(watchId!==null&&navigator.geolocation)navigator.geolocation.clearWatch(watchId);watchId=null;}
  window.addEventListener('beforeunload',stopSharing);
})();

