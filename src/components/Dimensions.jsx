import SectionHead from './SectionHead.jsx';
import Principles from './Principles.jsx';
import { dimensions } from '../data/content.jsx';

/**
 * Dimensions
 *
 * Section 04: the Four Dimensions of service management, followed by the
 * 7 Guiding Principles.
 * @returns {JSX.Element}
 */
export default function Dimensions() {
  return (
    <section className="section" id="dimensions">
      <SectionHead
        num="04"
        variant="blue"
        title="Four Dimensions — Never Just Technology"
        subtitle="Every ITIL service must balance all four. Miss one and the service fails in the real world."
      />
      <div className="grid-4">
        {dimensions.map((d) => (
          <div className={`card card--${d.cardClass}`} key={d.title}>
            <div className="num-big">{d.num}</div>
            <h3>{d.title}</h3>
            <p>{d.body}</p>
          </div>
        ))}
      </div>

      <Principles />
    </section>
  );
}
