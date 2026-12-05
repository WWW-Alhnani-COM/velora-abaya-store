"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Search, ShoppingBag, Heart, Menu, X, Instagram, ChevronDown, Plus, Minus, Check, Sparkles } from "lucide-react";

type Product = { id: number; name: string; en: string; price: number; category: string; image: string; tag?: string };
const products: Product[] = [
  { id: 1, name: "عباية سُكون", en: "Sukoon Abaya", price: 389, category: "everyday", tag: "الأكثر طلباً", image: "https://images.unsplash.com/photo-1585487000160-6ebcf baseball?auto=format&fit=crop&w=900&q=85".replace(" baseball","") },
  { id: 2, name: "عباية لُجين", en: "Lujain Abaya", price: 459, category: "occasion", tag: "وصل حديثاً", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "عباية رِواء", en: "Riwa Abaya", price: 425, category: "everyday", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "عباية مَها", en: "Maha Abaya", price: 520, category: "occasion", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85" }
];

const copy = {
  ar: { announcement: "أناقة تستحق أن تُروى — شحن مجاني للطلبات فوق 500 ر.س", shop: "تسوقي الآن", collection: "تشكيلة مختارة", all: "الكل", everyday: "يومية", occasion: "مناسبات", story: "حكاية في كل تفصيلة", storyText: "نؤمن أن الأناقة الحقيقية لا تحتاج إلى مبالغة. عبايات صُممت بعناية لترافق حضورك بثقة وهدوء.", discover: "اكتشفي VELORA", add: "أضيفي إلى الحقيبة", view: "عرض المجموعة", new: "وصل حديثاً", best: "الأكثر مبيعاً", footer: "أناقة هادئة. حضور لا يُنسى.", rights: "جميع الحقوق محفوظة", cart: "حقيبة التسوق", empty: "حقيبتك فارغة حالياً", subtotal: "الإجمالي", continue: "متابعة التسوق", search: "ابحثي عن عبايتك", menu: "القائمة", close: "إغلاق" },
  en: { announcement: "Quiet luxury, thoughtfully made — Free shipping over SAR 500", shop: "Shop now", collection: "The edit", all: "All pieces", everyday: "Everyday", occasion: "Occasion", story: "A story in every detail", storyText: "We believe true elegance needs no excess. Thoughtfully crafted abayas made to accompany you with confidence and grace.", discover: "Discover VELORA", add: "Add to bag", view: "Explore collection", new: "New arrival", best: "Bestseller", footer: "Quiet elegance. Lasting presence.", rights: "All rights reserved", cart: "Shopping bag", empty: "Your bag is currently empty", subtotal: "Subtotal", continue: "Continue shopping", search: "Find your abaya", menu: "Menu", close: "Close" }
};

export default function Home() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [filter, setFilter] = useState("all");
  const [cart, setCart] = useState<number[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const t = copy[lang];
  const isAr = lang === "ar";
  const visible = useMemo(() => products.filter(p => (filter === "all" || p.category === filter) && (p.name + p.en).toLowerCase().includes(query.toLowerCase())), [filter, query]);
  const money = (n: number) => new Intl.NumberFormat(isAr ? "ar-SA" : "en-SA").format(n) + (isAr ? " ر.س" : " SAR");
  const toggleFavorite = (id: number) => setFavorites(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);

  return (
    <main dir={isAr ? "rtl" : "ltr"} className={isAr ? "arabic" : "english"}>
      <div className="announcement"><Sparkles size={13} strokeWidth={1.5}/><span>{t.announcement}</span></div>
      <header className="header">
        <button className="icon-btn mobile-menu" aria-label={t.menu} onClick={() => setMenuOpen(!menuOpen)}><Menu size={21}/></button>
        <nav className="desktop-nav"><a href="#collection">{t.collection}</a><a href="#story">{isAr ? "قصتنا" : "Our story"}</a><a href="#footer">{isAr ? "تواصلي معنا" : "Contact"}</a></nav>
        <a className="brand" href="#"><span className="brand-name">VELORA</span><span className="brand-line">MODEST LUXURY</span></a>
        <div className="header-actions">
          <button className="text-btn language" onClick={() => setLang(isAr ? "en" : "ar")}>{isAr ? "EN" : "عربي"}</button>
          <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}><Search size={19}/></button>
          <button className="icon-btn bag-trigger" aria-label={t.cart} onClick={() => setCartOpen(true)}><ShoppingBag size={19}/><span className="bag-count">{cart.length}</span></button>
        </div>
      </header>
      {searchOpen && <div className="search-strip"><Search size={18}/><input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search}/><button onClick={() => {setSearchOpen(false);setQuery("");}}><X size={18}/></button></div>}
      {menuOpen && <div className="mobile-nav"><button className="close-menu" onClick={() => setMenuOpen(false)}><X size={20}/></button><a onClick={() => setMenuOpen(false)} href="#collection">{t.collection}</a><a onClick={() => setMenuOpen(false)} href="#story">{isAr ? "قصتنا" : "Our story"}</a><a onClick={() => setMenuOpen(false)} href="#footer">{isAr ? "تواصلي معنا" : "Contact"}</a></div>}

      <section className="hero">
        <div className="hero-image" role="img" aria-label="Elegant modest fashion editorial"/>
        <div className="hero-shade"/>
        <div className="hero-content">
          <span className="eyebrow"><i/> {isAr ? "مجموعة الموسم" : "THE SEASON EDIT"} <i/></span>
          <h1>{isAr ? <>حضوركِ<br/><em>يحكي أناقتكِ</em></> : <>Elegance<br/><em>in every presence</em></>}</h1>
          <p>{isAr ? "قطع استثنائية، صُنعت لتشبهكِ." : "Exceptional pieces, thoughtfully made for you."}</p>
          <a className="gold-button" href="#collection">{t.shop}<span>{isAr ? <ArrowLeft size={16}/> : <ArrowRight size={16}/>}</span></a>
        </div>
        <div className="hero-index"><span>01</span><i/><span>03</span></div>
        <div className="hero-caption">{isAr ? "أناقة بلا حدود" : "BEYOND THE ORDINARY"}</div>
      </section>

      <section className="trust-strip">
        <div><span className="trust-icon">✧</span><p>{isAr ? "تفاصيل مدروسة" : "Thoughtful details"}</p></div><i/>
        <div><span className="trust-icon">◇</span><p>{isAr ? "خامات مختارة" : "Selected fabrics"}</p></div><i/>
        <div><span className="trust-icon">⌁</span><p>{isAr ? "أناقة تدوم" : "Timeless elegance"}</p></div>
      </section>

      <section className="collection section-wrap" id="collection">
        <div className="section-heading"><div><span className="eyebrow dark-eyebrow">{isAr ? "اختاري إطلالتك" : "FIND YOUR SIGNATURE"}</span><h2>{t.collection}<span>.</span></h2></div><a href="#products" className="under-link">{t.view}<ArrowLeft size={15}/></a></div>
        <div className="filter-row">{[["all",t.all],["everyday",t.everyday],["occasion",t.occasion]].map(([key,label]) => <button key={key} className={filter === key ? "filter active" : "filter"} onClick={() => setFilter(key)}>{label}</button>)}</div>
        <div className="product-grid" id="products">
          {visible.map((p, index) => <article className="product-card" key={p.id}>
            <div className="product-image-wrap"><img src={p.image} alt={isAr ? p.name : p.en}/>{p.tag && <span className="product-tag">{p.tag === "الأكثر طلباً" ? t.best : t.new}</span>}
              <button className={favorites.includes(p.id) ? "favorite active" : "favorite"} aria-label="Favorite" onClick={() => toggleFavorite(p.id)}><Heart size={17} fill={favorites.includes(p.id) ? "currentColor" : "none"}/></button>
              <button className="quick-add" onClick={() => setCart(old => [...old,p.id])}><Plus size={16}/><span>{t.add}</span></button>
            </div>
            <div className="product-meta"><div><h3>{isAr ? p.name : p.en}</h3><span>{isAr ? "عباية فاخرة" : "Signature abaya"}</span></div><strong>{money(p.price)}</strong></div>
          </article>)}
          {visible.length === 0 && <p className="no-results">{isAr ? "لا توجد نتائج مطابقة." : "No matching pieces found."}</p>}
        </div>
      </section>

      <section className="story" id="story">
        <div className="story-image"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85" alt="Fashion editorial"/></div>
        <div className="story-copy"><span className="eyebrow dark-eyebrow">{isAr ? "فلسفة VELORA" : "THE VELORA PHILOSOPHY"}</span><h2>{t.story}<span>.</span></h2><p>{t.storyText}</p><a className="under-link" href="#collection">{t.discover}<ArrowLeft size={15}/></a><div className="story-seal">V<span>.</span></div></div>
      </section>

      <section className="quote-band"><span>“</span><p>{isAr ? "الفخامة ليست فيما ترتدينه فقط، بل في الشعور الذي يرافقكِ." : "Luxury is not only what you wear, but how it makes you feel."}</p><small>— VELORA</small></section>
      <footer id="footer"><div className="footer-main"><div className="footer-brand"><a className="brand footer-logo" href="#"><span className="brand-name">VELORA</span><span className="brand-line">MODEST LUXURY</span></a><p>{t.footer}</p></div><div className="footer-links"><a href="#collection">{t.collection}</a><a href="#story">{isAr ? "قصتنا" : "Our story"}</a><a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={15}/> Instagram</a></div><div className="newsletter"><span>{isAr ? "كوني أول من يعرف" : "STAY IN THE KNOW"}</span><p>{isAr ? "اشتركي لتصلك آخر التحديثات." : "Join our list for new arrivals and updates."}</p><form onSubmit={e => {e.preventDefault(); alert(isAr ? "شكراً لاشتراكك!" : "Thank you for subscribing!");}}><input type="email" required placeholder={isAr ? "بريدك الإلكتروني" : "Your email address"}/><button aria-label="Subscribe"><ArrowLeft size={17}/></button></form></div></div><div className="footer-bottom"><span>© 2026 VELORA. {t.rights}.</span><span>{isAr ? "صُنع بذوق." : "MADE WITH INTENTION."}</span></div></footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><h2>{t.cart} <small>({cart.length})</small></h2><button onClick={() => setCartOpen(false)}><X size={21}/></button></div>{cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={34}/><p>{t.empty}</p><button className="gold-button" onClick={() => setCartOpen(false)}>{t.continue}</button></div> : <><div className="cart-items">{cart.map((id,i) => {const p=products.find(x=>x.id===id)!;return <div className="cart-item" key={i}><img src={p.image} alt=""/><div><h3>{isAr?p.name:p.en}</h3><p>{money(p.price)}</p><button onClick={() => setCart(old => old.filter((_,j)=>j!==i))}>{isAr?"إزالة":"Remove"}</button></div></div>;})}</div><div className="cart-total"><span>{t.subtotal}</span><strong>{money(cart.reduce((sum,id)=>sum+products.find(p=>p.id===id)!.price,0))}</strong><button className="gold-button" onClick={() => alert(isAr ? "هذا نموذج تجريبي — لم يتم تفعيل الطلبات." : "Demo only — checkout is not enabled.")}>{isAr?"إتمام الطلب":"Proceed to checkout"}</button></div></>}</aside></div>}
    </main>
  );
}