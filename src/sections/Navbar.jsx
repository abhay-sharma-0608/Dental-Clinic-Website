import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import './Navbar.css';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { currency, toggleCurrency } = useCurrency();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="wrap nav__inner">
        <a href="#top" className="nav__logo">
          <span className="nav__logo-mark">M</span>
          Meridian<span className="nav__logo-suffix">Dental</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__currency"
            onClick={toggleCurrency}
            aria-label="Toggle currency between Indian Rupees and US Dollars"
          >
            <span className={currency === 'INR' ? 'is-active' : ''}>₹ INR</span>
            <span className="nav__currency-divider">/</span>
            <span className={currency === 'USD' ? 'is-active' : ''}>$ USD</span>
          </button>
          <a href="#booking" className="btn btn-primary btn-sm">Book Appointment</a>
        </div>

        <button
          className="nav__burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="nav__mobile">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <button type="button" className="nav__currency" onClick={toggleCurrency}>
            <span className={currency === 'INR' ? 'is-active' : ''}>₹ INR</span>
            <span className="nav__currency-divider">/</span>
            <span className={currency === 'USD' ? 'is-active' : ''}>$ USD</span>
          </button>
          <a href="#booking" className="btn btn-primary" onClick={() => setOpen(false)}>Book Appointment</a>
        </div>
      )}
    </header>
  );
}
