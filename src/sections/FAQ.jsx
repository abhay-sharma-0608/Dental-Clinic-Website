import { useState } from 'react';
import { Plus } from 'lucide-react';
import Reveal from '../components/Reveal';
import './FAQ.css';

const FAQS = [
  {
    q: 'Can I get a firm price before I come in?',
    a: 'Yes. Send X-rays or photos through the booking form, or book a video consult, and our specialists review them ahead of time. You leave that call with a written quote that holds unless something changes once we examine you in person.',
  },
  {
    q: 'Do you take insurance or offer EMI?',
    a: 'We bill directly with most major insurers and offer no-cost EMI on treatments above ₹20,000 through our partner banks. Bring your policy card or ask the front desk and we will check coverage before any work begins.',
  },
  {
    q: 'Is the team comfortable working in English?',
    a: 'Yes — every clinician and coordinator works fluently in English, alongside Hindi and Punjabi, so consultations and aftercare instructions are never lost in translation.',
  },
  {
    q: 'What should I expect at my first visit?',
    a: 'A full exam, digital X-rays if needed, and a conversation about what you want before anything is recommended. Most first visits run 30 to 45 minutes, and you leave with a written plan rather than a verbal one.',
  },
  {
    q: 'Do you see dental emergencies?',
    a: 'Same-day emergency slots are held open every day we are open. Call ahead if you can, but walk-ins for pain, swelling, or a broken tooth are accommodated.',
  },
  {
    q: 'How far in advance should I book?',
    a: 'A few days ahead is comfortable for most single-procedure visits. Full mouth rehabilitation or multi-stage implant cases are easier to plan with two to three weeks notice so visits can be sequenced properly.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section faq">
      <div className="wrap faq__grid">
        <Reveal as="div" className="faq__intro">
          <p className="eyebrow">Questions</p>
          <h2>Before you write in.</h2>
          <p>
            Can&rsquo;t find your question here? The booking form has a notes
            field, or you can write to us directly.
          </p>
          <a href="mailto:care@meridiandental.example" className="faq__email">
            care@meridiandental.example
          </a>
        </Reveal>

        <div className="faq__list">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq__item ${isOpen ? 'is-open' : ''}`} key={item.q}>
                <button
                  type="button"
                  className="faq__q"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <Plus size={18} className="faq__icon" />
                </button>
                <div className="faq__a-wrap">
                  <p className="faq__a">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
