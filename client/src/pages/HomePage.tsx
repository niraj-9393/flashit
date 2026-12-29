import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Heart,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Zap,
} from "lucide-react"
import { Link } from "react-router";
const categories = [
  {
    name: "Style",
    detail: "For your everyday",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=85",
    className: "category-style",
  },
  {
    name: "Tech",
    detail: "Clever little upgrades",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
    className: "category-tech",
  },
  {
    name: "Home",
    detail: "Make room for good",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=85",
    className: "category-home",
  },
  {
    name: "Beauty",
    detail: "Your feel-good ritual",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
    className: "category-beauty",
  },
]

const products = [
  {
    name: "Everyday Runner",
    category: "The comfort edit",
    price: "$68",
    oldPrice: "$92",
    rating: "4.9",
    badge: "FLASH DEAL",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    className: "product-sneaker",
  },
  {
    name: "Studio Headphones",
    category: "Sound, your way",
    price: "$84",
    oldPrice: "$110",
    rating: "4.8",
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    className: "product-headphones",
  },
  {
    name: "Daily Timepiece",
    category: "A little timeless",
    price: "$56",
    oldPrice: "$75",
    rating: "4.9",
    badge: "",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    className: "product-watch",
  },
  {
    name: "Cloud Knit Tote",
    category: "Made to go places",
    price: "$42",
    oldPrice: "$58",
    rating: "4.7",
    badge: "JUST IN",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
    className: "product-tote",
  },
]



function HomePage() {
  return (
    <div className="storefront">
      <main>
        <section className="hero page-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              THE GOOD-FIND GOODS CLUB
            </div>
            <h1 id="hero-title">
              A little
              <br />
              <span>spark</span> goes
              <br />
              a long way.
            </h1>
            <p>
              Find the things you didn&apos;t know you needed, at prices that feel like a very good
              surprise.
            </p>
            <div className="hero-actions">
              <Link className="button button-dark" to="/products">
                Shop all products <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <span className="hero-note">
                <Sparkles aria-hidden="true" size={15} /> New little joys every day
              </span>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80" alt="" />
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80" alt="" />
                <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=80&h=80&q=80" alt="" />
              </div>
              <span>
                <strong>12k+</strong> happy little finders
              </span>
              <span className="proof-divider" />
              <span className="proof-rating">
                <Star size={14} fill="currentColor" /> 4.9/5
              </span>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-image-frame">
              <img
                className="hero-image"
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=90"
                alt="Model in a bright, playful everyday look"
              />
            </div>
            <div className="hero-sticker">
              <span>GOOD</span>
              <strong>finds</strong>
              <span>GOOD FEELS</span>
            </div>
            <div className="hero-product-note">
              <span className="note-spark">✳</span>
              <span>
                <strong>Little things.</strong>
                <small>Big main-character energy.</small>
              </span>
              <ArrowUpRight size={17} />
            </div>
            <span className="hero-scribble" aria-hidden="true">✳</span>
          </div>
          <a className="scroll-cue" href="#categories">
            SCROLL TO FIND YOURS <ArrowDown aria-hidden="true" size={13} />
          </a>
        </section>

        <section className="categories-section page-shell" id="categories">
          <div className="section-heading">
            <div>
              <span className="section-kicker">A GOOD PLACE TO START</span>
              <h2>What are you <span>in the mood for?</span></h2>
            </div>
            <a className="text-link" href="#featured">
              Explore everything <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <a className={`category-card ${category.className}`} href="#featured" key={category.name}>
                <img src={category.image} alt="" loading="lazy" />
                <span className="category-number">0{index + 1}</span>
                <span className="category-details">
                  <strong>{category.name}</strong>
                  <small>{category.detail}</small>
                </span>
                <span className="category-arrow"><ArrowUpRight size={17} /></span>
              </a>
            ))}
          </div>
        </section>

        <section className="featured-section" id="featured">
          <div className="page-shell">
            <div className="section-heading featured-heading">
              <div>
                <span className="section-kicker"><Zap size={13} fill="currentColor" /> THE GOOD STUFF, RIGHT NOW</span>
                <h2>Today's <span>little obsessions.</span></h2>
              </div>
              <a className="text-link" href="#featured">
                See all finds <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.name}>
                  <div className={`product-image ${product.className}`}>
                    <img src={product.image} alt={product.name} loading="lazy" />
                    {product.badge && <span className="product-badge">{product.badge}</span>}
                    <button className="favorite-button" type="button" aria-label={`Add ${product.name} to wishlist`}>
                      <Heart size={17} />
                    </button>
                    <button className="quick-add" type="button" aria-label={`Quick add ${product.name}`}>
                      <ShoppingBag size={16} /> Quick add
                    </button>
                  </div>
                  <div className="product-info">
                    <div className="product-title-row">
                      <div>
                        <h3>{product.name}</h3>
                        <p>{product.category}</p>
                      </div>
                      <span className="product-rating"><Star size={12} fill="currentColor" /> {product.rating}</span>
                    </div>
                    <div className="product-prices">
                      <strong>{product.price}</strong>
                      <del>{product.oldPrice}</del>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="promise-strip page-shell" id="promise">
          <div className="promise-icon"><Truck size={23} /></div>
          <div>
            <strong>Good things should come easy.</strong>
            <span>Free shipping over $50 · Easy 30-day returns · Always a little something new</span>
          </div>
          <a className="promise-link" href="#featured" aria-label="Discover more products">
            <ArrowRight size={18} />
          </a>
        </section>
      </main>
    </div>
  )
}

export default HomePage
