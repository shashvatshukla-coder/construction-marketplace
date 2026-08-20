import { useMemo, useState } from "react";
import "../App.css";

const categories = [
  { id: "all", name: "All", icon: "🏗️" },
  { id: "cement", name: "Cement", icon: "🧱" },
  { id: "steel", name: "Steel", icon: "🔩" },
  { id: "bricks", name: "Bricks", icon: "🧱" },
  { id: "sand", name: "Sand", icon: "⛰️" },
  { id: "tiles", name: "Tiles", icon: "⬜" },
  { id: "plumbing", name: "Plumbing", icon: "🔧" },
  { id: "electrical", name: "Electrical", icon: "⚡" },
  { id: "tools", name: "Tools", icon: "🛠️" },
];

const products = [
  {
    id: 1,
    name: "UltraTech OPC Cement",
    category: "cement",
    seller: "Gupta Building Material",
    distance: 1.4,
    price: 410,
    unit: "50 kg bag",
    rating: 4.8,
    reviews: 128,
    delivery: "Delivery today",
    badge: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "TMT Steel Bars Fe500",
    category: "steel",
    seller: "Shukla Steel Traders",
    distance: 2.3,
    price: 61500,
    unit: "per ton",
    rating: 4.7,
    reviews: 93,
    delivery: "Same day dispatch",
    badge: "Verified",
    image:
      "https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Premium Red Bricks",
    category: "bricks",
    seller: "Awadh Brick House",
    distance: 3.1,
    price: 9,
    unit: "per brick",
    rating: 4.6,
    reviews: 74,
    delivery: "Delivery tomorrow",
    badge: "Local Deal",
    image:
      "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "River Sand",
    category: "sand",
    seller: "BuildMart Supplies",
    distance: 4.2,
    price: 3800,
    unit: "per trolley",
    rating: 4.5,
    reviews: 51,
    delivery: "1-2 days",
    badge: "Bulk Price",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Premium Floor Tiles",
    category: "tiles",
    seller: "Modern Tiles Studio",
    distance: 3.8,
    price: 65,
    unit: "per sq. ft.",
    rating: 4.9,
    reviews: 184,
    delivery: "Delivery tomorrow",
    badge: "Premium",
    image:
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "PVC Plumbing Pipe",
    category: "plumbing",
    seller: "Lucknow Pipe Centre",
    distance: 2.8,
    price: 480,
    unit: "per pipe",
    rating: 4.7,
    reviews: 65,
    delivery: "Delivery today",
    badge: "Verified",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80",
  },
];

const suppliers = [
  {
    id: 1,
    name: "Gupta Building Material",
    type: "Cement • Bricks • Sand",
    distance: "1.4 km",
    rating: 4.8,
    orders: "1.2K+ orders",
  },
  {
    id: 2,
    name: "Shukla Steel Traders",
    type: "TMT • Structural Steel",
    distance: "2.3 km",
    rating: 4.7,
    orders: "850+ orders",
  },
  {
    id: 3,
    name: "BuildMart Supplies",
    type: "Complete Construction Store",
    distance: "3.1 km",
    rating: 4.6,
    orders: "2K+ orders",
  },
];

const services = [
  { icon: "👷", title: "Contractor", count: "120+ available" },
  { icon: "📐", title: "Architect", count: "48+ available" },
  { icon: "⚡", title: "Electrician", count: "96+ available" },
  { icon: "🔧", title: "Plumber", count: "87+ available" },
  { icon: "🎨", title: "Painter", count: "64+ available" },
  { icon: "🏠", title: "Interior Designer", count: "34+ available" },
];

const rentals = [
  { icon: "🚜", name: "JCB", price: "₹1,500/hour" },
  { icon: "🏗️", name: "Concrete Mixer", price: "₹850/day" },
  { icon: "🪜", name: "Scaffolding", price: "₹250/day" },
  { icon: "⚡", name: "Generator", price: "₹1,200/day" },
];

