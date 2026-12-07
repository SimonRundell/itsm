import SectionHead from './SectionHead.jsx';

/**
 * BigIdea
 *
 * Section 01: the headline ITSM-vs-ITIL distinction, plus the driving/Highway
 * Code analogy and a one-sentence exam answer.
 * @returns {JSX.Element}
 */
export default function BigIdea() {
  return (
    <section className="section" id="big-idea">
      <SectionHead
        num="01"
        variant="yellow"
        title="The Big Idea — Don't Mix Them Up"
        subtitle="Examiners and assessors love this distinction. Learn it word-for-word."
      />

      <div className="duo">
        <article className="bigcard bigcard--itsm">
          <h3>ITSM</h3>
          <div className="bigcard__full">IT Service Management</div>
          <p>
            <strong>The discipline itself.</strong> Everything an organisation does to design, deliver,
            manage and improve IT services so they meet customer needs and create value.
          </p>
          <ul>
            <li>
              It is a <strong>practice / approach</strong> — not a book or a certificate
            </li>
            <li>
              Focus: the <strong>customer, the service, and value</strong>
            </li>
            <li>Covers people, processes, technology &amp; partners</li>
            <li>Every service provider does ITSM — well or badly</li>
          </ul>
        </article>
        <div className="vs" aria-hidden="true">
          <span>+</span>
        </div>
        <article className="bigcard bigcard--itil">
          <h3>ITIL</h3>
          <div className="bigcard__full">Information Technology Infrastructure Library</div>
          <p>
            <strong>The best-practice framework.</strong> A published set of guidance, concepts and
            practices that tells you <em>how</em> to do ITSM well. Current version: <strong>ITIL 4</strong>.
          </p>
          <ul>
            <li>
              It is a <strong>framework / guidance</strong> — owned by PeopleCert
            </li>
            <li>
              Focus: <strong>value co-creation</strong> through services
            </li>
            <li>Gives you the Service Value System &amp; 34 practices</li>
            <li>
              You <strong>adopt and adapt</strong> it — you don't install it
            </li>
          </ul>
        </article>
      </div>

      <div className="analogy" aria-label="Analogy">
        <div>
          <b>🚗 Driving = ITSM</b>
          <p>Driving is the activity. You can do it with no manual at all.</p>
        </div>
        <div>
          <b>📘 Highway Code = ITIL</b>
          <p>
            The Highway Code doesn't drive the car. It gives proven rules so everyone drives safely and
            consistently.
          </p>
        </div>
        <div>
          <b>✅ Together</b>
          <p>Good ITSM, guided by ITIL, = reliable services customers actually value.</p>
        </div>
      </div>
      <p className="kicker big-idea__takeaway">
        One-sentence answer for your assignment: &ldquo;ITSM is the management of IT services; ITIL is a
        framework of best practice used to implement ITSM.&rdquo;
      </p>
    </section>
  );
}
