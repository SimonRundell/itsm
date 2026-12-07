/**
 * Footer
 *
 * Page footer: course attribution, trademark note, and the CC BY-NC-SA 4.0
 * licence badge with a link to the full terms.
 * @returns {JSX.Element}
 */
export default function Footer() {
  return (
    <footer>
      <span>
        Built for BTEC Level 3 Unit 14: IT Service Delivery — ITSM &amp; ITIL. ITIL® is a registered trade
        mark of PeopleCert. This is a teaching summary — always check the current Unit 14 specification and
        your tutor's assignment brief for exact criteria.
      </span>
      <a
        className="footer__licence"
        href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src="/CC_BY_NC_SA.png" alt="Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International licence" />
        CC BY-NC-SA 4.0<span className="sr-only"> (opens in new tab)</span>
      </a>
    </footer>
  );
}