function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("Lucknow");
  const [cart, setCart] = useState([]);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [sort, setSort] = useState("nearest");

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const categoryMatch =
        selectedCategory === "all" ||
        product.category === selectedCategory;

      const searchMatch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.seller.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });

    if (sort === "nearest") {
      filtered.sort((a, b) => a.distance - b.distance);
    }

    if (sort === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [selectedCategory, search, sort]);

  function showToast(message) {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2500);
  }

  function addToCart(product) {
    setCart((previous) => [...previous, product]);
    showToast(`${product.name} added to cart`);
  }

  function detectLocation() {
    if (!navigator.geolocation) {
      showToast("Location is not supported by your browser.");
      return;
    }

    showToast("Detecting your location...");

    navigator.geolocation.getCurrentPosition(
      () => {
        setLocation("Current Location");
        showToast("Location detected successfully");
      },
      () => {
        showToast("Unable to access your location.");
      }
    );
  }

  function submitQuote(event) {
    event.preventDefault();
    setQuoteOpen(false);
    showToast("Quotation request submitted successfully");
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      {toast && <div className="toast">{toast}</div>}

      {/* HEADER */}
      <header className="header">
        <div className="container nav">
          <a href="#" className="logo">
            <span className="logoIcon">B</span>

            <div>
              <strong>BuildLocal</strong>
              <small>Build better. Buy local.</small>
            </div>
          </a>

          <nav className={menuOpen ? "navLinks navOpen" : "navLinks"}>
            <a href="#materials">Materials</a>
            <a href="#services">Services</a>
            <a href="#rentals">Rentals</a>
            <a href="#suppliers">Suppliers</a>

            <button className="sellerMobile">Sell With Us</button>
          </nav>

          <div className="navActions">
            <button
              className="locationButton"
              onClick={detectLocation}
            >
              📍 {location}
            </button>

            <button
              className="iconButton"
              onClick={() => setDarkMode(!darkMode)}
              title="Toggle theme"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            <button className="loginButton">Login</button>

            <button
              className="cartButton"
              onClick={() =>
                showToast(
                  cart.length
                    ? `${cart.length} product(s) in cart`
                    : "Your cart is empty"
                )
              }
            >
              🛒
              {cart.length > 0 && (
                <span className="cartCount">{cart.length}</span>
              )}
            </button>

            <button className="sellerButton">Sell With Us</button>

            <button
              className="menuButton"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <main>
        <section className="hero">
          <div className="heroOverlay"></div>

          <div className="container heroContent">
            <span className="eyebrow">
              India's Hyperlocal Construction Marketplace
            </span>

            <h1>
              Everything you need
              <br />
              <span>to build. Locally.</span>
            </h1>

            <p>
              Find trusted suppliers, construction materials,
              professionals and equipment near your project.
            </p>

            <div className="heroSearch">
              <button
                className="searchLocation"
                onClick={detectLocation}
              >
                <span>📍</span>

                <div>
                  <small>DELIVER TO</small>
                  <strong>{location}</strong>
                </div>
              </button>

              <div className="searchInput">
                <span>⌕</span>

                <input
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search cement, steel, bricks, contractors..."
                />
              </div>

              <button
                className="searchButton"
                onClick={() =>
                  document
                    .getElementById("materials")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Search
              </button>
            </div>

            <div className="popularSearches">
              <span>Popular:</span>
              <button onClick={() => setSearch("cement")}>
                Cement
              </button>
              <button onClick={() => setSearch("steel")}>
                TMT Steel
              </button>
              <button onClick={() => setSearch("bricks")}>
                Bricks
              </button>
              <button onClick={() => setSearch("tiles")}>
                Tiles
              </button>
            </div>

            <div className="heroStats">
              <div>
                <strong>1,200+</strong>
                <span>Verified Sellers</span>
              </div>

              <div>
                <strong>18K+</strong>
                <span>Products</span>
              </div>

              <div>
                <strong>35+</strong>
                <span>Locations</span>
              </div>

              <div>
                <strong>4.8/5</strong>
                <span>Customer Rating</span>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="section">
          <div className="container">
            <div className="sectionHeader">
              <div>
                <span className="sectionLabel">Marketplace</span>
                <h2>Shop by category</h2>
                <p>
                  Find essential construction materials from
                  verified local suppliers.
                </p>
              </div>

              <button
                className="textButton"
                onClick={() => setSelectedCategory("all")}
              >
                View all products →
              </button>
            </div>

            <div className="categoryGrid">
              {categories.slice(1).map((category) => (
                <button
                  key={category.id}
                  className={
                    selectedCategory === category.id
                      ? "categoryCard categoryActive"
                      : "categoryCard"
                  }
                  onClick={() =>
                    setSelectedCategory(category.id)
                  }
                >
                  <span className="categoryIcon">
                    {category.icon}
                  </span>
                  <strong>{category.name}</strong>
                  <small>Explore products →</small>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section
          className="section productsSection"
          id="materials"
        >
          <div className="container">
            <div className="sectionHeader">
              <div>
                <span className="sectionLabel">
                  Materials near you
                </span>

                <h2>Best local deals</h2>

                <p>
                  Compare nearby businesses before placing your
                  order.
                </p>
              </div>

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="sortSelect"
              >
                <option value="nearest">Nearest first</option>
                <option value="price-low">Lowest price</option>
                <option value="rating">Highest rated</option>
              </select>
            </div>

            <div className="filterRow">
              {categories.slice(0, 7).map((category) => (
                <button
                  key={category.id}
                  onClick={() =>
                    setSelectedCategory(category.id)
                  }
                  className={
                    selectedCategory === category.id
                      ? "filterChip activeChip"
                      : "filterChip"
                  }
                >
                  {category.name}
                </button>
              ))}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="productGrid">
                {filteredProducts.map((product) => (
                  <article
                    className="productCard"
                    key={product.id}
                  >
                    <div className="productImageWrapper">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="productImage"
                      />

                      <span className="productBadge">
                        {product.badge}
                      </span>

                      <button
                        className="wishlist"
                        onClick={() =>
                          showToast(
                            `${product.name} saved to wishlist`
                          )
                        }
                      >
                        ♡
                      </button>
                    </div>

                    <div className="productBody">
                      <div className="productMeta">
                        <span>
                          📍 {product.distance} km away
                        </span>

                        <span>★ {product.rating}</span>
                      </div>

                      <h3>{product.name}</h3>

                      <p className="sellerName">
                        {product.seller}
                        <span> ✓</span>
                      </p>

                      <div className="productPrice">
                        <strong>
                          ₹{product.price.toLocaleString("en-IN")}
                        </strong>
                        <span>/ {product.unit}</span>
                      </div>

                      <div className="deliveryInfo">
                        🚚 {product.delivery}
                      </div>

                      <div className="productActions">
                        <button
                          className="outlineButton"
                          onClick={() =>
                            showToast(
                              `Opening ${product.seller}`
                            )
                          }
                        >
                          View
                        </button>

                        <button
                          className="primaryButton"
                          onClick={() => addToCart(product)}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="emptyState">
                <span>🔎</span>
                <h3>No products found</h3>
                <p>Try another category or search term.</p>

                <button
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("all");
                  }}
                  className="primaryButton"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* SUPPLIERS */}
        <section className="section" id="suppliers">
          <div className="container">
            <div className="sectionHeader">
              <div>
                <span className="sectionLabel">
                  Trusted businesses
                </span>

                <h2>Top suppliers near you</h2>

                <p>
                  Purchase directly from verified construction
                  businesses in your area.
                </p>
              </div>
            </div>

            <div className="supplierGrid">
              {suppliers.map((supplier, index) => (
                <article
                  key={supplier.id}
                  className="supplierCard"
                >
                  <div className="supplierTop">
                    <div className="supplierLogo">
                      {supplier.name.charAt(0)}
                    </div>

                    <div className="verified">
                      ✓ Verified Business
                    </div>
                  </div>

                  <h3>{supplier.name}</h3>

                  <p>{supplier.type}</p>

                  <div className="supplierStats">
                    <span>📍 {supplier.distance}</span>
                    <span>★ {supplier.rating}</span>
                    <span>{supplier.orders}</span>
                  </div>

                  <button
                    className="supplierView"
                    onClick={() =>
                      showToast(
                        `Opening ${supplier.name} store`
                      )
                    }
                  >
                    Visit Store →
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section
          className="section servicesSection"
          id="services"
        >
          <div className="container">
            <div className="sectionHeader">
              <div>
                <span className="sectionLabel">
                  Skilled professionals
                </span>

                <h2>Hire construction experts</h2>

                <p>
                  Find verified professionals for your construction
                  project.
                </p>
              </div>
            </div>

            <div className="servicesGrid">
              {services.map((service) => (
                <button
                  key={service.title}
                  className="serviceCard"
                  onClick={() =>
                    showToast(
                      `Searching ${service.title}s near you`
                    )
                  }
                >
                  <span>{service.icon}</span>

                  <div>
                    <strong>{service.title}</strong>
                    <small>{service.count}</small>
                  </div>

                  <b>→</b>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* RENTALS */}
        <section className="section" id="rentals">
          <div className="container rentalContainer">
            <div className="rentalIntro">
              <span className="sectionLabel">
                Equipment marketplace
              </span>

              <h2>Rent construction equipment locally</h2>

              <p>
                Avoid buying expensive machinery. Rent nearby
                equipment only for the duration you need.
              </p>

              <button
                className="primaryButton largeButton"
                onClick={() =>
                  showToast("Opening equipment marketplace")
                }
              >
                Explore all equipment
              </button>
            </div>

            <div className="rentalGrid">
              {rentals.map((item) => (
                <article
                  className="rentalCard"
                  key={item.name}
                >
                  <span>{item.icon}</span>
                  <strong>{item.name}</strong>
                  <p>Starting at</p>
                  <b>{item.price}</b>

                  <button
                    onClick={() =>
                      showToast(`${item.name} selected`)
                    }
                  >
                    Check availability
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* RFQ */}
        <section className="quoteSection">
          <div className="container quoteContainer">
            <div>
              <span className="quoteTag">
                BUILT FOR LARGE PROJECTS
              </span>

              <h2>
                Need materials for an
                <br />
                entire construction project?
              </h2>

              <p>
                Send one requirement to multiple local suppliers.
                Compare their quotations and choose the best deal.
              </p>

              <ul>
                <li>✓ Multiple supplier quotations</li>
                <li>✓ Bulk pricing</li>
                <li>✓ Local delivery options</li>
                <li>✓ Verified businesses</li>
              </ul>

              <button
                className="quoteButton"
                onClick={() => setQuoteOpen(true)}
              >
                Request Quotations →
              </button>
            </div>

            <div className="quoteVisual">
              <div className="quotationCard quotation1">
                <small>QUOTATION #BL1284</small>
                <h4>Residential Construction</h4>

                <div>
                  <span>Cement × 300</span>
                  <strong>₹1,20,000</strong>
                </div>

                <div>
                  <span>TMT Steel × 2 Ton</span>
                  <strong>₹1,23,000</strong>
                </div>

                <div>
                  <span>Bricks × 15,000</span>
                  <strong>₹1,35,000</strong>
                </div>

                <hr />

                <div>
                  <b>Total</b>
                  <strong>₹3,78,000</strong>
                </div>
              </div>

              <div className="quotationCard quotation2">
                <span className="bestQuote">BEST QUOTE</span>

                <small>BuildMart Supplies</small>

                <h3>₹3,62,500</h3>

                <span>✓ Free local delivery</span>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section">
          <div className="container">
            <div className="centerHeading">
              <span className="sectionLabel">Simple & local</span>
              <h2>How BuildLocal works</h2>
            </div>

            <div className="steps">
              <div className="step">
                <span>01</span>
                <div className="stepIcon">📍</div>
                <h3>Set your location</h3>
                <p>
                  Tell us where your construction project is
                  located.
                </p>
              </div>

              <div className="stepLine"></div>

              <div className="step">
                <span>02</span>
                <div className="stepIcon">🔍</div>
                <h3>Compare locally</h3>
                <p>
                  Compare prices, distance, ratings and delivery
                  times.
                </p>
              </div>

              <div className="stepLine"></div>

              <div className="step">
                <span>03</span>
                <div className="stepIcon">📦</div>
                <h3>Order directly</h3>
                <p>
                  Purchase from nearby sellers and get your
                  materials delivered.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footerGrid">
          <div>
            <a href="#" className="logo footerLogo">
              <span className="logoIcon">B</span>

              <div>
                <strong>BuildLocal</strong>
                <small>Build better. Buy local.</small>
              </div>
            </a>

            <p>
              Connecting local construction businesses,
              professionals and customers on one trusted platform.
            </p>
          </div>

          <div>
            <h4>Marketplace</h4>
            <a href="#">Materials</a>
            <a href="#">Suppliers</a>
            <a href="#">Professionals</a>
            <a href="#">Equipment</a>
          </div>

          <div>
            <h4>For Business</h4>
            <a href="#">Register Business</a>
            <a href="#">Seller Dashboard</a>
            <a href="#">Bulk Orders</a>
            <a href="#">Business Support</a>
          </div>

          <div>
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Contact</a>
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
          </div>
        </div>

        <div className="container footerBottom">
          <span>© 2026 BuildLocal. All rights reserved.</span>

          <span>Made for India's local construction ecosystem.</span>
        </div>
      </footer>

      {/* QUOTE MODAL */}
      {quoteOpen && (
        <div
          className="modalBackdrop"
          onClick={() => setQuoteOpen(false)}
        >
          <div
            className="modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modalHeader">
              <div>
                <span className="sectionLabel">
                  Request quotation
                </span>

                <h2>Tell suppliers what you need</h2>
              </div>

              <button
                className="modalClose"
                onClick={() => setQuoteOpen(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={submitQuote}>
              <label>
                Project Name
                <input
                  required
                  placeholder="Example: 2-floor residential house"
                />
              </label>

              <div className="formRow">
                <label>
                  Project Location
                  <input
                    required
                    placeholder="Gomti Nagar, Lucknow"
                  />
                </label>

                <label>
                  PIN Code
                  <input
                    required
                    placeholder="226010"
                    maxLength="6"
                  />
                </label>
              </div>

              <label>
                Material Requirements
                <textarea
                  required
                  rows="6"
                  placeholder={`Example:
300 cement bags
2 tons TMT steel
15,000 bricks
2 trolleys sand`}
                ></textarea>
              </label>

              <label>
                Expected Delivery Date
                <input type="date" />
              </label>

              <button className="primaryButton formSubmit">
                Send Requirement to Local Suppliers
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
