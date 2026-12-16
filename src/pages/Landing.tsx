import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { version } from '../../package.json';
import './landing.css';

export default function Landing() {
  const { login } = useAuth();

  return (
    <div className="type-landing">
      <header className="type-bar">
        <div className="type-brand"><span aria-hidden="true">T<span>_</span></span> TypeNado</div>
        <span className="type-version">v{version}</span>
      </header>
      <main className="type-main">
        <section className="type-hero" aria-labelledby="type-title">
          <div className="type-copy">
            <p className="type-tag">01 / THE 60-SECOND TYPING TEST</p>
            <h1 id="type-title">Find your <em>typing pace.</em></h1>
            <p className="type-lede">One minute, a stream of words, and two numbers that tell you how you did: words per minute and accuracy.</p>
            <div className="type-actions">
              <button type="button" onClick={login}>Start typing <span aria-hidden="true">↵</span></button>
              <Link to="/learn-more">How it works</Link>
            </div>
          </div>
          <figure className="type-sample" aria-label="Illustrated example of a typing test">
            <div className="type-sample-bar"><span><i /> TEST PREVIEW</span><span>60 SEC</span></div>
            <div className="type-sample-text" aria-hidden="true"><strong>small steps</strong><span className="type-cursor" /> make steady progress one word at a time</div>
            <figcaption className="type-sample-metrics">
              <span><b>62</b> WPM</span><span><b>98%</b> ACCURACY</span><span>Example result</span>
            </figcaption>
          </figure>
        </section>
        <section aria-label="Using TypeNado" className="type-guide">
          <div><span>01</span><h2>Begin with a word</h2><p>Start typing when you're ready. The timer starts with you.</p></div>
          <div><span>02</span><h2>Read your result</h2><p>See your speed and accuracy as you type.</p></div>
          <div><span>03</span><h2>Try again</h2><p>Use <kbd>Esc</kbd> to reset a test and take another run.</p></div>
        </section>
      </main>
    </div>
  );
}
