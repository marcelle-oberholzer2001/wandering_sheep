/* =========================================================
   WANDERING SHEEP — shared site script
   EDIT YOUR BUSINESS DETAILS AND PRODUCTS IN THE TWO
   BLOCKS BELOW (CONFIG and PRODUCTS). Nothing else needs
   to change to update the site's info or catalogue.
   ========================================================= */

/* -------------------- 1) BUSINESS DETAILS -------------------- */
const CONFIG = {
  businessName: "Wandering Sheep",
  phoneDisplay: "+27 82 000 0000",      // shown on the site
  phoneWa:      "27820000000",           // WhatsApp: country code + number, digits only, NO +
  email:        "orders@wanderingsheep.co.za",
  instagram:    "#",
  facebook:     "#",
  launchArea:   "Hoedspruit & surrounds",   // <-- CHANGE to your real launch town/area
  currency:     "R",
  freeDeliveryThreshold: 2000,           // free local delivery over this amount (Rand)
  deliveryFee:  150,                      // flat local delivery fee below the threshold
  bank: {                                 // your EFT / banking details for orders
    accountName: "Wandering Sheep",
    bank:        "FNB",
    accountNo:   "0000 000 000",
    branchCode:  "250 655",
    accountType: "Cheque / Current"
  }
};

/* -------------------- 2) PRODUCTS (placeholders — edit freely) --------------------
   Add a photo to any product with:  img:"assets/img/whole-lamb.jpg"
   Leave img out to show the illustrated placeholder.                              */
const CATEGORIES = ["All","Lamb Boxes","Cuts","Mutton","Braai & Variety"];
const PRODUCTS = [
  {id:"whole-lamb", cat:"Lamb Boxes", name:"Whole Lamb Box", desc:"A full lamb, expertly portioned into a range of cuts. Approx. 16 kg.", price:3200, per:"approx 16 kg", tag:"Best value", icon:"box", featured:true},
  {id:"half-lamb",  cat:"Lamb Boxes", name:"Half Lamb Box",  desc:"Half a lamb in mixed cuts — perfect for a family. Approx. 8 kg.", price:1680, per:"approx 8 kg", tag:"Popular", icon:"box", featured:true},
  {id:"family-box", cat:"Lamb Boxes", name:"Family Lamb Box",desc:"A curated mix of chops, stew and a roast. Approx. 5 kg.", price:950, per:"approx 5 kg", tag:"", icon:"box", featured:true},
  {id:"sampler",    cat:"Lamb Boxes", name:"Sampler Box",    desc:"A little of everything to try us out. Approx. 2.7 kg.", price:520, per:"approx 2.7 kg", tag:"New", icon:"box"},

  {id:"loin-chops", cat:"Cuts", name:"Lamb Loin Chops", desc:"Tender, well-marbled loin chops — a braai favourite.", price:235, per:"per kg", tag:"", icon:"chop"},
  {id:"lamb-chops", cat:"Cuts", name:"Lamb Rib Chops",  desc:"Classic rib chops, cut thick and full of flavour.", price:199, per:"per kg", tag:"Bestseller", icon:"chop"},
  {id:"leg",        cat:"Cuts", name:"Leg of Lamb",     desc:"Whole bone-in leg — the perfect Sunday roast. Approx. 2 kg.", price:430, per:"whole leg", tag:"", icon:"leg"},
  {id:"shanks",     cat:"Cuts", name:"Lamb Shanks",     desc:"Meaty shanks, ideal for slow-cooked potjie. Pack of 4.", price:289, per:"pack of 4", tag:"", icon:"leg"},
  {id:"rack",       cat:"Cuts", name:"Lamb Rack",       desc:"Frenched rack of lamb — an elegant centrepiece.", price:310, per:"per kg", tag:"", icon:"rack"},

  {id:"mutton-stew", cat:"Mutton", name:"Mutton Stew Pack", desc:"Bone-in mutton pieces for rich, hearty stews.", price:159, per:"per kg", tag:"", icon:"chop"},
  {id:"mutton-neck", cat:"Mutton", name:"Mutton Neck",      desc:"Full-flavoured neck cuts, made for slow cooking.", price:145, per:"per kg", tag:"", icon:"chop"},
  {id:"mutton-chops",cat:"Mutton", name:"Mutton Chops",     desc:"Robust, tasty chops for the pot or the grid.", price:175, per:"per kg", tag:"", icon:"chop"},

  {id:"sosaties", cat:"Braai & Variety", name:"Lamb Sosaties", desc:"Marinated lamb skewers, ready for the coals.", price:189, per:"per kg", tag:"Braai", icon:"skewer"},
  {id:"wors",     cat:"Braai & Variety", name:"Lamb Boerewors",desc:"Farm-style lamb boerewors, coarsely ground.", price:149, per:"per kg", tag:"", icon:"wors"},
  {id:"patties",  cat:"Braai & Variety", name:"Lamb Patties",  desc:"Juicy handmade lamb patties. Pack of 12.", price:165, per:"pack of 12", tag:"", icon:"patty"},
  {id:"braai-box",cat:"Braai & Variety", name:"Braai Combo Box",desc:"Sosaties, wors, chops & patties for the whole braai. Approx. 4 kg.", price:720, per:"approx 4 kg", tag:"Combo", icon:"box"}
];

