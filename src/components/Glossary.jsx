import SectionHead from './SectionHead.jsx';
import { glossary } from '../data/content.jsx';

/**
 * Glossary
 *
 * Key-term definitions for quick revision.
 * @returns {JSX.Element}
 */
export default function Glossary() {
  return (
    <section className="section">
      <SectionHead
        num="§"
        title="Glossary — Say It Like You Mean It"
        subtitle="Tap through these terms until you can define each without looking."
      />
      <div className="glossary">
        {glossary.map((g) => (
          <div className="term" key={g.term}>
            <b>{g.term}</b>
            <span>{g.body}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
