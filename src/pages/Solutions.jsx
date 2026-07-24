import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Solutions() {
return (
<>
{/* =========================================
SEO
========================================= */} <Helmet> <title>Technology & Business Solutions | Ayvan Tech</title>

```
    <meta
      name="description"
      content="Ayvan Tech delivers technology, AI, cloud, workforce, and business solutions that help organizations improve efficiency, innovate faster, and achieve sustainable growth."
    />

    <meta
      name="keywords"
      content="technology solutions, business solutions, AI solutions, cloud solutions, digital transformation, technology consulting, workforce solutions, IT staffing, AI recruiting, RecruitAI, Ayvan Tech"
    />

    <link
      rel="canonical"
      href="https://ayvantech.com/solutions"
    />

    {/* Open Graph */}
    <meta
      property="og:title"
      content="Technology & Business Solutions | Ayvan Tech"
    />

    <meta
      property="og:description"
      content="Ayvan Tech delivers technology, AI, cloud, workforce, and business solutions that help organizations improve efficiency, innovate faster, and achieve sustainable growth."
    />

    <meta
      property="og:type"
      content="website"
    />

    <meta
      property="og:url"
      content="https://ayvantech.com/solutions"
    />

    {/* Twitter */}
    <meta
      name="twitter:card"
      content="summary_large_image"
    />

    <meta
      name="twitter:title"
      content="Technology & Business Solutions | Ayvan Tech"
    />

    <meta
      name="twitter:description"
      content="Technology, AI, cloud, workforce, and business solutions designed to help organizations innovate faster and achieve sustainable growth."
    />
  </Helmet>

  <main>

    {/* =========================================
        SOLUTIONS HERO
    ========================================= */}

    <section className="hero">
      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-badge">
            Solutions for Modern Businesses
          </div>

          <h1>
            Solutions Built Around
            <span> Your Business </span>
            Needs
          </h1>

          <p className="hero-description">
            Whether you are building a new business, scaling your
            technology team, modernizing your systems, or transforming
            your recruiting process, Ayvan Tech provides solutions
            designed around your goals.
          </p>

          <div className="hero-buttons">

            <Link to="/contact" className="btn-primary">
              Discuss Your Needs →
            </Link>

            <Link to="/services" className="btn-secondary">
              Explore Our Services
            </Link>

          </div>

        </div>

        <div className="hero-visual">

          <div className="hero-card">

            <div className="hero-card-icon">
              AT
            </div>

            <h3>
              From Strategy to Execution
            </h3>

            <p>
              We bring technology, talent, AI, and workforce expertise
              together to help organizations move from ideas to
              measurable results.
            </p>

          </div>

        </div>

      </div>
    </section>


    {/* =========================================
        INTRODUCTION
    ========================================= */}

    <section className="section">

      <div className="section-container">

        <div className="section-header">

          <span className="section-label">
            Who We Help
          </span>

          <h2 className="section-title">
            Technology Solutions for Every Stage of Growth
          </h2>

          <p className="section-description">
            Our solutions are designed to support organizations
            at different stages of their technology, workforce,
            and digital transformation journey.
          </p>

        </div>


        <div className="services-grid">

          {/* STARTUPS */}

          <div className="service-card">

            <div className="service-icon">
              01
            </div>

            <h3>
              Startups & Emerging Businesses
            </h3>

            <p>
              Build your technology foundation with scalable
              software, cloud solutions, AI capabilities, and
              access to skilled technology professionals.
            </p>

            <Link to="/contact" className="btn-primary">
              Talk to Us →
            </Link>

          </div>


          {/* SMB */}

          <div className="service-card">

            <div className="service-icon">
              02
            </div>

            <h3>
              Small & Medium Businesses
            </h3>

            <p>
              Improve efficiency and scale your operations with
              technology consulting, workforce solutions,
              project outsourcing, and talent acquisition.
            </p>

            <Link to="/contact" className="btn-primary">
              Talk to Us →
            </Link>

          </div>


          {/* ENTERPRISE */}

          <div className="service-card">

            <div className="service-icon">
              03
            </div>

            <h3>
              Enterprise Organizations
            </h3>

            <p>
              Support large-scale technology initiatives with
              cloud engineering, software development, DevOps,
              cybersecurity, data, and specialized talent.
            </p>

            <Link to="/contact" className="btn-primary">
              Talk to Us →
            </Link>

          </div>


          {/* STAFFING */}

          <div className="service-card">

            <div className="service-icon">
              04
            </div>

            <h3>
              Recruiting & Staffing Firms
            </h3>

            <p>
              Improve recruiting productivity with technology
              staffing support and the intelligent capabilities
              of RecruitAI.
            </p>

            <Link to="/recruitai" className="btn-primary">
              Explore RecruitAI →
            </Link>

          </div>


          {/* TECHNOLOGY TEAMS */}

          <div className="service-card">

            <div className="service-icon">
              05
            </div>

            <h3>
              Technology Teams
            </h3>

            <p>
              Extend your development capabilities with dedicated
              teams, project outsourcing, specialized consultants,
              and flexible technology staffing.
            </p>

            <Link to="/services" className="btn-primary">
              View Services →
            </Link>

          </div>


          {/* AI TRANSFORMATION */}

          <div className="service-card">

            <div className="service-icon">
              AI
            </div>

            <h3>
              AI & Digital Transformation
            </h3>

            <p>
              Discover opportunities to use AI, automation,
              cloud technology, and modern software to transform
              business processes.
            </p>

            <Link to="/contact" className="btn-primary">
              Start Your Journey →
            </Link>

          </div>

        </div>

      </div>

    </section>


    {/* =========================================
        TECHNOLOGY TRANSFORMATION
    ========================================= */}

    <section className="section recruit-section">

      <div className="section-container recruit-grid">

        <div className="recruit-content">

          <span className="section-label">
            Digital Transformation
          </span>

          <h2>
            Transform Your Business with
            <span> Modern Technology</span>
          </h2>

          <p>
            Technology transformation is more than implementing
            new tools. It is about creating better ways to operate,
            serve customers, and grow.
          </p>

          <p>
            Ayvan Tech helps organizations identify technology
            opportunities and implement practical solutions that
            create meaningful business outcomes.
          </p>

          <Link to="/contact" className="btn-primary">
            Discuss Digital Transformation →
          </Link>

        </div>


        <div className="recruit-features">

          <div className="recruit-feature">

            <h4>
              Cloud Modernization
            </h4>

            <p>
              Modernize infrastructure and applications with
              scalable cloud solutions.
            </p>

          </div>


          <div className="recruit-feature">

            <h4>
              AI Adoption
            </h4>

            <p>
              Identify practical opportunities to introduce AI
              into business workflows.
            </p>

          </div>


          <div className="recruit-feature">

            <h4>
              Process Automation
            </h4>

            <p>
              Reduce repetitive work and improve efficiency
              through intelligent automation.
            </p>

          </div>


          <div className="recruit-feature">

            <h4>
              Data & Analytics
            </h4>

            <p>
              Turn business data into insights that support
              smarter decisions.
            </p>

          </div>

        </div>

      </div>

    </section>


    {/* =========================================
        RECRUITAI SOLUTION
    ========================================= */}

    <section className="section">

      <div className="section-container">

        <div className="section-header">

          <span className="section-label">
            Intelligent Recruiting
          </span>

          <h2 className="section-title">
            Transform the Way You Hire with RecruitAI
          </h2>

          <p className="section-description">
            Recruiting teams can use AI-powered technology to
            streamline candidate discovery, resume analysis,
            candidate matching, assessments, and interviews.
          </p>

        </div>


        <div className="services-grid">

          <div className="service-card">

            <div className="service-icon">
              AI
            </div>

            <h3>
              AI Resume Intelligence
            </h3>

            <p>
              Extract meaningful information from candidate
              resumes and profiles.
            </p>

          </div>


          <div className="service-card">

            <div className="service-icon">
              MATCH
            </div>

            <h3>
              Intelligent Matching
            </h3>

            <p>
              Identify candidates whose skills and experience
              align with specific job requirements.
            </p>

          </div>


          <div className="service-card">

            <div className="service-icon">
              ATS
            </div>

            <h3>
              Applicant Tracking
            </h3>

            <p>
              Manage candidates and recruiting workflows through
              an integrated recruiting platform.
            </p>

          </div>

        </div>


        <div
          style={{
            textAlign: "center",
            marginTop: "40px",
          }}
        >

          <Link to="/recruitai" className="btn-primary">
            Explore the RecruitAI Platform →
          </Link>

        </div>

      </div>

    </section>


    {/* =========================================
        CTA
    ========================================= */}

    <section className="cta-section">

      <div className="cta-container">

        <h2>
          Have a Business Challenge?
        </h2>

        <p>
          Let's explore how technology, talent, and AI can help
          your organization solve challenges and create new
          opportunities.
        </p>

        <Link to="/contact" className="btn-secondary">
          Talk to Ayvan Tech →
        </Link>

      </div>

    </section>

  </main>
</>
);
}
