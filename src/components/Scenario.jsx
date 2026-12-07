import { useState } from 'react';
import { scenarioFeedback } from '../data/content.jsx';

/**
 * Scenario
 *
 * Classroom scenario check: pick the service desk's first priority when the
 * whole science block loses Wi-Fi, with immediate right/wrong feedback.
 * @returns {JSX.Element}
 */
export default function Scenario() {
  const [answered, setAnswered] = useState(null);

  return (
    <div className="scenario" id="scenario">
      <p className="mono qcard__prompt">CLASSROOM SCENARIO — 09:05, MONDAY</p>
      <h3>The Wi-Fi is down in the whole science block. 200 students can't log in.</h3>
      <p>
        What is the <strong>first</strong> priority for the service desk?
      </p>
      <div className="scenario-btns">
        <button onClick={() => setAnswered('root')}>Find the root cause first</button>
        <button onClick={() => setAnswered('restore')}>Restore the service ASAP</button>
        <button onClick={() => setAnswered('punish')}>Find who caused it</button>
      </div>
      {answered && (
        <div
          className={`feedback feedback--show feedback--${scenarioFeedback[answered].tone}`}
          aria-live="polite"
        >
          {scenarioFeedback[answered].body}
        </div>
      )}
    </div>
  );
}
