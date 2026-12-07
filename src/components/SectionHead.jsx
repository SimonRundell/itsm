/**
 * SectionHead
 *
 * Numbered banner used at the top of every page section.
 *
 * @param {Object} props
 * @param {string} props.num - Section number label, e.g. "01" or "§".
 * @param {'yellow'|'teal'|'coral'|'blue'} [props.variant] - Accent colour for the number chip.
 * @param {string} props.title
 * @param {string} props.subtitle
 * @returns {JSX.Element}
 */
export default function SectionHead({ num, variant, title, subtitle }) {
  return (
    <div className={['sec-head', variant && `sec-head--${variant}`].filter(Boolean).join(' ')}>
      <div className="sec-num">{num}</div>
      <div className="sec-head__text">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}
