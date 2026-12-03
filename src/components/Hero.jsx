import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero-section">

      <img
        src="https://i.pinimg.com/1200x/00/ff/e7/00ffe784e309ee5beefeae5c8d081558.jpg"
        alt="Peaceful spa interior with a relaxing atmosphere"
        className="hero-image"
      />

      <div className="hero-overlay">
        <div className="container">

          <div className="hero-content">

            <span className="section-eyebrow text-white">
              THE ART OF SLOW LIVING
            </span>

            <h1> Where the world<br/><em>slows down.</em>
            </h1>

            <p>
              Discover a sanctuary of warmth, stillness, and restorative
              wellness rituals designed to bring you back to yourself.
            </p>

            <div className="d-flex flex-wrap gap-3 mt-4">

              <Link to="/treatments" className="btn-spa btn-light-spa">
                Explore Treatments
              </Link>


            </div>

          </div>
        </div>
      </div>

      <div className="hero-caption">
        A MOMENT JUST FOR YOU
      </div>

    </section>
  );
}

export default Hero;