import './App.css';
import { useState } from 'react';

function App() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const handleProDownload = (e) => {
    e.preventDefault();
    setShowPaymentModal(true);
  };

  return (
    <div className="App">
      {/* Hero Section */}
      <section className="hero">
        <h1 className="hero-title">fuck interview</h1>
        <p className="hero-tagline">Making interviews easier for real coders</p>
        <div className="cta-buttons">
          <a href="#download" className="btn btn-primary">Download Now</a>
          <a href="#features" className="btn btn-secondary">See Features</a>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="problem-solution">
        <h2>Problem</h2>
        <p>Many people know coding but struggle with live coding interviews due to anxiety, pressure, or not being good at platforms like LeetCode or Codewars. This leads to missed opportunities and unfair rejections.</p>
        <h2>Solution</h2>
        <p>fuck interview is an invisible app that helps you solve coding problems during interviews. It lets you screenshot problems, get instant solutions with explanations, and stay calm and confident—all while remaining undetectable on screen shares or recordings (Pro version).</p>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <h2>Features</h2>
        <div className="features-list">
          <div className="feature-card">
            <h3>Normal Version</h3>
            <ul>
              <li>Visible interface for demo/testing</li>
              <li>Screenshot and solve coding problems</li>
              <li>Step-by-step code explanations</li>
              <li>Try before you buy</li>
            </ul>
          </div>
          <div className="feature-card pro">
            <h3>Pro Version</h3>
            <ul>
              <li>Completely invisible interface</li>
              <li>Works during screen sharing/recording</li>
              <li>Advanced shortcuts for screenshots, moving, resizing, and scrolling</li>
              <li>Instant code solutions with detailed explanations</li>
              <li>Priority support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Shortcuts Section */}
      <section className="shortcuts">
        <h2>Keyboard Shortcuts</h2>
        <div className="shortcuts-list">
          <div className="shortcut-item">
            <span className="shortcut-key">Ctrl + H</span>
            <span className="shortcut-desc">Take screenshot of problem</span>
          </div>
          <div className="shortcut-item">
            <span className="shortcut-key">Ctrl + S</span>
            <span className="shortcut-desc">Get solution with explanation</span>
          </div>
          <div className="shortcut-item pro-only">
            <span className="shortcut-key">Ctrl + Alt + Arrows</span>
            <span className="shortcut-desc">Move window (Pro only)</span>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="download" id="download">
        <h2>Download</h2>
        <div className="download-buttons">
          <a href="/fuck_interview_normal.exe" className="btn btn-primary" download>Download Normal (Free)</a>
          <button onClick={handleProDownload} className="btn btn-pro">Buy Pro ($5)</button>
        </div>
        <p className="download-note">*Pro version includes invisible mode and extra features.</p>
      </section>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="modal-overlay" onClick={() => setShowPaymentModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Buy Pro Version ($5)</h3>
            <p>Choose your payment method:</p>
            <div className="payment-options">
              <a href="https://paypal.me/LashaGio/5" className="btn btn-paypal" target="_blank" rel="noopener noreferrer">
                PayPal
              </a>
              <button onClick={() => setShowPaymentModal(false)} className="btn btn-secondary">
                Cancel
              </button>
            </div>
            <p className="modal-note">Download will start automatically after payment confirmation.</p>
          </div>
        </div>
      )}

      {/* Payment Section */}
      <section className="payment">
        <h2>Payment</h2>
        <div className="payment-info">
          <p>Pro version costs <strong>$5</strong> and includes:</p>
          <ul>
            <li>Invisible interface mode</li>
            <li>Advanced keyboard shortcuts</li>
            <li>Window movement controls</li>
            <li>Priority support</li>
            <li>Lifetime updates</li>
          </ul>
          <p>Download starts automatically after payment confirmation.</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <h2>FAQ</h2>
        <div className="faq-list">
          <div className="faq-item">
            <h4>Is this app safe to use?</h4>
            <p>fuck interview is designed to be undetectable in Pro mode, but use at your own risk and always comply with interview policies.</p>
          </div>
          <div className="faq-item">
            <h4>How does the invisible mode work?</h4>
            <p>The app window is hidden from screen sharing and screenshots, visible only to you. Control everything with keyboard shortcuts.</p>
          </div>
          <div className="faq-item">
            <h4>Can I try before buying?</h4>
            <p>Yes! Download the Normal version for free to see how it works.</p>
          </div>
          <div className="faq-item">
            <h4>What payment methods do you accept?</h4>
            <p>We accept all major credit cards, PayPal, and other secure payment methods.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} fuck interview. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
