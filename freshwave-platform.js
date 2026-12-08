(() => {
  const config = window.FRESH_WAVE_CONFIG || {};
  const SESSION_KEY = "freshWaveSession";
  let bridgeFrame = null;
  let bridgeOrigin = "";
  let bridgeReady = null;
  let trustedBridge = false;
  const pending = new Map();
  const readSession = () => { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch (_) { return null; } };
  let session = readSession();
  const setSession = value => { session = value; if (value) sessionStorage.setItem(SESSION_KEY, JSON.stringify(value)); else sessionStorage.removeItem(SESSION_KEY); updateAccountUI(); };
  const text = (node, value) => { if (node) node.textContent = value == null ? "" : String(value); };
  const escape = value => String(value == null ? "" : value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));

  function ensureBridge() {
    if (!config.appsScriptUrl) return Promise.reject(new Error("Fresh Wave’s Google Sheets service has not been connected yet. Follow LAUNCH-GUIDE.md to finish setup."));
    if (bridgeReady) return bridgeReady;
    bridgeReady = new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("Could not reach Fresh Wave’s data service. Check the Apps Script deployment URL.")), 18000);
      const endpoint = String(config.appsScriptUrl).trim();
      const url = endpoint + (endpoint.includes("?") ? "&" : "?") + "bridge=1";
      bridgeFrame = document.createElement("iframe");
      bridgeFrame.title = "Secure Fresh Wave connection";
      bridgeFrame.setAttribute("aria-hidden", "true");
      bridgeFrame.style.cssText = "position:absolute;width:1px;height:1px;border:0;left:-10000px;top:0";
      const message = event => {
        if (!bridgeFrame || event.source !== bridgeFrame.contentWindow) return;
        let validOrigin = false;
        try { const host = new URL(event.origin).hostname; validOrigin = host === "script.google.com" || host === "script.googleusercontent.com" || host.endsWith(".script.googleusercontent.com"); } catch (_) {}
        if (!validOrigin) return;
        if (event.data && event.data.type === "FW_READY") {
          trustedBridge = true;
          bridgeOrigin = event.origin;
          clearTimeout(timeout);
          resolve();
          return;
        }
        if (event.data && event.data.type === "FW_RESPONSE") {
          const waiter = pending.get(event.data.id);
          if (!waiter) return;
          pending.delete(event.data.id);
          clearTimeout(waiter.timer);
          const result = event.data.result || {};
          if (result.ok === false) waiter.reject(new Error(result.error || "The request failed."));
          else waiter.resolve(result);
        }
      };
      window.addEventListener("message", message);
      bridgeFrame.src = url;
      document.body.appendChild(bridgeFrame);
      bridgeReady = bridgeReady.catch(error => { window.removeEventListener("message", message); bridgeReady = null; if (bridgeFrame) bridgeFrame.remove(); bridgeFrame = null; throw error; });
    });
    return bridgeReady;
  }

  async function api(action, data = {}) {
    await ensureBridge();
    if (!trustedBridge || !bridgeFrame || !bridgeOrigin) throw new Error("The Fresh Wave connection could not be verified.");
    const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { pending.delete(id); reject(new Error("Fresh Wave did not respond in time. Please try again.")); }, 25000);
      pending.set(id, {resolve,reject,timer});
      bridgeFrame.contentWindow.postMessage({type:"FW_REQUEST",id,action,payload:data}, bridgeOrigin);
    });
  }

  function notify(message, type = "info") {
    if (typeof window.showNotification === "function") window.showNotification(message,type);
    else window.alert(message);
  }

  function ensureAuthModal() {
    let modal = document.getElementById("fwAccountModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "fwAccountModal";
    modal.className = "modal";
    modal.setAttribute("role","dialog");
    modal.setAttribute("aria-modal","true");
    modal.setAttribute("aria-labelledby","fwAccountTitle");
    modal.innerHTML = `<div class="modal-content fw-account-modal"><button type="button" class="close" aria-label="Close" data-fw-close>&times;</button><p class="fw-account-kicker">FRESH WAVE ACCOUNT</p><h2 id="fwAccountTitle">Sign in to continue</h2><p class="fw-account-copy">We’ll email you a one-time code. No password to remember.</p><div class="fw-account-switch"><button type="button" data-fw-mode="login" aria-pressed="true">Sign in</button><button type="button" data-fw-mode="signup" aria-pressed="false">Create account</button></div><form id="fwAccountForm"><div data-fw-profile-fields hidden><label for="fwFullName">Full name</label><input id="fwFullName" autocomplete="name" maxlength="100" placeholder="Your name"><label for="fwPhone">Phone number</label><input id="fwPhone" type="tel" autocomplete="tel" placeholder="07… or +256…"></div><label for="fwEmail">Email address</label><input id="fwEmail" type="email" autocomplete="email" required maxlength="160" placeholder="you@example.com"><button class="fw-account-submit" type="submit" data-fw-send>Send sign-in code</button><div data-fw-code-fields hidden><label for="fwOtp">Six-digit code</label><input id="fwOtp" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" placeholder="123456"><button class="fw-account-submit" type="button" data-fw-verify>Verify and continue</button></div><p class="fw-account-status" role="status" aria-live="polite"></p></form><p class="fw-account-privacy">Your account details are stored in the private Fresh Wave Google Sheet.</p></div>`;
    document.body.appendChild(modal);
    let mode = "login";
    modal.querySelector("[data-fw-close]").addEventListener("click",() => modal.classList.remove("active"));
    modal.addEventListener("click",event => { if(event.target===modal)modal.classList.remove("active"); });
    modal.querySelectorAll("[data-fw-mode]").forEach(button => button.addEventListener("click",() => {
      mode=button.dataset.fwMode;
      modal.querySelectorAll("[data-fw-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
      modal.querySelector("[data-fw-profile-fields]").hidden=mode!=="signup";
      text(modal.querySelector("#fwAccountTitle"),mode==="signup"?"Create your account":"Sign in to continue");
      text(modal.querySelector("[data-fw-send]"),mode==="signup"?"Create account and send code":"Send sign-in code");
      text(modal.querySelector(".fw-account-copy"),mode==="signup"?"Add your contact details. We’ll email you a one-time code to verify your account.":"We’ll email you a one-time code. No password to remember.");
      modal.querySelector("[data-fw-code-fields]").hidden=true;
      modal.querySelector("[data-fw-send]").hidden=false;
      text(modal.querySelector(".fw-account-status"),"");
    }));
    modal.querySelector("#fwAccountForm").addEventListener("submit",async event=>{
      event.preventDefault();
      const status=modal.querySelector(".fw-account-status");
      const email=modal.querySelector("#fwEmail").value.trim();
      const button=modal.querySelector("[data-fw-send]");
      button.disabled=true; text(status,"Sending a code…");
      try {
        await api("sendOtp",{email,mode,full_name:modal.querySelector("#fwFullName").value.trim(),phone:modal.querySelector("#fwPhone").value.trim()});
        modal.querySelector("[data-fw-code-fields]").hidden=false;
        button.hidden=true;
        text(status,"Check your email for the six-digit code. It expires in 10 minutes.");
        modal.querySelector("#fwOtp").focus();
      } catch(error) { text(status,error.message); }
      finally { button.disabled=false; }
    });
    modal.querySelector("[data-fw-verify]").addEventListener("click",async()=>{
      const status=modal.querySelector(".fw-account-status");
      const button=modal.querySelector("[data-fw-verify]");
      const email=modal.querySelector("#fwEmail").value.trim();
      const code=modal.querySelector("#fwOtp").value.trim();
      button.disabled=true; text(status,"Verifying…");
      try {
        const result=await api("verifyOtp",{email,code});
        setSession({token:result.token,user:result.user});
        modal.classList.remove("active");
        notify("You’re signed in, "+(result.user.full_name||"welcome back")+".","success");
        if(typeof window.loadCatalogFromSheets==="function") window.loadCatalogFromSheets();
      } catch(error) { text(status,error.message); }
      finally { button.disabled=false; }
    });
    modal.dataset.mode="login";
    return modal;
  }

  function showAccount(mode="login") {
    const modal=ensureAuthModal();
    const target=modal.querySelector(`[data-fw-mode="${mode}"]`);
    if(target)target.click();
    modal.classList.add("active");
    setTimeout(()=>modal.querySelector("#fwEmail").focus(),30);
  }

  function updateAccountUI() {
    const user=session&&session.user;
    const name=document.getElementById("userNameDisplay");
    if(name)name.textContent=user?user.full_name.split(" ")[0]:"Account";
    const info=document.getElementById("userInfoSection");
    const links=document.getElementById("userLinksSection");
    if(info){
      info.replaceChildren();
      const intro=document.createElement("p"); intro.textContent=user?"Signed in as "+user.email:"Sign in or create an account before checkout."; info.appendChild(intro);
      const action=document.createElement("button"); action.type="button"; action.textContent=user?"My profile":"Sign in / Register"; action.addEventListener("click",()=>user?showProfile():showAccount("login")); info.appendChild(action);
    }
    if(links)links.style.display=user?"block":"none";
  }

  function showProfile() {
    if(!session){showAccount("login");return;}
    let modal=document.getElementById("fwProfileModal");
    if(!modal){
      modal=document.createElement("div"); modal.id="fwProfileModal"; modal.className="modal"; modal.setAttribute("role","dialog"); modal.setAttribute("aria-modal","true");
      modal.innerHTML=`<div class="modal-content fw-account-modal"><button type="button" class="close" aria-label="Close" data-close>&times;</button><p class="fw-account-kicker">YOUR ACCOUNT</p><h2>Profile details</h2><form data-profile><label for="fwProfileName">Full name</label><input id="fwProfileName" maxlength="100" autocomplete="name"><label for="fwProfilePhone">Phone number</label><input id="fwProfilePhone" type="tel" autocomplete="tel"><label for="fwProfileAddress">Delivery address</label><textarea id="fwProfileAddress" rows="3" maxlength="500"></textarea><label for="fwProfilePhoto">Profile picture</label><input id="fwProfilePhoto" type="file" accept="image/*"><button class="fw-account-submit" type="submit">Save profile</button><button class="fw-account-secondary" type="button" data-signout>Sign out</button><p class="fw-account-status" role="status" aria-live="polite"></p></form></div>`;
      document.body.appendChild(modal);
      modal.querySelector("[data-close]").addEventListener("click",()=>modal.classList.remove("active"));
      modal.querySelector("[data-signout]").addEventListener("click",async()=>{try{await api("logout",{token:session&&session.token});}catch(_){}setSession(null);modal.classList.remove("active");notify("You have signed out.","info");});
      modal.querySelector("[data-profile]").addEventListener("submit",async event=>{
        event.preventDefault(); const form=event.currentTarget; const status=modal.querySelector(".fw-account-status"); const save=form.querySelector("[type=submit]"); save.disabled=true; text(status,"Saving your profile…");
        try {
          const file=modal.querySelector("#fwProfilePhoto").files[0];
          const photo_data=file?await compressPhoto(file):undefined;
          const result=await api("updateProfile",{token:session.token,full_name:modal.querySelector("#fwProfileName").value.trim(),phone:modal.querySelector("#fwProfilePhone").value.trim(),address:modal.querySelector("#fwProfileAddress").value.trim(),photo_data});
          setSession({...session,user:result.user}); text(status,"Profile saved."); updateAccountUI();
        } catch(error){text(status,error.message);} finally{save.disabled=false;}
      });
    }
    modal.querySelector("#fwProfileName").value=session.user.full_name||"";
    modal.querySelector("#fwProfilePhone").value=session.user.phone||"";
    modal.querySelector("#fwProfileAddress").value=session.user.address||"";
    text(modal.querySelector(".fw-account-status"),""); modal.classList.add("active");
  }

  function compressPhoto(file) {
    return new Promise((resolve,reject)=>{
      if(!file.type.startsWith("image/")){reject(new Error("Choose an image file."));return;}
      const reader=new FileReader(); reader.onerror=()=>reject(new Error("Could not read that picture."));
      reader.onload=()=>{const image=new Image(); image.onerror=()=>reject(new Error("Could not open that picture.")); image.onload=()=>{const side=220,scale=Math.min(1,side/Math.max(image.width,image.height));const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));canvas.getContext("2d").drawImage(image,0,0,canvas.width,canvas.height);let data=canvas.toDataURL("image/jpeg",0.65);if(data.length>44000)data=canvas.toDataURL("image/jpeg",0.45);if(data.length>45000){reject(new Error("That image is too large. Choose a smaller photo."));return;}resolve(data);}; image.src=String(reader.result);}; reader.readAsDataURL(file);
    });
  }

  async function saveOrder(method, transactionRef="") {
    if(!session){showAccount("login");throw new Error("Sign in to continue with checkout.");}
    const fullName=document.getElementById("checkoutCustomerName")?.value.trim()||session.user.full_name||"";
    const phone=document.getElementById("checkoutCustomerPhone")?.value.trim()||session.user.phone||"";
    const address=document.getElementById("deliveryAddressInput")?.value.trim()||session.user.address||"";
    if(!fullName||!phone||!address)throw new Error("Complete your name, phone number, and delivery address.");
    const saved=await api("updateProfile",{token:session.token,full_name:fullName,phone,address});
    setSession({...session,user:saved.user});
    const currentCart=typeof cart!=="undefined"?cart:[];
    const items=currentCart.map(item=>({product_id:item.product_id||item.id,name:item.name,quantity:Number(item.quantity)}));
    const order=await api("createOrder",{token:session.token,items,address,payment_method:method,transaction_ref:transactionRef,notes:"",location:window.fwDeliveryLocation||null});
    if(typeof cart!=="undefined")cart=[]; localStorage.setItem("cart","[]"); if(typeof window.updateCartUI==="function")window.updateCartUI();
    if(typeof window.closeCheckoutModal==="function")window.closeCheckoutModal();
    if(typeof window.closePaymentInstructionsModal==="function")window.closePaymentInstructionsModal();
    sessionStorage.removeItem("pendingOrder");
    const title=document.getElementById("confirmationTitle"); const message=document.getElementById("confirmationMessage");
    text(title,"Order received");
    text(message,`Tracking code ${order.order_number}. Total: UGX ${Number(order.total).toLocaleString()}. ${method==="cod"?"Pay cash when it arrives.":"Your payment reference is awaiting staff verification."} We’ve emailed your receipt.`);
    const success=document.getElementById("paymentConfirmationModal"); if(success)success.classList.add("active");
    notify("Order received. Your tracking code is "+order.order_number,"success");
    return order;
  }

  function addLocationControl() {
    const address=document.getElementById("deliveryAddressInput"); if(!address||document.getElementById("fwLocationButton"))return;
    const row=document.createElement("div"); row.className="fw-location-row";
    const button=document.createElement("button"); button.id="fwLocationButton"; button.type="button"; button.className="fw-account-secondary"; button.textContent="Use my current location (optional)";
    const note=document.createElement("span"); note.textContent="Only shared if you choose to allow it.";
    row.append(button,note); address.insertAdjacentElement("afterend",row);
    button.addEventListener("click",()=>{
      if(!navigator.geolocation){notify("Location sharing is not available in this browser.","warning");return;}
      button.disabled=true; button.textContent="Finding your location…";
      navigator.geolocation.getCurrentPosition(pos=>{window.fwDeliveryLocation={lat:pos.coords.latitude,lng:pos.coords.longitude,accuracy:pos.coords.accuracy};button.textContent="Location added ✓";button.disabled=false;},err=>{button.textContent="Use my current location (optional)";button.disabled=false;notify(err.code===1?"Location access was declined. You can still enter your address.":"Could not get your location. Enter your address instead.","warning");},{enableHighAccuracy:true,timeout:12000,maximumAge:60000});
    });
  }

  async function loadCatalogFromSheets() {
    try {
      const result=await api("catalog");
      if(Array.isArray(result.products)&&result.products.length&&typeof products!=="undefined"){
        products=result.products.map(p=>({id:p.product_id,name:p.name,price:p.price,salePrice:p.sale_price||p.salePrice||p.price,category:p.category,image:p.image,unit:p.unit,onSale:!!p.onSale}));
        if(typeof cart!=="undefined")cart.forEach(item=>{const product=products.find(p=>p.name===item.name);if(product)item.price=product.onSale?product.salePrice:product.price;});
        if(typeof filterProducts==="function")filterProducts(); if(typeof loadSaleProducts==="function")loadSaleProducts(); if(typeof loadPricingTable==="function")loadPricingTable(); if(typeof updateCartUI==="function")updateCartUI();
      }
    } catch(_) { /* The setup guide explains how to connect the optional backend. */ }
  }

  async function showDashboard() {
    if(!session){showAccount("login");return;}
    if(typeof hideAllSections==="function")hideAllSections();
    const section=document.getElementById("dashboardSection"); if(section)section.style.display="block";
    const target=document.getElementById("dashboardContent"); if(!target)return;
    target.replaceChildren(); const loading=document.createElement("p"); loading.textContent="Loading your orders…"; target.appendChild(loading);
    try {
      const result=await api("customerOrders",{token:session.token}); target.replaceChildren();
      if(!result.orders.length){const empty=document.createElement("div");empty.className="empty-orders";empty.innerHTML="<h3>No orders yet</h3><p>Your orders and tracking codes will appear here.</p><button class=\"btn-primary\" type=\"button\" data-shop>Browse produce</button>";empty.querySelector("[data-shop]").addEventListener("click",()=>window.showProducts());target.appendChild(empty);return;}
      result.orders.forEach(order=>{const card=document.createElement("article");card.className="local-order-card";const heading=document.createElement("h3");heading.textContent="Order "+order.order_number;const status=document.createElement("p");status.textContent="Status: "+order.order_status;const amount=document.createElement("p");amount.textContent="Total: UGX "+Number(order.total).toLocaleString();const track=document.createElement("button");track.type="button";track.className="btn-secondary";track.textContent="Track order";track.addEventListener("click",()=>{const input=document.getElementById("trackOrderNumber");if(input)input.value=order.order_number;window.showTracking();window.trackOrderAdvanced();});card.append(heading,status,amount,track);target.appendChild(card);});
    } catch(error){target.replaceChildren();const p=document.createElement("p");p.textContent=error.message;target.appendChild(p);}
  }

  async function trackOrderAdvanced() {
    const input=document.getElementById("trackOrderNumber"),target=document.getElementById("trackResult"); if(!target)return;
    const number=input&&input.value.trim(); if(!number){notify("Enter your tracking code.","error");return;}
    target.textContent="Looking up your order…";
    try {
      const result=await api("trackOrder",{order_number:number}); const order=result.order; target.replaceChildren();
      const card=document.createElement("article"); card.className="tracking-result-card";
      const title=document.createElement("h3");title.textContent="Order "+order.order_number;
      const status=document.createElement("p");status.textContent="Status: "+String(order.order_status).replaceAll("_"," ");
      const payment=document.createElement("p");payment.textContent="Payment: "+String(order.payment_status).replaceAll("_"," ");
      const total=document.createElement("strong");total.textContent="Total: UGX "+Number(order.total).toLocaleString();
      const list=document.createElement("ul");(order.items||[]).forEach(item=>{const li=document.createElement("li");li.textContent=item.name+" × "+item.quantity;list.appendChild(li);});
      card.append(title,status,payment,list,total);
      if(order.rider_name){const rider=document.createElement("p");rider.textContent="Delivery rider: "+order.rider_name;card.appendChild(rider);}
      target.appendChild(card);
    } catch(error){target.textContent=error.message;}
  }

  function installStyles() {
    if(document.getElementById("fw-platform-styles"))return;
    const style=document.createElement("style");style.id="fw-platform-styles";
    style.textContent=`.fw-account-modal{max-width:460px!important}.fw-account-modal h2{margin:0 0 8px}.fw-account-kicker{font-size:11px;font-weight:800;letter-spacing:1.4px;color:#277a48;margin:0 0 5px}.fw-account-copy,.fw-account-privacy{color:#68766c;font-size:13px;line-height:1.5}.fw-account-switch{display:flex;gap:8px;margin:17px 0}.fw-account-switch button,.fw-account-secondary{background:#eef5ed;border:1px solid #d7e4d7;border-radius:9px;color:#24663e;padding:9px 12px;font-weight:650;cursor:pointer}.fw-account-switch button[aria-pressed=true]{background:#287c4b;color:#fff}.fw-account-modal label{display:block;font-size:12px;font-weight:650;margin:12px 0 5px}.fw-account-modal input:not([type=file]),.fw-account-modal textarea{width:100%;padding:11px;border:1px solid #ccd8ce;border-radius:9px;background:var(--input-bg,#fff);color:var(--text-primary,#1a1a2e);font:inherit}.fw-account-submit{width:100%;border:0;border-radius:9px;background:#287c4b;color:#fff;padding:12px;margin-top:14px;font-weight:700;cursor:pointer}.fw-account-submit:disabled{opacity:.6}.fw-account-status{min-height:20px;color:#277a48;font-size:12px;margin-top:9px}.fw-location-row{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:7px 0;font-size:11px;color:#68766c}.fw-location-row button{font-size:11px}.fw-account-privacy{border-top:1px solid #e1e8e1;padding-top:11px;margin-top:13px}`;
    document.head.appendChild(style);
  }

  const originalCheckout=window.goToCheckout;
  window.goToCheckout=function(){if(!session){showAccount("login");return;} if(typeof originalCheckout==="function")originalCheckout(); setTimeout(()=>{addLocationControl();const u=session.user||{};const name=document.getElementById("checkoutCustomerName"),phone=document.getElementById("checkoutCustomerPhone"),address=document.getElementById("deliveryAddressInput");if(name&&!name.value)name.value=u.full_name||"";if(phone&&!phone.value)phone.value=u.phone||"";if(address&&!address.value)address.value=u.address||"";},20);};
  window.showLoginModal=()=>showAccount("login"); window.showRegisterModal=()=>showAccount("signup"); window.login=()=>showAccount("login"); window.register=()=>showAccount("signup"); window.showProfile=showProfile; window.showDashboard=showDashboard; window.loadDashboard=showDashboard; window.trackOrderAdvanced=trackOrderAdvanced;
  window.checkLoginStatus=()=>!!session; window.requireLogin=(action)=>{if(session)return true;showAccount("login");return false;};
  window.logout=async()=>{try{await api("logout",{token:session&&session.token});}catch(_){}setSession(null);notify("You have signed out.","info");};
  window.submitOrderToSheets=()=>Promise.reject(new Error("The old public order form has been disabled. Connect the new service in config.js."));

  window.confirmOrder=async()=>{
    if(!session){showAccount("login");return;}
    const address=document.getElementById("deliveryAddressInput")?.value.trim();
    const name=document.getElementById("checkoutCustomerName")?.value.trim();
    const phone=document.getElementById("checkoutCustomerPhone")?.value.trim();
    const method=document.querySelector('input[name="paymentMethod"]:checked')?.value;
    if(!name||!phone||!address){notify("Enter your name, phone number, and delivery address.","error");return;}
    if(!method){notify("Select a payment method.","error");return;}
    if(document.getElementById("agreeTerms")&&!document.getElementById("agreeTerms").checked){notify("Please accept the terms before placing your order.","error");return;}
    if(method==="cod"){try{await saveOrder("cod");}catch(error){notify(error.message,"error");}return;}
    const payer=document.getElementById("manualMobileMoneyPhone")?.value.trim();
    if(!payer||!/^((0[7-9][0-9]{8})|([7-9][0-9]{8}))$/.test(payer)){notify("Enter a valid mobile money phone number.","error");return;}
    const currentCart=typeof cart!=="undefined"?cart:[];
    const subtotal=currentCart.reduce((sum,item)=>sum+Number(item.price||0)*Number(item.quantity||1),0);
    const total=subtotal+(subtotal>=50000?0:5000);
    if(typeof selectedPaymentNetwork!=="undefined")selectedPaymentNetwork=method;
    if(typeof window.showPaymentInstructions==="function")window.showPaymentInstructions("pending",address,total,payer);
    else notify("Payment instructions are unavailable. Please try again.","error");
  };
  window.confirmPaymentAndCompleteOrder=async()=>{
    const ref=document.getElementById("transactionReferenceInput")?.value.trim()||"";
    if(ref.length<3){notify("Enter the transaction reference from your phone.","error");return;}
    const method=document.querySelector('input[name="paymentMethod"]:checked')?.value;
    try{if(typeof window.showProcessingModal==="function")window.showProcessingModal("Saving your order securely…");await saveOrder(method,ref);}
    catch(error){notify(error.message,"error");}
    finally{if(typeof window.closeProcessingModal==="function")window.closeProcessingModal();}
  };

  window.transferToHuman=()=>{const message="Hello Fresh Wave, I need help with my order.";window.open("https://wa.me/256764496110?text="+encodeURIComponent(message),"_blank","noopener");};
  window.FreshWavePlatform={api,ensureBridge,showAccount,setSession,getSession:()=>session,showProfile,showDashboard,loadCatalogFromSheets,trackOrderAdvanced,saveOrder};

  document.addEventListener("DOMContentLoaded",()=>{
    installStyles(); updateAccountUI(); loadCatalogFromSheets();
    const email="wavefresh348@gmail.com";
    document.querySelectorAll(".contact-info span").forEach(span=>{
      if(span.textContent.includes("+256 745")){const link=document.createElement("a");link.href="tel:+256745942209";link.textContent=span.textContent;span.replaceWith(link);}
      else if(span.textContent.includes("+256 764")){const link=document.createElement("a");link.href="https://wa.me/256764496110";link.target="_blank";link.rel="noopener";link.textContent=span.textContent;span.replaceWith(link);}
    });
    document.querySelectorAll("footer .footer-section").forEach(section=>{if(section.textContent.includes("Contact")&&!section.querySelector("a[href*=mail.google]")){const link=document.createElement("a");link.href="https://mail.google.com/mail/?view=cm&to="+encodeURIComponent(email);link.textContent=email;link.target="_blank";link.rel="noopener";section.appendChild(link);}});
    if(config.appsScriptUrl){const link=document.querySelector('.top-links a[href="#"][onclick*="showDashboard"]');if(link)link.textContent="My orders";}
  });

  if(document.readyState!=="loading"){installStyles();updateAccountUI();loadCatalogFromSheets();}
})();

