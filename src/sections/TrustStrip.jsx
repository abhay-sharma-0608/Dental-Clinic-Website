import { ShieldCheck, Award, Languages, Clock3 } from 'lucide-react';
import './TrustStrip.css';

const BADGES = [
  { icon: ShieldCheck, label: 'NABH-accredited facility' },
  { icon: Award, label: 'ISO 9001:2015 certified' },
  { icon: Languages, label: 'Care in 6 languages' },
  { icon: Clock3, label: 'Same-day emergency slots' },
];

export default function TrustStrip() {
  return (
    <div className="trust">
      <div className="wrap trust__row">
        {BADGES.map(({ icon: Icon, label }) => (
          <div className="trust__item" key={label}>
            <Icon size={18} strokeWidth={1.6} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
