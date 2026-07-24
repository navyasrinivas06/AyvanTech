import { useState } from "react";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "RecruitAI Demo",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);


  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

  };


  const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const response = await fetch(
      "https://api.web3forms.com/submit",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          access_key: "dcc68c14-1828-44c5-84c8-5a0159315a08",

          subject: `New Ayvan Tech Inquiry - ${formData.service}`,

          from_name: formData.name,

          email: formData.email,

          phone: formData.phone,

          company: formData.company,

          service: formData.service,

          message: formData.message,
        }),
      }
    );


    const result = await response.json();


    if (result.success) {

      setSubmitted(true);

    } else {

      alert(
        "Something went wrong. Please try again."
      );

    }

  } catch (error) {

    console.error(
      "Form submission error:",
      error
    );

    alert(
      "Unable to send your message. Please try again."
    );

  }

};


  return (

    <main className="contact-page">


      {/* =========================================
          CONTACT HERO
      ========================================= */}

      <section className="contact-hero">

        <div className="contact-hero-container">

          <div className="contact-hero-content">

            <span>
              LET'S BUILD SOMETHING GREAT
            </span>

            <h1>
              Let's Start a
              <br />
              <strong>
                Conversation.
              </strong>
            </h1>

            <p>
              Whether you're looking to transform your
              recruiting process, build a technology solution,
              or scale your team, Ayvan Tech is ready to help.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          CONTACT SECTION
      ========================================= */}

      <section className="contact-main">

        <div className="contact-container">


          {/* LEFT SIDE */}

          <div className="contact-info">

            <span className="contact-label">
              CONNECT WITH AYVAN TECH
            </span>

            <h2>
              How Can We
              <span> Help?</span>
            </h2>

            <p>
              Tell us what you're working on and our team
              will get back to you to discuss how we can
              help you move forward.
            </p>


            {/* CONTACT OPTIONS */}

            <div className="contact-options">


              <div className="contact-option">

                <div className="contact-option-icon">
                  AI
                </div>

                <div>

                  <h3>
                    RecruitAI Demo
                  </h3>

                  <p>
                    See how AI can transform your
                    recruiting workflow.
                  </p>

                </div>

              </div>


              <div className="contact-option">

                <div className="contact-option-icon">
                  IT
                </div>

                <div>

                  <h3>
                    IT Consulting
                  </h3>

                  <p>
                    Build, modernize, and scale
                    your technology environment.
                  </p>

                </div>

              </div>


              <div className="contact-option">

                <div className="contact-option-icon">
                  HR
                </div>

                <div>

                  <h3>
                    Recruitment & Staffing
                  </h3>

                  <p>
                    Find the right talent for
                    your organization.
                  </p>

                </div>

              </div>


              <div className="contact-option">

                <div className="contact-option-icon">
                  OPS
                </div>

                <div>

                  <h3>
                    Project Outsourcing
                  </h3>

                  <p>
                    Access dedicated teams and
                    technology expertise.
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* RIGHT SIDE FORM */}

          <div className="contact-form-wrapper">


            {!submitted ? (

              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >

                <div className="contact-form-header">

                  <span>
                    CONTACT US
                  </span>

                  <h2>
                    Tell Us About
                    <span> Your Needs.</span>
                  </h2>

                  <p>
                    Fill out the form and our team
                    will connect with you.
                  </p>

                </div>


                {/* NAME */}

                <div className="form-group">

                  <label>
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>


                {/* COMPANY */}

                <div className="form-group">

                  <label>
                    Company
                  </label>

                  <input
                    type="text"
                    name="company"
                    placeholder="Company name"
                    value={formData.company}
                    onChange={handleChange}
                  />

                </div>


                {/* EMAIL + PHONE */}

                <div className="form-row">


                  <div className="form-group">

                    <label>
                      Work Email *
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />

                  </div>


                  <div className="form-group">

                    <label>
                      Phone
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="+1 000 000 0000"
                      value={formData.phone}
                      onChange={handleChange}
                    />

                  </div>

                </div>


                {/* SERVICE */}

                <div className="form-group">

                  <label>
                    What Can We Help With? *
                  </label>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >

                    <option value="RecruitAI Demo">
                      RecruitAI Demo
                    </option>

                    <option value="IT Consulting">
                      IT Consulting
                    </option>

                    <option value="Payroll Services">
                      Payroll Services
                    </option>

                    <option value="Project Outsourcing">
                      Project Outsourcing
                    </option>

                    <option value="Recruitment & Staffing">
                      Recruitment & Staffing
                    </option>

                    <option value="Other">
                      Other
                    </option>

                  </select>

                </div>


                {/* MESSAGE */}

                <div className="form-group">

                  <label>
                    Message *
                  </label>

                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Tell us about your project or requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>

                </div>


                {/* SUBMIT */}

                <button
                  type="submit"
                  className="contact-submit-button"
                >
                  Send Message →
                </button>


                <p className="form-disclaimer">
                  By submitting this form, you agree to
                  be contacted by the Ayvan Tech team
                  regarding your inquiry.
                </p>

              </form>


            ) : (


              /* SUCCESS MESSAGE */

              <div className="contact-success">

                <div className="success-icon">
                  ✓
                </div>

                <h2>
                  Thank You!
                </h2>

                <p>
                  Your message has been received.
                  Our team will review your inquiry
                  and get back to you soon.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="contact-reset-button"
                >
                  Send Another Message
                </button>

              </div>

            )}

          </div>

        </div>

      </section>


      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="contact-final-cta">

        <div>

          <span>
            AYVAN TECH
          </span>

          <h2>
            Let's Build the
            <span> Future Together.</span>
          </h2>

          <p>
            Technology. Talent. Intelligence.
            One partner for what's next.
          </p>

        </div>

      </section>


    </main>

  );

}