/* -------------------- 3) FAQ -------------------- */
const FAQS = [
  {q:"Where does your lamb come from?", a:"Every cut comes from our own family farm, where our lambs are free-range and graze on open pasture. Nothing is outsourced — it's farm to your door."},
  {q:"How is my order delivered?", a:"Orders are vacuum-sealed and packed with ice in insulated packaging to keep everything cold in transit. Local delivery is available now, with nationwide courier coming soon."},
  {q:"How do I pay?", a:"Once you place your order you'll receive our banking details and a unique order reference. Simply pay by EFT using that reference and send us your proof of payment to confirm."},
  {q:"Is there a minimum order?", a:"No minimum — order a single pack or a whole lamb. Orders over "+money(CONFIG.freeDeliveryThreshold)+" qualify for free local delivery."},
  {q:"Are the animals raised naturally?", a:"Yes. Our lambs are raised without added hormones or antibiotics, on pasture, the way nature intended."},
  {q:"When will you deliver to my town?", a:"We're starting locally and expanding across South Africa. Send us a message via the contact page and we'll let you know as soon as we reach your area."}
];

/* -------------------- ICONS & ART -------------------- */
const ICONS = {
  box:'<svg viewBox="0 0 24 24"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>',
  chop:'<svg viewBox="0 0 24 24"><path d="M7 21c-3 0-5-2-5-5 0-2 1-3 3-4 1-3 4-9 9-10 3-.5 5 1.5 4 4-1 2-3 3-5 4-1 2-2 4-4 5-2 1-4 6-6 6z"/><circle cx="9" cy="15" r="2"/></svg>',
  leg:'<svg viewBox="0 0 24 24"><path d="M15 3c3 0 5 3 4 6-1 3-4 4-6 6-2 2-3 5-6 6-2 .7-4-1-3-3 1-3 4-4 6-6 2-2 3-5 5-6 0-1-.5-2 0-3z"/><path d="M4 20l-2 2"/></svg>',
  rack:'<svg viewBox="0 0 24 24"><path d="M4 14c0-3 3-5 8-5s8 2 8 5-3 4-8 4-8-1-8-4z"/><path d="M7 9V4M11 9V3M15 9V4M19 9V5"/></svg>',
  skewer:'<svg viewBox="0 0 24 24"><path d="M3 21L21 3"/><rect x="7" y="7" width="4" height="4" rx="1" transform="rotate(45 9 9)"/><rect x="12" y="12" width="4" height="4" rx="1" transform="rotate(45 14 14)"/></svg>',
  wors:'<svg viewBox="0 0 24 24"><path d="M5 5c6 0 4 8 9 10s5 4 5 4"/><path d="M4 4c7 0 5 8 10 10s6 5 6 5" opacity=".5"/></svg>',
  patty:'<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="9" ry="5"/><path d="M3 12v2c0 2.8 4 4 9 4s9-1.2 9-4v-2"/></svg>',
  cart:'<svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>'
};
const VELD = '<svg class="veld-svg" viewBox="0 0 1440 220" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">'+
  '<path d="M0 120 Q240 60 480 110 T960 100 T1440 120 V220 H0 Z" fill="#354328" opacity=".55"/>'+
  '<path d="M0 160 Q300 110 620 150 T1180 150 T1440 160 V220 H0 Z" fill="#2b351d" opacity=".8"/>'+
  '<path d="M0 195 Q360 165 720 190 T1440 190 V220 H0 Z" fill="#212a16"/>'+
  '</svg>';

