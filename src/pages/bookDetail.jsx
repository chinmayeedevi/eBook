import "./BookDetail.css";
import Navbar from "../common/Nav";
import "../common/nav.jsx";
import { useState } from "react";
import { Link } from "react-router-dom";

const gallery = [
  "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500",
];

const relatedBooks = [
  {
    id: 1,
    title: "Deep Work",
    author: "Cal Newport",
    price: "₹349",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
  },
  {
    id: 2,
    title: "Think Like a Monk",
    author: "Jay Shetty",
    price: "₹299",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
  {
    id: 3,
    title: "Ikigai",
    author: "Héctor García",
    price: "₹399",
    image:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500",
  },
];

export default function BookDetail() {
  const [selected, setSelected] = useState(gallery[0]);
  return (
        <div>
        <Navbar />
    <div className="book-page">
      <div className="book-container">
        <div className="gallery">
          <div className="thumbs">
            {gallery.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                onClick={() => setSelected(img)}
              />
            ))}
          </div>

          <div className="main-image">
            <img src={selected} alt="Book Cover" />
          </div>
        </div>

        <div className="details">
          <span className="badge">Best Seller</span>

          <h1>Atomic Habits</h1>

          <p className="author">
            by <strong>James Clear</strong>
          </p>

          <div className="rating">
            ⭐⭐⭐⭐⭐ <span>4.8 (2,350 Ratings)</span>
          </div>

          <div className="price">
            <h2>₹399</h2>
            <del>₹599</del>
            <span>33% OFF</span>
          </div>

          <p className="desc">
            Tiny changes create remarkable results. Learn how to build good
            habits, eliminate bad ones and master the small behaviors that lead
            to extraordinary success.
          </p>

          <div className="meta">
            <div>📄 320 Pages</div>
            <div>🌐 English</div>
            <div>📱 PDF / EPUB</div>
            <div>⬇ Instant Download</div>
          </div>

          <div className="buttons">
            <button className="sample">Read Sample</button>
            <button className="buy"> <Link to="checkoutPage">Buy Now</Link></button>
          </div>
        </div>
      </div>

      <section className="reviews">
        <h2>Reader Reviews</h2>

        <div className="review-box">
          ⭐⭐⭐⭐⭐
          <p>
            One of the best productivity books ever written. Practical and easy
            to follow.
          </p>
          <strong>— Sarah M.</strong>
        </div>
      </section>

      <section className="related">
        <h2>You May Also Like</h2>

        <div className="related-grid">
          {relatedBooks.map((book, index) => (
            <div className="card" key={index}>
              <img src={book.image} alt={book.title} />

              <h3>{book.title}</h3>

              <p>{book.author}</p>

              <span>{book.price}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
    </div>
  );
}