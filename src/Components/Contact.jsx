const Contact = () => {
  return (
    <section id="contact" className="contact">

      <h2>Get In Touch</h2>

      <p className="contact-subtitle">
        We'd love to hear from you. Reach out to us for
        volunteering, donations, partnerships, or any queries.
      </p>

      <div className="contact-grid">

        <div className="contact-card">
          <h3>📧 Email</h3>
          <p>info@nayepankh.org</p>
        </div>

        <div className="contact-card">
          <h3>📱 Phone</h3>
          <p>+91 9876543210</p>
        </div>

        <div className="contact-card">
          <h3>📍 Location</h3>
          <p>India</p>
        </div>

        <div className="contact-card">
          <h3>🌐 Website</h3>
          <p>www.nayepankh.org</p>
        </div>

      </div>

    </section>
  );
};

export default Contact;