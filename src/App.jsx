import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import Home from "./pages/Home.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import { useLanguage } from "./context/LanguageContext.jsx";

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const timer = window.setTimeout(() => {
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 90);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [location.pathname, location.hash]);

  return null;
}

function NotFound() {
  const { t } = useLanguage();

  return (
    <main id="main" className="product-page product-page--missing">
      <div className="container">
        <span className="eyebrow">{t.notFound.eyebrow}</span>
        <h1>{t.notFound.title}</h1>
        <Link to="/" className="btn btn--dark">
          {t.notFound.cta}
        </Link>
      </div>
    </main>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  return (
    <>
      <a className="sr-skip" href="#main">
        {t.skip}
      </a>
      <ScrollManager />
      <Header overlay={pathname === "/"} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop/:slug" element={<ProductPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <CartDrawer />
    </>
  );
}
