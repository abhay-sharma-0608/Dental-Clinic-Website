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
    img: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?fm=jpg&q=80&w=600&h=320&fit=crop&auto=format&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGRlbnRhbCUyMGNsaW5pY3xlbnwwfHwwfHx8MA%3D%3D',
    imgAlt: 'Dentist performing a routine check-up',
  },
  {
    icon: ToothIcon,
    title: 'Dental Implants',
    desc: 'Titanium implants placed and restored by the same team, with a guided plan for multi-tooth cases.',
    from: 25000,
    unit: 'implant',
    img: 'https://images.unsplash.com/photo-1657470179447-0f5aa16daa91?fm=jpg&q=80&w=600&h=320&fit=crop&auto=format&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZGVudGFsJTIwY2xpbmljfGVufDB8fDB8fHww',
    imgAlt: 'Dentist working on a patient',
  },
  {
    icon: Sparkles,
    title: 'Cosmetic Smile Makeover',
    desc: 'Porcelain veneers, bonding and contouring, planned with a digital preview before any prep work.',
    from: 15000,
    unit: 'tooth',
    img: 'https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2?fm=jpg&q=80&w=600&h=320&fit=crop&auto=format&ixlib=rb-4.1.0',
    imgAlt: 'Beautiful smile after cosmetic treatment',
  },
  {
    icon: Activity,
    title: 'Root Canal Treatment',
    desc: 'Single-visit endodontic treatment under rotary instrumentation, finished with a protective crown.',
    from: 3500,
    unit: 'tooth',
    img: 'https://images.unsplash.com/photo-1643660526741-094639fbe53a?fm=jpg&q=80&w=600&h=320&fit=crop&auto=format&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGVudGFsJTIwY2xpbmljfGVufDB8fDB8fHww',
    imgAlt: 'Dental chair and treatment room',
  },
  {
    icon: Layers,
    title: 'Full Mouth Rehabilitation',
    desc: 'A staged plan combining implants, crowns and bite correction for patients restoring an entire arch.',
    from: 180000,
    unit: 'arch',
    img: 'https://images.unsplash.com/photo-1643660527098-559f89e45a92?fm=jpg&q=80&w=600&h=320&fit=crop&auto=format&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGRlbnRhbCUyMGNsaW5pY3xlbnwwfHwwfHx8MA%3D%3D',
    imgAlt: 'Dental room with chair and monitor',
  },
  {
    icon: ToothIcon,
    title: 'Orthodontics & Aligners',
    desc: 'Metal, ceramic or clear aligner systems tracked remotely once you are back home.',
    from: 35000,
    unit: 'full course',
    img: 'https://images.unsplash.com/photo-1570612861542-284f4c12e75f?fm=jpg&q=80&w=600&h=320&fit=crop&auto=format&ixlib=rb-4.1.0',
    imgAlt: 'Clear aligner orthodontic treatment',
  },
  {
    icon: Baby,
    title: 'Pediatric Dentistry',
    desc: 'A gentler chair, shorter visits and sealants built around a child\u2019s first decade of teeth.',
    from: 600,
    unit: 'visit',
    img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?fm=jpg&q=80&w=600&h=320&fit=crop&auto=format&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZGVudGFsJTIwY2xpbmljfGVufDB8fDB8fHww',
    imgAlt: 'Dentist with patient in clinic',
  },
  {
    icon: Sun,
    title: 'Teeth Whitening',
    desc: 'In-chair whitening with take-home trays for touch-ups once you\u2019re back in your own time zone.',
    from: 6000,
    unit: 'session',
    img: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?fm=jpg&q=80&w=600&h=320&fit=crop&auto=format&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGVudGFsJTIwY2xpbmljfGVufDB8fDB8fHww',
    imgAlt: 'Modern dental chair for whitening treatment',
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
