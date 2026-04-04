import { useState, useEffect } from "react";
import { getProducts } from "./services/API.js";
import "./App.css";

// ═══════════════════════════════════════════════════════════
// DATOS GLOBALES
// ═══════════════════════════════════════════════════════════
const CATEGORIES = [
  { id: 1, icon: "💊", name: "Medicamentos",  count: 248 },
  { id: 2, icon: "🩺", name: "Diagnóstico",   count: 85  },
  { id: 3, icon: "🌿", name: "Natural",        count: 132 },
  { id: 4, icon: "💉", name: "Vitaminas",      count: 94  },
  { id: 5, icon: "🧴", name: "Dermatología",   count: 67  },
  { id: 6, icon: "👶", name: "Pediatría",      count: 53  },
  { id: 7, icon: "❤️", name: "Cardiología",    count: 41  },
  { id: 8, icon: "🦷", name: "Dental",         count: 38  },
];

const FEATURES = [
  { icon: "🚚", title: "Envío a domicilio",      desc: "Recibe tus medicamentos el mismo día en tu hogar de forma segura." },
  { icon: "👨‍⚕️",title: "Asesoría farmacéutica", desc: "Nuestros profesionales resuelven tus dudas de lunes a domingo."  },
  { icon: "🔒", title: "Compra segura",           desc: "Tus datos y pagos protegidos con encriptación de nivel bancario." },
  { icon: "↩️", title: "Devoluciones fáciles",   desc: "30 días para devolver cualquier producto sin preguntas."          },
];

const BRANDS = ["Bayer", "Pfizer", "Novartis", "Roche", "Abbott", "Sanofi"];

const PROMOS = [
  { id: 1, icon: "🍊", tag: "Vitaminas",    title: "Vitamina C & Zinc",        desc: "Combo inmunidad reforzada. Hasta 30% off en suplementos seleccionados.", discount: 30, expires: "Hoy"     },
  { id: 2, icon: "🌿", tag: "Natural",      title: "Línea Natural & Orgánica",  desc: "Productos libres de químicos con 25% de descuento esta semana.",         discount: 25, expires: "7 días"  },
  { id: 3, icon: "🧴", tag: "Dermatología", title: "Cuidado de Piel",           desc: "Cremas y protectores solares con 20% off. Cuida tu piel este verano.",  discount: 20, expires: "3 días"  },
  { id: 4, icon: "👶", tag: "Pediatría",    title: "Semana del Bebé",           desc: "Todo para el cuidado de tus pequeños con hasta 35% de descuento.",      discount: 35, expires: "5 días"  },
  { id: 5, icon: "💊", tag: "Genéricos",    title: "Medicamentos Genéricos",    desc: "Misma calidad, mejor precio. 15% off en toda la línea genérica.",       discount: 15, expires: "15 días" },
  { id: 6, icon: "🐟", tag: "Suplementos",  title: "Omega 3 & Colágeno",        desc: "Cuida tus articulaciones y corazón. 2x1 en presentaciones seleccionadas.",discount:50, expires: "2 días"  },
];

// ═══════════════════════════════════════════════════════════
// HOOK GLOBAL: carga productos desde la API
// ═══════════════════════════════════════════════════════════
function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error("Error cargando productos:", err);
        setError("No se pudo conectar con el servidor.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return { products, loading, error };
}

// ═══════════════════════════════════════════════════════════
// UTILIDADES
// ═══════════════════════════════════════════════════════════
function badgeLabel(badge) {
  if (badge === "sale") return "Oferta";
  if (badge === "new")  return "Nuevo";
  if (badge === "rx")   return "Rx";
  return null;
}

