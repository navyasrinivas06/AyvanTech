import { Link } from "react-router-dom";

export default function Privacy() {
  return (
    <main className="legal-page">

      <section className="legal-hero">
        <div className="legal-container">

          <span>LEGAL</span>

          <h1>
            Privacy Policy
          </h1>

          <p>
            Your privacy matters to us. This Privacy Policy
            explains how Ayvan Tech collects, uses, and
            protects information when you use our website
            and services.
          </p>

          <small>
            Last Updated: July 2026
          </small>

        </div>
      </section>


      <section className="legal-content">

        <div className="legal-container">

          <section>
            <h2>1. Introduction</h2>

            <p>
              Ayvan Tech respects your privacy and is committed
              to protecting the personal information you share
              with us. This Privacy Policy describes how we
              collect, use, and protect information provided
              through our website, contact forms, service
              inquiries, and other interactions with Ayvan Tech.
            </p>
          </section>


          <section>
            <h2>2. Information We Collect</h2>

            <p>
              Depending on how you interact with us, we may
              collect information such as:
            </p>

            <ul>
              <li>
                Name and contact information.
              </li>

              <li>
                Business or company information.
              </li>

              <li>
                Email address and phone number.
              </li>

              <li>
                Information submitted through contact,
                recruitment, or service inquiry forms.
              </li>

              <li>
                Information you voluntarily provide when
                communicating with our team.
              </li>

              <li>
                Technical information such as browser type,
                device information, and website usage data.
              </li>
            </ul>
          </section>


          <section>
            <h2>3. How We Use Information</h2>

            <p>
              We may use information collected through our
              website and services to:
            </p>

            <ul>
              <li>
                Respond to inquiries and requests.
              </li>

              <li>
                Provide and improve our services.
              </li>

              <li>
                Communicate with clients, candidates,
                and business partners.
              </li>

              <li>
                Process service requests and demo inquiries.
              </li>

              <li>
                Maintain website security and functionality.
              </li>

              <li>
                Understand website usage and improve
                the user experience.
              </li>
            </ul>
          </section>


          <section>
            <h2>4. Information Sharing</h2>

            <p>
              Ayvan Tech does not sell personal information
              for monetary consideration. We may share
              information with trusted service providers,
              technology partners, or business partners when
              necessary to provide services, operate our
              website, or fulfill legitimate business purposes.
            </p>

            <p>
              We may also disclose information when required
              by law, regulation, legal process, or to protect
              the rights, safety, and security of Ayvan Tech,
              our users, or others.
            </p>
          </section>


          <section>
            <h2>5. Data Security</h2>

            <p>
              We take reasonable administrative, technical,
              and organizational measures to protect information
              from unauthorized access, loss, misuse, alteration,
              or disclosure. However, no method of transmission
              or storage can be guaranteed to be completely secure.
            </p>
          </section>


          <section>
            <h2>6. Cookies and Analytics</h2>

            <p>
              Our website may use cookies or similar technologies
              to improve functionality, understand website usage,
              and enhance the user experience. You may be able to
              manage cookies through your browser settings.
            </p>
          </section>


          <section>
            <h2>7. Third-Party Services</h2>

            <p>
              Our website may use third-party services for
              hosting, analytics, communication, forms, or
              other business functions. These third parties
              may process information according to their own
              privacy policies and terms.
            </p>
          </section>


          <section>
            <h2>8. Recruitment and Candidate Information</h2>

            <p>
              If you submit information for employment,
              recruitment, or staffing purposes, we may use
              that information to evaluate qualifications,
              communicate about opportunities, and provide
              recruitment-related services.
            </p>

            <p>
              Candidate information may be shared with relevant
              clients or hiring organizations when appropriate
              and consistent with the recruitment process.
            </p>
          </section>


          <section>
            <h2>9. Your Choices</h2>

            <p>
              You may contact us to request information about
              personal information we maintain about you or
              to request correction or deletion where applicable
              under relevant law.
            </p>
          </section>


          <section>
            <h2>10. Children's Privacy</h2>

            <p>
              Our website and services are not directed toward
              children. We do not knowingly collect personal
              information from children through our website.
            </p>
          </section>


          <section>
            <h2>11. Changes to This Policy</h2>

            <p>
              We may update this Privacy Policy from time to
              time to reflect changes in our services, technology,
              or legal requirements. Updates will be posted on
              this page with a revised effective date.
            </p>
          </section>


          <section>
            <h2>12. Contact Us</h2>

            <p>
              If you have questions about this Privacy Policy
              or how Ayvan Tech handles information, please
              contact us.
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