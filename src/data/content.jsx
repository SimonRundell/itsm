/**
 * Static teaching content for the ITSM vs ITIL page (BTEC L3 Unit 14).
 * Extracted from the original itsm.html so components stay data-driven.
 */

export const relationData = {
  exam: {
    title: 'For your assessment',
    body: (
      <>
        <p>
          <strong>Say it like this:</strong> ITSM is the overall approach to managing IT services. ITIL
          provides the structured best-practice guidance — the Service Value System, value chain and
          practices — that an organisation adopts and adapts to carry out ITSM effectively.
        </p>
        <p>
          <strong>Evidence to add:</strong> name a practice (e.g. Incident Management), explain what it
          does, and show the benefit to service delivery (faster restoration, happier users, fewer repeat
          faults).
        </p>
      </>
    ),
  },
  work: {
    title: 'In a real workplace',
    body: (
      <>
        <p>
          A service desk team <strong>does ITSM every day</strong>: logging tickets, hitting SLAs,
          escalating faults. When the manager redesigns the process using <strong>ITIL guidance</strong> —
          adding problem management so repeat Wi-Fi faults stop happening — that is ITIL improving ITSM in
          action.
        </p>
        <p>
          Tools like service desk software don't make you &lsquo;ITIL-compliant&rsquo; on their own. People
          + process + technology together do.
        </p>
      </>
    ),
  },
  wrong: {
    title: 'Common mistakes — avoid these',
    body: (
      <p>
        ✕ <strong>&ldquo;ITSM and ITIL are the same thing.&rdquo;</strong> No — one is the discipline, the
        other is a framework for it.
        <br />✕ <strong>&ldquo;We bought ITIL software.&rdquo;</strong> No — ITIL is guidance, not a
        product.
        <br />✕ <strong>&ldquo;ITIL is a set of rules you must follow exactly.&rdquo;</strong> No — ITIL
        says adopt and adapt.
        <br />✕ <strong>&ldquo;An incident and a problem are the same.&rdquo;</strong> No — incident =
        restore now; problem = find the cause so it stops recurring.
      </p>
    ),
  },
};

export const chainData = {
  plan: {
    title: 'Plan',
    body: (
      <>
        <p>
          <strong>Purpose:</strong> Make sure everyone shares the same direction, policies and plans for
          all products and services.
        </p>
        <p>
          <strong>In college IT:</strong> deciding this year's IT strategy — e.g. move to cloud email, set
          budgets, agree priorities with senior leadership.
        </p>
      </>
    ),
  },
  improve: {
    title: 'Improve',
    body: (
      <>
        <p>
          <strong>Purpose:</strong> Continually improve products, services and practices across the whole
          value chain.
        </p>
        <p>
          <strong>In college IT:</strong> reviewing ticket data each term and fixing the top cause of
          password-reset calls with self-service reset.
        </p>
      </>
    ),
  },
  engage: {
    title: 'Engage',
    body: (
      <>
        <p>
          <strong>Purpose:</strong> Understand stakeholder needs, be transparent, and build good
          relationships with customers, users and suppliers.
        </p>
        <p>
          <strong>In college IT:</strong> student surveys, staff consultations before changing the VLE,
          regular updates during an outage.
        </p>
      </>
    ),
  },
  design: {
    title: 'Design & Transition',
    body: (
      <>
        <p>
          <strong>Purpose:</strong> Design services that meet expectations for quality, cost and time —
          then transition them into live use safely.
        </p>
        <p>
          <strong>In college IT:</strong> testing a new MIS on a small group first, training staff, then
          rolling it out at half-term, not in exam week.
        </p>
      </>
    ),
  },
  obtain: {
    title: 'Obtain / Build',
    body: (
      <>
        <p>
          <strong>Purpose:</strong> Ensure service components are available when and where needed, and
          meet agreed specifications — buy them or build them.
        </p>
        <p>
          <strong>In college IT:</strong> procuring laptops to spec, building a standard staff laptop
          image, licensing software.
        </p>
      </>
    ),
  },
  deliver: {
    title: 'Deliver & Support',
    body: (
      <>
        <p>
          <strong>Purpose:</strong> Deliver and support live services so they meet agreed specifications
          and stakeholder expectations.
        </p>
        <p>
          <strong>In college IT:</strong> the service desk, fixing incidents, fulfilling laptop requests,
          monitoring the network every day.
        </p>
      </>
    ),
  },
};

