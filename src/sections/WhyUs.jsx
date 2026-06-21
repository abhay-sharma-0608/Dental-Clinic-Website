import {
  Stethoscope, ScanLine, HeartHandshake, CreditCard, Languages, BadgeCheck,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import './WhyUs.css';

const PERKS = [
  { icon: Stethoscope, title: 'Experienced specialists', desc: 'Every clinician is credentialed and continues training each year, not just licensed once and left.' },
  { icon: ScanLine, title: 'Modern diagnostics', desc: 'Digital scans and 3D imaging replace guesswork, so your plan is set before any drilling starts.' },
  { icon: BadgeCheck, title: 'Transparent pricing', desc: 'Every estimate is written down before treatment begins — no surprise line items at checkout.' },
  { icon: HeartHandshake, title: 'Comfort-first approach', desc: 'Sedation options and a slower pace for anxious patients, children, and long procedures alike.' },
  { icon: CreditCard, title: 'Flexible payment', desc: 'Cashless insurance billing, no-cost EMI, and card or transfer payments — whichever suits you.' },
  { icon: Languages, title: 'Multilingual care', desc: 'Front desk and chairside staff fluent in English, Hindi and Punjabi, with video consults across time zones.' },
];

const SATISFACTION = [
  { label: 'Treatment comfort', value: 96, highlight: true },
  { label: 'On-time scheduling', value: 91 },
  { label: 'Value for cost', value: 94 },
  { label: 'Would recommend us', value: 98 },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section whyus">
      <div className="wrap whyus__grid">
        <Reveal as="div">
          <p className="eyebrow">Why choose us</p>
          <h2 className="whyus__heading">
            The details that make a dental visit easy to trust.
          </h2>
          <p className="whyus__sub">
            Whether you&rsquo;re booking from down the road or from another
            country entirely, the experience is built around the same
            standards — clear pricing, modern tools, and a team that
            explains things in plain language.
          </p>

          <div className="whyus__perks">
            {PERKS.map(({ icon: Icon, title, desc }) => (
              <div className="whyus__perk" key={title}>
                <Icon size={19} strokeWidth={1.6} />
                <div>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="div" delay={120} className="whyus__chart-wrap">
          <div className="whyus__chart">
            <p className="whyus__chart-title">
              Patient satisfaction, by category
            </p>
            <div className="whyus__bars">
              {SATISFACTION.map((c) => (
                <div className="whyus__bar-row" key={c.label}>
                  <span className="whyus__bar-label">{c.label}</span>
                  <div className="whyus__bar-track">
                    <div
                      className={`whyus__bar-fill ${c.highlight ? 'is-highlight' : ''}`}
                      style={{ width: `${c.value}%` }}
                    />
                  </div>
                  <span className="whyus__bar-value">{c.value}%</span>
                </div>
              ))}
            </div>
            <p className="whyus__chart-foot">
              From anonymous post-visit surveys, refreshed every quarter.
            </p>
          </div>

          <div className="whyus__local">
            <h4>Two ways to start</h4>
            <ul>
              <li>Walk in for a same-day exam at the clinic</li>
              <li>Book a video consult first if you&rsquo;re deciding remotely</li>
              <li>Get a written quote before any treatment is confirmed</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
