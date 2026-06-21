import { CalendarCheck, ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import MeridianLines from '../components/MeridianLines';
import './Hero.css';

const STATS = [
  { value: '18', label: 'years in practice' },
  { value: '9,400+', label: 'smiles treated' },
  { value: '4.9★', label: 'average patient rating' },
  { value: 'NABH', label: '& ISO 9001 accredited' },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <MeridianLines variant="hero" className="hero__motif" />
      <div className="wrap hero__inner">
        <Reveal as="div" className="hero__copy">
          <p className="eyebrow">Ludhiana, Punjab — India</p>
          <h1 className="hero__heading">
            Dental care that feels
            <br />
            considered, not clinical.
          </h1>
          <p className="hero__sub">
            Meridian Dental Studio treats neighbours from Model Town and
            patients consulting from overseas — under the same specialists,
            the same materials, and pricing shown clearly in ₹ or $.
          </p>
          <div className="hero__actions">
            <a href="#booking" className="btn btn-primary">
              <CalendarCheck size={18} />
              Book a Consultation
            </a>
            <a href="#services" className="btn btn-ghost">
              View Treatment Costs
              <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>

        <Reveal as="div" className="hero__card" delay={120}>
          <div className="hero__card-top">
            <span className="eyebrow" style={{ color: 'var(--coral)' }}>
              Live treatment window
            </span>
            <span className="hero__card-dot" />
          </div>
          <p className="hero__card-line">
            Next available chair-side consultation
          </p>
          <p className="hero__card-time">Tomorrow, 10:30 AM IST</p>
          <p className="hero__card-foot">
            Free video consultation available before your first visit — useful
            if you&rsquo;re weighing treatment options from outside the city.
          </p>
        </Reveal>
      </div>

      <Reveal as="div" delay={200}>
        <div className="wrap hero__stats">
          {STATS.map((s) => (
            <div className="hero__stat" key={s.label}>
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
