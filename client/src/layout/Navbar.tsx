import { ArrowUpRight, Heart, Menu, Search, ShoppingBag, Zap } from "lucide-react"
import { Link, useLocation } from "react-router"

function Navbar() {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <>
      <div className="announcement">
        <span className="announcement-message">
          <Zap aria-hidden="true" size={14} fill="currentColor" />
          Good finds, gone fast. Free shipping on orders over $50.
        </span>
        <Link to="/products">
          Shop the good stuff <ArrowUpRight aria-hidden="true" size={14} />
        </Link>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <button className="icon-button mobile-menu" type="button" aria-label="Open menu">
            <Menu size={21} />
          </button>
          <Link className="wordmark" to="/products" aria-label="Flashit products">
            flashit<span>.</span>
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            {isHomePage ? (
              <>
                <a href="#categories">Discover</a>
                <a href="#featured">Today&apos;s finds</a>
                <a href="#promise">Our story</a>
              </>
            ) : (
              <>
                <Link to="/products">Shop</Link>
                <Link to="/category">Categories</Link>
                <Link to="/">Home</Link>
              </>
            )}
          </nav>

          <label className="search-box">
            <Search aria-hidden="true" size={18} />
            <input type="search" placeholder="Find your next favorite..." aria-label="Search products" />
            <kbd>⌘ K</kbd>
          </label>

          <div className="header-actions">
            <button className="icon-button wishlist-button" type="button" aria-label="Your wishlist">
              <Heart size={20} />
            </button>
            <button className="bag-button" type="button" aria-label="Shopping bag, 0 items">
              <ShoppingBag size={19} />
              <span className="bag-label">Bag</span>
              <span className="bag-count">0</span>
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

export default Navbar