/* -------------------- helpers -------------------- */
function money(n){ return CONFIG.currency + Number(n).toLocaleString("en-ZA"); }
function prod(id){ return PRODUCTS.find(p=>p.id===id); }
function imgStyle(p){ return p.img ? `style="background-image:url('${p.img}')"` : ""; }
function imgInner(p){ return p.img ? "" : (ICONS[p.icon]||ICONS.box); }

/* -------------------- safe storage + cart -------------------- */
const store=(()=>{try{const k="__ws";localStorage.setItem(k,"1");localStorage.removeItem(k);return localStorage;}catch(e){const m={};return{getItem:k=>k in m?m[k]:null,setItem:(k,v)=>m[k]=String(v),removeItem:k=>{delete m[k];}};}})();
let cart=(()=>{try{return JSON.parse(store.getItem("ws_cart"))||{};}catch(e){return{};}})();
function saveCart(){try{store.setItem("ws_cart",JSON.stringify(cart));}catch(e){}}
function cartCount(){return Object.values(cart).reduce((a,b)=>a+b,0);}
function subtotal(){return Object.entries(cart).reduce((s,[id,q])=>{const p=prod(id);return s+(p?p.price*q:0);},0);}
function delivery(){return subtotal()>=CONFIG.freeDeliveryThreshold?0:CONFIG.deliveryFee;}

/* -------------------- chrome (header / footer / drawer) -------------------- */
function buildHeader(active){
  const link=(href,key,label)=>`<a href="${href}"${active===key?' class="active"':''}>${label}</a>`;
  return `
  <div class="announce">Free delivery on orders over <span>${money(CONFIG.freeDeliveryThreshold)}</span> &nbsp;·&nbsp; Now delivering in <span>${CONFIG.launchArea}</span> &nbsp;·&nbsp; Nationwide courier coming soon</div>
  <header class="site">
    <div class="wrap nav">
      <a class="brand" href="index.html"><img src="assets/logo-nav.png" alt="Wandering Sheep"></a>
      <nav class="nav-links" id="navlinks">
        ${link('index.html','home','Home')}
        ${link('shop.html','shop','Shop')}
        ${link('about.html','about','About')}
        ${link('delivery.html','delivery','Delivery')}
        ${link('contact.html','contact','Contact')}
      </nav>
      <div class="nav-right">
        <button class="hamburger" id="hamburger" aria-label="Menu"><svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg></button>
        <button class="cart-btn" id="cartBtn" aria-label="Cart">${ICONS.cart}<span class="cart-count" id="cartCount">0</span></button>
      </div>
    </div>
  </header>`;
}
function buildFooter(){
  return `
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <img src="assets/logo-nav.png" alt="Wandering Sheep">
        <p>Organic lamb, raised on pasture. A family farm bringing honest, free-range meat from our fields to your table.</p>
      </div>
      <div class="foot-col"><h5>Shop</h5>
        <a href="shop.html">All products</a><a href="shop.html">Lamb boxes</a><a href="shop.html">Cuts &amp; mutton</a><a href="shop.html">Braai &amp; variety</a></div>
      <div class="foot-col"><h5>Company</h5>
        <a href="about.html">Our story</a><a href="delivery.html">How it works</a><a href="delivery.html">Delivery &amp; FAQ</a><a href="contact.html">Contact</a></div>
      <div class="foot-col"><h5>Get in touch</h5>
        <a href="tel:${CONFIG.phoneDisplay.replace(/\s/g,'')}">${CONFIG.phoneDisplay}</a>
        <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>
        <a href="https://wa.me/${CONFIG.phoneWa}" target="_blank" rel="noopener">WhatsApp us</a>
        <a href="contact.html">${CONFIG.launchArea}</a></div>
    </div>
    <div class="foot-bot">
      <span>© <span id="yr"></span> Wandering Sheep · Est. 2000 · Organic Lamb</span>
      <span>“He left the ninety-nine to find me.” — Matthew 18:12–14</span>
    </div>
  </div>`;
}
function buildDrawer(){
  return `
  <div class="overlay" id="overlay"></div>
  <aside class="drawer" id="drawer" aria-label="Shopping cart">
    <div class="drawer-head"><h3>Your Basket</h3><button class="x-btn" id="cartClose" aria-label="Close">×</button></div>
    <div class="deliv-bar"><div id="barText">Add items to your basket</div><div class="bar-track"><div class="bar-fill" id="barFill"></div></div></div>
    <div class="cart-items" id="cartItems"></div>
    <div class="drawer-foot" id="drawerFoot" style="display:none">
      <div class="totals"><span>Subtotal</span><span id="t-sub">R0</span></div>
      <div class="totals"><span>Delivery</span><span id="t-deliv">—</span></div>
      <div class="totals grand"><span>Total</span><span id="t-grand">R0</span></div>
      <a class="btn btn-gold btn-block" href="checkout.html">Proceed to checkout</a>
    </div>
  </aside>
  <div class="toast" id="toast"></div>`;
}

