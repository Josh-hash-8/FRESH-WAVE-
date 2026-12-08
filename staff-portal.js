(() => {
  const config=window.FRESH_WAVE_CONFIG||{};
  const app=document.getElementById('adminApp');
  if(!app)return;
  const loading=document.getElementById('adminLoading');
  const session=FreshWavePlatform.getSession();
  if(!session||!session.user||session.user.role!=='admin'){location.replace('admin-login.html');return;}
  app.hidden=false;if(loading)loading.remove();
  document.getElementById('adminGreeting').textContent='Signed in as '+session.user.full_name;
  const message=document.getElementById('adminMessage');
  let snapshot=null;
  const labels={awaiting_payment:'Awaiting payment',confirmed:'Confirmed',preparing:'Preparing',ready:'Ready for dispatch',on_the_way:'On the way',delivered:'Delivered',cancelled:'Cancelled'};
  const cash=value=>'UGX '+Number(value||0).toLocaleString();
  const el=(tag,cls='',value='')=>{const node=document.createElement(tag);if(cls)node.className=cls;if(value!==undefined)node.textContent=String(value);return node;};
  const notify=value=>{message.textContent=value;setTimeout(()=>{if(message.textContent===value)message.textContent='';},7000);};
  async function api(action,data={}){return FreshWavePlatform.api(action,{...data,token:session.token});}
  function section(name){document.querySelectorAll('.portal-section').forEach(x=>x.hidden=x.id!=='section-'+name);document.querySelectorAll('.portal-nav button').forEach(x=>{if(x.dataset.section===name)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current');});document.getElementById('portalTitle').textContent=document.querySelector(`[data-section="${name}"]`).textContent; if(name==='map')loadMap();}
  document.querySelectorAll('.portal-nav [data-section]').forEach(button=>button.addEventListener('click',()=>section(button.dataset.section)));
  document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>section(button.dataset.open)));
  document.getElementById('adminRefresh').addEventListener('click',refresh);
  document.getElementById('refreshMap').addEventListener('click',loadMap);
  document.getElementById('adminSignOut').addEventListener('click',async()=>{try{await api('logout');}catch(_){}FreshWavePlatform.setSession(null);location.href='admin-login.html';});

  function renderOverview(data){
    document.getElementById('statOrders').textContent=data.stats.orders;
    document.getElementById('statActive').textContent=data.stats.active;
    document.getElementById('statPayments').textContent=data.stats.pendingPayments;
    document.getElementById('statRevenue').textContent=cash(data.stats.revenue30d);
    const body=document.getElementById('recentOrders');body.replaceChildren();
    data.orders.slice(0,8).forEach(order=>{const row=el('tr');const code=el('td');code.appendChild(el('strong','',order.order_number));const customer=el('td');customer.appendChild(el('strong','',order.customer_name));customer.appendChild(el('small','',order.customer_phone));const total=el('td','',cash(order.total));const payment=el('td');payment.appendChild(el('span','pill '+(order.payment_status==='awaiting_verification'?'pending':''),String(order.payment_status).replaceAll('_',' ')));const status=el('td','',labels[order.order_status]||order.order_status);row.append(code,customer,total,payment,status);body.appendChild(row);});
  }

  function renderOrders(orders,riders){
    const body=document.getElementById('allOrders');body.replaceChildren();
    orders.forEach(order=>{
      const row=el('tr');
      const code=el('td');code.appendChild(el('strong','',order.order_number));code.appendChild(el('small','',new Date(order.created_at).toLocaleString()));
      const who=el('td');who.appendChild(el('strong','',order.customer_name));who.appendChild(el('small','',order.customer_phone));who.appendChild(el('small','',order.address));
      const itemsCell=el('td');let items=[];try{items=JSON.parse(order.items_json||'[]');}catch(_){}items.forEach(item=>itemsCell.appendChild(el('small','',item.name+' × '+item.quantity)));itemsCell.appendChild(el('strong','',cash(order.total)));
      const payment=el('td');payment.appendChild(el('span','pill '+(order.payment_status==='awaiting_verification'?'pending':''),String(order.payment_status).replaceAll('_',' ')));payment.appendChild(el('small','',order.payment_method));if(order.transaction_ref)payment.appendChild(el('small','',`Reference: ${order.transaction_ref}`));
      if(order.payment_status==='awaiting_verification'){
        const actions=el('div','table-action');const approve=el('button','approve','Mark paid');approve.type='button';approve.addEventListener('click',()=>paymentAction(order,'paid'));const reject=el('button','reject','Reject');reject.type='button';reject.addEventListener('click',()=>paymentAction(order,'rejected'));actions.append(approve,reject);payment.appendChild(actions);
      }
      const controls=el('td');
      const statusSelect=el('select');statusSelect.setAttribute('aria-label','Order status for '+order.order_number);['confirmed','preparing','ready','on_the_way','delivered','cancelled'].forEach(value=>{const option=el('option','',labels[value]);option.value=value;if(order.order_status===value)option.selected=true;statusSelect.appendChild(option);});
      const statusSave=el('button','quiet-button','Update');statusSave.type='button';statusSave.addEventListener('click',async()=>{try{await api('updateOrderStatus',{order_number:order.order_number,order_status:statusSelect.value});notify('Order status updated.');await refresh();}catch(error){notify(error.message);}});
      const riderSelect=el('select');riderSelect.setAttribute('aria-label','Assign rider for '+order.order_number);const noRider=el('option','','Choose rider');noRider.value='';riderSelect.appendChild(noRider);riders.forEach(rider=>{const option=el('option','',rider.full_name);option.value=rider.user_id;if(order.rider_id===rider.user_id)option.selected=true;riderSelect.appendChild(option);});
      const assign=el('button','quiet-button','Assign');assign.type='button';assign.addEventListener('click',async()=>{if(!riderSelect.value){notify('Choose a rider first.');return;}try{await api('assignRider',{order_number:order.order_number,rider_id:riderSelect.value});notify('Rider assigned.');await refresh();}catch(error){notify(error.message);}});
      controls.append(statusSelect,statusSave,riderSelect,assign);if(order.notes)controls.appendChild(el('small','',order.notes));
      row.append(code,who,itemsCell,payment,controls);body.appendChild(row);
    });
  }

  async function paymentAction(order,decision){const verb=decision==='paid'?'mark this mobile money payment as paid':'reject this payment';if(!window.confirm('Have you checked the merchant account and want to '+verb+'?'))return;try{await api('verifyPayment',{order_number:order.order_number,decision});notify('Payment review saved.');await refresh();}catch(error){notify(error.message);}}

  function renderProducts(products){
    const body=document.getElementById('productsTable'),options=document.getElementById('saleProducts');body.replaceChildren();options.replaceChildren();
    products.forEach(product=>{
      const option=el('option','',product.name);option.value=product.product_id;options.appendChild(option);
      const row=el('tr');row.appendChild(el('td','',product.name));row.appendChild(el('td','',product.category));row.appendChild(el('td','',cash(product.price)));row.appendChild(el('td','',product.onSale?cash(product.sale_price):'—'));row.appendChild(el('td','',product.active?'Yes':'No'));
      const action=el('td');const edit=el('button','quiet-button','Edit');edit.type='button';edit.addEventListener('click',()=>fillProduct(product));action.appendChild(edit);row.appendChild(action);body.appendChild(row);
    });
  }
  function fillProduct(p){document.getElementById('productId').value=p.product_id;document.getElementById('productName').value=p.name;document.getElementById('productPrice').value=p.price;document.getElementById('productCategory').value=p.category;document.getElementById('productUnit').value=p.unit;document.getElementById('productImage').value=p.image;document.getElementById('productSalePrice').value=p.sale_price||0;document.getElementById('productStock').value=p.stock||'';document.getElementById('productOnSale').checked=!!p.onSale;document.getElementById('productActive').checked=!!p.active;section('products');document.getElementById('productName').focus();}
  document.getElementById('productForm').addEventListener('submit',async event=>{event.preventDefault();const p={product_id:document.getElementById('productId').value,name:document.getElementById('productName').value.trim(),price:document.getElementById('productPrice').value,category:document.getElementById('productCategory').value,unit:document.getElementById('productUnit').value.trim(),image:document.getElementById('productImage').value.trim(),sale_price:document.getElementById('productSalePrice').value,on_sale:document.getElementById('productOnSale').checked,stock:document.getElementById('productStock').value,active:document.getElementById('productActive').checked};try{await api('saveProduct',p);notify('Product saved.');event.currentTarget.reset();document.getElementById('productId').value='';await refresh();}catch(error){notify(error.message);}});
  document.getElementById('productForm').addEventListener('reset',()=>setTimeout(()=>document.getElementById('productId').value='',0));

  function renderSales(sales){const list=document.getElementById('salesList');list.replaceChildren();sales.forEach(sale=>{const row=el('div','list-row'),details=el('div');details.appendChild(el('h3','',sale.title));details.appendChild(el('p','',`${Number(sale.discount_percent)}% · ${sale.active?'Active':'Paused'} · ${sale.starts_at||'Now'}${sale.ends_at?' — '+sale.ends_at:''}`));const button=el('button','quiet-button',sale.active?'Remove':'Removed');button.type='button';button.disabled=!sale.active;button.addEventListener('click',async()=>{try{await api('deleteFlashSale',{sale_id:sale.sale_id});notify('Sale removed.');await refresh();}catch(error){notify(error.message);}});row.append(details,button);list.appendChild(row);});}
  document.getElementById('saleForm').addEventListener('submit',async event=>{event.preventDefault();const selected=[...document.getElementById('saleProducts').selectedOptions].map(x=>x.value);if(!selected.length){notify('Choose at least one product for the sale.');return;}try{await api('saveFlashSale',{sale_id:document.getElementById('saleId').value,title:document.getElementById('saleTitle').value.trim(),discount_percent:document.getElementById('saleDiscount').value,starts_at:document.getElementById('saleStarts').value,ends_at:document.getElementById('saleEnds').value,product_ids:selected,active:document.getElementById('saleActive').checked});notify('Flash sale saved.');event.currentTarget.reset();await refresh();}catch(error){notify(error.message);}});

  function renderRiders(riders){const list=document.getElementById('riderList');list.replaceChildren();riders.forEach(rider=>{const row=el('div','list-row'),details=el('div');details.appendChild(el('h3','',rider.full_name));details.appendChild(el('p','',rider.email+' · '+rider.phone));row.append(details,el('span','pill','Active'));list.appendChild(row);});}
  document.getElementById('riderForm').addEventListener('submit',async event=>{event.preventDefault();try{await api('saveRider',{full_name:document.getElementById('riderName').value.trim(),email:document.getElementById('riderEmail').value.trim(),phone:document.getElementById('riderPhone').value.trim()});notify('Rider account added.');event.currentTarget.reset();await refresh();}catch(error){notify(error.message);}});

  document.getElementById('mapFallback').hidden=false;
  async function loadMap(){
    const mapElement=document.getElementById('liveMap'),fallback=document.getElementById('mapFallback');
    try{
      const data=await api('riderMap');
      if(!config.googleMapsApiKey){mapElement.hidden=true;fallback.hidden=false;fallback.replaceChildren(el('p','','Add a restricted Google Maps JavaScript API key in config.js to show this live map. Active locations are listed below.'));
        const list=el('ul');data.locations.forEach(loc=>{const item=el('li');item.appendChild(el('strong','',`Rider ${loc.rider_id}: `));item.appendChild(document.createTextNode(`${Number(loc.lat).toFixed(5)}, ${Number(loc.lng).toFixed(5)} · updated ${new Date(loc.recorded_at).toLocaleTimeString()}`));const link=document.createElement('a');link.href=`https://maps.google.com/?q=${encodeURIComponent(loc.lat+','+loc.lng)}`;link.target='_blank';link.rel='noopener';link.textContent=' Open in Maps';item.appendChild(link);list.appendChild(item);});data.orders.forEach(order=>{const item=el('li','',`${order.order_number} · ${labels[order.order_status]||order.order_status} · ${order.address||'Address not available'}${order.delivery_lat&&order.delivery_lng?' · pin saved':''}`);list.appendChild(item);});fallback.appendChild(list);return;}
      mapElement.hidden=false;fallback.hidden=true;
      if(!window.google||!google.maps){await loadGoogleMaps();}
      const map=new google.maps.Map(mapElement,{center:{lat:0.3476,lng:32.5825},zoom:12,mapTypeControl:false,streetViewControl:false,fullscreenControl:true});
      const bounds=new google.maps.LatLngBounds();let count=0;
      const marker=(position,title,label)=>{const m=new google.maps.Marker({position,title,label,map});const info=new google.maps.InfoWindow({content:document.createTextNode(title)});m.addListener('click',()=>info.open({map,anchor:m}));bounds.extend(position);count++;};
      data.locations.forEach(loc=>marker({lat:Number(loc.lat),lng:Number(loc.lng)},`Rider location · ${new Date(loc.recorded_at).toLocaleTimeString()}`,'R'));
      data.orders.forEach(order=>{const lat=Number(order.delivery_lat),lng=Number(order.delivery_lng);if(Number.isFinite(lat)&&Number.isFinite(lng)&&lat!==0&&lng!==0)marker({lat,lng},`Delivery ${order.order_number} · ${labels[order.order_status]||order.order_status}`,'D');});
      if(count)map.fitBounds(bounds);else map.setCenter({lat:0.3476,lng:32.5825});
    }catch(error){fallback.hidden=false;fallback.textContent=error.message;}
  }
  function loadGoogleMaps(){return new Promise((resolve,reject)=>{if(window.google&&google.maps){resolve();return;}const script=document.createElement('script');script.src='https://maps.googleapis.com/maps/api/js?key='+encodeURIComponent(config.googleMapsApiKey);script.async=true;script.onload=resolve;script.onerror=()=>reject(new Error('Google Maps could not load. Check the API key and its website restrictions.'));document.head.appendChild(script);});}

  async function refresh(){notify('Refreshing staff data…');try{snapshot=await api('adminSummary');renderOverview(snapshot);renderOrders(snapshot.orders,snapshot.riders);renderProducts(snapshot.products);renderSales(snapshot.sales);renderRiders(snapshot.riders);message.textContent='Updated '+new Date().toLocaleTimeString();}catch(error){notify(error.message);if(error.message.includes('sign-in expired')){FreshWavePlatform.setSession(null);location.href='admin-login.html';}}}
  refresh();
})();

