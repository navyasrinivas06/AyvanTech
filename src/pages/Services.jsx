import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Services() {
  return (
    <>
      {/* =========================================
          SEO
      ========================================= */}

      <Helmet>
        <title>
          IT Consulting, Payroll, Outsourcing & Staffing Services | Ayvan Tech
        </title>

        <meta
          name="description"
          content="Ayvan Tech provides IT consulting, cloud, software development, AI/ML, DevOps, cybersecurity, payroll services, project outsourcing, recruitment, and staffing solutions."
        />

        <meta
          name="keywords"
          content="Ayvan Tech services, IT consulting, cloud solutions, software development, AI ML, DevOps, cybersecurity, payroll services, project outsourcing, recruitment, staffing"
        />

        <meta
          property="og:title"
          content="IT Consulting, Payroll, Outsourcing & Staffing Services | Ayvan Tech"
        />

        <meta
          property="og:description"
          content="Technology, workforce, payroll, project outsourcing, recruitment, and staffing solutions designed around your business needs."
        />

        <meta
          property="og:type"
          content="website"
        />
      </Helmet>


      <main className="services-page">

        {/* =========================================
            SERVICES HERO
        ========================================= */}

        <section className="services-hero">

          <div className="services-hero-container">

            <div className="services-hero-content">

              <span>
                WHAT WE DO
              </span>

              <h1>
                Technology.
                <br />
                <strong>Talent. Transformation.</strong>
              </h1>

              <p>
                Ayvan Tech helps organizations solve complex
                technology and workforce challenges through
                intelligent solutions, experienced talent,
                and scalable delivery models.
              </p>

              <div className="services-hero-buttons">

                <Link
                  to="/contact"
                  className="services-primary-button"
                >
                  Talk to Our Team →
                </Link>

                <a
                  href="#services"
                  className="services-secondary-button"
                >
                  Explore Services
                </a>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            SERVICES INTRO
        ========================================= */}

        <section className="services-intro">

          <div className="services-intro-container">

            <div className="services-intro-heading">

              <span>
                OUR SERVICES
              </span>

              <h2>
                Solutions Built Around
                <span> Your Business.</span>
              </h2>

            </div>

            <p>
              From technology consulting and project delivery
              to payroll and talent solutions, Ayvan Tech brings
              together the expertise and resources organizations
              need to move forward with confidence.
            </p>

          </div>

        </section>


        {/* =========================================
            SERVICES GRID
        ========================================= */}

        <section
          className="services-grid-section"
          id="services"
        >

          <div className="services-grid-container">


            {/* =====================================
                IT CONSULTING
            ===================================== */}

            <article className="service-card service-card-large">

              <div className="service-card-number">
                01
              </div>

              <div className="service-card-icon">
                IT
              </div>

              <div className="service-card-content">

                <span>
                  TECHNOLOGY
                </span>

                <h3>
                  IT Consulting
                </h3>

                <p>
                  Build, modernize, and scale your technology
                  environment with experienced consulting
                  expertise across cloud, software, data,
                  AI/ML, DevOps, and cybersecurity.
                </p>

                <div className="service-tags">

                  <span>
                    Cloud
                  </span>

                  <span>
                    Software Development
                  </span>

                  <span>
                    AI / ML
                  </span>

                  <span>
                    DevOps
                  </span>

                  <span>
                    Cybersecurity
                  </span>

                  <span>
                    Data Engineering
                  </span>

                </div>

                <Link
                  to="/contact"
                  className="service-link"
                >
                  Discuss Your Technology Needs →
                </Link>

              </div>

            </article>


            {/* =====================================
                PAYROLL SERVICES
            ===================================== */}

            <article className="service-card">

              <div className="service-card-number">
                02
              </div>

              <div className="service-card-icon">
                PAY
              </div>

              <div className="service-card-content">

                <span>
                  WORKFORCE OPERATIONS
                </span>

                <h3>
                  Payroll Services
                </h3>

                <p>
                  Simplify payroll operations with end-to-end
                  payroll processing, compliance support,
                  tax filing assistance, and HR services.
                </p>

                <div className="service-tags">

                  <span>
                    Payroll Processing
                  </span>

                  <span>
                    Compliance
                  </span>

                  <span>
                    Tax Support
                  </span>

                  <span>
                    HR Support
                  </span>

                </div>

                <Link
                  to="/contact"
                  className="service-link"
                >
                  Talk to Our Team →
                </Link>

              </div>

            </article>


            {/* =====================================
                PROJECT OUTSOURCING
            ===================================== */}

            <article className="service-card">

              <div className="service-card-number">
                03
              </div>

              <div className="service-card-icon">
                OPS
              </div>

              <div className="service-card-content">

                <span>
                  DELIVERY & OUTSOURCING
                </span>

                <h3>
                  Project Outsourcing
                </h3>

                <p>
                  Extend your capabilities with dedicated
                  teams, offshore and onsite resources, and
                  managed technology project delivery.
                </p>

                <div className="service-tags">

                  <span>
                    Offshore Teams
                  </span>

                  <span>
                    Onsite Staffing
                  </span>

                  <span>
                    Dedicated Teams
                  </span>

                  <span>
                    Managed Projects
                  </span>

                </div>

                <Link
                  to="/contact"
                  className="service-link"
                >
                  Discuss Your Project →
                </Link>

              </div>

            </article>


            {/* =====================================
                RECRUITMENT & STAFFING
            ===================================== */}

            <article className="service-card service-card-large service-card-highlight">

              <div className="service-card-number">
                04
              </div>

              <div className="service-card-icon">
                HR
              </div>

              <div className="service-card-content">

                <span>
                  TALENT SOLUTIONS
                </span>

                <h3>
                  Recruitment & Staffing
                </h3>

                <p>
                  Find the right talent faster with flexible
                  recruitment and staffing solutions designed
                  around your organization's unique hiring needs.
                </p>

                <div className="service-tags">

                  <span>
                    IT Staffing
                  </span>

                  <span>
                    Contract Staffing
                  </span>

                  <span>
                    Direct Hire
                  </span>

                  <span>
                    Contract-to-Hire
                  </span>

                  <span>
                    Talent Sourcing
                  </span>

                </div>

                <Link
                  to="/contact"
                  className="service-link"
                >
                  Find Your Next Hire →
                </Link>

              </div>

            </article>

          </div>

        </section>


        {/* =========================================
            WHY AYVAN TECH
        ========================================= */}

        <section className="services-why">

          <div className="services-why-container">

            <div className="services-why-heading">

              <span>
                WHY AYVAN TECH
              </span>

              <h2>
                One Partner.
                <br />
                <span>Multiple Capabilities.</span>
              </h2>

            </div>


            <div className="services-why-grid">

              <div className="services-why-card">

                <strong>
                  01
                </strong>

                <h3>
                  Technology Expertise
                </h3>

                <p>
                  Access experienced professionals across
                  modern technology and digital transformation.
                </p>

              </div>


              <div className="services-why-card">

                <strong>
                  02
                </strong>

                <h3>
                  Flexible Delivery
                </h3>

                <p>
                  Choose consulting, dedicated teams,
                  project outsourcing, or staffing based
                  on your business needs.
                </p>

              </div>


              <div className="services-why-card">

                <strong>
                  03
                </strong>

                <h3>
                  Talent Solutions
                </h3>

                <p>
                  Connect with skilled professionals through
                  efficient and focused recruitment solutions.
                </p>

              </div>


              <div className="services-why-card">

                <strong>
                  04
                </strong>

                <h3>
                  Long-Term Partnership
                </h3>

                <p>
                  We focus on building lasting relationships
                  that help organizations grow and adapt.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            RECRUITAI CONNECTION
        ========================================= */}

        <section className="services-recruitai">

          <div className="services-recruitai-container">

            <div>

              <span>
                POWERED BY INTELLIGENCE
              </span>

              <h2>
                Transform Recruiting
                <span> With RecruitAI.</span>
              </h2>

              <p>
                Looking for a smarter way to manage your
                recruiting process? Explore RecruitAI,
                Ayvan Tech's intelligent recruiting and ATS
                platform.
              </p>

              <Link
                to="/recruitai"
                className="services-recruitai-button"
              >
                Explore RecruitAI →
              </Link>

            </div>

          </div>

        </section>


        {/* =========================================
            FINAL CTA
        ========================================= */}

        <section className="services-final-cta">

          <div>

            <span>
              LET'S WORK TOGETHER
            </span>

            <h2>
              Have a Challenge?
              <br />
              <span>Let's Solve It.</span>
            </h2>

            <p>
              Tell us what you're working on and
              let's explore how Ayvan Tech can help.
            </p>

            <Link
              to="/contact"
              className="services-final-button"
            >
              Start a Conversation →
            </Link>

          </div>

        </section>

      </main>
    </>
  );
}