import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="spa-footer">

      <div className="container">

        <div className="row g-5">

          <div className="col-lg-5">

            <Link to="/" className="footer-brand"> YUAN SPA
            </Link>

            <p className="mt-3">
              A sanctuary of stillness. Thoughtful treatments,
              warm spaces, and moments made entirely for you.
            </p>

          </div>

          <div className="col-6 col-lg-3">

            <h5>EXPLORE</h5>

            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/treatments">Treatments</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/reserve">Reservations</Link></li>
            </ul>

          </div>

          <div className="col-6 col-lg-4">

            <h5>OUR LOCATIONS</h5>

            <p>Balanga  · Makati · MOA</p>
            <p>Antipolo · Ortigas · One Ayala</p>

            <p>Philippines</p>

          </div>

        </div>

        <hr />

        <div className="footer-bottom">
          <p>© 2026 Yuan Spa. Academic redesign concept.</p>
          <p>Designed for moments of stillness.</p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;