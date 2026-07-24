import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-container">

        <div className="footer-company">

          <Link to="/" className="footer-logo">
            <img
              src="/ayvan-tech-logo.png"
              alt="Ayvan Tech"
            />
          </Link>

          <p className="footer-description">
            Ayvan Tech delivers technology, talent, workforce,
            and AI-powered solutions that help businesses
            innovate, transform, and grow.
          </p>

        </div>


        <div className="footer-column">

          <h3>Company</h3>

          <Link to="/about">About Us</Link>

          <Link to="/careers">Careers</Link>

          <Link to="/contact">Contact</Link>

          <Link to="/solutions">Solutions</Link>

        </div>


        <div className="footer-column">

          <h3>Services</h3>

          <Link to="/services">IT Consulting</Link>

          <Link to="/services">Payroll Services</Link>

          <Link to="/services">Project Outsourcing</Link>

          <Link to="/services">
            Recruitment & Staffing
          </Link>

        </div>


        <div className="footer-column">

          <h3>Products</h3>

          <Link to="/recruitai">RecruitAI</Link>

          <Link to="/recruitai">AI Recruiting</Link>

          <Link to="/recruitai">AI Assessments</Link>

          <Link to="/recruitai">AI Interviews</Link>

        </div>


        <div className="footer-column">

          <h3>Get in Touch</h3>

          <a href="mailto:info@ayvantech.com">
            info@ayvantech.com
          </a>

          <Link to="/contact">
            Contact Our Team
          </Link>

          <p>
            Technology & Workforce Solutions
          </p>

          <Link
            to="/contact"
            className="footer-demo-button"
          >
            Request a Demo →
          </Link>

        </div>

      </div>


      <div className="footer-bottom">

        <div className="footer-bottom-container">

          <p>
            © {new Date().getFullYear()} Ayvan Tech.
            All rights reserved.
          </p>

          <div className="footer-legal">

            <Link to="/privacy">
              Privacy Policy
            </Link>

            <Link to="/terms">
              Terms of Service
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}