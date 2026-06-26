import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/homePage";
import BookListing from "./pages/bookListing";
import BookDetail from "./pages/bookDetail";
import CheckoutPage from "./pages/checkoutPage";
import MyLibrary from "./pages/myLibrary";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/homePage" element={<HomePage />} />
      <Route path="/bookListing" element={<BookListing />} />
      <Route path="/bookListing/bookDetail" element={<BookDetail />} />
      <Route path="/bookListing/bookDetail/checkoutPage" element={<CheckoutPage />} />
      <Route path="/bookListing/bookDetail/checkoutPage/myLibrary" element={<MyLibrary />} />
    </Routes>
  );
}

export default App;