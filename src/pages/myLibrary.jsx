import "./myLibrary.css";
import Navbar from "../common/Nav";
import "../common/nav.jsx";
import { useState } from "react";


const continueReading = {
  title: "Atomic Habits",
  author: "James Clear",
  progress: 68,
  image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
};

const books = [
  {
    id: 1,
    title: "Deep Work",
    author: "Cal Newport",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
  {
    id: 2,
    title: "Ikigai",
    author: "Hector Garcia",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
  },
  {
    id: 3,
    title: "Think Like a Monk",
    author: "Jay Shetty",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500",
  },
  {
    id: 4,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500",
  },
];


export default function MyLibrary() {
  const [coupon, setCoupon] = useState("");
  return (
        <div>
        <Navbar />
    <div className="library-page">
      {/* Hero */}
      <section className="library-hero">
        <h1>📚 My Library</h1>
        <p>
          Access your purchased books, continue reading where you left off,
          and enjoy your digital collection anytime.
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search within your library..."
          />
        </div>
      </section>

      {/* Continue Reading */}
      <section className="continue-section">
        <h2>Continue Reading</h2>

        <div className="continue-card">
          <img src={continueReading.image} alt="" />

          <div className="continue-content">
            <h3>{continueReading.title}</h3>
            <p>{continueReading.author}</p>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${continueReading.progress}%` }}
              ></div>
            </div>

            <span>{continueReading.progress}% Completed</span>

            <button>Continue Reading</button>
          </div>
        </div>
      </section>

      {/* Purchased Books */}
      <section className="books-section">
        <div className="section-title">
          <h2>Purchased Books</h2>
          <span>{books.length} Books</span>
        </div>

        <div className="books-grid">
          {books.map((book) => (
            <div className="book-card" key={book.id}>
              <img src={book.image} alt={book.title} />

              <div className="book-info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>

                <div className="actions">
                  <button className="read-btn">
                    📖 Read
                  </button>

                  <button className="download-btn">
                    ⬇ Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
    </div>
  );
}