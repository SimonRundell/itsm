import { principles } from '../data/content.jsx';

/**
 * Principles
 *
 * The 7 Guiding Principles grid, with a closing "in class" prompt card.
 * @returns {JSX.Element}
 */
export default function Principles() {
  return (
    <>
      <h3 className="principles-heading">The 7 Guiding Principles — ITIL's mindset</h3>
      <div className="grid-3">
        {principles.map((p) => (
          <div className="principle" key={p.title}>
            <b>{p.title}</b>
            <span>{p.body}</span>
          </div>
        ))}
        <div className="principle principle--callout">
          <b>In class →</b>
          <span>Pick one principle and give a college IT example. That's a classic Merit-level discussion point.</span>
        </div>
      </div>
    </>
  );
}
