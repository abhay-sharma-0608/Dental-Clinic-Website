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
    img: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&h=320&fit=crop&auto=format',
    imgAlt: 'Dentist performing a routine check-up',
  },
  {
    icon: ToothIcon,
    title: 'Dental Implants',
    desc: 'Titanium implants placed and restored by the same team, with a guided plan for multi-tooth cases.',
    from: 25000,
    unit: 'implant',
    img: 'https://images.unsplash.com/photo-1588776814546-1ffbb26c46e2?w=600&h=320&fit=crop&auto=format',
    imgAlt: 'Dental implant procedure',
  },
  {
    icon: Sparkles,
    title: 'Cosmetic Smile Makeover',
    desc: 'Porcelain veneers, bonding and contouring, planned with a digital preview before any prep work.',
    from: 15000,
    unit: 'tooth',
    img: 'https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2?w=600&h=320&fit=crop&auto=format',
    imgAlt: 'Beautiful smile after cosmetic treatment',
  },
  {
    icon: Activity,
    title: 'Root Canal Treatment',
    desc: 'Single-visit endodontic treatment under rotary instrumentation, finished with a protective crown.',
    from: 3500,
    unit: 'tooth',
    img: 'https://images.unsplash.com/photo-1629909615957-a7296dc1cd86?w=600&h=320&fit=crop&auto=format',
    imgAlt: 'Dentist performing root canal treatment',
  },
  {
    icon: Layers,
    title: 'Full Mouth Rehabilitation',
    desc: 'A staged plan combining implants, crowns and bite correction for patients restoring an entire arch.',
    from: 180000,
    unit: 'arch',
    img: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=320&fit=crop&auto=format',
    imgAlt: 'Full mouth rehabilitation result',
  },
  {
    icon: ToothIcon,
    title: 'Orthodontics & Aligners',
    desc: 'Metal, ceramic or clear aligner systems tracked remotely once you are back home.',
    from: 35000,
    unit: 'full course',
    img: 'https://images.unsplash.com/photo-1570612861542-284f4c12e75f?w=600&h=320&fit=crop&auto=format',
    imgAlt: 'Clear aligner orthodontic treatment',
  },
  {
    icon: Baby,
    title: 'Pediatric Dentistry',
    desc: 'A gentler chair, shorter visits and sealants built around a child\u2019s first decade of teeth.',
    from: 600,
    unit: 'visit',
    img: 'https://images.unsplash.com/photo-1581278817591-f56f3f39ad50?w=600&h=320&fit=crop&auto=format',
    imgAlt: 'Child at pediatric dental appointment',
  },
  {
    icon: Sun,
    title: 'Teeth Whitening',
    desc: 'In-chair whitening with take-home trays for touch-ups once you\u2019re back in your own time zone.',
    from: 6000,
    unit: 'session',
    img: 'https://images.unsplash.com/photo-1559591937-b5a7c7bcdb1b?w=600&h=320&fit=crop&auto=format',
    imgAlt: 'Bright white smile after teeth whitening',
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
                <div className="service-card__img-wrap">
                  <img
                    src={s.img}
                    alt={s.imgAlt}
                    className="service-card__img"
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                  <div className="service-card__icon">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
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
