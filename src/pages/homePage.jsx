import Navbar from "../common/Nav";
import "../common/nav.jsx";
import "./HomePage.css";

const featuredBooks = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500",
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500",
  },
];

const bestSellingBooks = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500",
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500",
  },
];

const products = [
  {
    title: "Atomic Habits",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
  {
    title: "Deep Work",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
  {
    title: "The Psychology",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
];

export default function HomePage() {
  return (
    <div>
    <Navbar />
    <div className="homepage">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">📚 Unlimited Knowledge</span>

          <h1>
            Discover Your Next <span>Favorite eBook</span>
          </h1>

          <p>
            Read bestsellers, timeless classics, and trending books from around
            the world. Learn, grow, and get inspired anytime.
          </p>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Search books, authors, or categories..."
            />
            <button>Search</button>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Featured eBooks</h2>

        <div className="book-grid">
          {featuredBooks.map((book, index) => (
            <div className="book-card" key={index}>
              <img src={book.image} alt={book.title} />
              <div className="book-info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <button>Read Now</button>
              </div>
            </div>
          ))}
        </div>
      </section>

        <section className="products-section">
      <div className="section-title">
        <span>our collection</span>
        <h2>Find the Perfect eBook for Every Journey</h2>
      </div>

      <div className="products-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            {item.badge && (
              <span className="product-badge">{item.badge}</span>
            )}

            <div className="product-image">
              <img src={item.image} alt={item.title} />
            </div>

            <h3>{item.title}</h3>
          </div>
        ))}
      </div>

      <div className="product-btn-wrap">
        <button className="view-btn">View All Books</button>
      </div>
    </section>

      <section className="best-selling-section">
      <div className="section-heading">
        <span className="heading-badge">🔥 Reader Favorites</span>
        <h2>Best Selling Books</h2>
        <p>
          Discover the most-loved books that are inspiring millions of readers
          around the world.
        </p>
      </div>

      <div className="best-book-grid">
        {bestSellingBooks.map((book, index) => (
          <div
            className="best-book-card"
            key={index}
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            <div className="book-image-wrapper">
              <img src={book.image} alt={book.title} />
            </div>

            <div className="book-content">
              <h3>{book.title}</h3>
              <p>{book.author}</p>

              <button>Read Now →</button>
            </div>
          </div>
        ))}
      </div>
    </section>

      <section className="cta">
        <h2>Start Reading Today</h2>
        <p>
          Thousands of premium books are waiting for you. Read anywhere, anytime
          on any device.
        </p>

        <button>Explore Library</button>
      </section>
    </div>
    </div>
  );
}

