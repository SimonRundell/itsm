/**
 * Hero
 *
 * Page banner: title, lead-in copy and jump-to links.
 * @returns {JSX.Element}
 */
export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-badges">
        <span className="badge badge--black">Unit 14</span>
        <span className="badge">IT Service Delivery</span>
        <span className="badge">Level 3</span>
      </div>
      <h1>
        ITSM <span>&amp; ITIL</span>
      </h1>
      <p className="hero__lead">
        One is what you <u>do</u>. The other is how experts say to <u>do it well</u>. Tap the blocks, work
        the value chain, then test yourself.
      </p>
      <div className="hero-actions">
        <a className="btn btn--black" href="#big-idea">
          Start: The Big Idea ↓
        </a>
        <a className="btn btn--teal" href="#quiz">
          Jump to Quiz
        </a>
        <a className="btn" href="#practices">
          Key Practices
        </a>
      </div>
    </header>
  );
}
