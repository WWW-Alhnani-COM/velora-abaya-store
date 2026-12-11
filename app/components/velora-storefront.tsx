"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import {
  ABAYA_PRODUCTS,
  ABAYA_SIZES,
  type AbayaFabric,
  type AbayaOccasion,
  type AbayaProduct,
  type AbayaSize,
  type CartItem,
} from "@/app/data/products";

type FabricFilter = "الكل" | AbayaFabric;
type OccasionFilter = "الكل" | AbayaOccasion;

const fabrics: FabricFilter[] = ["الكل", "كريب", "حرير", "لينن"];
const occasions: OccasionFilter[] = ["الكل", "يومي", "مناسبات", "رسمي"];

function formatPrice(value: number): string {
  return new Intl.NumberFormat("ar-SA", { maximumFractionDigits: 0 }).format(value);
}

function ProductCard({
  product,
  onQuickView,
  onAdd,
}: {
  product: AbayaProduct;
  onQuickView: (product: AbayaProduct) => void;
  onAdd: (product: AbayaProduct, size: AbayaSize) => void;
}) {
  const [size, setSize] = useState<AbayaSize>("M");
  const [favorite, setFavorite] = useState(false);

  return (
    <article className="product-card">
      <div className="product-visual">
        <Image
          className="product-photo product-photo-main"
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 25vw"
        />
        <Image
          className="product-photo product-photo-detail"
          src={product.detailImage}
          alt={`تفاصيل قماش ${product.name}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 25vw"
        />
        {product.label && <span className="product-label">{product.label}</span>}
        <button
          className={favorite ? "favorite-button is-favorite" : "favorite-button"}
          type="button"
          aria-label={favorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
          aria-pressed={favorite}
          onClick={() => setFavorite((current) => !current)}
        >
          <Heart size={17} strokeWidth={1.5} />
        </button>
        <button className="quick-view-trigger" type="button" onClick={() => onQuickView(product)}>
          معاينة سريعة <ArrowDownLeft size={15} />
        </button>
      </div>
      <div className="product-information">
        <div className="product-title-line">
          <div>
            <h3>{product.name}</h3>
            <p>{product.fabric} · {product.occasion}</p>
          </div>
          <strong>{formatPrice(product.price)} <small>ر.س</small></strong>
        </div>
        <div className="product-buy-line">
          <div className="size-options" aria-label="اختيار المقاس">
            {ABAYA_SIZES.map((item) => (
              <button
                type="button"
                key={item}
                className={size === item ? "size-option selected" : "size-option"}
                aria-pressed={size === item}
                onClick={() => setSize(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <button className="add-to-bag" type="button" onClick={() => onAdd(product, size)} aria-label={`إضافة ${product.name} مقاس ${size} إلى الحقيبة`}>
            <Plus size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function VeloraStorefront() {
  const [fabric, setFabric] = useState<FabricFilter>("الكل");
  const [occasion, setOccasion] = useState<OccasionFilter>("الكل");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quickProduct, setQuickProduct] = useState<AbayaProduct | null>(null);
  const [quickSize, setQuickSize] = useState<AbayaSize>("M");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [notice, setNotice] = useState("");

  const filteredProducts = useMemo(
    () =>
      ABAYA_PRODUCTS.filter((product) => {
        const matchesFabric = fabric === "الكل" || product.fabric === fabric;
        const matchesOccasion = occasion === "الكل" || product.occasion === occasion;
        const matchesQuery = `${product.name} ${product.englishName} ${product.fabric}`
          .toLocaleLowerCase("ar")
          .includes(query.trim().toLocaleLowerCase("ar"));
        return matchesFabric && matchesOccasion && matchesQuery;
      }),
    [fabric, occasion, query],
  );

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => {
    const product = ABAYA_PRODUCTS.find((entry) => entry.id === item.productId);
    return total + (product?.price ?? 0) * item.quantity;
  }, 0);

  function addToCart(product: AbayaProduct, size: AbayaSize) {
    setCart((current) => {
      const existing = current.find((item) => item.productId === product.id && item.size === size);
      if (existing) {
        return current.map((item) =>
          item.productId === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...current, { productId: product.id, size, quantity: 1 }];
    });
    setNotice(`أُضيفت ${product.name} إلى حقيبتك`);
    window.setTimeout(() => setNotice(""), 2600);
  }

  function updateQuantity(productId: string, size: AbayaSize, change: number) {
    setCart((current) =>
      current
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  return (
    <main className="velora-shell" dir="rtl">
      <div className="announcement-bar">
        <Sparkles size={13} strokeWidth={1.4} />
        <span>أناقة تستحق أن تُروى — شحن مجاني للطلبات فوق ٥٠٠ ر.س</span>
      </div>

      <header className="site-header">
        <button className="header-icon mobile-menu-button" type="button" aria-label="فتح القائمة" onClick={() => setMenuOpen(true)}>
          <Menu size={21} />
        </button>
        <nav className="primary-navigation" aria-label="التنقل الرئيسي">
          <a href="#collection">التشكيلة</a>
          <a href="#story">حكاية فيلورَا</a>
          <a href="#footer">تواصلي معنا</a>
        </nav>
        <a className="wordmark" href="#" aria-label="VELORA الصفحة الرئيسية">
          <span>VELORA</span>
          <small>MODEST LUXURY</small>
        </a>
        <div className="header-tools">
          <button className="header-icon" type="button" aria-label="البحث" onClick={() => setSearchOpen((current) => !current)}>
            <Search size={19} strokeWidth={1.5} />
          </button>
          <button className="header-icon bag-button" type="button" aria-label={`حقيبة التسوق، ${cartCount} قطعة`} onClick={() => setCartOpen(true)}>
            <ShoppingBag size={19} strokeWidth={1.5} />
            <span>{cartCount}</span>
          </button>
        </div>
      </header>

      {searchOpen && (
        <div className="search-panel">
          <Search size={18} />
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحثي عن عبايتك المفضلة..." aria-label="البحث في العبايات" />
          <button type="button" onClick={() => { setQuery(""); setSearchOpen(false); }} aria-label="إغلاق البحث"><X size={18} /></button>
        </div>
      )}

      {menuOpen && (
        <div className="mobile-menu-overlay" role="dialog" aria-modal="true" aria-label="القائمة">
          <button className="mobile-menu-close" type="button" onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة"><X size={22} /></button>
          <a href="#collection" onClick={() => setMenuOpen(false)}>التشكيلة</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>حكاية فيلورَا</a>
          <a href="#footer" onClick={() => setMenuOpen(false)}>تواصلي معنا</a>
        </div>
      )}

      <section className="hero-editorial" aria-labelledby="hero-title">
        <Image
          className="hero-image"
          src="/images/images%20(100).jpeg"
          alt="إطلالة عباية من مجموعة فيلورَا"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-overlay" />
        <div className="hero-copy">
          <span className="hero-kicker"><i /> مجموعة الموسم <i /></span>
          <h1 id="hero-title">أناقةٌ<br />تُشبه <em>حضوركِ</em></h1>
          <p>قطع استثنائية، صُنعت لترافق لحظاتكِ بثقة وهدوء.</p>
          <a href="#collection" className="hero-cta">اكتشفي التشكيلة <ArrowLeft size={16} /></a>
        </div>
        <span className="hero-side-note">أناقة بلا حدود</span>
        <span className="hero-count">مجموعة ٢٠٢٦ <i /> VELORA</span>
      </section>

      <section className="brand-values" aria-label="قيم فيلورَا">
        <div><span>✧</span><p>تفاصيل مدروسة</p></div>
        <i />
        <div><span>◇</span><p>خامات مختارة</p></div>
        <i />
        <div><span>⌁</span><p>أناقة تدوم</p></div>
      </section>

      <section className="collection-section" id="collection">
        <div className="collection-intro">
          <div>
            <span className="section-kicker">اختاري إطلالتكِ</span>
            <h2>تشكيلة فيلورَا<span>.</span></h2>
            <p>تصاميم تحتفي بالتفاصيل، وتترك للمسة الهادئة أن تتحدث.</p>
          </div>
          <span className="collection-aside">مختارة بعناية<br />لتفاصيل يومكِ</span>
        </div>

        <div className="filter-toolbar">
          <div className="filter-heading"><SlidersHorizontal size={15} /><span>تصفية التشكيلة</span></div>
          <div className="filter-group" aria-label="تصفية حسب القماش">
            <span>القماش</span>
            {fabrics.map((item) => (
              <button type="button" key={item} className={fabric === item ? "filter-chip active" : "filter-chip"} onClick={() => setFabric(item)} aria-pressed={fabric === item}>{item}</button>
            ))}
          </div>
          <div className="filter-group" aria-label="تصفية حسب المناسبة">
            <span>المناسبة</span>
            {occasions.map((item) => (
              <button type="button" key={item} className={occasion === item ? "filter-chip active" : "filter-chip"} onClick={() => setOccasion(item)} aria-pressed={occasion === item}>{item}</button>
            ))}
          </div>
          {(fabric !== "الكل" || occasion !== "الكل" || query) && (
            <button className="clear-filters" type="button" onClick={() => { setFabric("الكل"); setOccasion("الكل"); setQuery(""); }}>مسح التصفية</button>
          )}
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={(item) => { setQuickProduct(item); setQuickSize("M"); }} onAdd={addToCart} />
          ))}
          {filteredProducts.length === 0 && <div className="empty-results">لم نعثر على عبايات تطابق اختياراتكِ. جرّبي تغيير خيارات التصفية.</div>}
        </div>
        <div className="collection-footnote"><span>{String(filteredProducts.length).padStart(2, "0")}</span> تصاميم في هذه التشكيلة</div>
      </section>

      <section className="story-editorial" id="story">
        <div className="story-image-frame">
          <Image src="/images/images%20(98).jpeg" alt="تفاصيل من عالم فيلورَا" fill sizes="(max-width: 760px) 100vw, 55vw" />
          <span className="image-caption">VELORA / THE ART OF PRESENCE</span>
        </div>
        <div className="story-content">
          <span className="section-kicker">فلسفة فيلورَا</span>
          <h2>حكايةٌ في<br />كل تفصيلة<span>.</span></h2>
          <p>نؤمن أن الأناقة الحقيقية لا تحتاج إلى مبالغة. لذلك نختار الخامات بعناية، ونمنح القصّات مساحة لتتنفس، ونعتني بالتفاصيل التي قد لا تُلاحظ من النظرة الأولى، لكنها تصنع الفرق.</p>
          <a href="#collection" className="text-link">اكتشفي عالم فيلورَا <ArrowLeft size={16} /></a>
          <span className="story-monogram">V<span>.</span></span>
        </div>
      </section>

      <section className="closing-quote">
        <span>“</span>
        <p>الفخامة ليست فيما ترتدينه فقط، بل في الشعور الذي يرافقكِ.</p>
        <small>— VELORA</small>
      </section>

      <footer className="site-footer" id="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="wordmark footer-wordmark" href="#"><span>VELORA</span><small>MODEST LUXURY</small></a>
            <p>أناقة هادئة. حضور لا يُنسى.</p>
          </div>
          <div className="footer-navigation">
            <a href="#collection">التشكيلة</a>
            <a href="#story">حكايتنا</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">إنستغرام</a>
          </div>
          <div className="footer-note">
            <span>رسائل من عالم فيلورَا</span>
            <p>تابعي جديد التشكيلات والقطع المختارة.</p>
            <a href="mailto:hello@velora.example">تواصلي معنا <ArrowLeft size={15} /></a>
          </div>
        </div>
        <div className="footer-bottom"><span>© ٢٠٢٦ VELORA. جميع الحقوق محفوظة.</span><span>صُنع بذوق.</span></div>
      </footer>

      {quickProduct && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuickProduct(null); }}>
          <section className="quick-modal" role="dialog" aria-modal="true" aria-labelledby="quick-title">
            <button className="modal-close" type="button" onClick={() => setQuickProduct(null)} aria-label="إغلاق المعاينة"><X size={20} /></button>
            <div className="quick-modal-image">
              <Image src={quickProduct.image} alt={quickProduct.name} fill sizes="(max-width: 700px) 100vw, 45vw" />
            </div>
            <div className="quick-modal-copy">
              <span className="section-kicker">من مجموعة فيلورَا</span>
              <h2 id="quick-title">{quickProduct.name}</h2>
              <strong className="quick-price">{formatPrice(quickProduct.price)} ر.س</strong>
              <p>{quickProduct.description}</p>
              <dl><div><dt>القماش</dt><dd>{quickProduct.fabric}</dd></div><div><dt>المناسبة</dt><dd>{quickProduct.occasion}</dd></div></dl>
              <span className="size-label">اختاري المقاس</span>
              <div className="modal-sizes">
                {ABAYA_SIZES.map((size) => (
                  <button type="button" key={size} className={quickSize === size ? "modal-size selected" : "modal-size"} aria-pressed={quickSize === size} onClick={() => setQuickSize(size)}>{size}</button>
                ))}
              </div>
              <button className="modal-add-button" type="button" onClick={() => { addToCart(quickProduct, quickSize); setQuickProduct(null); setCartOpen(true); }}>أضيفي إلى الحقيبة <ShoppingBag size={17} /></button>
            </div>
          </section>
        </div>
      )}

      {cartOpen && (
        <div className="drawer-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="drawer-header">
              <div><span className="section-kicker">اختياراتكِ</span><h2 id="cart-title">حقيبة التسوق <small>({cartCount})</small></h2></div>
              <button type="button" onClick={() => setCartOpen(false)} aria-label="إغلاق الحقيبة"><X size={21} /></button>
            </div>
            {cart.length === 0 ? (
              <div className="cart-empty"><ShoppingBag size={34} strokeWidth={1.2} /><p>حقيبتكِ فارغة حالياً.</p><button type="button" onClick={() => setCartOpen(false)}>اكتشفي التشكيلة <ArrowLeft size={15} /></button></div>
            ) : (
              <>
                <div className="cart-lines">
                  {cart.map((item) => {
                    const product = ABAYA_PRODUCTS.find((entry) => entry.id === item.productId);
                    if (!product) return null;
                    return (
                      <div className="cart-line" key={`${item.productId}-${item.size}`}>
                        <div className="cart-line-image"><Image src={product.image} alt={product.name} fill sizes="90px" /></div>
                        <div className="cart-line-details">
                          <h3>{product.name}</h3><p>المقاس: {item.size}</p><strong>{formatPrice(product.price)} ر.س</strong>
                          <div className="quantity-control">
                            <button type="button" onClick={() => updateQuantity(item.productId, item.size, -1)} aria-label="تقليل الكمية"><Minus size={13} /></button>
                            <span>{item.quantity}</span>
                            <button type="button" onClick={() => updateQuantity(item.productId, item.size, 1)} aria-label="زيادة الكمية"><Plus size={13} /></button>
                          </div>
                        </div>
                        <button className="remove-line" type="button" onClick={() => setCart((current) => current.filter((entry) => entry.productId !== item.productId || entry.size !== item.size))}>إزالة</button>
                      </div>
                    );
                  })}
                </div>
                <div className="cart-summary">
                  <div><span>المجموع الفرعي</span><strong>{formatPrice(subtotal)} ر.س</strong></div>
                  <p>يتم احتساب الشحن عند تأكيد الطلب.</p>
                  <button type="button" onClick={() => setNotice("سيتم تفعيل إتمام الطلب عند ربط بوابة الدفع.")}>متابعة إلى إتمام الطلب <ArrowLeft size={16} /></button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {notice && <div className="status-toast" role="status"><Check size={16} />{notice}</div>}
      <button className="floating-bag" type="button" onClick={() => setCartOpen(true)} aria-label="فتح حقيبة التسوق"><ShoppingBag size={18} /><span>{cartCount}</span></button>
    </main>
  );
}
