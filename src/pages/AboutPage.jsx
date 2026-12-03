import TeamCard from "../components/TeamCard";
import SectionHeading from "../components/SectionHeading";

import { teamMembers } from "../data/spaData";

function AboutPage() {
  return (
    <main>

      <section className="page-banner">
        <div className="container text-center">

          <span className="section-eyebrow text-white">
            GET TO KNOW US
          </span>

          <h1>Our story</h1>

          <p>
            A philosophy of warmth, stillness, and mindful care.
          </p>

        </div>
      </section>

      {/* STORY */}
      <section className="section-padding">

        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <img
                src="https://i.pinimg.com/736x/e6/a3/86/e6a386aec4b6be804dd6be16e0c7573e.jpg"
                alt="Serene spa interior"
                className="about-image"
              />

            </div>

            <div className="col-lg-6">

              <span className="section-eyebrow">OUR BEGINNING</span>

              <h2 className="section-title">
                Rest is not a luxury. It is a practice.
              </h2>

              <p>
                Salt & Stone Wellness Spa was founded on
                the belief that everyone deserves time to
                reconnect with themselves.
              </p>

              <p>
                Inspired by the grounding qualities of
                Himalayan salt stones and traditional
                wellness practices, the spa brings together
                thoughtful treatments and peaceful spaces.
              </p>

              <p>
                Today, Salt & Stone continues to welcome
                guests across its Metro Manila locations,
                offering moments of calm in the middle
                of everyday life.
              </p>

            </div>

          </div>

        </div>

      </section>

      <section className="bg-cream section-padding">

        <div className="container">

          <SectionHeading
            eyebrow="WHAT WE BELIEVE"
            title="Our purpose and values"
          />

          <div className="row g-4 mt-4">

            <div className="col-md-4">
              <div className="value-card">
                <span>01</span>
                <h3>Our Mission</h3>
                <p>
                  To create welcoming spaces where people
                  can experience meaningful rest and
                  thoughtful wellness care.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="value-card">
                <span>02</span>
                <h3>Our Vision</h3>
                <p>
                  To make mindful relaxation an accessible
                  and valued part of everyday living.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="value-card">
                <span>03</span>
                <h3>Our Values</h3>
                <p>
                  Care, comfort, professionalism, and
                  attention to every little detail.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* TEAM */}
      <section className="section-padding">

        <div className="container">

          <SectionHeading
            eyebrow="THE PEOPLE BEHIND THE EXPERIENCE"
            title="Meet our team"
            description="Meet the fictional sample team created for this academic website redesign."
          />

          <div className="row g-4 mt-4">

            {teamMembers.map((member) => (
              <div className="col-md-4" key={member.id}>
                <TeamCard member={member} />
              </div>
            ))}

          </div>

        </div>

      </section>

    </main>
  );
}

export default AboutPage;