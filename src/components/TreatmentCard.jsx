import { Link } from "react-router-dom";

function TreatmentCard({ treatment }) {
  return (
    <div className="treatment-card h-100">

      <div className="treatment-image-wrapper">
        <img
          src={treatment.image}
          alt={treatment.name}
          className="treatment-image"
        />

        {treatment.featured && (
          <span className="treatment-badge">FEATURED</span>
        )}
      </div>

      <div className="treatment-content">

        <span className="section-eyebrow">
          {treatment.category}
        </span>

        <h3>{treatment.name}</h3>

        <p>{treatment.description}</p>

        <div className="d-flex justify-content-between align-items-center mt-auto">
          <div>
            <small>STARTING FROM</small>
            <h4>₱{treatment.price.toLocaleString("en-PH")}</h4>
          </div>

          <Link
            to="/reserve"
            state={{ treatment: treatment.name }}
            className="text-link"
          >
            BOOK NOW →
          </Link>
        </div>

      </div>
    </div>
  );
}

export default TreatmentCard;