import { Link } from "react-router-dom";

export default function RecruitAI() {
  return (
    <main className="recruitai-page">

      {/* =========================================
          HERO
      ========================================= */}

      <section className="recruitai-hero">

        <div className="recruitai-hero-glow"></div>

        <div className="recruitai-hero-container">

          <div className="recruitai-hero-content">

            <span className="recruitai-eyebrow">
              AN AYVAN TECH PRODUCT
            </span>

            <h1>
              Recruiting,
              <br />
              <span>Reimagined by AI.</span>
            </h1>

            <p>
              RecruitAI is an intelligent recruiting and
              applicant tracking platform designed to help
              organizations discover, evaluate, and manage
              talent faster and smarter.
            </p>

            <div className="recruitai-hero-buttons">

              <Link
                to="/contact"
                className="recruitai-primary-button"
              >
                Request a Demo →
              </Link>

              <a
                href="#capabilities"
                className="recruitai-secondary-button"
              >
                Explore the Platform
              </a>

            </div>

          </div>


          {/* AI DASHBOARD VISUAL */}

          <div className="recruitai-hero-visual">

            <div className="recruitai-dashboard">

              <div className="dashboard-topbar">

                <div className="dashboard-logo">
                  Recruit<span>AI</span>
                </div>

                <div className="dashboard-status">
                  ● AI ACTIVE
                </div>

              </div>


              <div className="dashboard-body">

                <div className="dashboard-sidebar">

                  <span className="active">
                    Overview
                  </span>

                  <span>
                    Jobs
                  </span>

                  <span>
                    Candidates
                  </span>

                  <span>
                    Assessments
                  </span>

                  <span>
                    Interviews
                  </span>

                </div>


                <div className="dashboard-main">

                  <div className="dashboard-heading">

                    <span>
                      RECRUITING INTELLIGENCE
                    </span>

                    <strong>
                      Candidate Pipeline
                    </strong>

                  </div>


                  <div className="dashboard-stats">

                    <div>
                      <span>
                        Candidates
                      </span>

                      <strong>
                        1,248
                      </strong>
                    </div>

                    <div>
                      <span>
                        AI Matched
                      </span>

                      <strong>
                        326
                      </strong>
                    </div>

                    <div>
                      <span>
                        Shortlisted
                      </span>

                      <strong>
                        84
                      </strong>
                    </div>

                  </div>


                  <div className="candidate-list">

                    <div className="candidate-row">

                      <div className="candidate-avatar">
                        A
                      </div>

                      <div>
                        <strong>
                          Senior Software Engineer
                        </strong>

                        <span>
                          Python • React • AWS
                        </span>
                      </div>

                      <b>
                        96%
                      </b>

                    </div>


                    <div className="candidate-row">

                      <div className="candidate-avatar">
                        M
                      </div>

                      <div>
                        <strong>
                          Full Stack Developer
                        </strong>

                        <span>
                          Node.js • React • Azure
                        </span>
                      </div>

                      <b>
                        92%
                      </b>

                    </div>


                    <div className="candidate-row">

                      <div className="candidate-avatar">
                        S
                      </div>

                      <div>
                        <strong>
                          Cloud Data Engineer
                        </strong>

                        <span>
                          Azure • SQL • Data Engineering
                        </span>
                      </div>

                      <b>
                        89%
                      </b>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          ONE INTELLIGENT PLATFORM
      ========================================= */}

      <section
        className="recruitai-capabilities"
        id="capabilities"
      >

        <div className="recruitai-capabilities-container">

          {/* SECTION HEADER */}

          <div className="recruitai-capabilities-header">

            <span>
              ONE INTELLIGENT PLATFORM
            </span>

            <h2>
              One Intelligent Platform.
              <br />
              <span>Every Step of Recruiting.</span>
            </h2>

            <p>
              RecruitAI brings the recruiting lifecycle
              together in one intelligent platform — helping
              recruiting teams discover, understand, evaluate,
              and manage talent with greater speed and confidence.
            </p>

          </div>


          {/* CAPABILITY FLOW */}

          <div className="recruitai-capability-flow">


            {/* 01 RESUME INTELLIGENCE */}

            <div className="recruitai-capability-card">

              <div className="capability-top">

                <span className="capability-number">
                  01
                </span>

                <span className="capability-icon">
                  CV
                </span>

              </div>

              <h3>
                Resume Intelligence
              </h3>

              <p>
                Transform resumes and candidate documents into
                structured, searchable intelligence using AI.
              </p>

              <div className="capability-tags">

                <span>
                  Resume Parsing
                </span>

                <span>
                  Skill Extraction
                </span>

                <span>
                  Experience Analysis
                </span>

              </div>

            </div>


            <div className="capability-connector">
              →
            </div>


            {/* 02 JOB INTELLIGENCE */}

            <div className="recruitai-capability-card">

              <div className="capability-top">

                <span className="capability-number">
                  02
                </span>

                <span className="capability-icon">
                  JD
                </span>

              </div>

              <h3>
                Job Intelligence
              </h3>

              <p>
                Understand job descriptions, required skills,
                experience, responsibilities, and role context.
              </p>

              <div className="capability-tags">

                <span>
                  JD Analysis
                </span>

                <span>
                  Skill Mapping
                </span>

                <span>
                  Role Understanding
                </span>

              </div>

            </div>


            <div className="capability-connector">
              →
            </div>


            {/* 03 CANDIDATE MATCHING */}

            <div className="recruitai-capability-card">

              <div className="capability-top">

                <span className="capability-number">
                  03
                </span>

                <span className="capability-icon">
                  AI
                </span>

              </div>

              <h3>
                Candidate Matching
              </h3>

              <p>
                Match candidates against job requirements using
                intelligent signals across skills, experience,
                and role fit.
              </p>

              <div className="capability-tags">

                <span>
                  Skill Match
                </span>

                <span>
                  Experience Fit
                </span>

                <span>
                  Role Fit
                </span>

              </div>

            </div>


            <div className="capability-connector">
              →
            </div>


            {/* 04 AI RANKING */}

            <div className="recruitai-capability-card">

              <div className="capability-top">

                <span className="capability-number">
                  04
                </span>

                <span className="capability-icon">
                  #
                </span>

              </div>

              <h3>
                AI Ranking
              </h3>

              <p>
                Prioritize relevant candidates with configurable
                AI-powered ranking and matching signals.
              </p>

              <div className="capability-tags">

                <span>
                  Match Scores
                </span>

                <span>
                  Ranking
                </span>

                <span>
                  Shortlisting
                </span>

              </div>

            </div>


            <div className="capability-connector">
              →
            </div>


            {/* 05 AI ASSESSMENTS */}

            <div className="recruitai-capability-card">

              <div className="capability-top">

                <span className="capability-number">
                  05
                </span>

                <span className="capability-icon">
                  ✓
                </span>

              </div>

              <h3>
                AI Assessments
              </h3>

              <p>
                Support structured candidate evaluation with
                assessments designed around job-specific skills.
              </p>

              <div className="capability-tags">

                <span>
                  Technical Skills
                </span>

                <span>
                  Role Assessments
                </span>

                <span>
                  Evaluation
                </span>

              </div>

            </div>


            <div className="capability-connector">
              →
            </div>


            {/* 06 AI INTERVIEWS */}

            <div className="recruitai-capability-card">

              <div className="capability-top">

                <span className="capability-number">
                  06
                </span>

                <span className="capability-icon">
                  REC
                </span>

              </div>

              <h3>
                AI Interviews
              </h3>

              <p>
                Enable scalable video and audio interview
                workflows with structured evaluation support.
              </p>

              <div className="capability-tags">

                <span>
                  Video Interviews
                </span>

                <span>
                  Audio Interviews
                </span>

                <span>
                  Integrity Signals
                </span>

              </div>

            </div>


            <div className="capability-connector">
              →
            </div>


            {/* 07 TRUST & VERIFICATION */}

            <div className="recruitai-capability-card">

              <div className="capability-top">

                <span className="capability-number">
                  07
                </span>

                <span className="capability-icon">
                  ID
                </span>

              </div>

              <h3>
                Trust & Verification
              </h3>

              <p>
                Support candidate identity, trust, and
                work-authorization verification workflows.
              </p>

              <div className="capability-tags">

                <span>
                  Identity
                </span>

                <span>
                  Work Authorization
                </span>

                <span>
                  Verification Signals
                </span>

              </div>

            </div>


            <div className="capability-connector">
              →
            </div>


            {/* 08 INTELLIGENT ATS */}

            <div className="recruitai-capability-card capability-card-final">

              <div className="capability-top">

                <span className="capability-number">
                  08
                </span>

                <span className="capability-icon">
                  ATS
                </span>

              </div>

              <h3>
                Intelligent ATS
              </h3>

              <p>
                Manage jobs, candidates, pipelines, interviews,
                and recruiting workflows in one connected system.
              </p>

              <div className="capability-tags">

                <span>
                  Candidate Pipeline
                </span>

                <span>
                  Hiring Workflow
                </span>

                <span>
                  Recruiting Operations
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          PLATFORM CAPABILITIES
      ========================================= */}

      <section className="recruitai-features">

        <div className="recruitai-features-container">

          <div className="recruitai-features-header">

            <span>
              PLATFORM CAPABILITIES
            </span>

            <h2>
              Intelligence at
              <span> Every Step.</span>
            </h2>

          </div>


          <div className="recruitai-feature-grid">


            {/* FEATURE 01 */}

            <div className="recruitai-feature-card">

              <div className="feature-number">
                01
              </div>

              <div className="feature-icon">
                AI
              </div>

              <h3>
                AI Resume Intelligence
              </h3>

              <p>
                Automatically extract, structure, and
                understand candidate information from
                resumes and recruiting data.
              </p>

              <span>
                Parse • Structure • Understand
              </span>

            </div>


            {/* FEATURE 02 */}

            <div className="recruitai-feature-card">

              <div className="feature-number">
                02
              </div>

              <div className="feature-icon">
                JD
              </div>

              <h3>
                Job Description Intelligence
              </h3>

              <p>
                Understand job requirements, skills,
                experience, and role expectations to
                improve candidate matching.
              </p>

              <span>
                Skills • Requirements • Context
              </span>

            </div>


            {/* FEATURE 03 */}

            <div className="recruitai-feature-card">

              <div className="feature-number">
                03
              </div>

              <div className="feature-icon">
                MATCH
              </div>

              <h3>
                Candidate Matching & Ranking
              </h3>

              <p>
                Surface the most relevant candidates using
                AI-powered matching and configurable ranking
                signals.
              </p>

              <span>
                Match • Rank • Prioritize
              </span>

            </div>


            {/* FEATURE 04 */}

            <div className="recruitai-feature-card">

              <div className="feature-number">
                04
              </div>

              <div className="feature-icon">
                ✓
              </div>

              <h3>
                AI Assessments
              </h3>

              <p>
                Support structured candidate evaluation
                with intelligent assessments designed around
                role requirements.
              </p>

              <span>
                Evaluate • Compare • Decide
              </span>

            </div>


            {/* FEATURE 05 */}

            <div className="recruitai-feature-card">

              <div className="feature-number">
                05
              </div>

              <div className="feature-icon">
                REC
              </div>

              <h3>
                AI Video & Audio Interviews
              </h3>

              <p>
                Enable scalable interview workflows with
                intelligent interview experiences and
                integrity signals.
              </p>

              <span>
                Interview • Analyze • Review
              </span>

            </div>


            {/* FEATURE 06 */}

            <div className="recruitai-feature-card">

              <div className="feature-number">
                06
              </div>

              <div className="feature-icon">
                ID
              </div>

              <h3>
                Candidate Trust & Identity
              </h3>

              <p>
                Support candidate identity and trust
                workflows to help recruiters make more
                informed decisions.
              </p>

              <span>
                Identity • Trust • Integrity
              </span>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          AI RECRUITING AGENT
      ========================================= */}

      <section className="recruitai-agent">

        <div className="recruitai-agent-container">


          {/* AGENT VISUAL */}

          <div className="recruitai-agent-visual">

            <div className="agent-terminal">

              <div className="agent-terminal-top">

                <span>
                  RECRUITAI AGENT
                </span>

                <span>
                  ● ONLINE
                </span>

              </div>


              <div className="agent-message">

                <span>
                  RecruitAI Agent
                </span>

                <p>
                  I found 24 candidates matching
                  your Senior Python Engineer role.
                </p>

              </div>


              <div className="agent-message">

                <span>
                  RecruitAI Agent
                </span>

                <p>
                  8 candidates have been ranked
                  as high-match profiles.
                </p>

              </div>


              <div className="agent-message">

                <span>
                  RecruitAI Agent
                </span>

                <p>
                  Would you like me to prepare
                  the shortlist?
                </p>

              </div>


              <div className="agent-input">
                Ask RecruitAI anything...
              </div>

            </div>

          </div>


          {/* AGENT CONTENT */}

          <div className="recruitai-agent-content">

            <span>
              YOUR AI RECRUITING ASSISTANT
            </span>

            <h2>
              Meet the
              <span> RecruitAI Agent.</span>
            </h2>

            <p>
              RecruitAI is designed to help recruiters
              move from manual searching to intelligent
              recruiting workflows.
            </p>

            <p>
              The AI agent can help recruiters search,
              understand, prioritize, and manage candidate
              workflows while keeping humans in control
              of hiring decisions.
            </p>

            <Link
              to="/contact"
              className="recruitai-agent-button"
            >
              Talk to Our Team →
            </Link>

          </div>

        </div>

      </section>


      {/* =========================================
          INTEGRATIONS
      ========================================= */}

      <section className="recruitai-integrations">

        <div className="recruitai-integrations-container">


          <div>

            <span>
              CONNECTED RECRUITING ECOSYSTEM
            </span>

            <h2>
              Works With
              <span> Your Workflow.</span>
            </h2>

            <p>
              RecruitAI is designed to connect with the
              systems and talent sources recruiters already
              use, helping bring recruiting information into
              one intelligent platform.
            </p>

          </div>


          <div className="integration-grid">

            <div>
              ATS
            </div>

            <div>
              JOB BOARDS
            </div>

            <div>
              EMAIL
            </div>

            <div>
              RESUME DATABASES
            </div>

            <div>
              RECRUITING SYSTEMS
            </div>

            <div>
              API
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          RESPONSIBLE AI
      ========================================= */}

      <section className="recruitai-responsible">

        <div className="recruitai-responsible-container">

          <div>

            <span>
              RESPONSIBLE AI
            </span>

            <h2>
              AI that Supports
              <span> Better Decisions.</span>
            </h2>

          </div>


          <div>

            <p>
              RecruitAI is designed to support recruiters
              and hiring teams, not replace human judgment.
            </p>

            <p>
              AI-generated insights should be reviewed by
              qualified decision-makers, with appropriate
              safeguards for fairness, privacy, security,
              and responsible use.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          REQUEST A DEMO CTA
      ========================================= */}

      <section className="recruitai-demo-cta">

        <div className="recruitai-demo-cta-container">

          <div className="recruitai-demo-cta-content">

            <span>
              THE FUTURE OF RECRUITING
            </span>

            <h2>
              Ready to Build a
              <span> Smarter Hiring Process?</span>
            </h2>

            <p>
              Discover how RecruitAI can help your recruiting
              team move faster, reduce manual effort, and make
              better-informed hiring decisions.
            </p>

            <Link
              to="/contact"
              className="recruitai-demo-button"
            >
              Request a RecruitAI Demo →
            </Link>

          </div>

        </div>

      </section>


      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="recruitai-final-cta">

        <div>

          <span>
            EXPERIENCE THE FUTURE OF RECRUITING
          </span>

          <h2>
            Ready to
            <span> Recruit Smarter?</span>
          </h2>

          <p>
            See how RecruitAI can help transform
            your recruiting workflow.
          </p>

          <Link
            to="/contact"
            className="recruitai-final-button"
          >
            Request a RecruitAI Demo →
          </Link>

        </div>

      </section>

    </main>
  );
}