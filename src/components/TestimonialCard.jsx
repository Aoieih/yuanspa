function TestimonialCard({ testimonial }) {
  return (
    <div className="testimonial-card h-100">

      <div className="testimonial-stars" aria-label="5 out of 5 stars">
        ★★★★★
      </div>

      <p>"{testimonial.message}"</p>

      <div className="testimonial-author">
        <strong>{testimonial.name}</strong>
        <span>{testimonial.location}</span>
      </div>

    </div>
  );
}

export default TestimonialCard;