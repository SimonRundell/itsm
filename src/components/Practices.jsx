import { useState } from 'react';
import SectionHead from './SectionHead.jsx';
import Scenario from './Scenario.jsx';
import { practices } from '../data/content.jsx';

/**
 * Practices
 *
 * Section 05: accordion of six key ITIL practices (one open at a time),
 * followed by a classroom scenario check.
 * @returns {JSX.Element}
 */
export default function Practices() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section" id="practices">
      <SectionHead
        num="05"
        variant="yellow"
        title="Key Practices — Tap to Pop Open"
        subtitle="ITIL 4 has 34 practices. These six come up most in Unit 14. Know the difference between Incident and Problem cold."
      />
      <div>
        {practices.map((p, i) => {
          const isOpen = openIndex === i;
          return (
            <div className={['practice', isOpen && 'practice--open'].filter(Boolean).join(' ')} key={p.name}>
              <button
                className="practice-head"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
              >
                <span>
                  {i + 1}. {p.name} — <span className="practice-head__tag">{p.tag}</span>
                </span>
                <span className="plus">{isOpen ? '−' : '+'}</span>
              </button>
              <div className="practice-body">{p.body}</div>
            </div>
          );
        })}
      </div>

      <Scenario />
    </section>
  );
}