/* -------------------- product / faq renderers -------------------- */
function cardHTML(p){
  return `<div class="card">
    <div class="card-img ${p.img?'':'placeholder'}" ${imgStyle(p)}>${p.tag?`<span class="tag">${p.tag}</span>`:""}${imgInner(p)}</div>
    <div class="card-body">
      <span class="cat">${p.cat}</span>
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <div class="card-foot">
        <div><span class="price">${money(p.price)}</span><br><span class="per">${p.per}</span></div>
        <button class="add-btn" id="add-${p.id}" data-add="${p.id}">Add +</button>
      </div>
    </div>
  </div>`;
}
function renderFilters(){
  const el=document.getElementById("filters"); if(!el)return;
  el.innerHTML=CATEGORIES.map((c,i)=>`<button class="filter${i===0?' active':''}" data-cat="${c}">${c}</button>`).join("");
  el.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{
    el.querySelectorAll(".filter").forEach(f=>f.classList.remove("active"));
    b.classList.add("active"); renderGrid(b.dataset.cat);
  }));
}
function renderGrid(cat="All"){
  const el=document.getElementById("grid"); if(!el)return;
  const list=cat==="All"?PRODUCTS:PRODUCTS.filter(p=>p.cat===cat);
  el.innerHTML=list.map(cardHTML).join("");
  wireAddButtons(el);
}
function renderFeatured(){
  const el=document.getElementById("featured"); if(!el)return;
  el.innerHTML=PRODUCTS.filter(p=>p.featured).map(cardHTML).join("");
  wireAddButtons(el);
}
function renderFaqs(){
  const el=document.getElementById("faqList"); if(!el)return;
  el.innerHTML=FAQS.map((f,i)=>`<div class="faq" id="faq-${i}"><button class="faq-q" data-faq="${i}">${f.q}<span class="ic">+</span></button><div class="faq-a"><p>${f.a}</p></div></div>`).join("");
  el.querySelectorAll(".faq-q").forEach(b=>b.addEventListener("click",()=>{
    const f=document.getElementById("faq-"+b.dataset.faq), a=f.querySelector(".faq-a");
    const open=f.classList.toggle("open"); a.style.maxHeight=open?a.scrollHeight+"px":0;
  }));
}
function wireAddButtons(scope){
  scope.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(b.dataset.add,b)));
}

