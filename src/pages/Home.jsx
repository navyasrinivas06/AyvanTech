import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <>
      {/* =========================================
          SEO
      ========================================= */}
      <Helmet>
        <title>
          Ayvan Tech | Technology, AI & Workforce Solutions
        </title>

        <meta
          name="description"
          content="Ayvan Tech delivers innovative technology, AI, IT consulting, workforce, recruitment, staffing, payroll, and business solutions that help organizations build, scale, and succeed."
        />

        <meta
          name="keywords"
          content="Ayvan Tech, IT Consulting, AI, Cloud, Software Development, AI ML, DevOps, Cybersecurity, Payroll Services, Project Outsourcing, Recruitment, Staffing, RecruitAI"
        />

        <meta
          property="og:title"
          content="Ayvan Tech | Technology, AI & Workforce Solutions"
        />

        <meta
          property="og:description"
          content="Technology, talent, workforce, and AI-powered solutions designed to help businesses innovate, transform, and grow."
        />

        <meta
          property="og:type"
          content="website"
        />
      </Helmet>

      <main className="ayvan-home">

        {/* =========================================
            HERO SECTION
        ========================================= */}

        <section className="ayvan-hero">
          <div className="ayvan-hero-container">

            {/* LEFT CONTENT */}

            <div className="ayvan-hero-content">

              <span className="ayvan-hero-badge">
                TECHNOLOGY • TALENT • INNOVATION
              </span>

              <h1>
                Technology That
                <span> Moves Your Business Forward.</span>
              </h1>

              <p>
                Ayvan Tech delivers innovative technology,
                talent, and business solutions that help
                organizations build, scale, and succeed
                in a rapidly changing digital world.
              </p>

              <div className="ayvan-hero-buttons">

                <Link
                  to="/contact"
                  className="ayvan-primary-button"
                >
                  Talk to Our Experts →
                </Link>

                <Link
                  to="/recruitai"
                  className="ayvan-secondary-button"
                >
                  Discover RecruitAI
                </Link>

              </div>

              <div className="ayvan-hero-trust">

                <span>
                  AI Solutions
                </span>

                <span>
                  IT Consulting
                </span>

                <span>
                  Talent Solutions
                </span>

              </div>

            </div>


            {/* RIGHT VISUAL */}

            <div className="ayvan-hero-visual">

              <div className="ayvan-orb ayvan-orb-one"></div>
              <div className="ayvan-orb ayvan-orb-two"></div>
              <div className="ayvan-orb ayvan-orb-three"></div>

              <div className="ayvan-hero-card">

                <div className="ayvan-card-header">

                  <div className="ayvan-card-dot"></div>

                  <span>
                    AYVAN TECH
                  </span>

                  <div className="ayvan-card-status">
                    ●
                  </div>

                </div>


                <div className="ayvan-card-main">

                  <div className="ayvan-card-icon">
                    AI
                  </div>

                  <h3>
                    Intelligent Solutions
                  </h3>

                  <p>
                    Technology and talent solutions
                    designed for the future.
                  </p>

                </div>


                <div className="ayvan-card-stats">

                  <div>
                    <strong>
                      AI
                    </strong>

                    <span>
                      Innovation
                    </span>
                  </div>

                  <div>
                    <strong>
                      IT
                    </strong>

                    <span>
                      Technology
                    </span>
                  </div>

                  <div>
                    <strong>
                      TALENT
                    </strong>

                    <span>
                      People
                    </span>
                  </div>

                </div>

              </div>

            </div>

          </div>
        </section>


        {/* =========================================
            ABOUT PREVIEW
        ========================================= */}

        <section className="ayvan-about-preview">

          <div className="ayvan-about-container">

            <div className="ayvan-about-label">
              ABOUT AYVAN TECH
            </div>

            <div className="ayvan-about-grid">

              <div>

                <h2>
                  Technology.
                  <span> Talent.</span>
                  <br />
                  Transformation.
                </h2>

              </div>

              <div>

                <p>
                  Ayvan Tech is a technology and talent solutions
                  company focused on helping organizations solve
                  complex business challenges through technology,
                  innovation, and people.
                </p>

                <p>
                  From AI-powered platforms to IT consulting,
                  project outsourcing, payroll services, and
                  recruitment solutions, we help businesses
                  build the capabilities they need to grow.
                </p>

                <Link
                  to="/about"
                  className="ayvan-text-link"
                >
                  Learn More About Ayvan Tech →
                </Link>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            OUR SERVICES
        ========================================= */}

        <section className="ayvan-services">

          <div className="ayvan-services-container">

            {/* SECTION HEADER */}

            <div className="ayvan-services-header">

              <div>

                <span className="ayvan-services-label">
                  OUR SERVICES
                </span>

                <h2>
                  Solutions Built
                  <span> Around Your Business.</span>
                </h2>

              </div>

              <p>
                From technology consulting to talent solutions,
                Ayvan Tech helps organizations solve challenges,
                accelerate growth, and build for the future.
              </p>

            </div>


            {/* SERVICES GRID */}

            <div className="ayvan-services-grid">


              {/* IT CONSULTING */}

              <div className="ayvan-service-card">

                <div className="ayvan-service-top">

                  <div className="ayvan-service-icon">
                    IT
                  </div>

                  <span className="ayvan-service-number">
                    01
                  </span>

                </div>

                <h3>
                  IT Consulting
                </h3>

                <p>
                  Transform your technology strategy with
                  expert consulting across cloud, software
                  development, AI/ML, DevOps, cybersecurity,
                  and modern enterprise technologies.
                </p>

                <ul>

                  <li>
                    Cloud Solutions
                  </li>

                  <li>
                    Software Development
                  </li>

                  <li>
                    AI & Machine Learning
                  </li>

                  <li>
                    DevOps & Cybersecurity
                  </li>

                </ul>

                <Link
                  to="/services"
                  className="ayvan-service-link"
                >
                  Explore IT Consulting →
                </Link>

              </div>


              {/* PAYROLL */}

              <div className="ayvan-service-card">

                <div className="ayvan-service-top">

                  <div className="ayvan-service-icon">
                    PR
                  </div>

                  <span className="ayvan-service-number">
                    02
                  </span>

                </div>

                <h3>
                  Payroll Services
                </h3>

                <p>
                  Simplify your payroll operations with
                  reliable end-to-end payroll processing,
                  compliance support, tax filing, and HR
                  administration.
                </p>

                <ul>

                  <li>
                    Payroll Processing
                  </li>

                  <li>
                    Tax & Compliance
                  </li>

                  <li>
                    HR Support
                  </li>

                  <li>
                    Payroll Administration
                  </li>

                </ul>

                <Link
                  to="/services"
                  className="ayvan-service-link"
                >
                  Explore Payroll Services →
                </Link>

              </div>


              {/* PROJECT OUTSOURCING */}

              <div className="ayvan-service-card">

                <div className="ayvan-service-top">

                  <div className="ayvan-service-icon">
                    PO
                  </div>

                  <span className="ayvan-service-number">
                    03
                  </span>

                </div>

                <h3>
                  Project Outsourcing
                </h3>

                <p>
                  Scale your technology capabilities with
                  flexible offshore and onsite staffing,
                  dedicated teams, and managed IT projects.
                </p>

                <ul>

                  <li>
                    Offshore & Onsite Teams
                  </li>

                  <li>
                    Dedicated Development Teams
                  </li>

                  <li>
                    Managed IT Projects
                  </li>

                  <li>
                    Flexible Delivery Models
                  </li>

                </ul>

                <Link
                  to="/services"
                  className="ayvan-service-link"
                >
                  Explore Project Outsourcing →
                </Link>

              </div>


              {/* RECRUITMENT */}

              <div className="ayvan-service-card">

                <div className="ayvan-service-top">

                  <div className="ayvan-service-icon">
                    HR
                  </div>

                  <span className="ayvan-service-number">
                    04
                  </span>

                </div>

                <h3>
                  Recruitment & Staffing
                </h3>

                <p>
                  Find the right talent faster with
                  specialized recruitment and staffing
                  solutions designed around your
                  organization's needs.
                </p>

                <ul>

                  <li>
                    IT Recruitment
                  </li>

                  <li>
                    Contract Staffing
                  </li>

                  <li>
                    Direct Hire
                  </li>

                  <li>
                    Talent Acquisition
                  </li>

                </ul>

                <Link
                  to="/services"
                  className="ayvan-service-link"
                >
                  Explore Recruitment →
                </Link>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            RECRUITAI FEATURE
        ========================================= */}

        <section className="ayvan-recruitai-feature">

          <div className="ayvan-recruitai-container">

            {/* LEFT */}

            <div className="ayvan-recruitai-content">

              <span className="ayvan-recruitai-label">
                INTRODUCING RECRUITAI
              </span>

              <h2>
                The Future of
                <span> Intelligent Recruiting.</span>
              </h2>

              <p>
                RecruitAI is Ayvan Tech's AI-powered recruiting
                and talent intelligence platform designed to
                help organizations source, understand, evaluate,
                and manage talent more intelligently.
              </p>

              <div className="ayvan-recruitai-features">

                <div>

                  <strong>
                    AI Resume Intelligence
                  </strong>

                  <span>
                    Understand candidate profiles automatically.
                  </span>

                </div>

                <div>

                  <strong>
                    Intelligent Candidate Matching
                  </strong>

                  <span>
                    Connect the right talent with the right roles.
                  </span>

                </div>

                <div>

                  <strong>
                    AI Assessments & Interviews
                  </strong>

                  <span>
                    Evaluate candidates with intelligent workflows.
                  </span>

                </div>

              </div>

              <Link
                to="/recruitai"
                className="ayvan-recruitai-button"
              >
                Explore RecruitAI →
              </Link>

            </div>


            {/* RIGHT VISUAL */}

            <div className="ayvan-recruitai-visual">

              <div className="recruitai-dashboard">

                <div className="recruitai-dashboard-header">

                  <div className="dashboard-logo">
                    R
                  </div>

                  <div>

                    <strong>
                      RecruitAI
                    </strong>

                    <span>
                      Intelligent Recruiting Platform
                    </span>

                  </div>

                </div>


                <div className="dashboard-match">

                  <span>
                    AI MATCH SCORE
                  </span>

                  <strong>
                    94%
                  </strong>

                </div>


                <div className="dashboard-bars">

                  <div>

                    <span>
                      Skills Match
                    </span>

                    <div className="dashboard-bar">
                      <i style={{ width: "92%" }}></i>
                    </div>

                  </div>


                  <div>

                    <span>
                      Experience
                    </span>

                    <div className="dashboard-bar">
                      <i style={{ width: "88%" }}></i>
                    </div>

                  </div>


                  <div>

                    <span>
                      Job Compatibility
                    </span>

                    <div className="dashboard-bar">
                      <i style={{ width: "96%" }}></i>
                    </div>

                  </div>

                </div>


                <div className="dashboard-candidate">

                  <div className="candidate-avatar">
                    AI
                  </div>

                  <div>

                    <strong>
                      Candidate Profile
                    </strong>

                    <span>
                      Highly matched candidate
                    </span>

                  </div>

                  <div className="candidate-status">
                    MATCHED
                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            WHY AYVAN TECH
        ========================================= */}

        <section className="ayvan-why">

          <div className="ayvan-why-container">

            {/* HEADER */}

            <div className="ayvan-why-header">

              <span className="ayvan-why-label">
                WHY AYVAN TECH
              </span>

              <h2>
                Built for Business.
                <span> Ready for What's Next.</span>
              </h2>

              <p>
                We combine technology expertise, talented
                professionals, and innovative solutions to help
                organizations solve today's challenges and
                prepare for tomorrow.
              </p>

            </div>


            {/* WHY GRID */}

            <div className="ayvan-why-grid">


              {/* 01 */}

              <div className="ayvan-why-card">

                <div className="ayvan-why-number">
                  01
                </div>

                <div className="ayvan-why-icon">
                  ◈
                </div>

                <h3>
                  Technology Expertise
                </h3>

                <p>
                  From cloud and software development to AI,
                  DevOps, and cybersecurity, we bring modern
                  technology capabilities to complex business
                  challenges.
                </p>

                <div className="ayvan-why-line"></div>

                <span>
                  Cloud • AI • Software • DevOps
                </span>

              </div>


              {/* 02 */}

              <div className="ayvan-why-card">

                <div className="ayvan-why-number">
                  02
                </div>

                <div className="ayvan-why-icon">
                  ◎
                </div>

                <h3>
                  Talent & Delivery
                </h3>

                <p>
                  Access the right people and flexible delivery
                  models to accelerate projects, strengthen
                  teams, and achieve your business goals.
                </p>

                <div className="ayvan-why-line"></div>

                <span>
                  Staffing • Teams • Projects • Delivery
                </span>

              </div>


              {/* 03 */}

              <div className="ayvan-why-card">

                <div className="ayvan-why-number">
                  03
                </div>

                <div className="ayvan-why-icon">
                  AI
                </div>

                <h3>
                  AI-Powered Innovation
                </h3>

                <p>
                  We build intelligent solutions that help
                  businesses work smarter, including our
                  flagship AI recruiting platform, RecruitAI.
                </p>

                <div className="ayvan-why-line"></div>

                <span>
                  AI • Automation • Intelligence • Innovation
                </span>

              </div>


              {/* 04 */}

              <div className="ayvan-why-card">

                <div className="ayvan-why-number">
                  04
                </div>

                <div className="ayvan-why-icon">
                  +
                </div>

                <h3>
                  Business-Focused Solutions
                </h3>

                <p>
                  We focus on practical solutions that create
                  measurable value, improve efficiency, and
                  support long-term business growth.
                </p>

                <div className="ayvan-why-line"></div>

                <span>
                  Strategy • Efficiency • Growth • Results
                </span>

              </div>

            </div>

          </div>

        </section>


        {/* =========================================
            BUSINESS CTA
        ========================================= */}

        <section className="ayvan-business-cta">

          <div className="ayvan-business-cta-glow"></div>

          <div className="ayvan-business-cta-container">

            <span className="ayvan-business-label">
              LET'S BUILD WHAT'S NEXT
            </span>

            <h2>
              Have a Challenge?
              <span> Let's Solve It Together.</span>
            </h2>

            <p>
              Whether you need technology expertise, talented
              professionals, project support, or an intelligent
              recruiting solution, Ayvan Tech is ready to help.
            </p>

            <div className="ayvan-business-buttons">

              <Link
                to="/contact"
                className="ayvan-business-primary"
              >
                Start a Conversation →
              </Link>

              <Link
                to="/services"
                className="ayvan-business-secondary"
              >
                Explore Our Services
              </Link>

            </div>

          </div>

        </section>

      </main>
    </>
  );
}