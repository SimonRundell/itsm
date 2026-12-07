import { useState } from 'react';
import SectionHead from './SectionHead.jsx';
import { relationData } from '../data/content.jsx';

const VIEWS = [
  { key: 'exam', label: 'For your assessment' },
  { key: 'work', label: 'In a real workplace' },
  { key: 'wrong', label: 'Common mistakes ✕' },
];

/**
 * Relation
 *
 * Section 02: toggles between three viewpoints on how ITSM and ITIL
 * interrelate, plus the nested-box diagram.
 * @returns {JSX.Element}
 */
export default function Relation() {
  const [view, setView] = useState('exam');
  const active = relationData[view];

  return (
    <section className="section" id="relation">
      <SectionHead
        num="02"
        variant="teal"
        title="How They Interrelate"
        subtitle="ITIL sits inside ITSM. ITSM is bigger — ITIL is one way (the most widely used way) to do it."
      />

      <div className="toggle-row" role="group" aria-label="View selector">
        {VIEWS.map((v) => (
          <button
            key={v.key}
            className="toggle-btn"
            aria-pressed={view === v.key}
            onClick={() => setView(v.key)}
          >
            {v.label}
          </button>
        ))}
      </div>
      <div className="panel" aria-live="polite">
        <h3>{active.title}</h3>
        {active.body}
      </div>

      <div className="relation">
        <div className="outer">
          <span className="outer-label">Outer box = ITSM — Everything you manage</span>
          <p className="outer__intro">
            Strategy, service desk, support teams, tools, suppliers, budgets, SLAs, customer relationships —
            the whole job of running IT as a service.
          </p>
          <div className="inner">
            <h4>Inner box = ITIL — Guidance you apply inside it</h4>
            <p>
              Service Value System • Service Value Chain • Guiding Principles • Practices for incidents,
              problems, change and more.
            </p>
            <div className="chips">
              <span className="chip">Incident Management</span>
              <span className="chip">Problem Management</span>
              <span className="chip">Change Enablement</span>
              <span className="chip">Service Desk</span>
              <span className="chip">Continual Improvement</span>
              <span className="chip">+ 29 more practices</span>
            </div>
          </div>
          <p className="outer__note">
            Other frameworks can also sit inside ITSM — e.g. COBIT, ISO/IEC 20000, Agile / DevOps ways of
            working. ITIL does not own ITSM.
          </p>
        </div>
        <p className="relation-note">
          KEY POINT: You can do ITSM without ITIL. You cannot &ldquo;do ITIL&rdquo; without doing ITSM — ITIL
          only makes sense when you are managing services.
        </p>
      </div>
    </section>
  );
}
