import { Link } from "react-router-dom";

import Hero from "../components/Hero";
import SectionHeading from "../components/SectionHeading";
import TreatmentCard from "../components/TreatmentCard";
import TestimonialCard from "../components/TestimonialCard";

import { treatments, testimonials } from "../data/spaData";

function HomePage() {
  const featuredTreatments = treatments.filter(
    (treatment) => treatment.featured
  );

  return (
    <main>

      <Hero />
      <section className="section-padding">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <img
                src="https://i.pinimg.com/736x/e9/1f/09/e91f094924bb04516859764bacd90d1e.jpg"
                alt="Calming spa treatment room"
                className="intro-image"
              />
            </div>

            <div className="col-lg-6">

              <span className="section-eyebrow">OUR PHILOSOPHY</span>

              <h2 className="section-title">
                A space that holds nothing but quiet.
              </h2>

              <p>
                Yuan Spa believes that rest is not
                a luxury. It is an essential part of living well.
              </p>

              <p>
                Inspired by the grounding warmth of Himalayan salt
                stones and time-honored wellness techniques, we
                create experiences that encourage you to pause,
                recharge, and reconnect.
              </p>

              <Link to="/about" className="text-link">
                DISCOVER OUR STORY →
              </Link>

            </div>

          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="row text-center g-4">

            <div className="col-4">
              <h2>5+</h2>
              <p>Years of Care</p>
            </div>

            <div className="col-4">
              <h2>6</h2>
              <p>Locations</p>
            </div>

            <div className="col-4">
              <h2>15+</h2>
              <p>Wellness Treatments</p>
            </div>

          </div>
        </div>
      </section>

      {/*  treatyments */}
      <section className="section-padding bg-cream">
        <div className="container">

          <SectionHeading
            eyebrow="THE ART OF RESTORATION"
            title="Your journey to renewal"
            description="Explore thoughtfully designed treatments that help you slow down and reconnect with yourself."
          />

          <div className="row g-4 mt-4">

            {featuredTreatments.map((treatment) => (
              <div className="col-md-6 col-lg-4" key={treatment.id}>
                <TreatmentCard treatment={treatment} />
              </div>
            ))}

          </div>

          <div className="text-center mt-5">
            <Link to="/treatments" className="btn-spa">
              VIEW ALL TREATMENTS
            </Link>
          </div>

        </div>
      </section>

      <section className="experience-section">

        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <span className="section-eyebrow">THE YUAN SPA EXPERIENCE</span>

              <h2 className="section-title">
                More than a treatment.<br /> An everlasting feeling.
              </h2>

              <p className="">
                Every detail is thoughtfully considered, from
                the warmth of the room to the techniques of our
                wellness rituals.
              </p>

              <Link to="/reserve" className="btn-spa btn-light-spa mt-3">
                EXPERIENCE THE DIFFERENCE
              </Link>

            </div>

            <div className="col-lg-6">

              <div className="experience-image">
                <img
                  src="https://i.pinimg.com/736x/f6/50/7f/f6507f78effb8634088da62f7451a198.jpg"
                  alt="Relaxing massage experience"
                />
              </div>

            </div>

          </div>

        </div>

      </section>


      <section className="section-padding">

        <div className="container">

          <SectionHeading
            eyebrow="WHY CHOOSE US"
            title="Wellness in every detail"
            description="An experience created around your comfort and well-being."
          />

          <div className="row g-4 mt-4">

            <div className="col-md-4">
              <div className="benefit-card">
                <span>01</span>
                <h3>Thoughtful Care</h3>
                <p>Personalized experiences designed aroundyour relaxation and comfort.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="benefit-card">
                <span>02</span>
                <h3>Warm Atmosphere</h3>
                <p>Peaceful interiors and calming spaces
                  that encourage you to slow down.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="benefit-card">
                <span>03</span>
                <h3>Restorative Rituals</h3>
                <p> A collection of wellness treatments
                  inspired by traditional techniques.
                </p>
              </div>
            </div>
          </div>

        </div>

      </section>

      <section className="section-padding bg-cream">

        <div className="container">

          <SectionHeading
            eyebrow="KIND WORDS"
            title="Moments worth remembering"
            description="Sample testimonials showcasing the experience our redesigned website aims to communicate."
          />

          <div className="row g-4 mt-4">

            {testimonials.map((testimonial) => (
              <div className="col-md-4" key={testimonial.id}>
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* BOOKING CTA */}
      <section className="booking-cta">
        <div className="container text-center">

          <span className="section-eyebrow text-white">
            YOUR TIME STARTS HERE
          </span>

          <h2>Give yourself permission to pause.</h2>

          <p>
            Your next moment of relaxation is just a reservation away.
          </p>

          <Link to="/reserve" className="btn-spa btn-light-spa">
            RESERVE YOUR SESSION
          </Link>

        </div>
      </section>

    </main>
  );
}

export default HomePage;