export const chainOrder = ['plan', 'improve', 'engage', 'design', 'obtain', 'deliver'];

export const chainButtons = [
  { key: 'plan', label: '1 — Plan', hint: 'Direction, policies & improvement' },
  { key: 'improve', label: '2 — Improve', hint: 'Keep getting better' },
  { key: 'engage', label: '3 — Engage', hint: 'Talk to customers & users' },
  { key: 'design', label: '4 — Design & Transition', hint: 'Build it right, launch it safely' },
  { key: 'obtain', label: '5 — Obtain / Build', hint: 'Get or make the parts' },
  { key: 'deliver', label: '6 — Deliver & Support', hint: 'Run it day to day' },
];

export const dimensions = [
  {
    num: 1,
    cardClass: 'c1',
    title: 'Organisations & People',
    body: "Roles, skills, culture, training. A new helpdesk tool fails if staff aren't trained or don't buy in.",
  },
  {
    num: 2,
    cardClass: 'c2',
    title: 'Information & Technology',
    body: 'Apps, hardware, data, knowledge bases, monitoring tools — the tech and the information it handles.',
  },
  {
    num: 3,
    cardClass: 'c3',
    title: 'Partners & Suppliers',
    body: 'Cloud providers, ISPs, software vendors. Contracts and relationships outside your organisation.',
  },
  {
    num: 4,
    cardClass: 'c4',
    title: 'Value Streams & Processes',
    body: 'The step-by-step workflows that turn a request or an incident into an outcome for the user.',
  },
];

export const principles = [
  { title: '1. Focus on value', body: 'Everything you do must link to value for customers and the organisation.' },
  { title: '2. Start where you are', body: 'Assess what already works before ripping it out and starting again.' },
  { title: '3. Progress iteratively with feedback', body: "Small steps, check feedback, adjust — don't attempt one giant change." },
  { title: '4. Collaborate & promote visibility', body: 'Work together, share information, avoid silos and hidden work.' },
  { title: '5. Think & work holistically', body: 'See the whole service, not just your one part of it.' },
  { title: '6. Keep it simple & practical', body: 'Use the minimum steps needed. If it adds no value, cut it.' },
  { title: '7. Optimise & automate', body: "Make it efficient first, then automate it — don't automate a broken process." },
];

