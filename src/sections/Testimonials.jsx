import { useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import './Testimonials.css';

const REVIEWS = [
  {
    name: 'Priya Rattan',
    place: 'Ludhiana, India',
    rating: 5,
    procedure: 'Root canal',
    quote: 'Walked in on a Saturday with a flare-up and walked out same evening with the canal done and a temporary crown. Clear pricing before any work started.',
  },
  {
    name: 'James Okafor',
    place: 'Manchester, UK',
    rating: 5,
    procedure: 'Full mouth implants',
    quote: 'I had a video consult first, a fixed quote within two days, and the whole multi-stage plan was explained step by step before I committed to anything.',
  },
  {
    name: 'Amandeep Sandhu',
    place: 'Toronto, Canada',
    rating: 5,
    procedure: 'Smile makeover',
    quote: 'I had wanted veneers for years and kept putting it off over cost worries. The digital preview before any prep work made the decision easy.',
  },
  {
    name: 'Fatima Al-Sayed',
    place: 'Dubai, UAE',
    rating: 4,
    procedure: 'Clear aligners',
    quote: 'My coordinator checks in over video every three weeks to track the aligner progress. Felt looked after well past the appointment itself.',
  },
  {
    name: 'Karan Mehta',
    place: 'Chandigarh, India',
    rating: 5,
    procedure: 'Pediatric checkup',
    quote: 'My daughter is terrified of dentists, but the staff slowed right down for her. First visit in years without tears in the car after.',
  },
  {
    name: 'Sarah Kingston',
    place: 'Sydney, Australia',
    rating: 5,
    procedure: 'Dental implants',
    quote: 'Every cost was written down before I agreed to anything, and the team stuck to it exactly. The implant has held up two years on.',
  },
];

function initials(name) {
  return name.split(' ').map((p) => p[0]).slice(0, 2).join('');
}

export default function Testimonials() {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    const node = trackRef.current;
    if (!node) return;
    node.scrollBy({ left: dir * (node.clientWidth * 0.85), behavior: 'smooth' });
  };

  return (
    <section id="reviews" className="section reviews">
      <div className="wrap">
        <Reveal className="reviews__head">
          <div>
            <p className="eyebrow">Reviews</p>
            <h2>Patients, near and far.</h2>
          </div>
          <div className="reviews__nav">
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous reviews">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Next reviews">
              <ChevronRight size={20} />
            </button>
          </div>
        </Reveal>

        <div className="reviews__track" ref={trackRef}>
          {REVIEWS.map((r) => (
            <article className="review-card" key={r.name}>
              <div className="review-card__stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < r.rating ? 'var(--coral)' : 'none'}
                    stroke="var(--coral)"
                  />
                ))}
              </div>
              <p className="review-card__quote">&ldquo;{r.quote}&rdquo;</p>
              <div className="review-card__person">
                <span className="review-card__avatar">{initials(r.name)}</span>
                <div>
                  <p className="review-card__name">{r.name}</p>
                  <p className="review-card__place">{r.place} · {r.procedure}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
