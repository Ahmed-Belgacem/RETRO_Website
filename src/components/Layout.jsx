import { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartPopup from "./CartPopup";
import SearchOverlay from "./SearchOverlay";
import Toast from "./Toast";
import ScrollToTop from "./ScrollToTop";

export default function Layout({ children }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <>
      <ScrollToTop />
      <Navbar onSearch={() => setSearchOpen(true)} />
      <main className="site-main">{children}</main>
      {isHome ? (
        <div className="container">
          <Footer />
        </div>
      ) : (
        <Footer />
      )}
      <CartPopup />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Toast />
    </>
  );
}
