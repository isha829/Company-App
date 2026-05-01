import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* COMPANY INFO */}
        <div className="footer-col">
          <h2>Semicon Pak Technologies</h2>

          <p>
            Established in 2018, Semicon Pak Technologies provides
            advanced electronics repair, industrial solutions, and
            reliable component supply across Pakistan.
          </p>

          <p className="since">Since 2018</p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/category">Categories</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* SUPPORT / INFO */}
        <div className="footer-col">
          <h3>Support</h3>
          <ul>
            <li>Customer Help</li>
            <li>Repair Requests</li>
            <li>Product Inquiry</li>
            <li>Technical Support</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h3>Contact Us</h3>

          <p>Email: semiconpak@gmail.com</p>
          <p>Phone: +92 300 1234567</p>

          <div className="socials">
            <a href="https://wa.me/923008406205" target="_blank">WhatsApp</a>
            <a href="https://facebook.com" target="_blank">Facebook</a>
          </div>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 Semicon Pak Technologies. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;