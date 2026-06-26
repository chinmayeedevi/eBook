import Navbar from "../common/Nav";
// import "../common/nav.jsx";
import "./BookListing.css";
import { useState } from "react";
import { Link } from "react-router-dom";

const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    price: "₹ 19",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",
  },
  {
    id: 2,
    title: "Deep Work",
    author: "Cal Newport",
    price: "₹ 22",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600",
  },
  {
    id: 3,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    price: "₹ 15",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600",
  },
  {
    id: 4,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: "₹ 18",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600",
  },
];

export default function BookListing() {
  const [grid, setGrid] = useState(true);

  return (
      <div>
      <Navbar />
    <div className="listing-page">
      <aside className="sidebar">
        <h2>Filters</h2>

        <div className="filter-group">
          <h4>Exam Category</h4>
          <label><input type="checkbox" /> UPSC</label>
          <label><input type="checkbox" /> SSC</label>
          <label><input type="checkbox" /> Banking</label>
        </div>

        <div className="filter-group">
          <h4>Price</h4>
          <input type="range" />
        </div>

        <div className="filter-group">
          <h4>Language</h4>
          <label><input type="checkbox" /> English</label>
          <label><input type="checkbox" /> Hindi</label>
        </div>

        <div className="filter-group">
          <h4>Subject</h4>
          <label><input type="checkbox" /> History</label>
          <label><input type="checkbox" /> Science</label>
          <label><input type="checkbox" /> Mathematics</label>
        </div>
      </aside>

      <main className="content">
        <div className="toolbar">
          <input
            type="text"
            className="search"
            placeholder="🔍 Search books..."
          />

          <select>
            <option>Sort By</option>
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>

          <button onClick={() => setGrid(!grid)}>
            {grid ? "☰ List" : "▦ Grid"}
          </button>
        </div>

        <div className={grid ? "books-grid" : "books-list"}>
          {books.map((book) => (
            
            <div className="book-card" key={book.id}>
              <img src={book.image} alt={book.title} />

              <div className="book-info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <span>{book.price}</span>
               
                <button> <Link to="bookDetail">View Details</Link></button>
              </div>
            </div>
          ))}
        </div>

        <div className="pagination">
          <button>←</button>
          <button className="active">1</button>
          <button>2</button>
          <button>3</button>
          <button>→</button>
        </div>
      </main>
    </div>
    </div>
  );
}