import { useState } from 'react';
import SectionHead from './SectionHead.jsx';
import { quiz, resultMessage } from '../data/content.jsx';

/**
 * Quiz
 *
 * Section 07: 8-question self-check quiz with instant feedback, a running
 * score and progress bar, and a final result with a retake option. Nothing
 * is persisted — this is for learning, not tracking.
 * @returns {JSX.Element}
 */
export default function Quiz() {
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const done = qi >= quiz.length;
  const item = !done ? quiz[qi] : null;

  /**
   * Records the chosen option for the current question, scores it once.
   * @param {number} idx - Index of the option the student picked.
   */
  function handleAnswer(idx) {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === item.a) setScore((s) => s + 1);
  }

  function handleNext() {
    setSelected(null);
    setQi((n) => n + 1);
  }

  function handleRestart() {
    setQi(0);
    setScore(0);
    setSelected(null);
  }

  return (
    <section className="section" id="quiz">
      <SectionHead
        num="07"
        variant="coral"
        title="Check Yourself — 8 Questions"
        subtitle="Instant feedback. No score is saved — this is for learning, not tracking."
      />
      <div className="quiz-meta">
        <span className="mono">{done ? 'COMPLETE' : `QUESTION ${qi + 1} / ${quiz.length}`}</span>
        <span className="mono">
          {done ? `SCORE: ${score} / ${quiz.length}` : `SCORE: ${score}`}
        </span>
        <div className="progress" aria-hidden="true">
          <i style={{ width: `${done ? 100 : (qi / quiz.length) * 100}%` }} />
        </div>
      </div>

      <div className="qcard">
        {done ? (
          <>
            <p className="mono quiz-result__prompt">YOUR RESULT</p>
            <div className="score-big">
              {score} / {quiz.length}
            </div>
            <p className="quiz-result__message">{resultMessage(score)}</p>
            <button className="btn btn--teal" onClick={handleRestart}>
              ↻ Retake quiz
            </button>
          </>
        ) : (
          <>
            <p className="mono qcard__prompt">TAP AN ANSWER</p>
            <h3>{item.q}</h3>
            <div className="opts">
              {item.opts.map((o, i) => {
                const isAnswered = selected !== null;
                const cls = [
                  'opt',
                  isAnswered && i === item.a && 'opt--correct',
                  isAnswered && i === selected && i !== item.a && 'opt--wrong',
                ]
                  .filter(Boolean)
                  .join(' ');
                return (
                  <button key={o} className={cls} disabled={isAnswered} onClick={() => handleAnswer(i)}>
                    {String.fromCharCode(65 + i)}. {o}
                    {isAnswered && i === item.a && <span className="sr-only"> (correct answer)</span>}
                    {isAnswered && i === selected && i !== item.a && (
                      <span className="sr-only"> (your answer, incorrect)</span>
                    )}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <div className={`qfeedback qfeedback--show ${selected === item.a ? 'qfeedback--good' : 'qfeedback--bad'}`}>
                {selected === item.a ? '✓ CORRECT. ' : '✕ NOT QUITE. '}
                {item.why}
                <div className="qfeedback__next">
                  <button className="btn btn--black" onClick={handleNext}>
                    {qi === quiz.length - 1 ? 'See my result →' : 'Next question →'}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
