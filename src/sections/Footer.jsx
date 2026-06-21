import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import MeridianLines from '../components/MeridianLines';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <MeridianLines variant="divider" className="footer__divider" />
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <p className="footer__logo">
            <span className="nav__logo-mark">M</span>
            Meridian Dental Studio
          </p>
          <p className="footer__blurb">
            One clinic, two kinds of patients — neighbours from across
            Punjab and visitors from across the world. Same specialists,
            same standards, either way.
          </p>
        </div>

        <div className="footer__col">
          <h5>Clinic</h5>
          <a href="https://maps.google.com" className="footer__line">
            <MapPin size={15} />
            Civil Lines, Ludhiana, Punjab 141001, India
          </a>
          <a href="tel:+911614000000" className="footer__line">
            <Phone size={15} />
            +91 161 400 0000
          </a>
          <a href="mailto:care@meridiandental.example" className="footer__line">
            <Mail size={15} />
            care@meridiandental.example
          </a>
        </div>

        <div className="footer__col">
          <h5>Hours</h5>
          <p className="footer__line">
            <Clock size={15} />
            Mon – Sat, 9:00 AM – 7:00 PM IST
          </p>
          <p className="footer__line footer__line--muted">
            Video consults available outside these hours by request.
          </p>
        </div>

        <div className="footer__col">
          <h5>Explore</h5>
          <a href="#services">Treatments &amp; pricing</a>
          <a href="#why-us">Why choose us</a>
          <a href="#reviews">Patient reviews</a>
          <a href="#booking">Book an appointment</a>
        </div>
      </div>

      <div className="wrap footer__bottom">
        <p>© {new Date().getFullYear()} Meridian Dental Studio. All rights reserved.</p>
        <div className="footer__social">
          <a href="#top">Instagram</a>
          <a href="#top">Facebook</a>
          <a href="#top">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