export const practices = [
  {
    name: 'Service Desk',
    tag: 'Single point of contact',
    body: (
      <>
        <p>
          <strong>What:</strong> The single point of contact between provider and users for incidents,
          requests, questions and communication.
        </p>
        <p>
          <strong>Why it matters:</strong> Users don't need to know who fixes what — one place to go, one
          ticket, clear updates.
        </p>
        <div className="example">
          <strong>Example:</strong> Student can't submit coursework → logs one ticket → desk triages,
          escalates to network team, keeps student updated until resolved.
        </div>
      </>
    ),
  },
  {
    name: 'Incident Management',
    tag: 'Restore it — fast',
    body: (
      <>
        <p>
          <strong>What:</strong> Minimise the negative impact of incidents by <strong>restoring normal
          service as quickly as possible</strong>.
        </p>
        <p>
          <strong>Key idea:</strong> Workaround first, root cause later. Prioritise by <strong>impact ×
          urgency = priority</strong>.
        </p>
        <div className="example">
          <strong>Example:</strong> Email down for all staff (high impact, high urgency = P1). Restart
          service / fail over first, investigate after.
        </div>
      </>
    ),
  },
  {
    name: 'Problem Management',
    tag: 'Stop it happening again',
    body: (
      <>
        <p>
          <strong>What:</strong> Reduce the likelihood and impact of incidents by identifying actual and
          potential <strong>causes</strong> and managing workarounds and known errors.
        </p>
        <p>
          <strong>Incident vs Problem:</strong> Incident = the Wi-Fi dropped (restore it). Problem = why
          does it drop every Monday at 9am? (find &amp; fix the cause).
        </p>
        <div className="example">
          <strong>Example:</strong> 14 Wi-Fi tickets in a month → problem record → faulty access point
          firmware found → patched once, tickets stop.
        </div>
      </>
    ),
  },
  {
    name: 'Change Enablement',
    tag: 'Change without chaos',
    body: (
      <>
        <p>
          <strong>What:</strong> Maximise successful changes by properly assessing risks, authorising
          changes and managing the schedule — balancing speed with safety.
        </p>
        <p>
          <strong>Types:</strong> Standard (pre-approved, low risk) • Normal (assessed) • Emergency (urgent
          fix).
        </p>
        <div className="example">
          <strong>Example:</strong> Upgrading the VLE in the summer holiday with testing and a rollback
          plan — not the night before exams.
        </div>
      </>
    ),
  },
  {
    name: 'Service Level Management',
    tag: 'Promises you can measure',
    body: (
      <>
        <p>
          <strong>What:</strong> Set clear, business-based targets for service performance and ensure
          delivery is assessed, monitored and managed against them — via <strong>SLAs</strong>.
        </p>
        <div className="example">
          <strong>Example:</strong> SLA: P1 incidents responded to in 15 minutes, restored within 4 hours.
          Monthly report shows 96% met — and what will improve the other 4%.
        </div>
      </>
    ),
  },
  {
    name: 'Continual Improvement',
    tag: 'Always get better',
    body: (
      <>
        <p>
          <strong>What:</strong> Align practices and services with changing business needs by identifying
          and pursuing improvements — using feedback, metrics and a prioritised improvement register.
        </p>
        <div className="example">
          <strong>Example:</strong> Ticket survey scores dip → review categories, rewrite help articles,
          re-measure next term. Small, iterative, with feedback.
        </div>
      </>
    ),
  },
];

export const scenarioFeedback = {
  restore: {
    tone: 'good',
    body: '✓ CORRECT — This is Incident Management. Restore the service first (workaround, reboot, failover). Finding the root cause is Problem Management — that comes after users are back online.',
  },
  root: {
    tone: 'bad',
    body: '✕ NOT FIRST — Root-cause analysis is Problem Management and it matters, but 200 students are offline right now. Restore first, investigate second.',
  },
  punish: {
    tone: 'bad',
    body: '✕ NO — Blame helps nobody and delays restoration. Log it, prioritise it, restore the service, communicate with users.',
  },
};

export const compareRows = [
  { feature: 'What it is', itsm: 'The practice of managing IT services end-to-end', itil: 'A best-practice framework / library of guidance' },
  { feature: 'Question it answers', itsm: '"What do we need to do to deliver value?"', itil: '"How should we do it, based on what works?"' },
  { feature: 'Scope', itsm: 'Broad — all service management in an organisation', itil: 'Specific — SVS, value chain, principles & practices' },
  { feature: 'Certification', itsm: "No single ITSM certificate — it's a capability", itil: 'People can be ITIL-certified (e.g. ITIL 4 Foundation)' },
  { feature: 'Flexibility', itsm: 'Organisation chooses its own approach', itil: 'Adopt & adapt — tailor ITIL to your context' },
  { feature: 'Example', itsm: 'Running the college service desk every day', itil: 'Using ITIL incident & problem practices to run it better' },
];