/* -------------------- cart actions -------------------- */
function addToCart(id,btn){
  cart[id]=(cart[id]||0)+1; saveCart(); updateCart();
  if(btn){btn.textContent="Added ✓";btn.classList.add("added");setTimeout(()=>{btn.textContent="Add +";btn.classList.remove("added");},1100);}
  const p=prod(id); if(p)toast(p.name+" added to basket");
  const c=document.getElementById("cartBtn"); if(c)c.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:300});
}
function setQty(id,d){cart[id]=(cart[id]||0)+d; if(cart[id]<=0)delete cart[id]; saveCart(); updateCart(); if(typeof renderCheckout==='function'&&document.getElementById('checkout-root'))renderCheckout();}
function removeItem(id){delete cart[id]; saveCart(); updateCart(); if(document.getElementById('checkout-root'))renderCheckout();}

function updateCart(){
  const cnt=cartCount(), cc=document.getElementById("cartCount");
  if(cc){cc.textContent=cnt; cc.classList.toggle("show",cnt>0);}
  const items=document.getElementById("cartItems"), foot=document.getElementById("drawerFoot");
  if(items){
    if(cnt===0){
      items.innerHTML=`<div class="cart-empty">${ICONS.cart}<p>Your basket is empty.</p><p style="font-size:14px;margin-top:6px">Add some lamb to get started.</p></div>`;
      if(foot)foot.style.display="none";
    }else{
      items.innerHTML=Object.entries(cart).map(([id,q])=>{const p=prod(id);if(!p)return"";return `
        <div class="ci">
          <div class="ci-img" ${imgStyle(p)}>${imgInner(p)}</div>
          <div class="ci-info"><h4>${p.name}</h4><div class="ci-price">${money(p.price)} · ${p.per}</div>
            <div class="qty"><button data-q="-1" data-id="${id}">−</button><span>${q}</span><button data-q="1" data-id="${id}">+</button></div></div>
          <div class="ci-right"><span class="lp">${money(p.price*q)}</span><button class="ci-remove" data-rm="${id}">remove</button></div>
        </div>`;}).join("");
      if(foot)foot.style.display="block";
      items.querySelectorAll("[data-q]").forEach(b=>b.addEventListener("click",()=>setQty(b.dataset.id,+b.dataset.q)));
      items.querySelectorAll("[data-rm]").forEach(b=>b.addEventListener("click",()=>removeItem(b.dataset.rm)));
      const sub=subtotal(),dev=delivery();
      set("t-sub",money(sub)); set("t-deliv",dev===0?"FREE":money(dev)); set("t-grand",money(sub+dev));
    }
  }
  const bar=document.getElementById("barFill"), txt=document.getElementById("barText");
  if(bar&&txt){const sub=subtotal(),thr=CONFIG.freeDeliveryThreshold;
    if(cnt===0){txt.textContent="Add items to your basket";bar.style.width="0";}
    else if(sub>=thr){txt.innerHTML="🎉 You've unlocked <b>free delivery!</b>";bar.style.width="100%";}
    else{txt.innerHTML="Add <b>"+money(thr-sub)+"</b> more for free delivery";bar.style.width=(sub/thr*100)+"%";}
  }
}
function set(id,v){const e=document.getElementById(id);if(e)e.textContent=v;}

/* -------------------- drawer open/close -------------------- */
function openCart(){document.getElementById("drawer").classList.add("show");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("drawer").classList.remove("show");document.getElementById("overlay").classList.remove("show");}

