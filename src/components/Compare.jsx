import SectionHead from './SectionHead.jsx';
import { compareRows } from '../data/content.jsx';

/**
 * Compare
 *
 * Section 06: head-to-head ITSM vs ITIL table (stacks on mobile), plus
 * Pass / Merit / Distinction tips for Unit 14 assignments.
 * @returns {JSX.Element}
 */
export default function Compare() {
  return (
    <section className="section" id="compare">
      <SectionHead
        num="06"
        variant="teal"
        title="Head-to-Head — Copy This Into Your Notes"
        subtitle="The table to use in assignments when you need to compare and contrast."
      />
      <div className="compare" role="table" aria-label="ITSM versus ITIL comparison">
        <div className="compare-row head" role="row">
          <div role="columnheader">Feature</div>
          <div role="columnheader">ITSM</div>
          <div role="columnheader">ITIL</div>
        </div>
        {compareRows.map((row) => (
          <div className="compare-row" role="row" key={row.feature}>
            <div role="rowheader">{row.feature}</div>
            <div role="cell">{row.itsm}</div>
            <div role="cell">{row.itil}</div>
          </div>
        ))}
      </div>

      <div className="tips">
        <h3>✎ For your Unit 14 work</h3>
        <ul>
          <li>
            <strong>Pass:</strong> Describe ITSM, describe ITIL, and list key processes / practices
            accurately.
          </li>
          <li>
            <strong>Merit:</strong> Explain <em>how</em> ITIL improves ITSM — use a real scenario (incident,
            SLA breach, failed change).
          </li>
          <li>
            <strong>Distinction:</strong> Evaluate trade-offs — cost, training, bureaucracy vs. consistency,
            customer satisfaction and continual improvement. Justify recommendations.
          </li>
          <li>
            Always link back to <strong>value, the customer, and service delivery outcomes</strong> — not
            just the technology.
          </li>
        </ul>
      </div>
    </section>
  );
}
