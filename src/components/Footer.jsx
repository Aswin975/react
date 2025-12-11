import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

      
        <div className="footer-section brand">
          <h2 className="footer-logo">DairyMilk</h2> <br /> 
          <p>Delighting taste buds since 1905</p>
        </div>

        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Offers</li>
            <li>Contact</li>
          </ul>
        </div>

        
        <div className="footer-section">
          <h3>Contact Us</h3>
          <ul>
              <li>support@dairymilk.com</li>
                <li>+91 98765 43210</li>
              <li>Mumbai, India</li>
          </ul>
        </div>


        <div className="footer-section social">
          <h3>Follow</h3>
          <div className="social-icons">
                   <FaFacebookF />
                <FaInstagram />
                <FaTwitter />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} DairyMilk. All rights reserved.
      </div>
    </footer>
  );
}
