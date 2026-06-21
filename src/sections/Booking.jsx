import { useState } from 'react';
import { CalendarCheck, MapPin } from 'lucide-react';
import ToothIcon from '../components/ToothIcon';
import Reveal from '../components/Reveal';
import './Booking.css';

const PROCEDURES = [
  'General check-up & cleaning',
  'Dental implant',
  'Cosmetic smile makeover',
  'Root canal treatment',
  'Full mouth rehabilitation',
  'Orthodontics / aligners',
  'Pediatric dentistry',
  'Teeth whitening',
  'Not sure yet — advise me',
];

function makeReference() {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 899999);
  return `MDS-${year}-${rand}`;
}

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState('');
  const [form, setForm] = useState({
    name: '', email: '', phone: '', city: '', procedure: PROCEDURES[0], date: '', notes: '',
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setReference(makeReference());
    setSubmitted(true);
  };

  return (
    <section id="booking" className="section booking">
      <div className="wrap">
        <Reveal className="booking__head">
          <p className="eyebrow">Book an appointment</p>
          <h2>One short form to request your slot.</h2>
          <p className="booking__sub">
            Every request reaches the same coordinator desk. You will hear
            back by email within one business day with a confirmed slot,
            or a quick video consult first if that&rsquo;s easier.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="ticket">
            <div className="ticket__main">
              {!submitted ? (
                <form onSubmit={handleSubmit}>
                  <div className="ticket__grid">
                    <label className="ticket__field">
                      <span className="ticket__label">Full name</span>
                      <input required value={form.name} onChange={update('name')} placeholder="Your name" />
                    </label>

                    <label className="ticket__field">
                      <span className="ticket__label">Email</span>
                      <input required type="email" value={form.email} onChange={update('email')} placeholder="you@email.com" />
                    </label>

                    <label className="ticket__field">
                      <span className="ticket__label">Phone, with country code</span>
                      <input required value={form.phone} onChange={update('phone')} placeholder="+1 / +44 / +91 ..." />
                    </label>

                    <label className="ticket__field">
                      <span className="ticket__label">City</span>
                      <input required value={form.city} onChange={update('city')} placeholder="e.g. Ludhiana or London" />
                    </label>

                    <label className="ticket__field">
                      <span className="ticket__label">Procedure</span>
                      <select value={form.procedure} onChange={update('procedure')}>
                        {PROCEDURES.map((p) => <option key={p}>{p}</option>)}
                      </select>
                    </label>

                    <label className="ticket__field">
                      <span className="ticket__label">Preferred date</span>
                      <input type="date" value={form.date} onChange={update('date')} />
                    </label>
                  </div>

                  <label className="ticket__field ticket__field--full">
                    <span className="ticket__label">Anything we should know</span>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={update('notes')}
                      placeholder="Previous treatment history, specific concerns, preferred appointment times..."
                    />
                  </label>

                  <button type="submit" className="btn btn-primary ticket__submit">
                    <CalendarCheck size={18} />
                    Confirm appointment request
                  </button>
                </form>
              ) : (
                <div className="ticket__confirm">
                  <p className="eyebrow" style={{ color: 'var(--coral)' }}>Request received</p>
                  <h3>Thanks, {form.name.split(' ')[0] || 'there'}.</h3>
                  <p>
                    Your reference is <strong>{reference}</strong>. A coordinator
                    will email <strong>{form.email}</strong> within one business
                    day to confirm your {form.procedure.toLowerCase()} slot
                    {form.date ? ` around ${form.date}` : ''}.
                  </p>
                  <button type="button" className="btn btn-ghost" onClick={() => setSubmitted(false)}>
                    Submit another request
                  </button>
                </div>
              )}
            </div>

            <div className="ticket__stub">
              <div className="ticket__stub-route">
                <ToothIcon size={26} strokeWidth={1.4} className="ticket__stub-icon" />
                <div>
                  <span className="ticket__stub-tag">Appointment slip</span>
                  <span className="ticket__stub-value">{form.name || 'Your name here'}</span>
                </div>
              </div>

              <div className="ticket__stub-row">
                <span className="ticket__stub-tag">Procedure</span>
                <span className="ticket__stub-value ticket__stub-value--small">{form.procedure}</span>
              </div>

              <div className="ticket__stub-row">
                <span className="ticket__stub-tag">Preferred date</span>
                <span className="ticket__stub-value ticket__stub-value--small">{form.date || 'flexible'}</span>
              </div>

              <div className="ticket__stub-foot">
                <MapPin size={14} />
                Civil Lines, Ludhiana — Punjab, India
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
