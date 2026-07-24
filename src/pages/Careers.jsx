import { Link } from "react-router-dom";

export default function Careers() {
  return (
    <main>

      {/* =========================================
          CAREERS HERO
      ========================================= */}

      <section className="hero">
        <div className="hero-container">

          <div className="hero-content">

            <div className="hero-badge">
              Careers at Ayvan Tech
            </div>

            <h1>
              Build Your Future
              <span> With Ayvan Tech </span>
            </h1>

            <p className="hero-description">
              Join a growing technology company where innovation,
              artificial intelligence, engineering, and people come
              together to build solutions for the future.
            </p>

            <div className="hero-buttons">

              <a
                href="#open-positions"
                className="btn-primary"
              >
                Explore Opportunities →
              </a>

              <Link
                to="/contact"
                className="btn-secondary"
              >
                Contact Our Team
              </Link>

            </div>

          </div>


          <div className="hero-visual">

            <div className="hero-card">

              <div className="hero-card-icon">
                AT
              </div>

              <h3>
                Grow With Us
              </h3>

              <p>
                We believe great technology starts with great people.
                Join us as we build innovative products and deliver
                meaningful technology solutions.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================
          WHY JOIN AYVAN TECH
      ========================================= */}

      <section className="section">

        <div className="section-container">

          <div className="section-header">

            <span className="section-label">
              Why Join Ayvan Tech
            </span>

            <h2 className="section-title">
              Build. Learn. Innovate.
            </h2>

            <p className="section-description">
              At Ayvan Tech, you'll have opportunities to work with
              modern technology, solve meaningful problems, and grow
              alongside a team focused on innovation.
            </p>

          </div>


          <div className="services-grid">

            <div className="service-card">

              <div className="service-icon">
                AI
              </div>

              <h3>
                Work With AI
              </h3>

              <p>
                Explore artificial intelligence, machine learning,
                automation, and emerging technologies that are shaping
                the future.
              </p>

            </div>


            <div className="service-card">

              <div className="service-icon">
                DEV
              </div>

              <h3>
                Build Real Solutions
              </h3>

              <p>
                Work on practical technology solutions that help
                businesses solve real-world challenges.
              </p>

            </div>


            <div className="service-card">

              <div className="service-icon">
                GROW
              </div>

              <h3>
                Grow Your Career
              </h3>

              <p>
                Learn new skills, collaborate with experienced
                professionals, and grow your career in technology.
              </p>

            </div>


            <div className="service-card">

              <div className="service-icon">
                TEAM
              </div>

              <h3>
                Collaborate
              </h3>

              <p>
                Work with people who value teamwork, creativity,
                continuous learning, and new ideas.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          CAREER AREAS
      ========================================= */}

      <section className="section recruit-section">

        <div className="section-container recruit-grid">

          <div className="recruit-content">

            <span className="section-label">
              Career Opportunities
            </span>

            <h2>
              Find Your
              <span> Opportunity</span>
            </h2>

            <p>
              We are always interested in connecting with talented
              professionals who are passionate about technology,
              innovation, and solving complex problems.
            </p>

            <p>
              Explore opportunities across technology, engineering,
              AI, data, recruiting, sales, and business operations.
            </p>

          </div>


          <div className="recruit-features">

            <div className="recruit-feature">

              <h4>
                Software Engineering
              </h4>

              <p>
                Frontend, backend, full-stack, Python, Java,
                JavaScript, and modern application development.
              </p>

            </div>


            <div className="recruit-feature">

              <h4>
                Cloud & DevOps
              </h4>

              <p>
                Cloud engineering, DevOps, CI/CD, infrastructure,
                and platform engineering.
              </p>

            </div>


            <div className="recruit-feature">

              <h4>
                AI & Data
              </h4>

              <p>
                Artificial intelligence, machine learning,
                data engineering, and analytics.
              </p>

            </div>


            <div className="recruit-feature">

              <h4>
                Recruiting & Talent
              </h4>

              <p>
                Talent acquisition, recruiting, staffing,
                and candidate experience.
              </p>

            </div>


            <div className="recruit-feature">

              <h4>
                Sales & Business Development
              </h4>

              <p>
                Help businesses discover technology and workforce
                solutions that create value.
              </p>

            </div>


            <div className="recruit-feature">

              <h4>
                Corporate & Operations
              </h4>

              <p>
                Finance, HR, administration, marketing,
                and business operations.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          OPEN POSITIONS
      ========================================= */}

      <section
        className="section"
        id="open-positions"
      >

        <div className="section-container">

          <div className="section-header">

            <span className="section-label">
              Open Positions
            </span>

            <h2 className="section-title">
              Current Opportunities
            </h2>

            <p className="section-description">
              Our career opportunities will be listed here as
              positions become available.
            </p>

          </div>


          {/* JOB CARD */}

          <div className="career-job-card">

            <div>

              <span className="job-type">
                Coming Soon
              </span>

              <h3>
                New Opportunities at Ayvan Tech
              </h3>

              <p>
                We are growing our team. New technology,
                AI, recruiting, and business opportunities
                will be posted here.
              </p>

            </div>

            <Link
              to="/contact"
              className="btn-primary"
            >
              Contact Us →
            </Link>

          </div>

        </div>

      </section>


      {/* =========================================
          SUBMIT RESUME
      ========================================= */}

      <section className="section recruit-section">

        <div className="section-container recruit-grid">

          <div className="recruit-content">

            <span className="section-label">
              Don't See Your Role?
            </span>

            <h2>
              Send Us Your
              <span> Resume</span>
            </h2>

            <p>
              If you don't see an opportunity that matches your
              experience, we'd still love to hear from you.
            </p>

            <p>
              Send us your resume and tell us about your skills,
              experience, and the type of opportunity you're looking for.
            </p>

            <Link
              to="/contact"
              className="btn-primary"
            >
              Submit Your Resume →
            </Link>

          </div>


          <div className="recruit-features">

            <div className="recruit-feature">

              <h4>
                Technology Professionals
              </h4>

              <p>
                Software engineers, cloud engineers,
                data professionals, and AI specialists.
              </p>

            </div>


            <div className="recruit-feature">

              <h4>
                Experienced Professionals
              </h4>

              <p>
                Professionals looking for challenging
                projects and new career opportunities.
              </p>

            </div>


            <div className="recruit-feature">

              <h4>
                Future Talent
              </h4>

              <p>
                Students and early-career professionals
                interested in building careers in technology.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          RECRUITAI CONNECTION
      ========================================= */}

      <section className="section">

        <div className="section-container">

          <div className="section-header">

            <span className="section-label">
              The Future of Hiring
            </span>

            <h2 className="section-title">
              Careers Powered by RecruitAI
            </h2>

            <p className="section-description">
              As Ayvan Tech continues to grow, our RecruitAI platform
              will help us build smarter and more efficient recruiting
              experiences for candidates and hiring teams.
            </p>

          </div>


          <div style={{ textAlign: "center" }}>

            <Link
              to="/recruitai"
              className="btn-primary"
            >
              Explore RecruitAI →
            </Link>

          </div>

        </div>

      </section>


      {/* =========================================
          CAREERS CTA
      ========================================= */}

      <section className="cta-section">

        <div className="cta-container">

          <h2>
            Ready to Build the Future?
          </h2>

          <p>
            Join Ayvan Tech and be part of a team building
            technology, AI, and workforce solutions for tomorrow.
          </p>

          <Link
            to="/contact"
            className="btn-secondary"
          >
            Get in Touch →
          </Link>

        </div>

      </section>

    </main>
  );
}