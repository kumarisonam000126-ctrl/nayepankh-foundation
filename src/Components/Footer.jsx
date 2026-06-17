import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-col">
          <h3>NayePankh Foundation</h3>

          <p>
            Empowering lives through education,
            skill development and social impact.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>

          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>

          <p>
            <FaEnvelope /> info@nayepankh.org
          </p>

          <p>
            <FaPhone /> +91 9876543210
          </p>

          <p>
            <FaMapMarkerAlt /> India
          </p>
        </div>

      </div>

      <div className="social-icons">
        <FaFacebookF />
        <FaInstagram />
        <FaLinkedinIn />
        <FaYoutube />
      </div>

      <p className="copyright">
        © 2026 NayePankh Foundation. All Rights Reserved.
      </p>

    </footer>
  );
};

export default Footer;