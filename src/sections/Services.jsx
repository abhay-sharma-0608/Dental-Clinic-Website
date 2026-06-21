import {
  Stethoscope, Sparkles, Activity, Baby, Sun, Layers,
} from 'lucide-react';
import ToothIcon from '../components/ToothIcon';
import Reveal from '../components/Reveal';
import { useCurrency } from '../context/CurrencyContext';
import './Services.css';

const SERVICES = [
  {
    icon: Stethoscope,
    title: 'General & Preventive Care',
    desc: 'Check-ups, cleaning, fillings and digital X-rays to keep small issues from becoming big ones.',
    from: 800,
    unit: 'visit',
  },
  {
    icon: ToothIcon,
    title: 'Dental Implants',
    desc: 'Titanium implants placed and restored by the same team, with a guided plan for multi-tooth cases.',
    from: 25000,
    unit: 'implant',
  },
  {
    icon: Sparkles,
    title: 'Cosmetic Smile Makeover',
    desc: 'Porcelain veneers, bonding and contouring, planned with a digital preview before any prep work.',
    from: 15000,
    unit: 'tooth',
  },
  {
    icon: Activity,
    title: 'Root Canal Treatment',
    desc: 'Single-visit endodontic treatment under rotary instrumentation, finished with a protective crown.',
    from: 3500,
    unit: 'tooth',
  },
  {
    icon: Layers,
    title: 'Full Mouth Rehabilitation',
    desc: 'A staged plan combining implants, crowns and bite correction for patients restoring an entire arch.',
    from: 180000,
    unit: 'arch',
  },
  {
    icon: ToothIcon,
    title: 'Orthodontics & Aligners',
    desc: 'Metal, ceramic or clear aligner systems tracked remotely once you are back home.',
    from: 35000,
    unit: 'full course',
  },
  {
    icon: Baby,
    title: 'Pediatric Dentistry',
    desc: 'A gentler chair, shorter visits and sealants built around a child\u2019s first decade of teeth.',
    from: 600,
    unit: 'visit',
  },
  {
    icon: Sun,
    title: 'Teeth Whitening',
    desc: 'In-chair whitening with take-home trays for touch-ups once you\u2019re back in your own time zone.',
    from: 6000,
    unit: 'session',
  },
];

export default function Services() {
  const { format, currency } = useCurrency();

  return (
    <section id="services" className="section services">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Treatments</p>
          <div className="services__head">
            <h2>One price list, shown in your currency.</h2>
            <p className="services__sub">
              Every estimate below is a starting price for the procedure on
              its own. Your consultation ends with a written quote
              specific to your case — toggle {currency === 'INR' ? '$ USD' : '₹ INR'} in
              the top bar any time.
            </p>
          </div>
        </Reveal>

        <div className="services__grid">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal as="article" className="service-card" delay={i * 40} key={s.title}>
                <div className="service-card__icon">
                  <Icon size={22} strokeWidth={1.6} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="service-card__price">
                  <span className="service-card__from">from</span>
                  <span className="service-card__amount">{format(s.from)}</span>
                  <span className="service-card__unit">/ {s.unit}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
