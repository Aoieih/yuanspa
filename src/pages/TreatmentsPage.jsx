import { useState } from "react";
import { Link } from "react-router-dom";

import SectionHeading from "../components/SectionHeading";
import TreatmentCard from "../components/TreatmentCard";

import { treatments } from "../data/spaData";

function TreatmentsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Massage", "Healing", "Wellness"];

  const filteredTreatments =
    activeCategory === "All"
      ? treatments
      : treatments.filter(
          (treatment) => treatment.category === activeCategory
        );

  return (
    <main>

      <section className="page-banner">
        <div className="container text-center">
          <span className="section-eyebrow text-white">
            OUR SERVICES
          </span>
          <h1>Wellness rituals</h1>
          <p>
            Discover treatments designed to restore your
            body and bring balance to your day.
          </p>
        </div>
      </section>

      <section className="section-padding">

        <div className="container">

          <SectionHeading
            eyebrow="THE TREATMENT COLLECTION"
            title="Find your moment of renewal"
            description="Explore our selection of signature wellness experiences."
          />

          <div className="filter-buttons">

            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}

          </div>

          <div className="row g-4 mt-3">

            {filteredTreatments.map((treatment) => (
              <div className="col-md-6 col-lg-4" key={treatment.id}>
                <TreatmentCard treatment={treatment} />
              </div>
            ))}

          </div>

          <div className="treatment-note mt-5">
            <p>
              <strong>Please note:</strong> Displayed prices are
              sample starting prices for this academic redesign.
              Actual prices may vary by branch. Please confirm
              availability and rates when booking.
            </p>
          </div>

          <div className="text-center mt-4">
            <Link to="/reserve" className="btn-spa">
              BOOK YOUR TREATMENT
            </Link>
          </div>

        </div>

      </section>

    </main>
  );
}

export default TreatmentsPage;