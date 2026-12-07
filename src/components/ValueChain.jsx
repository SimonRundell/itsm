import { useState } from 'react';
import SectionHead from './SectionHead.jsx';
import { chainData, chainButtons } from '../data/content.jsx';

/**
 * ValueChain
 *
 * Section 03: the ITIL 4 Service Value Chain as six tappable blocks, plus
 * supporting cards on what a service is and how value is made of utility and
 * warranty.
 * @returns {JSX.Element}
 */
export default function ValueChain() {
  const [active, setActive] = useState('plan');
  const data = chainData[active];

  return (
    <section className="section" id="value-chain">
      <SectionHead
        num="03"
        variant="coral"
        title="ITIL 4 Service Value Chain — Tap Each Block"
        subtitle="The operating model at the heart of ITIL 4. Demand goes in, value comes out. All six activities can happen in any order."
      />
      <div className="chain">
        {chainButtons.map((b) => (
          <button
            key={b.key}
            className={`chain-btn chain-btn--${b.key}`}
            aria-pressed={active === b.key}
            onClick={() => setActive(b.key)}
          >
            {b.label}
            <small>{b.hint}</small>
          </button>
        ))}
      </div>
      <div className="panel chain__output" aria-live="polite">
        <h3>{data.title}</h3>
        {data.body}
      </div>

      <div className="grid-2 value-chain__cards">
        <div className="card card--c1">
          <span className="card__tag">Core idea</span>
          <h3>What is a service?</h3>
          <p>
            A means of enabling <strong>value co-creation</strong> by facilitating outcomes customers want,{' '}
            <strong>without</strong> the customer having to manage specific costs and risks. Example: the
            college email service lets students submit work — without them running a mail server.
          </p>
        </div>
        <div className="card card--c2">
          <span className="card__tag">Value = Utility + Warranty</span>
          <h3>Fit for purpose + Fit for use</h3>
          <p>
            <strong>Utility:</strong> does it do what I need? <strong>Warranty:</strong> does it work
            reliably, securely and when I need it? A fast laptop that crashes daily has utility but no
            warranty — so no real value.
          </p>
        </div>
      </div>
    </section>
  );
}
