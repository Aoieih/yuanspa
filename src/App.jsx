import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import TreatmentsPage from "./pages/TreatmentsPage";
import AboutPage from "./pages/AboutPage";
import ReservePage from "./pages/ReservePage";

import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">

      <ScrollToTop />

      <Navbar />

      <div className="flex-grow-1">

        <Routes>

          <Route path="/" element={<HomePage />} />

          <Route
            path="/treatments"
            element={<TreatmentsPage />}
          />

          <Route
            path="/about"
            element={<AboutPage />}
          />

          <Route
            path="/reserve"
            element={<ReservePage />}
          />

          <Route
            path="*"
            element={
              <div className="container section-padding text-center">
                <h1>404</h1>
                <p>Sorry, this page could not be found.</p>
                <a href="/" className="btn-spa">BACK HOME</a>
              </div>
            }
          />

        </Routes>

      </div>

      <Footer />

    </div>
  );
}

export default App;