import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function About() {
  return (
    <>
      {/* =========================================
          SEO
      ========================================= */}

      <Helmet>
        <title>
          About Ayvan Tech | Technology, Talent & Innovation
        </title>

        <meta
          name="description"
          content="Learn about Ayvan Tech, a technology and workforce solutions company delivering IT consulting, AI-powered solutions, recruitment, staffing, payroll, and project outsourcing services."
        />

        <meta
          name="keywords"
          content="About Ayvan Tech, technology company, IT consulting, AI solutions, workforce solutions, recruitment, staffing, payroll, project outsourcing, technology talent"
        />

        <meta
          property="og:title"
          content="About Ayvan Tech | Technology, Talent & Innovation"
        />

        <meta
          property="og:description"
          content="Ayvan Tech combines technology expertise, talented professionals, and innovative solutions to help organizations solve challenges and build for the future."
        />

        <meta
          property="og:type"
          content="website"
        />
      </Helmet>


      <main className="ayvan-about-page">

        {/* =========================================
            ABOUT HERO
        ========================================= */}

        <section className="about-page-hero">

          <div className="about-page-hero-container">

            <div className="about-page-hero-content">

              <span className="about-page-label">
                ABOUT AYVAN TECH
              </span>

              <h1>
                Technology.
                <span> Talent.</span>
                <br />
                Transformation.
              </h1>

              <p>
                Ayvan Tech is a technology and talent solutions
                company helping organizations solve complex
                challenges, build stronger teams, and embrace
                the future of intelligent technology.
              </p>

            </div>

          </div>

        </section>


        {/* =========================================
            WHO WE ARE
        ========================================= */}

        <section className="about-who">

          <div className="about-who-container">

            <div className="about-who-label">
              WHO WE ARE
            </div>

            <div className="about-who-grid">

              <div>

                <h2>
                  Building the
                  <span> Future of Business.</span>
                </h2>

              </div>

              <div>

                <p>
                  At Ayvan Tech, we believe technology should
                  make businesses stronger, smarter, and more
                  capable of achieving their goals.
                </p>

                <p>
                  We bring together technology expertise,
                  talented professionals, and innovative
                  solutions to help organizations navigate
                  an increasingly digital world.
                </p>

                <p>
                  Our capabilities span IT consulting, cloud,
                  software development, AI/ML, DevOps,
                  cybersecurity, payroll services, project
                  outsourcing, and recruitment and staffing.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            MISSION & VISION
        ========================================= */}

        <section className="about-mission">

          <div className="about-mission-container">

            <div className="about-mission-card">

              <span>
                OUR MISSION
              </span>

              <h2>
                Empowering organizations
                through technology,
                talent, and innovation.
              </h2>

              <p>
                Our mission is to deliver practical, scalable,
                and intelligent solutions that help businesses
                improve efficiency, strengthen their teams,
                and achieve sustainable growth.
              </p>

            </div>


            <div className="about-vision-card">

              <span>
                OUR VISION
              </span>

              <h2>
                A smarter future,
                powered by people
                and technology.
              </h2>

              <p>
                We envision a future where organizations can
                seamlessly combine human talent with intelligent
                technology to solve problems and create lasting
                business value.
              </p>

            </div>

          </div>

        </section>


        {/* =========================================
            OUR VALUES
        ========================================= */}

        <section className="about-values">

          <div className="about-values-container">

            <div className="about-values-header">

              <span>
                OUR VALUES
              </span>

              <h2>
                What We
                <span> Stand For.</span>
              </h2>

            </div>


            <div className="about-values-grid">


              {/* INNOVATION */}

              <div className="about-value-card">

                <div className="about-value-number">
                  01
                </div>

                <h3>
                  Innovation
                </h3>

                <p>
                  We continuously explore new ideas,
                  technologies, and approaches to create
                  better solutions for our clients.
                </p>

              </div>


              {/* INTEGRITY */}

              <div className="about-value-card">

                <div className="about-value-number">
                  02
                </div>

                <h3>
                  Integrity
                </h3>

                <p>
                  We build relationships through transparency,
                  accountability, and a commitment to doing
                  what is right.
                </p>

              </div>


              {/* EXCELLENCE */}

              <div className="about-value-card">

                <div className="about-value-number">
                  03
                </div>

                <h3>
                  Excellence
                </h3>

                <p>
                  We strive for high standards in everything
                  we deliver, from technology solutions to
                  client experiences.
                </p>

              </div>


              {/* PARTNERSHIP */}

              <div className="about-value-card">

                <div className="about-value-number">
                  04
                </div>

                <h3>
                  Partnership
                </h3>

                <p>
                  We work alongside our clients as trusted
                  partners, focused on shared goals and
                  long-term success.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            TECHNOLOGY + TALENT
        ========================================= */}

        <section className="about-capabilities">

          <div className="about-capabilities-container">

            <div className="about-capabilities-content">

              <span>
                OUR APPROACH
              </span>

              <h2>
                Where Technology
                Meets <span>Talent.</span>
              </h2>

              <p>
                Technology alone is not enough. The right
                people, strategy, and execution are equally
                important.
              </p>

              <p>
                That's why Ayvan Tech brings together
                technology consulting, project delivery,
                staffing, and AI-powered innovation under
                one connected ecosystem.
              </p>

              <Link
                to="/services"
                className="about-capabilities-button"
              >
                Explore Our Services →
              </Link>

            </div>


            <div className="about-capabilities-visual">

              <div className="capability-box">

                <div className="capability-item">

                  <strong>
                    TECHNOLOGY
                  </strong>

                  <span>
                    Cloud • AI • Software • DevOps
                  </span>

                </div>

                <div className="capability-connector">
                  +
                </div>

                <div className="capability-item">

                  <strong>
                    TALENT
                  </strong>

                  <span>
                    Recruiting • Staffing • Teams
                  </span>

                </div>

                <div className="capability-connector">
                  +
                </div>

                <div className="capability-item">

                  <strong>
                    INNOVATION
                  </strong>

                  <span>
                    AI • Automation • Intelligence
                  </span>

                </div>

                <div className="capability-result">

                  <span>
                    RESULT
                  </span>

                  <strong>
                    BUSINESS GROWTH
                  </strong>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            RECRUITAI CONNECTION
        ========================================= */}

        <section className="about-recruitai">

          <div className="about-recruitai-container">

            <div>

              <span>
                OUR INNOVATION
              </span>

              <h2>
                Meet <span>RecruitAI.</span>
              </h2>

              <p>
                RecruitAI represents Ayvan Tech's vision for
                intelligent technology. Our AI-powered recruiting
                platform helps organizations transform how they
                discover, evaluate, and manage talent.
              </p>

            </div>

            <Link
              to="/recruitai"
              className="about-recruitai-button"
            >
              Discover RecruitAI →
            </Link>

          </div>

        </section>


        {/* =========================================
            FINAL CTA
        ========================================= */}

        <section className="about-final-cta">

          <div>

            <span>
              LET'S BUILD THE FUTURE
            </span>

            <h2>
              Ready to Build
              <span> What's Next?</span>
            </h2>

            <p>
              Let's talk about your technology,
              talent, or business challenges.
            </p>

            <Link
              to="/contact"
              className="about-final-button"
            >
              Start a Conversation →
            </Link>

          </div>

        </section>

      </main>
    </>
  );
}