/* -------------------- checkout page -------------------- */
function renderCheckout(){
  const root=document.getElementById("checkout-root"); if(!root)return;
  if(cartCount()===0){
    root.innerHTML=`<div class="center" style="padding:40px 0"><div style="margin:0 auto 18px;width:64px;color:var(--line)">${ICONS.cart}</div>
      <h2 class="serif-h" style="font-size:30px">Your basket is empty</h2>
      <p class="muted" style="margin:10px 0 22px">Add a few cuts and they'll appear here, ready to order.</p>
      <a class="btn btn-primary" href="shop.html">Browse the shop</a></div>`;
    return;
  }
  const sub=subtotal(),dev=delivery(),free=dev===0;
  root.innerHTML=`
    <div class="checkout-grid">
      <div>
        <h2 class="serif-h" style="font-size:30px;margin-bottom:6px">Delivery details</h2>
        <p class="muted" style="margin-bottom:22px">Tell us where to send your order. We'll confirm availability and your delivery window.</p>
        <form id="orderForm" class="cform">
          <div class="field"><label>Full name *</label><input required name="name" placeholder="Jan Botha"></div>
          <div class="row2">
            <div class="field"><label>Phone *</label><input required name="phone" placeholder="082 000 0000"></div>
            <div class="field"><label>Email</label><input type="email" name="email" placeholder="you@email.com"></div>
          </div>
          <div class="field"><label>Delivery address *</label><input required name="address" placeholder="Street, suburb"></div>
          <div class="row2">
            <div class="field"><label>Town / City *</label><input required name="town" placeholder="Town"></div>
            <div class="field"><label>Delivery area *</label>
              <select name="area"><option>${CONFIG.launchArea} (local)</option><option>Elsewhere in South Africa (courier — we'll confirm)</option></select></div>
          </div>
          <div class="field"><label>Notes (optional)</label><textarea name="notes" rows="2" placeholder="Preferred delivery date, gate code, etc."></textarea></div>
          <p class="hint">Next you'll receive our EFT banking details and your order reference to complete payment.</p>
          <button class="btn btn-gold btn-block" type="submit">Place order</button>
        </form>
      </div>
      <div class="summary-box">
        <h3>Order summary</h3>
        ${Object.entries(cart).map(([id,q])=>{const p=prod(id);return `<div class="sl"><span class="n">${q} × ${p.name}</span><span class="v">${money(p.price*q)}</span></div>`;}).join("")}
        <div class="sl"><span class="n">Delivery</span><span class="v">${free?"FREE":money(dev)}</span></div>
        <div class="sl tot"><span class="n">Total</span><span class="v">${money(sub+dev)}</span></div>
        ${free?'<p class="muted" style="font-size:14px;margin-top:12px">🎉 You’ve qualified for free local delivery.</p>':`<p class="muted" style="font-size:14px;margin-top:12px">Add ${money(CONFIG.freeDeliveryThreshold-sub)} more for free local delivery.</p>`}
      </div>
    </div>`;
  document.getElementById("orderForm").addEventListener("submit",placeOrder);
}
function placeOrder(e){
  e.preventDefault();
  const d=Object.fromEntries(new FormData(e.target).entries());
  const ref="WS-"+Date.now().toString().slice(-6);
  const sub=subtotal(),dev=delivery(),total=sub+dev;
  const lines=Object.entries(cart).map(([id,q])=>{const p=prod(id);return `• ${q} × ${p.name} — ${money(p.price*q)}`;}).join("\n");
  const msg=`*NEW ORDER — ${CONFIG.businessName}*\nRef: ${ref}\n\n${lines}\nDelivery: ${dev===0?"FREE":money(dev)}\n*Total: ${money(total)}*\n\n*Customer*\n${d.name}\n${d.phone}\n${d.email||""}\n${d.address}, ${d.town}\nArea: ${d.area}\nNotes: ${d.notes||"—"}`;
  const wa=`https://wa.me/${CONFIG.phoneWa}?text=${encodeURIComponent(msg)}`;
  const mail=`mailto:${CONFIG.email}?subject=${encodeURIComponent("New order "+ref)}&body=${encodeURIComponent(msg)}`;
  const b=CONFIG.bank;
  document.getElementById("checkout-root").innerHTML=`
    <div class="conf">
      <div class="check"><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg></div>
      <h2>Thank you, ${d.name.split(" ")[0]}!</h2>
      <div class="ref-no">Order ${ref}</div>
      <p class="muted">Your order is reserved. To confirm it, please pay by EFT using the reference <b>${ref}</b>, then send us your proof of payment.</p>
      <div class="bank-box" style="text-align:left;max-width:420px;margin:22px auto">
        <div class="b-row"><span>Account name</span><b>${b.accountName}</b></div>
        <div class="b-row"><span>Bank</span><b>${b.bank}</b></div>
        <div class="b-row"><span>Account no.</span><b>${b.accountNo}</b></div>
        <div class="b-row"><span>Branch code</span><b>${b.branchCode}</b></div>
        <div class="b-row"><span>Reference</span><b>${ref}</b></div>
        <div class="b-row"><span>Amount</span><b>${money(total)}</b></div>
      </div>
      <div style="max-width:420px;margin:0 auto">
        <a class="btn btn-primary btn-block" style="margin-bottom:10px" href="${wa}" target="_blank" rel="noopener">Send order &amp; proof via WhatsApp</a>
        <a class="btn btn-ghost btn-block" href="${mail}">Email my order instead</a>
      </div>
      <p class="muted" style="font-size:14px;margin-top:16px">A card payment option (PayFast / Yoco) can be added here later.</p>
    </div>`;
  cart={}; saveCart(); updateCart();
  window.scrollTo({top:0,behavior:"smooth"});
}

