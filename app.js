const products=[
{id:1,name:"مانتو کتی آوا",cat:"women",type:"زنانه",price:1290000,old:1590000,badge:"پرفروش",img:"https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=85",desc:"مانتویی خوش‌فرم با برش مدرن و پارچه لطیف؛ انتخابی شیک برای روزهای پرجنب‌وجوش."},
{id:2,name:"پیراهن لینن آرتا",cat:"men",type:"مردانه",price:890000,old:0,badge:"جدید",img:"https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=85",desc:"پیراهن سبک و راحت با ظاهر مینیمال؛ مناسب استایل روزمره و نیمه‌رسمی."},
{id:3,name:"ست راحتی کودک",cat:"kids",type:"بچگانه",price:650000,old:0,badge:"",img:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85",desc:"ست نرم و راحت برای بازی و ماجراجویی‌های هر روز کوچولوها."},
{id:4,name:"کتانی روزمره نوا",cat:"women",type:"زنانه",price:1750000,old:1990000,badge:"تخفیف",img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85",desc:"یک انتخاب سبک برای قدم‌های طولانی و استایل خیابانی."},
{id:5,name:"هودی اورسایز مشکی",cat:"men",type:"مردانه",price:1150000,old:0,badge:"",img:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",desc:"هودی راحت با فرم آزاد و رنگ همیشه‌مُد؛ مناسب استایل لایه‌ای."},
{id:6,name:"پیراهن گلدار بهار",cat:"women",type:"زنانه",price:980000,old:1190000,badge:"ویژه",img:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85",desc:"پیراهنی سرزنده با حس بهاری و فرم آزاد برای روزهای خاص."},
{id:7,name:"کاپشن سبک پسرانه",cat:"kids",type:"بچگانه",price:790000,old:0,badge:"",img:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85",desc:"لایه‌ای سبک و گرم برای بازی و گردش."},
{id:8,name:"شلوار جین کلاسیک",cat:"men",type:"مردانه",price:1090000,old:0,badge:"",img:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",desc:"جین خوش‌دوخت با فرم کاربردی و قابل ست شدن با همه‌چیز."}
];
let cart=JSON.parse(localStorage.getItem("arad-cart")||"[]"),wish=JSON.parse(localStorage.getItem("arad-wish")||"[]");
const app=document.getElementById("app"),fmt=n=>n.toLocaleString("fa-IR")+" تومان",byId=id=>products.find(p=>p.id===Number(id));
function toast(s){let t=document.getElementById("toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function save(){localStorage.setItem("arad-cart",JSON.stringify(cart));localStorage.setItem("arad-wish",JSON.stringify(wish));document.getElementById("cart-count").textContent=cart.reduce((a,b)=>a+b.qty,0)}
function card(p){return `<article class="product-card"><div class="product-img" data-go="/product/${p.id}"><img src="${p.img}" alt="${p.name}" loading="lazy">${p.badge?`<span class="tag">${p.badge}</span>`:""}<button class="wish" data-wish="${p.id}" aria-label="افزودن به علاقه‌مندی‌ها">${wish.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><small>${p.type}</small><h3><a href="#/product/${p.id}">${p.name}</a></h3><span class="price">${fmt(p.price)}</span>${p.old?`<span class="old-price">${fmt(p.old)}</span>`:""}</div></article>`}
function cards(list){return `<div class="products">${list.map(card).join("")||'<div class="no-results">محصولی پیدا نشد.</div>'}</div>`}
function head(kicker,title,sub=""){return `<div class="breadcrumb"><a href="#/">خانه</a>　/　${title}</div><span class="eyebrow">${kicker}</span><h1 class="page-title">${title}</h1>${sub?`<p class="page-sub">${sub}</p>`:""}`}
function home(){return `<section class="hero"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=90" alt="استایل خیابانی و پوشاک"><div class="hero-copy"><span class="eyebrow">NEW SEASON · NEW YOU</span><h1>استایل تو،<br>قانون توئه.</h1><p>برای هر روزت یک انتخاب تازه پیدا کن.<br>کالکشن جدید پوشاک آراد رو کشف کن.</p><a class="btn-orange" href="#/shop">مشاهده کالکشن　←</a></div></section>
<section class="section"><div class="section-head"><div><span class="eyebrow">SHOP BY STYLE</span><h2>دنیای آراد رو کشف کن</h2><p>برای تمام اعضای خانواده، یک انتخاب خاص</p></div><a class="text-link" href="#/shop">همه دسته‌ها ←</a></div><div class="categories">
<a class="category-card" href="#/category/women"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85"><div class="category-copy"><h3>زنانه</h3><span>استایل با امضای تو　↙</span></div></a>
<a class="category-card" href="#/category/men"><img src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=900&q=85"><div class="category-copy"><h3>مردانه</h3><span>ساده، قوی، متفاوت　↙</span></div></a>
<a class="category-card" href="#/category/kids"><img src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85"><div class="category-copy"><h3>بچگانه</h3><span>رنگی به رنگ دنیای کودکی　↙</span></div></a></div></section>
<section class="section"><div class="section-head"><div><span class="eyebrow">THE PICKS</span><h2>انتخاب‌های محبوب</h2><p>چند پیشنهاد جذاب برای شروع</p></div><a class="text-link" href="#/shop">مشاهده همه محصولات ←</a></div>${cards(products.slice(0,4))}</section>
<section class="promo"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85" alt="استایل جدید"><div class="promo-copy"><span class="eyebrow">FIND YOUR LOOK</span><h2>هر روز، یک<br>شروع تازه.</h2><p>لباس‌هایی برای لحظه‌هایی که می‌خواهی خودت باشی. ترکیب کن، تجربه کن و بدرخش.</p><a class="btn-primary" href="#/shop">گشت‌وگذار در فروشگاه</a></div></section>
<div class="benefits"><div class="benefit"><span class="benefit-icon">✦</span><div><b>انتخاب‌های متنوع</b><small>برای تمام سلیقه‌ها و سنین</small></div></div><div class="benefit"><span class="benefit-icon">♡</span><div><b>استایل باکیفیت</b><small>توجه به جزئیات و راحتی</small></div></div><div class="benefit"><span class="benefit-icon">↗</span><div><b>تجربه خرید آسان</b><small>ساده، سریع و دلنشین</small></div></div></div>`}
function shop(list=products,title="فروشگاه آراد",kicker="THE COLLECTION"){return `<div class="page-wrap">${head(kicker,title,"تازه‌ترین انتخاب‌ها برای استایل هر روزت.")}<div class="shop-toolbar"><span>${list.length} محصول نمایشی</span><select id="sort"><option value="default">مرتب‌سازی پیش‌فرض</option><option value="cheap">ارزان‌ترین</option><option value="expensive">گران‌ترین</option></select></div><div id="shop-products">${cards(list)}</div></div>`}
function productPage(id){let p=byId(id);if(!p)return notFound();return `<div class="page-wrap"><div class="breadcrumb"><a href="#/">خانه</a>　/　<a href="#/shop">فروشگاه</a>　/　${p.name}</div><div class="product-detail"><div class="detail-image"><img src="${p.img}" alt="${p.name}"></div><div class="detail-copy"><span class="eyebrow">${p.type} · ARAD EDIT</span><h1>${p.name}</h1><div class="detail-price">${fmt(p.price)} ${p.old?`<small class="old-price">${fmt(p.old)}</small>`:""}</div><p>${p.desc}</p><p>رنگ‌بندی: <b>مشکی / کرم</b></p><b>انتخاب سایز</b><div class="sizes"><button class="size">S</button><button class="size active">M</button><button class="size">L</button><button class="size">XL</button></div><div class="detail-actions"><button class="btn-primary" data-add="${p.id}">افزودن به سبد خرید</button><button class="outline" data-wish="${p.id}">♡ علاقه‌مندی</button></div><p><small>این محصول و قیمت‌ها صرفاً نمونه نمایشی هستند.</small></p></div></div></div>`}
function cartPage(){if(!cart.length)return `<div class="page-wrap">${head("YOUR BAG","سبد خرید","انتخاب‌های دوست‌داشتنی‌ات اینجا جمع می‌شوند.")}<div class="empty"><div class="symbol">▱</div><h2>سبدت هنوز خالیه!</h2><p>بیا چندتا انتخاب جذاب بهش اضافه کنیم.</p><a class="btn-orange" href="#/shop">رفتن به فروشگاه</a></div></div>`;let total=0;let rows=cart.map(it=>{let p=byId(it.id);if(!p)return"";total+=p.price*it.qty;return `<div class="cart-row"><img src="${p.img}"><div><h3>${p.name}</h3><small>${fmt(p.price)}</small></div><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button>${it.qty.toLocaleString("fa-IR")}<button data-qty="${p.id}" data-delta="1">+</button></div><button class="remove" data-remove="${p.id}">✕</button></div>`}).join("");return `<div class="page-wrap">${head("YOUR BAG","سبد خرید","سبدت رو مرور کن و انتخاب‌هات رو مدیریت کن.")}<div>${rows}</div><div class="cart-total"><div><span>جمع محصولات</span><b>${fmt(total)}</b></div><div><span>هزینه ارسال</span><b>رایگان</b></div><hr><div><b>مجموع</b><b>${fmt(total)}</b></div><button class="btn-primary" style="width:100%;margin-top:12px" data-go="/checkout">ادامه (نمایشی)</button></div></div>`}
function account(){return `<div class="page-wrap">${head("MY ARAD","حساب کاربری","برای ورود به دنیای آراد اطلاعاتت رو وارد کن.")}<div class="form-card"><h2>خوش برگشتی!</h2><p class="page-sub">ورود نمایشی به حساب کاربری</p><form id="demo-form"><label>شماره موبایل یا ایمیل</label><input required placeholder="مثلاً 09120000000"><label>رمز عبور</label><input type="password" required placeholder="رمز عبور"><button class="btn-primary">ورود به حساب</button></form><p>حساب نداری؟ <a href="#/register" style="color:var(--orange)">ثبت‌نام کن</a></p></div></div>`}
function register(){return `<div class="page-wrap">${head("JOIN ARAD","ساخت حساب کاربری","به خانواده آراد خوش اومدی.")}<div class="form-card"><h2>ثبت‌نام</h2><form id="demo-form"><label>نام و نام خانوادگی</label><input required placeholder="نام تو"><label>شماره موبایل</label><input required placeholder="09xxxxxxxxx"><label>رمز عبور</label><input type="password" required placeholder="حداقل ۶ کاراکتر"><button class="btn-primary">ساخت حساب نمایشی</button></form><p>قبلاً عضو شدی؟ <a href="#/account" style="color:var(--orange)">وارد شو</a></p></div></div>`}
function searchPage(q=""){return `<div class="page-wrap">${head("FIND YOUR STYLE","جست‌وجو","دنبال چی می‌گردی؟") }<form id="search-form" class="search-box"><input id="q" value="${q}" placeholder="نام محصول یا دسته‌بندی..."><button class="btn-primary">جست‌وجو</button></form><div style="height:30px"></div><div id="search-results">${q?cards(products.filter(p=>(p.name+p.type).includes(q))):""}</div></div>`}
function simple(title,kicker,body){return `<div class="page-wrap">${head(kicker,title)}<div class="content-panel">${body}</div></div>`}
function notFound(){return `<div class="page-wrap"><div class="empty"><div class="symbol">404</div><h2>این صفحه پیدا نشد</h2><a class="btn-orange" href="#/">بازگشت به خانه</a></div></div>`}
function render(){let path=decodeURI(location.hash.slice(1)||"/").split("?")[0];let parts=path.split("/").filter(Boolean);if(path==="/")app.innerHTML=home();else if(path==="/shop")app.innerHTML=shop();else if(parts[0]==="category"){let key=parts[1],name={women:"پوشاک زنانه",men:"پوشاک مردانه",kids:"پوشاک بچگانه"}[key];app.innerHTML=name?shop(products.filter(p=>p.cat===key),name,"COLLECTION / "+key.toUpperCase()):notFound()}else if(parts[0]==="product")app.innerHTML=productPage(parts[1]);else if(path==="/cart")app.innerHTML=cartPage();else if(path==="/wishlist")app.innerHTML=`<div class="page-wrap">${head("SAVED ITEMS","علاقه‌مندی‌ها","محصولاتی که نشان کردی.")}${cards(products.filter(p=>wish.includes(p.id)))}</div>`;else if(path==="/account")app.innerHTML=account();else if(path==="/register")app.innerHTML=register();else if(path==="/search")app.innerHTML=searchPage();else if(path==="/about")app.innerHTML=simple("درباره پوشاک آراد","OUR STORY","<h2>استایل، بخشی از داستان توست.</h2><p>پوشاک آراد با یک ایده ساده شکل گرفت: انتخاب لباس باید لذت‌بخش، راحت و الهام‌بخش باشد. ما برای استایل‌های متنوع خانواده، فضایی پرانرژی و امروزی ساخته‌ایم.</p>");else if(path==="/contact")app.innerHTML=simple("تماس با ما","SAY HELLO","<h2>با ما در ارتباط باش</h2><p>پشتیبانی نمایشی: شنبه تا پنجشنبه، ۹ تا ۱۸</p><p>ایمیل: hello@arad.example</p><p>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p>");else if(path==="/faq")app.innerHTML=simple("سوالات متداول","HELP CENTER","<h3>چطور سفارش ثبت کنم؟</h3><p>در این نسخه امکان افزودن نمونه محصولات به سبد خرید وجود دارد؛ پرداخت فعال نیست.</p><h3>آیا محصولات واقعی هستند؟</h3><p>محصولات و تصاویر برای نمایش قالب استفاده شده‌اند.</p>");else if(path==="/shipping")app.innerHTML=simple("راهنمای ارسال","DELIVERY","<p>اطلاعات ارسال در این نسخه صرفاً نمایشی است. پس از راه‌اندازی فروشگاه، روش‌ها و هزینه‌های واقعی اضافه می‌شوند.</p>");else if(path==="/returns")app.innerHTML=simple("تعویض و مرجوعی","RETURNS","<p>قوانین تعویض و مرجوعی پس از فعال شدن فروشگاه تکمیل خواهند شد.</p>");else if(path==="/checkout")app.innerHTML=simple("تکمیل سفارش","CHECKOUT","<h2>این مرحله فعلاً نمایشی است.</h2><p>درگاه پرداخت و ثبت سفارش هنوز فعال نشده‌اند.</p><a class='btn-orange' href='#/shop'>بازگشت به فروشگاه</a>");else app.innerHTML=notFound();save();window.scrollTo(0,0)}
document.addEventListener("click",e=>{let go=e.target.closest("[data-go]");if(go){location.hash="#"+go.dataset.go;return}let add=e.target.closest("[data-add]");if(add){let id=+add.dataset.add,it=cart.find(x=>x.id===id);it?it.qty++:cart.push({id,qty:1});save();toast("به سبد خرید اضافه شد");return}let w=e.target.closest("[data-wish]");if(w){let id=+w.dataset.wish;wish.includes(id)?wish=wish.filter(x=>x!==id):wish.push(id);save();toast("علاقه‌مندی‌ها به‌روزرسانی شد");if(location.hash.includes("wishlist"))render();else w.textContent=wish.includes(id)?"♥":"♡";return}let q=e.target.closest("[data-qty]");if(q){let it=cart.find(x=>x.id===+q.dataset.qty);it.qty+=+q.dataset.delta;if(it.qty<=0)cart=cart.filter(x=>x!==it);render();return}let rem=e.target.closest("[data-remove]");if(rem){cart=cart.filter(x=>x.id!==+rem.dataset.remove);render();return}let size=e.target.closest(".size");if(size){size.parentElement.querySelectorAll(".size").forEach(x=>x.classList.remove("active"));size.classList.add("active")}});
document.addEventListener("submit",e=>{if(e.target.id==="newsletter"||e.target.id==="demo-form"){e.preventDefault();toast("این قابلیت در نسخه نمایشی فعال نیست");}if(e.target.id==="search-form"){e.preventDefault();let q=document.getElementById("q").value.trim();let res=products.filter(p=>(p.name+" "+p.type).includes(q));document.getElementById("search-results").innerHTML=cards(res)}});
document.addEventListener("change",e=>{if(e.target.id==="sort"){let list=[...products];if(e.target.value==="cheap")list.sort((a,b)=>a.price-b.price);if(e.target.value==="expensive")list.sort((a,b)=>b.price-a.price);document.getElementById("shop-products").innerHTML=cards(list)}});
document.querySelector(".menu-toggle").addEventListener("click",()=>document.querySelector(".nav").classList.toggle("open"));
window.addEventListener("hashchange",()=>{document.querySelector(".nav").classList.remove("open");render()});render();


/* =========================
   ARAD DEMO ADMIN PANEL
   شماره مدیر را در خط زیر وارد کن.
   این ورود فقط نمایشی است و امنیت واقعی ندارد.
========================= */
const ARAD_ADMIN_PHONE = "09198567735"; // شماره مدیر را اینجا جایگزین کن

// بازیابی محصولات ذخیره‌شده در مرورگر
(function loadAradAdminProducts(){
  try {
    const saved = JSON.parse(localStorage.getItem("arad-admin-products"));
    if (Array.isArray(saved) && saved.length) {
      products.splice(0, products.length, ...saved);
    }
  } catch(e) {}
})();

let aradAdminLoggedIn = sessionStorage.getItem("arad-admin-session") === "yes";
const aradBaseRender = render;

function aradAdminPage(){
  if(!aradAdminLoggedIn){
    return `<div class="page-wrap">
      <div class="form-card arad-admin-login">
        <div class="arad-admin-logo">A</div>
        <span class="eyebrow">ARAD CONTROL CENTER</span>
        <h2>ورود مدیر فروشگاه</h2>
        <p class="page-sub">برای ورود، شماره موبایل مدیر را وارد کن.</p>
        <form id="arad-admin-login">
          <label>شماره موبایل مدیر</label>
          <input id="arad-admin-phone" inputmode="tel" autocomplete="tel" placeholder="09xxxxxxxxx" required>
          <button class="btn-primary">ورود به پنل مدیریت</button>
        </form>
        <small class="arad-admin-note">نسخه نمایشی؛ احراز هویت امن هنوز فعال نشده است.</small>
      </div>
    </div>`;
  }
  const totalValue=products.reduce((sum,p)=>sum+(Number(p.price)||0),0);
  return `<div class="page-wrap arad-admin">
    <div class="arad-admin-top">
      <div><span class="eyebrow">ARAD / CONTROL CENTER</span><h1 class="page-title">داشبورد مدیریت</h1><p class="page-sub">خوش اومدی مدیر! فروشگاهت رو از اینجا مدیریت کن.</p></div>
      <button class="outline arad-logout" id="arad-admin-logout">خروج از پنل ↗</button>
    </div>
    <div class="arad-stats">
      <div><span>▦</span><small>تعداد محصولات</small><b>${products.length.toLocaleString("fa-IR")}</b></div>
      <div><span>◈</span><small>ارزش مجموع نمونه محصولات</small><b>${fmt(totalValue)}</b></div>
      <div><span>✦</span><small>وضعیت فروشگاه</small><b>نمایشی</b></div>
    </div>
    <section class="arad-admin-box">
      <div class="arad-admin-heading"><div><span class="eyebrow">PRODUCT STUDIO</span><h2>افزودن محصول جدید</h2></div><span class="arad-admin-pill">مدیریت کاتالوگ</span></div>
      <form id="arad-add-product" class="arad-product-form">
        <label>نام محصول<input name="name" required placeholder="مثلاً تیشرت آراد"></label>
        <label>دسته‌بندی<select name="cat"><option value="women">زنانه</option><option value="men">مردانه</option><option value="kids">بچگانه</option></select></label>
        <label>قیمت (تومان)<input name="price" type="number" min="0" required placeholder="850000"></label>
        <label>لینک تصویر محصول<input name="img" type="url" required placeholder="https://..."></label>
        <label class="wide">توضیحات<textarea name="desc" rows="2" placeholder="توضیح کوتاه محصول"></textarea></label>
        <button class="btn-primary wide">＋ افزودن محصول به فروشگاه</button>
      </form>
    </section>
    <section class="arad-admin-box">
      <div class="arad-admin-heading"><div><span class="eyebrow">YOUR COLLECTION</span><h2>محصولات فروشگاه</h2></div><span class="arad-admin-pill">${products.length} محصول</span></div>
      <div class="arad-admin-products">${products.map(p=>`<div class="arad-admin-product"><img src="${p.img}" alt=""><div><b>${p.name}</b><small>${p.type||({women:"زنانه",men:"مردانه",kids:"بچگانه"}[p.cat]||"محصول")} · ${fmt(Number(p.price)||0)}</small></div><button class="arad-delete" data-arad-delete="${p.id}" title="حذف محصول">حذف</button></div>`).join("")}</div>
    </section>
    <p class="arad-admin-footnote">تغییرات این پنل فقط در همین مرورگر ذخیره می‌شوند و به سرور یا دستگاه‌های دیگر ارسال نمی‌شوند.</p>
  </div>`;
}

render = function(){
  const path=decodeURI(location.hash.slice(1)||"/").split("?")[0];
  if(path==="/admin"){
    app.innerHTML=aradAdminPage();
    save();
    window.scrollTo(0,0);
  } else {
    aradBaseRender();
  }
};

(function addAdminEntry(){
  if(!document.querySelector('[data-arad-admin-link]')){
    const link=document.createElement("a");
    link.href="#/admin";
    link.textContent="مدیریت";
    link.setAttribute("data-arad-admin-link","yes");
    link.style.cssText="font-size:12px;color:#ff653d;font-weight:700";
    document.querySelector(".nav")?.appendChild(link);
  }
  const footerCol=document.querySelector(".footer-main > div:nth-child(2)");
  if(footerCol && !footerCol.querySelector('[data-arad-admin-link]')){
    const a=document.createElement("a");a.href="#/admin";a.textContent="ورود مدیریت";a.setAttribute("data-arad-admin-link","yes");footerCol.appendChild(a);
  }
})();

document.addEventListener("submit",function(e){
  if(e.target.id==="arad-admin-login"){
    e.preventDefault();
    const entered=(document.getElementById("arad-admin-phone").value||"").replace(/\D/g,"");
    const allowed=ARAD_ADMIN_PHONE.replace(/\D/g,"");
    if(entered===allowed && allowed.length>=10){
      aradAdminLoggedIn=true;
      sessionStorage.setItem("arad-admin-session","yes");
      toast("خوش اومدی مدیر آراد!");
      render();
    } else {
      toast("شماره مدیر صحیح نیست.");
    }
  }
  if(e.target.id==="arad-add-product"){
    e.preventDefault();
    if(!aradAdminLoggedIn){toast("ابتدا وارد پنل شو.");return;}
    const f=new FormData(e.target);
    const cat=f.get("cat");
    const nextId=Math.max(0,...products.map(p=>Number(p.id)||0))+1;
    products.unshift({
      id:nextId,
      name:String(f.get("name")).trim(),
      cat,
      type:({women:"زنانه",men:"مردانه",kids:"بچگانه"})[cat],
      price:Number(f.get("price"))||0,
      old:0,
      badge:"جدید",
      img:String(f.get("img")).trim(),
      desc:String(f.get("desc")||"").trim()||"محصول جدید پوشاک آراد."
    });
    localStorage.setItem("arad-admin-products",JSON.stringify(products));
    toast("محصول با موفقیت اضافه شد.");
    render();
  }
});

document.addEventListener("click",function(e){
  if(e.target.closest("#arad-admin-logout")){
    aradAdminLoggedIn=false;
    sessionStorage.removeItem("arad-admin-session");
    toast("از پنل خارج شدی.");
    render();
  }
  const del=e.target.closest("[data-arad-delete]");
  if(del && aradAdminLoggedIn){
    const id=Number(del.dataset.aradDelete);
    const p=products.find(x=>Number(x.id)===id);
    if(p && confirm(`محصول «${p.name}» حذف شود؟`)){
      const index=products.findIndex(x=>Number(x.id)===id);
      if(index>=0)products.splice(index,1);
      localStorage.setItem("arad-admin-products",JSON.stringify(products));
      toast("محصول حذف شد.");
      render();
    }
  }
});

// ظاهر تکمیلی پنل مدیریت
const aradAdminStyle=document.createElement("style");
aradAdminStyle.textContent=`
.arad-admin-login{text-align:center;border:1px solid #eee8df;box-shadow:0 20px 60px #17191e0c}
.arad-admin-logo{width:62px;height:62px;margin:0 auto 20px;background:#ff653d;color:#fff;border-radius:18px 18px 18px 5px;display:grid;place-items:center;font-size:36px;font-weight:900}
.arad-admin-note,.arad-admin-footnote{display:block;color:#888;font-size:10px;margin-top:18px}
.arad-admin-top{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:25px}
.arad-logout{padding:11px 16px;border-radius:7px}
.arad-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin:25px 0}
.arad-stats>div{background:#17191e;color:#fff;border-radius:12px;padding:22px;display:flex;flex-direction:column;gap:9px}
.arad-stats span{color:#ff653d;font-size:22px}.arad-stats small{color:#b9bbc0;font-size:11px}.arad-stats b{font-size:19px}
.arad-admin-box{background:#fff;border:1px solid #eee9e2;border-radius:12px;padding:25px;margin:20px 0;box-shadow:0 10px 35px #17191e08}
.arad-admin-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}
.arad-admin-heading h2{font-size:19px;margin:5px 0}
.arad-admin-pill{background:#fff0eb;color:#ef613e;border-radius:30px;padding:7px 12px;font-size:10px}
.arad-product-form{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.arad-product-form label{font-size:11px;color:#555;display:flex;flex-direction:column;gap:7px}
.arad-product-form input,.arad-product-form select,.arad-product-form textarea{width:100%;border:1px solid #e9e5df;border-radius:7px;padding:11px;background:#fff;outline-color:#ff653d;font-family:inherit;font-size:12px}
.arad-product-form .wide{grid-column:1/-1}
.arad-admin-products{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.arad-admin-product{display:flex;align-items:center;gap:12px;border:1px solid #eee9e2;border-radius:9px;padding:9px;min-width:0}
.arad-admin-product img{width:55px;height:62px;object-fit:cover;border-radius:6px;background:#f6f3ee}
.arad-admin-product>div{flex:1;min-width:0}.arad-admin-product b{display:block;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.arad-admin-product small{display:block;color:#888;font-size:9px;margin-top:6px}
.arad-delete{background:#fff0ed;color:#dc5538;border-radius:6px;padding:8px 10px;font-size:10px}
@media(max-width:650px){.arad-stats{grid-template-columns:1fr}.arad-product-form,.arad-admin-products{grid-template-columns:1fr}.arad-admin-top{align-items:flex-start;flex-direction:column}.arad-admin-box{padding:17px}}
`;
document.head.appendChild(aradAdminStyle);
render();
