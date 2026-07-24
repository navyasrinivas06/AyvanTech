import { Link } from "react-router-dom";

export default function Terms() {
  return (
    <main className="legal-page">

      <section className="legal-hero">
        <div className="legal-container">

          <span>LEGAL</span>

          <h1>
            Terms of Service
          </h1>

          <p>
            These Terms of Service govern your use of the
            Ayvan Tech website and the services we provide.
          </p>

          <small>
            Last Updated: July 2026
          </small>

        </div>
      </section>


      <section className="legal-content">

        <div className="legal-container">

          <section>
            <h2>1. Acceptance of Terms</h2>

            <p>
              By accessing or using the Ayvan Tech website,
              you agree to be bound by these Terms of Service.
              If you do not agree with these terms, please
              do not use the website.
            </p>
          </section>


          <section>
            <h2>2. About Ayvan Tech</h2>

            <p>
              Ayvan Tech provides technology consulting,
              workforce solutions, payroll services, project
              outsourcing, recruitment and staffing services,
              and technology products including RecruitAI.
            </p>
          </section>


          <section>
            <h2>3. Use of the Website</h2>

            <p>
              You agree to use this website only for lawful
              purposes and in a manner that does not interfere
              with the operation, security, or availability
              of the website.
            </p>

            <p>
              You may not attempt to gain unauthorized access
              to any system, account, or information associated
              with the website.
            </p>
          </section>


          <section>
            <h2>4. Services and Information</h2>

            <p>
              Information provided on this website is intended
              for general informational purposes. Specific
              services, pricing, engagement terms, and project
              requirements may be subject to separate agreements
              between Ayvan Tech and its clients.
            </p>
          </section>


          <section>
            <h2>5. Recruitment and Staffing</h2>

            <p>
              Recruitment and staffing services are provided
              based on client requirements and candidate
              qualifications. Submission of a resume or candidate
              profile does not guarantee employment, placement,
              interview selection, or engagement.
            </p>
          </section>


          <section>
            <h2>6. RecruitAI</h2>

            <p>
              RecruitAI is an AI-powered recruiting and
              applicant tracking platform developed by
              Ayvan Tech. Features and capabilities may change
              over time as the product evolves.
            </p>

            <p>
              AI-generated insights, recommendations, rankings,
              or analysis provided by RecruitAI should be reviewed
              by qualified human decision-makers and should not
              be treated as a substitute for appropriate human
              judgment.
            </p>
          </section>


          <section>
            <h2>7. Intellectual Property</h2>

            <p>
              Unless otherwise stated, content on this website,
              including text, branding, logos, graphics, designs,
              software, and other materials, is owned by or
              licensed to Ayvan Tech and is protected by
              applicable intellectual property laws.
            </p>

            <p>
              You may not reproduce, distribute, modify, or
              commercially exploit website content without
              appropriate authorization.
            </p>
          </section>


          <section>
            <h2>8. Third-Party Links</h2>

            <p>
              The website may contain links to third-party
              websites or services. Ayvan Tech is not responsible
              for the content, availability, security, or privacy
              practices of third-party websites.
            </p>
          </section>


          <section>
            <h2>9. Disclaimer</h2>

            <p>
              The website and its content are provided on an
              "as available" basis. While we strive to maintain
              accurate and useful information, we do not guarantee
              that all content will always be complete, accurate,
              current, or error-free.
            </p>
          </section>


          <section>
            <h2>10. Limitation of Liability</h2>

            <p>
              To the maximum extent permitted by applicable law,
              Ayvan Tech shall not be liable for indirect,
              incidental, special, consequential, or punitive
              damages arising from or related to the use of
              the website or reliance on information provided
              through the website.
            </p>
          </section>


          <section>
            <h2>11. Changes to These Terms</h2>

            <p>
              Ayvan Tech may update these Terms of Service from
              time to time. Updated terms will be posted on this
              page with a revised effective date.
            </p>
          </section>


          <section>
            <h2>12. Contact Us</h2>

            <p>
              If you have questions regarding these Terms of
              Service, please contact Ayvan Tech.
            </p>

            <Link
              to="/contact"
              className="legal-contact-button"
            >
              Contact Ayvan Tech →
            </Link>
          </section>

        </div>

      </section>

    </main>
  );
}