/* -------------------- simple form handlers -------------------- */
function sendEnquiry(e){
  e.preventDefault();
  const d=Object.fromEntries(new FormData(e.target).entries());
  const body=`Name: ${d.name}\nEmail: ${d.email||"—"}\nPhone: ${d.phone||"—"}\n\n${d.msg}`;
  window.location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent("Website enquiry from "+d.name)}&body=${encodeURIComponent(body)}`;
  toast("Opening your email app…"); e.target.reset();
}
function subscribe(e){
  e.preventDefault();
  const d=Object.fromEntries(new FormData(e.target).entries());
  window.location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent("Newsletter signup")}&body=${encodeURIComponent("Please add me to the delivery list: "+(d.email||""))}`;
  toast("Thanks — opening your email app…"); e.target.reset();
}

/* -------------------- toast -------------------- */
let toastT;
function toast(m){const t=document.getElementById("toast");if(!t)return;t.textContent=m;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),2200);}

/* -------------------- init -------------------- */
function init(){
  const page=document.body.dataset.page||"";
  // inject chrome
  const h=document.getElementById("site-header"); if(h)h.innerHTML=buildHeader(page);
  const f=document.getElementById("site-footer"); if(f)f.innerHTML=buildFooter();
  const holder=document.createElement("div"); holder.innerHTML=buildDrawer(); document.body.appendChild(holder);
  // fill veld art slots
  document.querySelectorAll(".veld").forEach(el=>el.innerHTML=VELD);
  // wire chrome events
  const cb=document.getElementById("cartBtn"); if(cb)cb.addEventListener("click",openCart);
  const cc=document.getElementById("cartClose"); if(cc)cc.addEventListener("click",closeCart);
  const ov=document.getElementById("overlay"); if(ov)ov.addEventListener("click",closeCart);
  const ham=document.getElementById("hamburger"); if(ham)ham.addEventListener("click",()=>document.getElementById("navlinks").classList.toggle("open"));
  document.querySelectorAll("#navlinks a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navlinks").classList.remove("open")));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
  const yr=document.getElementById("yr"); if(yr)yr.textContent=new Date().getFullYear();
  // page renders
  renderFeatured(); renderFilters(); renderGrid(); renderFaqs();
  if(document.getElementById("checkout-root"))renderCheckout();
  // wire any enquiry / subscribe forms present
  const ef=document.getElementById("enquiryForm"); if(ef)ef.addEventListener("submit",sendEnquiry);
  document.querySelectorAll("[data-subscribe]").forEach(fm=>fm.addEventListener("submit",subscribe));
  updateCart();
}
document.addEventListener("DOMContentLoaded",init);