export const glossary = [
  { term: 'Service', body: 'Enables value co-creation by facilitating outcomes without the customer managing specific costs & risks.' },
  { term: 'Incident', body: 'An unplanned interruption or reduction in quality of a service. Goal: restore service quickly.' },
  { term: 'Problem', body: 'The cause (or potential cause) of one or more incidents. Goal: find and remove the root cause.' },
  { term: 'SLA', body: 'Service Level Agreement — documented agreement on service levels between provider and customer.' },
  { term: 'Service Desk', body: 'Single point of contact between the service provider and its users.' },
  { term: 'Continual Improvement', body: 'Ongoing activity to align practices and services with changing business needs.' },
  { term: 'Change Enablement', body: 'Balancing benefit and risk so changes are assessed, authorised and scheduled safely.' },
  { term: 'Value Stream', body: 'Series of steps an organisation takes to create and deliver products and services to consumers.' },
];

export const quiz = [
  {
    q: 'Which statement is correct?',
    opts: [
      'ITSM is a framework and ITIL is the practice',
      'ITSM is the practice of managing IT services; ITIL is a best-practice framework used to do it',
      'ITSM and ITIL are two names for the same book',
      'ITIL is software you install on a service desk',
    ],
    a: 1,
    why: 'ITSM = the discipline / what you do. ITIL = published guidance on how to do it well.',
  },
  {
    q: 'Wi-Fi drops out. The service desk reboots the access point and users are back in 10 minutes. This is an example of…',
    opts: ['Problem Management', 'Change Enablement', 'Incident Management', 'Service Level Management'],
    a: 2,
    why: 'Incident Management aims to restore normal service as quickly as possible — workaround first.',
  },
  {
    q: 'The same Wi-Fi fault has happened 12 times this term. A team is now investigating the underlying cause. This is…',
    opts: ['Incident Management', 'Problem Management', 'Engage', 'Obtain / Build'],
    a: 1,
    why: 'Problem Management finds and removes root causes and manages known errors, so incidents stop recurring.',
  },
  {
    q: 'In ITIL 4, value from a service needs BOTH utility and…',
    opts: ['Cost', 'Warranty', 'Automation', 'Certification'],
    a: 1,
    why: 'Utility = fit for purpose (what it does). Warranty = fit for use (how well it works — available, reliable, secure).',
  },
  {
    q: 'Which is NOT one of the Four Dimensions of service management?',
    opts: ['Organisations & People', 'Partners & Suppliers', 'Value Streams & Processes', 'Marketing & Branding'],
    a: 3,
    why: 'The four are: Organisations & People, Information & Technology, Partners & Suppliers, Value Streams & Processes.',
  },
  {
    q: '"Start where you are" and "Keep it simple and practical" are examples of ITIL\'s…',
    opts: ['Value chain activities', 'Guiding Principles', '34 practices', 'SLAs'],
    a: 1,
    why: 'They are two of the 7 Guiding Principles — the mindset that should shape every decision.',
  },
  {
    q: 'A documented agreement that P1 incidents will be responded to within 15 minutes is a…',
    opts: ['Problem record', 'Known error', 'SLA (Service Level Agreement)', 'Change request'],
    a: 2,
    why: 'An SLA sets agreed, measurable service levels between provider and customer.',
  },
  {
    q: 'A school wants to move its VLE upgrade to the summer holiday, with testing and a rollback plan. Which practice is most directly involved?',
    opts: ['Change Enablement', 'Service Desk', 'Continual Improvement only', 'Incident Management'],
    a: 0,
    why: 'Change Enablement assesses risk, authorises and schedules changes so benefits are realised without chaos — timing and rollback are classic change decisions.',
  },
];

/**
 * Maps a quiz score out of 8 to feedback copy.
 * @param {number} score
 * @returns {string}
 */
export function resultMessage(score) {
  if (score === 8) return 'Outstanding — distinction-level recall. Now make sure you can explain and evaluate, not just recall.';
  if (score >= 6) return 'Strong work. Re-read the feedback on any you missed, then try again.';
  if (score >= 4) return 'Getting there. Revisit sections 01–05 above, especially Incident vs Problem, then retake.';
  return 'Go back to the Big Idea and Value Chain sections, work through them slowly, then retake.';
}
