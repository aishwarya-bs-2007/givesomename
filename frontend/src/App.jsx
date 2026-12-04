
import { useMemo, useState } from "react";
import {
  Search, ShoppingCart, Menu, X, Plus, Minus, Star,
  Clock, MapPin, ArrowRight, Trash2, Utensils
} from "lucide-react";
import "./App.css";

const foods = [
  { id: 1, name: "Classic Cheese Burger", category: "Burgers", restaurant: "Burger House", price: 179, rating: 4.8, time: "20-25 min", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700" },
  { id: 2, name: "Margherita Pizza", category: "Pizza", restaurant: "Pizza Corner", price: 249, rating: 4.7, time: "25-30 min", image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700" },
  { id: 3, name: "Creamy White Pasta", category: "Pasta", restaurant: "Pasta Point", price: 219, rating: 4.6, time: "20-30 min", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700" },
  { id: 4, name: "Veg Supreme Pizza", category: "Pizza", restaurant: "Pizza Corner", price: 299, rating: 4.9, time: "25-30 min", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700" },
  { id: 5, name: "Crispy French Fries", category: "Snacks", restaurant: "Snack Station", price: 99, rating: 4.5, time: "15-20 min", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700" },
  { id: 6, name: "Chocolate Brownie", category: "Desserts", restaurant: "Sweet Treats", price: 129, rating: 4.8, time: "15-20 min", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700" },
  { id: 7, name: "Fresh Garden Salad", category: "Healthy", restaurant: "Green Bowl", price: 159, rating: 4.4, time: "15-20 min", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700" },
  { id: 8, name: "Chicken Burger", category: "Burgers", restaurant: "Burger House", price: 199, rating: 4.7, time: "20-25 min", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=700" }
];

const categories = ["All", "Burgers", "Pizza", "Pasta", "Snacks", "Desserts", "Healthy"];

export default function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 30 : 0;
  const total = subtotal + deliveryFee;

  const filteredFoods = useMemo(() => foods.filter(food => {
    const matchesCategory = category === "All" || food.category === category;
    const matchesSearch = `${food.name} ${food.restaurant}`.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [category, search]);

  function addToCart(food) {
    setCart(current => {
      const existing = current.find(item => item.id === food.id);
      if (existing) {
        return current.map(item => item.id === food.id
          ? { ...item, quantity: item.quantity + 1 }
          : item);
      }
      return [...current, { ...food, quantity: 1 }];
    });
  }

  function changeQuantity(id, amount) {
    setCart(current => current
      .map(item => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter(item => item.quantity > 0));
  }

  function placeOrder(event) {
    event.preventDefault();
    if (!cart.length) return;
    setCheckoutMessage("Your demo order has been placed successfully!");
    setCart([]);
    setPage("home");
  }

  function navigate(nextPage) {
    setPage(nextPage);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <header className="navbar">
        <button className="brand" onClick={() => navigate("home")}>
          <span className="brand-icon"><Utensils size={22} /></span>
          Foodie<span>Hub</span>
        </button>

        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <button className={page === "home" ? "active" : ""} onClick={() => navigate("home")}>Home</button>
          <button onClick={() => { navigate("home"); setCategory("All"); }}>Explore Food</button>
          <button className={page === "cart" ? "active" : ""} onClick={() => navigate("cart")}>My Cart</button>
        </nav>

        <div className="nav-actions">
          <button className="cart-button" onClick={() => navigate("cart")}>
            <ShoppingCart size={20} />
            <span>Cart</span>
            <b>{cartCount}</b>
          </button>
          <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        {page === "home" && (
          <>
            <section className="hero">
              <div className="hero-content">
                <span className="eyebrow">GOOD FOOD, GOOD MOOD</span>
                <h1>Delicious food,<br /><span>delivered to you.</span></h1>
                <p>Discover your favourite meals and get them delivered fresh to your doorstep.</p>
                <button className="primary-button" onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}>
                  Order Now <ArrowRight size={18} />
                </button>
                <div className="hero-stats">
                  <div><strong>50+</strong><small>Food choices</small></div>
                  <div><strong>30 min</strong><small>Average delivery</small></div>
                  <div><strong>4.8★</strong><small>Customer rating</small></div>
                </div>
              </div>
              <div className="hero-image">
                <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000" alt="Freshly prepared pizza" />
                <div className="floating-card"><span>⭐ 4.9</span><small>Top rated meals</small></div>
              </div>
            </section>

            <section className="category-section">
              <div className="section-heading">
                <div><span className="eyebrow">EXPLORE</span><h2>What are you craving?</h2></div>
              </div>
              <div className="category-list">
                {categories.map((item, index) => (
                  <button key={item} className={category === item ? "category-chip selected" : "category-chip"} onClick={() => { setCategory(item); document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" }); }}>
                    <span>{["🍽️", "🍔", "🍕", "🍝", "🍟", "🍰", "🥗"][index]}</span>{item}
                  </button>
                ))}
              </div>
            </section>

            <section className="menu-section" id="menu">
              <div className="section-heading menu-heading">
                <div><span className="eyebrow">OUR MENU</span><h2>Popular dishes</h2><p>Freshly prepared favourites, just for you.</p></div>
                <label className="search-box"><Search size={19} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search food or restaurant..." /></label>
              </div>
              <div className="food-grid">
                {filteredFoods.map(food => (
                  <article className="food-card" key={food.id}>
                    <div className="food-image"><img src={food.image} alt={food.name} /><span className="rating"><Star size={13} fill="currentColor" /> {food.rating}</span></div>
                    <div className="food-info">
                      <div className="food-title"><h3>{food.name}</h3><strong>₹{food.price}</strong></div>
                      <p>{food.restaurant}</p>
                      <div className="food-bottom"><span><Clock size={14} /> {food.time}</span><button onClick={() => addToCart(food)}><Plus size={16} /> Add</button></div>
                    </div>
                  </article>
                ))}
              </div>
              {filteredFoods.length === 0 && <p className="empty-state">No dishes found. Try another search.</p>}
            </section>

            <section className="promo-banner">
              <div><span className="eyebrow">A LITTLE TREAT</span><h2>Good food brings<br />people together.</h2><p>Find something delicious for every moment.</p><button className="primary-button" onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}>Explore menu <ArrowRight size={17} /></button></div>
              <div className="promo-emoji">🍕</div>
            </section>
          </>
        )}

        {page === "cart" && (
          <section className="page-section">
            <span className="eyebrow">YOUR SELECTION</span><h1 className="page-title">Shopping Cart</h1>
            {cart.length === 0 ? (
              <div className="empty-cart"><div>🛒</div><h2>Your cart is empty</h2><p>Looks like you haven't added anything yet.</p><button className="primary-button" onClick={() => navigate("home")}>Explore food <ArrowRight size={17} /></button></div>
            ) : (
              <div className="cart-layout">
                <div className="cart-items">
                  {cart.map(item => (
                    <article className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-info"><h3>{item.name}</h3><p>{item.restaurant}</p><strong>₹{item.price}</strong></div>
                      <div className="quantity-control"><button onClick={() => changeQuantity(item.id, -1)}><Minus size={15} /></button><b>{item.quantity}</b><button onClick={() => changeQuantity(item.id, 1)}><Plus size={15} /></button></div>
                      <button className="remove-button" aria-label="Remove one item" onClick={() => changeQuantity(item.id, -item.quantity)}><Trash2 size={17} /></button>
                    </article>
                  ))}
                </div>
                <aside className="summary-card"><h2>Order Summary</h2><div><span>Subtotal</span><b>₹{subtotal}</b></div><div><span>Delivery fee</span><b>₹{deliveryFee}</b></div><div className="summary-total"><span>Total</span><strong>₹{total}</strong></div><button className="primary-button full-button" onClick={() => navigate("checkout")}>Proceed to checkout <ArrowRight size={17} /></button></aside>
              </div>
            )}
          </section>
        )}

        {page === "checkout" && (
          <section className="page-section">
            <span className="eyebrow">ALMOST THERE</span><h1 className="page-title">Checkout</h1>
            <div className="checkout-layout">
              <form className="checkout-form" onSubmit={placeOrder}>
                <h2>Delivery details</h2>
                <label>Full name<input required placeholder="Enter your name" /></label>
                <label>Phone number<input required type="tel" pattern="[0-9]{10}" placeholder="10-digit mobile number" /></label>
                <label>Delivery address<textarea required rows="3" placeholder="House number, street, area..." /></label>
                <label>Payment method<select required defaultValue="cod"><option value="cod">Cash on Delivery</option><option value="upi">UPI (demo)</option><option value="card">Credit / Debit Card (demo)</option></select></label>
                <button className="primary-button full-button" type="submit">Place order · ₹{total}</button>
              </form>
              <aside className="summary-card"><h2>Your order</h2>{cart.map(item => <div key={item.id}><span>{item.name} × {item.quantity}</span><b>₹{item.price * item.quantity}</b></div>)}<div><span>Delivery fee</span><b>₹{deliveryFee}</b></div><div className="summary-total"><span>Total</span><strong>₹{total}</strong></div></aside>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <button className="brand footer-brand" onClick={() => navigate("home")}><span className="brand-icon"><Utensils size={20} /></span>Foodie<span>Hub</span></button>
        <p>Good food. Great mood. Delivered with love.</p>
        <small>© {new Date().getFullYear()} FoodieHub. Student project demo.</small>
      </footer>

      {checkoutMessage && <div className="toast" role="status">{checkoutMessage}<button onClick={() => setCheckoutMessage("")}>×</button></div>}
    </div>
  );
}
