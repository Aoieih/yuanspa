import { useState } from "react";
import { useLocation } from "react-router-dom";

import { treatments, locations } from "../data/spaData";

function ReservePage() {
  const location = useLocation();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    treatment: location.state?.treatment || "",
    branch: "",
    date: "",
    time: "",
    guests: "1",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const resetForm = () => {
    setSubmitted(false);

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      treatment: "",
      branch: "",
      date: "",
      time: "",
      guests: "1",
      message: "",
    });
  };

  const today = new Date().toLocaleDateString("en-CA");

  return (
    <main>

      <section className="page-banner">
        <div className="container text-center">

          <span className="section-eyebrow text-white">
            YOUR MOMENT AWAITS
          </span>

          <h1>Reserve your session</h1>

          <p>
            Take the first step toward a more relaxed you.
          </p>

        </div>
      </section>

      <section className="section-padding">

        <div className="container">

          <div className="row justify-content-center">

            <div className="col-lg-9">

              {submitted ? (

                <div className="booking-success text-center">

                  <div className="success-icon">✓</div>

                  <span className="section-eyebrow">
                    REQUEST RECEIVED
                  </span>

                  <h2>Thank you, {formData.firstName}!</h2>

                  <p>
                    Your sample reservation request has been
                    recorded on this page.
                  </p>

                  <div className="booking-summary text-start">

                    <h4>Reservation Details</h4>

                    <p>
                      <strong>Name:</strong>{" "}
                      {formData.firstName} {formData.lastName}
                    </p>

                    <p>
                      <strong>Treatment:</strong>{" "}
                      {formData.treatment}
                    </p>

                    <p>
                      <strong>Branch:</strong>{" "}
                      {formData.branch}
                    </p>

                    <p>
                      <strong>Date:</strong>{" "}
                      {formData.date}
                    </p>

                    <p>
                      <strong>Time:</strong>{" "}
                      {formData.time}
                    </p>

                    <p>
                      <strong>Guests:</strong>{" "}
                      {formData.guests}
                    </p>

                  </div>

                  <p className="small mt-3">
                    This is a frontend demonstration only.
                    Your request has not been transmitted to
                    the actual spa.
                  </p>

                  <button
                    className="btn-spa mt-3"
                    onClick={resetForm}
                  >
                    MAKE ANOTHER REQUEST
                  </button>

                </div>

              ) : (

                <div className="reservation-card">

                  <div className="mb-5">

                    <span className="section-eyebrow">
                      ONLINE RESERVATION
                    </span>

                    <h2 className="section-title">
                      Let's plan your visit.
                    </h2>

                    <p>
                      Complete the details below to create
                      your sample reservation request.
                    </p>

                  </div>

                  <form onSubmit={handleSubmit}>

                    <h4 className="form-section-title">
                      Personal Information
                    </h4>

                    <div className="row g-3">

                      <div className="col-md-6">
                        <label className="form-label">
                          First Name *
                        </label>

                        <input
                          type="text"
                          name="firstName"
                          className="form-control"
                          placeholder="Enter first name"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">
                          Last Name *
                        </label>

                        <input
                          type="text"
                          name="lastName"
                          className="form-control"
                          placeholder="Enter last name"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">
                          Email Address *
                        </label>

                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          placeholder="example@email.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label">
                          Contact Number *
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          className="form-control"
                          placeholder="09XXXXXXXXX"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>

                    </div>

                    <hr className="my-5" />

                    <h4 className="form-section-title">
                      Reservation Details
                    </h4>

                    <div className="row g-3">

                      <div className="col-md-6">

                        <label className="form-label">
                          Select Treatment *
                        </label>

                        <select
                          name="treatment"
                          className="form-select"
                          value={formData.treatment}
                          onChange={handleChange}
                          required
                        >

                          <option value="">Choose a treatment</option>

                          {treatments.map((treatment) => (
                            <option
                              key={treatment.id}
                              value={treatment.name}
                            >
                              {treatment.name}
                            </option>
                          ))}

                        </select>

                      </div>

                      <div className="col-md-6">

                        <label className="form-label">
                          Preferred Branch *
                        </label>

                        <select
                          name="branch"
                          className="form-select"
                          value={formData.branch}
                          onChange={handleChange}
                          required
                        >

                          <option value="">Choose a branch</option>

                          {locations.map((branch) => (
                            <option key={branch} value={branch}>
                              {branch}
                            </option>
                          ))}

                        </select>

                      </div>

                      <div className="col-md-6">

                        <label className="form-label">
                          Preferred Date *
                        </label>

                        <input
                          type="date"
                          name="date"
                          className="form-control"
                          min={today}
                          value={formData.date}
                          onChange={handleChange}
                          required
                        />

                      </div>

                      <div className="col-md-6">

                        <label className="form-label">
                          Preferred Time *
                        </label>

                        <select
                          name="time"
                          className="form-select"
                          value={formData.time}
                          onChange={handleChange}
                          required
                        >

                          <option value="">Choose a time</option>
                          <option value="10:00 AM">10:00 AM</option>
                          <option value="11:00 AM">11:00 AM</option>
                          <option value="12:00 PM">12:00 PM</option>
                          <option value="01:00 PM">01:00 PM</option>
                          <option value="02:00 PM">02:00 PM</option>
                          <option value="03:00 PM">03:00 PM</option>
                          <option value="04:00 PM">04:00 PM</option>
                          <option value="05:00 PM">05:00 PM</option>
                          <option value="06:00 PM">06:00 PM</option>
                          <option value="07:00 PM">07:00 PM</option>

                        </select>

                      </div>

                      <div className="col-md-6">

                        <label className="form-label">
                          Number of Guests *
                        </label>

                        <select
                          name="guests"
                          className="form-select"
                          value={formData.guests}
                          onChange={handleChange}
                        >
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                        </select>

                      </div>

                      <div className="col-12">

                        <label className="form-label">
                          Additional Requests
                        </label>

                        <textarea
                          name="message"
                          className="form-control"
                          rows="4"
                          placeholder="Tell us about any special requests..."
                          value={formData.message}
                          onChange={handleChange}
                        />

                      </div>

                    </div>

                    <div className="mt-4">

                      <button
                        type="submit"
                        className="btn-spa w-100"
                      >
                        SUBMIT RESERVATION REQUEST
                      </button>

                    </div>

                    <p className="small text-center mt-3">
                      Academic project demonstration. No actual
                      booking or payment will be processed.
                    </p>

                  </form>

                </div>

              )}

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default ReservePage;