// ═══════════════════════════════════════════════════════════
// COMPONENTES COMPARTIDOS
// ═══════════════════════════════════════════════════════════
function Navbar({ page, setPage, cartCount, onCartClick }) {
  const links = [
    { key: "inicio",      label: "Inicio"      },
    { key: "categorias",  label: "Categorías"  },
    { key: "promociones", label: "Promociones" },
    { key: "cuenta",      label: "Mi cuenta"   },
  ];
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <button className="navbar__logo" onClick={() => setPage("inicio")}>
          <div className="navbar__logo-icon">🌿</div>
          <span className="navbar__logo-text">Farma<span>Verde</span></span>
        </button>
        <div className="navbar__search">
          <input type="text" placeholder="Buscar medicamento, marca o síntoma..." />
          <span className="navbar__search-icon">🔍</span>
        </div>
        <nav className="navbar__nav">
          {links.map((l) => (
            <button
              key={l.key}
              className={"navbar__nav-link" + (page === l.key ? " active" : "")}
              onClick={() => setPage(l.key)}
            >
              {l.label}
            </button>
          ))}
        </nav>
        <button className="navbar__cart" onClick={onCartClick}>
          🛒
          {cartCount > 0 && <span className="navbar__cart-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}

function ProductCard({ product, onAdd }) {
  const [wished, setWished] = useState(false);
  return (
    <div className="product-card">
      {product.badge && (
        <span className={"product-card__badge product-card__badge--" + product.badge}>
          {badgeLabel(product.badge)}
        </span>
      )}
      <button className="product-card__wish" onClick={() => setWished((w) => !w)}>
        {wished ? "❤️" : "🤍"}
      </button>
      <div className="product-card__img">{product.icon}</div>
      <div className="product-card__body">
        <div className="product-card__category">{product.category}</div>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__desc">{product.desc}</p>
        <div className="product-card__footer">
          <div className="product-card__price">
            <span className="product-card__price-current">L {product.price.toFixed(2)}</span>
            {product.oldPrice && (
              <span className="product-card__price-old">L {product.oldPrice.toFixed(2)}</span>
            )}
          </div>
          <button className="product-card__add" onClick={() => onAdd(product)}>+</button>
        </div>
      </div>
    </div>
  );
}

// Componente reutilizable para estados de carga / error
function ProductsStatus({ loading, error }) {
  if (loading) return (
    <div style={{ textAlign: "center", padding: "40px", color: "var(--gray-mid)" }}>
      ⏳ Cargando productos...
    </div>
  );
  if (error) return (
    <div style={{ textAlign: "center", padding: "40px", color: "var(--danger)" }}>
      ⚠️ {error}
    </div>
  );
  return null;
}

function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <h3 className="footer__brand-name">🌿 FarmaVerde</h3>
          <p className="footer__brand-desc">
            Somos una farmacia comprometida con tu bienestar. Productos de calidad, atención personalizada y precios justos.
          </p>
          <div className="footer__social">
            {["📘","📸","🐦","▶️"].map((icon, i) => (
              <a key={i} href="#" className="footer__social-link">{icon}</a>
            ))}
          </div>
        </div>
        {[
          { title:"Productos", links:["Medicamentos","Vitaminas","Dermatología","Pediatría","Natural"]        },
          { title:"Empresa",   links:["Nosotros","Blog de salud","Trabaja con nosotros","Prensa"]             },
          { title:"Soporte",   links:["Centro de ayuda","Seguimiento de pedido","Devoluciones","Contacto"]    },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="footer__col-title">{col.title}</h4>
            <ul className="footer__links">
              {col.links.map((l) => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer__bottom">
        <p>© 2026 FarmaVerde. Todos los derechos reservados.</p>
        <p>Registro sanitario N° FSS-2026-HN-0041</p>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════
// PÁGINA: INICIO
// ═══════════════════════════════════════════════════════════
function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [sent, setSent]   = useState(false);
  return (
    <section className="newsletter">
      <div className="newsletter__box">
        <div className="newsletter__icon">💌</div>
        <h2 className="newsletter__title">Mantente informado</h2>
        <p className="newsletter__subtitle">Recibe las mejores ofertas, consejos de salud y novedades en tu correo.</p>
        {sent ? (
          <p style={{ color:"var(--green-mid)", fontWeight:600 }}>✅ ¡Suscrito con éxito! Gracias por unirte.</p>
        ) : (
          <div className="newsletter__form">
            <input
              type="email"
              className="newsletter__input"
              placeholder="tucorreo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="btn btn--green btn--sm" onClick={() => { if (email.trim()) setSent(true); }}>
              Suscribirse
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function PageInicio({ onAdd, setPage, products, loading, error }) {
  const [activecat, setActivecat] = useState(1);

  return (
    <>
      <section className="hero">
        <div className="hero__inner">
          <div className="hero__content">
            <div className="hero__badge"><span>⚕️</span> Farmacia certificada por CNFV</div>
            <h1 className="hero__title">Tu salud, nuestra <em>prioridad</em></h1>
            <p className="hero__subtitle">Encuentra más de 3,000 productos farmacéuticos con entrega el mismo día y asesoría profesional.</p>
            <div className="hero__actions">
              <button className="btn btn--primary" onClick={() => setPage("categorias")}>🛍️ Explorar productos</button>
              <button className="btn btn--outline" onClick={() => setPage("cuenta")}>💬 Hablar con farmacéutico</button>
            </div>
          </div>
          <div className="hero__stats">
            {[
              { num:"3,200+", label:"Productos disponibles" },
              { num:"98%",    label:"Clientes satisfechos"  },
              { num:"24/7",   label:"Asesoría en línea"     },
              { num:"1 hora", label:"Entrega express"        },
            ].map((s) => (
              <div key={s.label} className="hero__stat">
                <span className="hero__stat-num">{s.num}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section categories">
        <div className="section__inner">
          <div className="section__header">
            <div>
              <p className="section__label">Navega por</p>
              <h2 className="section__title">Categorías</h2>
            </div>
            <button className="section__link" onClick={() => setPage("categorias")}>Ver todas →</button>
          </div>
          <div className="categories__grid">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className={"category-card" + (activecat === cat.id ? " active" : "")}
                onClick={() => setActivecat(cat.id)}
              >
                <span className="category-card__icon">{cat.icon}</span>
                <div className="category-card__name">{cat.name}</div>
                <div className="category-card__count">{cat.count} productos</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section products">
        <div className="section__inner">
          <div className="section__header">
            <div>
              <p className="section__label">Selección destacada</p>
              <h2 className="section__title">Productos populares</h2>
            </div>
            <button className="section__link" onClick={() => setPage("categorias")}>Ver catálogo →</button>
          </div>
          {/* Muestra estado de carga/error o los primeros 8 productos de la API */}
          {loading || error
            ? <ProductsStatus loading={loading} error={error} />
            : (
              <div className="products__grid">
                {products.slice(0, 8).map((p) => (
                  <ProductCard key={p.id} product={p} onAdd={onAdd} />
                ))}
              </div>
            )
          }
        </div>
      </section>

      <section className="promo">
        <div className="promo__inner">
          <div>
            <span className="promo__tag">⚡ Oferta del día</span>
            <h2 className="promo__title">Vitaminas y suplementos<br />con 30% de descuento</h2>
            <p className="promo__subtitle">Aprovecha la promoción antes de que expire. Solo por hoy.</p>
            <div className="promo__timer">
              {[{num:"03",label:"Horas"},{num:"47",label:"Minutos"},{num:"22",label:"Segundos"}].map((t) => (
                <div key={t.label} className="promo__time-block">
                  <span className="promo__time-num">{t.num}</span>
                  <span className="promo__time-label">{t.label}</span>
                </div>
              ))}
            </div>
            <button className="btn btn--primary" style={{marginTop:"24px"}} onClick={() => setPage("promociones")}>
              Ver todas las ofertas →
            </button>
          </div>
          <div className="promo__image">💊</div>
        </div>
      </section>

      <div className="brands">
        <div className="brands__inner">
          <p className="brands__title">Marcas que trabajamos</p>
          <div className="brands__logos">
            {BRANDS.map((b) => <span key={b} className="brands__logo">{b}</span>)}
          </div>
        </div>
      </div>

      <section className="features">
        <div className="features__grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-card__icon">{f.icon}</div>
              <div>
                <h4 className="feature-card__title">{f.title}</h4>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}

// ═══════════════════════════════════════════════════════════
// PÁGINA: CATEGORÍAS
// ═══════════════════════════════════════════════════════════
function PageCategorias({ onAdd, products, loading, error }) {
  const [selected, setSelected] = useState(null);
  const [search, setSearch]     = useState("");

  const filtered = products.filter((p) => {
    const matchCat = selected === null || p.cat === selected;
    const matchQ   = p.name.toLowerCase().includes(search.toLowerCase()) ||
                     (p.category && p.category.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchQ;
  });

  return (
    <div>
      <div className="page-hero-mini" style={{background:"linear-gradient(135deg, var(--green-deep), var(--green-mid))"}}>
        <div className="page-hero-mini__inner">
          <p className="section__label" style={{color:"rgba(255,255,255,0.7)"}}>Explora</p>
          <h1 style={{color:"#fff",fontFamily:"'Playfair Display',serif",fontSize:"2.2rem"}}>Catálogo completo</h1>
          <p style={{color:"rgba(255,255,255,0.75)",marginTop:8}}>Más de 3,200 productos disponibles</p>
        </div>
      </div>

      <section className="section">
        <div className="section__inner">
          <div className="cat-search-bar">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Buscar producto o categoría..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && <button onClick={() => setSearch("")}>✕</button>}
          </div>

          <div className="cat-filter-row">
            <button className={"cat-filter-btn" + (selected === null ? " active" : "")} onClick={() => setSelected(null)}>
              Todos
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                className={"cat-filter-btn" + (selected === c.id ? " active" : "")}
                onClick={() => setSelected(c.id)}
              >
                {c.icon} {c.name}
              </button>
            ))}
          </div>

          {loading || error ? (
            <ProductsStatus loading={loading} error={error} />
          ) : (
            <>
              <p className="cat-result-count">{filtered.length} productos encontrados</p>
              {filtered.length === 0 ? (
                <div className="cat-empty">
                  <div style={{fontSize:"3rem"}}>🔎</div>
                  <p>No encontramos productos con esa búsqueda.</p>
                  <button className="btn btn--green btn--sm" onClick={() => { setSearch(""); setSelected(null); }}>
                    Limpiar filtros
                  </button>
                </div>
              ) : (
                <div className="products__grid">
                  {filtered.map((p) => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// PÁGINA: PROMOCIONES
// ═══════════════════════════════════════════════════════════
function PagePromociones({ onAdd, products, loading, error }) {
  const onSale = products.filter((p) => p.badge === "sale");

  return (
    <div>
      <div className="page-hero-mini" style={{background:"linear-gradient(135deg, #7b2d00, var(--accent-gold))"}}>
        <div className="page-hero-mini__inner">
          <p className="section__label" style={{color:"rgba(255,255,255,0.75)"}}>Aprovecha ahora</p>
          <h1 style={{color:"#fff",fontFamily:"'Playfair Display',serif",fontSize:"2.2rem"}}>⚡ Promociones activas</h1>
          <p style={{color:"rgba(255,255,255,0.75)",marginTop:8}}>Descuentos exclusivos por tiempo limitado</p>
        </div>
      </div>

      <section className="section" style={{background:"var(--cream)"}}>
        <div className="section__inner">
          <div className="section__header">
            <div>
              <p className="section__label">Campañas</p>
              <h2 className="section__title">Ofertas especiales</h2>
            </div>
          </div>
          <div className="promo-cards-grid">
            {PROMOS.map((promo) => (
              <div key={promo.id} className="promo-big-card">
                <div className="promo-big-card__icon">{promo.icon}</div>
                <div className="promo-big-card__tag">{promo.tag}</div>
                <h3 className="promo-big-card__title">{promo.title}</h3>
                <p className="promo-big-card__desc">{promo.desc}</p>
                <div className="promo-big-card__footer">
                  <span className="promo-big-card__discount">-{promo.discount}%</span>
                  <span className="promo-big-card__expires">Vence en: {promo.expires}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section products">
        <div className="section__inner">
          <div className="section__header">
            <div>
              <p className="section__label">Precios rebajados</p>
              <h2 className="section__title">Productos en oferta</h2>
            </div>
          </div>
          {loading || error ? (
            <ProductsStatus loading={loading} error={error} />
          ) : (
            <div className="products__grid">
              {onSale.length > 0
                ? onSale.map((p) => <ProductCard key={p.id} product={p} onAdd={onAdd} />)
                : <p style={{color:"var(--gray-mid)"}}>No hay productos en oferta en este momento.</p>
              }
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// PÁGINA: MI CUENTA
// ═══════════════════════════════════════════════════════════
function PageCuenta() {
  const [tab, setTab]           = useState("login");
  const [form, setForm]         = useState({ nombre:"", email:"", password:"", telefono:"" });
  const [loggedIn, setLoggedIn] = useState(false);
  const [errors, setErrors]     = useState({});

  const set = (k, v) => setForm((f) => ({...f, [k]:v}));

  const validate = () => {
    const e = {};
    if (!form.email.trim())    e.email    = "El correo es requerido";
    if (!form.password.trim()) e.password = "La contraseña es requerida";
    if (tab === "registro" && !form.nombre.trim()) e.nombre = "El nombre es requerido";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setLoggedIn(true);
  };

  if (loggedIn) {
    return (
      <div>
        <div className="page-hero-mini" style={{background:"linear-gradient(135deg, var(--green-deep), #0a5c45)"}}>
          <div className="page-hero-mini__inner">
            <p className="section__label" style={{color:"rgba(255,255,255,0.7)"}}>Bienvenido de vuelta</p>
            <h1 style={{color:"#fff",fontFamily:"'Playfair Display',serif",fontSize:"2rem"}}>
              👋 Hola, {form.nombre || form.email.split("@")[0]}
            </h1>
          </div>
        </div>
        <section className="section">
          <div className="section__inner">
            <div className="cuenta-dashboard">
              {[
                { icon:"📦", title:"Mis pedidos",      desc:"No tienes pedidos recientes.",     btn:"Ver historial"   },
                { icon:"❤️", title:"Favoritos",        desc:"Tu lista de deseos está vacía.",    btn:"Explorar"        },
                { icon:"📍", title:"Mis direcciones",   desc:"Agrega tu dirección de entrega.",   btn:"Agregar"         },
                { icon:"💳", title:"Métodos de pago",  desc:"Ningún método guardado aún.",       btn:"Agregar tarjeta" },
              ].map((item) => (
                <div key={item.title} className="cuenta-widget">
                  <div className="cuenta-widget__icon">{item.icon}</div>
                  <h3 className="cuenta-widget__title">{item.title}</h3>
                  <p className="cuenta-widget__desc">{item.desc}</p>
                  <button className="btn btn--green btn--sm">{item.btn}</button>
                </div>
              ))}
            </div>
            <div style={{textAlign:"center",marginTop:40}}>
              <button
                className="btn"
                style={{border:"1.5px solid var(--danger)",color:"var(--danger)"}}
                onClick={() => { setLoggedIn(false); setForm({nombre:"",email:"",password:"",telefono:""}); }}
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <div className="page-hero-mini" style={{background:"linear-gradient(135deg, var(--green-deep), #0a5c45)"}}>
        <div className="page-hero-mini__inner">
          <p className="section__label" style={{color:"rgba(255,255,255,0.7)"}}>Tu espacio</p>
          <h1 style={{color:"#fff",fontFamily:"'Playfair Display',serif",fontSize:"2.2rem"}}>Mi cuenta</h1>
        </div>
      </div>

      <section className="section">
        <div className="section__inner">
          <div className="auth-container">
            <div className="auth-tabs">
              <button className={"auth-tab" + (tab==="login"    ? " active" : "")} onClick={() => {setTab("login");    setErrors({});}}>Iniciar sesión</button>
              <button className={"auth-tab" + (tab==="registro" ? " active" : "")} onClick={() => {setTab("registro"); setErrors({});}}>Crear cuenta</button>
            </div>

            <div className="auth-form">
              {tab === "registro" && (
                <div className="auth-field">
                  <label>Nombre completo</label>
                  <input type="text" placeholder="Tu nombre" value={form.nombre} onChange={(e) => set("nombre", e.target.value)} className={errors.nombre ? "error" : ""} />
                  {errors.nombre && <span className="auth-error">{errors.nombre}</span>}
                </div>
              )}
              <div className="auth-field">
                <label>Correo electrónico</label>
                <input type="email" placeholder="tucorreo@ejemplo.com" value={form.email} onChange={(e) => set("email", e.target.value)} className={errors.email ? "error" : ""} />
                {errors.email && <span className="auth-error">{errors.email}</span>}
              </div>
              {tab === "registro" && (
                <div className="auth-field">
                  <label>Teléfono (opcional)</label>
                  <input type="tel" placeholder="+504 9999-9999" value={form.telefono} onChange={(e) => set("telefono", e.target.value)} />
                </div>
              )}
              <div className="auth-field">
                <label>Contraseña</label>
                <input type="password" placeholder="••••••••" value={form.password} onChange={(e) => set("password", e.target.value)} className={errors.password ? "error" : ""} />
                {errors.password && <span className="auth-error">{errors.password}</span>}
              </div>
              <button className="btn btn--green" style={{width:"100%",justifyContent:"center",marginTop:8}} onClick={handleSubmit}>
                {tab === "login" ? "Entrar a mi cuenta" : "Crear cuenta gratis"}
              </button>
              {tab === "login" && (
                <p style={{textAlign:"center",marginTop:12,fontSize:"0.85rem",color:"var(--gray-mid)"}}>
                  ¿Olvidaste tu contraseña? <a href="#" style={{color:"var(--green-mid)",fontWeight:600}}>Recuperar</a>
                </p>
              )}
            </div>

            <div className="auth-side">
              <h3>¿Por qué crear una cuenta?</h3>
              {[
                {icon:"📦", text:"Rastrea tus pedidos en tiempo real"},
                {icon:"❤️", text:"Guarda tus productos favoritos"},
                {icon:"⚡", text:"Checkout más rápido en tu próxima compra"},
                {icon:"🎁", text:"Accede a descuentos exclusivos para miembros"},
              ].map((b) => (
                <div key={b.text} className="auth-benefit">
                  <span>{b.icon}</span>
                  <p>{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// MODAL CARRITO
// ═══════════════════════════════════════════════════════════
function CartModal({ cart, onClose, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cart-modal__header">
          <h3>🛒 Mi carrito</h3>
          <button className="cart-modal__close" onClick={onClose}>✕</button>
        </div>
        {cart.length === 0 ? (
          <div className="cart-empty">
            <div style={{fontSize:"3rem"}}>🛒</div>
            <p>Tu carrito está vacío</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item__icon">{item.icon}</div>
                  <div className="cart-item__info">
                    <div className="cart-item__name">{item.name}</div>
                    <div className="cart-item__price">L {item.price.toFixed(2)} × {item.qty}</div>
                  </div>
                  <button className="cart-item__remove" onClick={() => onRemove(item.id)}>✕</button>
                </div>
              ))}
            </div>
            <div className="cart-modal__footer">
              <div className="cart-total">
                <span>Total</span>
                <strong>L {total.toFixed(2)}</strong>
              </div>
              <button className="btn btn--green" style={{width:"100%",justifyContent:"center"}}>
                Proceder al pago
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// APP PRINCIPAL
// ═══════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage]         = useState("inicio");
  const [cart, setCart]         = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // ✅ Hook centralizado: todos los datos vienen de la API
  const { products, loading, error } = useProducts();

  const handleAdd = (product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => i.id === product.id ? {...i, qty: i.qty+1} : i);
      return [...prev, {...product, qty:1}];
    });
  };

  const handleRemove = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const renderPage = () => {
    switch (page) {
      case "inicio":
        return <PageInicio onAdd={handleAdd} setPage={setPage} products={products} loading={loading} error={error} />;
      case "categorias":
        return <PageCategorias onAdd={handleAdd} products={products} loading={loading} error={error} />;
      case "promociones":
        return <PagePromociones onAdd={handleAdd} products={products} loading={loading} error={error} />;
      case "cuenta":
        return <PageCuenta />;
      default:
        return <PageInicio onAdd={handleAdd} setPage={setPage} products={products} loading={loading} error={error} />;
    }
  };

  return (
    <>
      <Navbar page={page} setPage={setPage} cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      <main>{renderPage()}</main>
      <Footer setPage={setPage} />
      {cartOpen && <CartModal cart={cart} onClose={() => setCartOpen(false)} onRemove={handleRemove} />}
    </>
  );
}
