import React, { useEffect, useState } from 'react';
import './App.css';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    if (isMobile) return;

    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div 
        className="custom-cursor fade-in" 
        style={{ 
          transform: `translate(calc(${position.x}px - 50%), calc(${position.y}px - 50%)) ${isHovering ? 'scale(1.5)' : 'scale(1)'}` 
        }} 
      />
      <div 
        className="cursor-dot" 
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          transform: isHovering ? 'translate(-50%, -50%) scale(0)' : 'translate(-50%, -50%) scale(1)'
        }} 
      />
    </>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo">YELO</div>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#products">Products</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
};

export default function App() {
  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />

      <section className="hero fade-in">
        <h1>Focus. Calm. Progress.</h1>
        <p className="fade-in-delay-1">
          Structured cognitive tools designed to improve attention, relaxation, and mental engagement.
        </p>
        <div className="cta-group fade-in-delay-2">
          <a href="#products" className="btn btn-primary">Explore Products</a>
          <button className="btn btn-secondary">Get Early Access (App)</button>
        </div>
      </section>

      <section id="about" className="about">
        <h2 className="section-title">The System</h2>
        <p>
          A system designed to enhance focus, reduce overwhelm, and create meaningful engagement through structured activities.
        </p>
      </section>

      <section id="products" className="products">
        <h2 className="section-title">Our Ecosystem</h2>
        <div className="products-grid">
          <div className="product-card">
            <div className="product-icon">✦</div>
            <h3>Activity Books</h3>
            <p>AI-assisted structured coloring & cognitive activity books. Focus on ADHD, anxiety, seniors, and general mental wellness.</p>
          </div>
          <div className="product-card">
            <div className="product-icon">◈</div>
            <h3>Digital Products</h3>
            <p>Downloadable PDFs containing pristine, guided cognitive exercises tailored for deep mental engagement.</p>
          </div>
          <div className="product-card">
            <div className="product-icon">⟡</div>
            <h3>YELO App <span className="badge">Coming Soon</span></h3>
            <p>Guided focus sessions, interactive patterns, and progress tracking right on your mobile device.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">01</div>
            <div className="step-content">
              <h3>Engage</h3>
              <p>Interact with structured patterns that capture your attention and provide an immediate sense of direction.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">02</div>
            <div className="step-content">
              <h3>Build Focus</h3>
              <p>Train your concentration through gently guided tasks and cognitive exercises built into the foundation.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">03</div>
            <div className="step-content">
              <h3>Experience Calm</h3>
              <p>Reach a state of completion, lowering anxiety while increasing your overall mental clarity.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="audience">
        <h2 className="section-title">Designed For</h2>
        <div className="audience-cards">
          <div className="audience-card">
            <h3>Children</h3>
            <p>Focus building and cognitive development.</p>
          </div>
          <div className="audience-card">
            <h3>Adults</h3>
            <p>Stress reduction and active anxiety relief.</p>
          </div>
          <div className="audience-card">
            <h3>Seniors</h3>
            <p>Gentle, supportive cognitive engagement.</p>
          </div>
        </div>
      </section>

      <section className="future">
        <h2>Building the future of cognitive engagement</h2>
        <p>We are constantly expanding our horizons to bring structure wherever the mind wanders.</p>
        <div className="future-list">
          <div className="future-item">App Ecosystem</div>
          <div className="future-item">Therapy Tools</div>
          <div className="future-item">Educational Partnerships</div>
        </div>
      </section>

      <section className="testimonials">
        <h2 className="section-title">What They Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            "YELO transformed my daily routine. The structured activities are the perfect way to wind down and regain focus."
            <span>- Sarah J., Designer</span>
          </div>
          <div className="testimonial-card">
            "We use the activity books with our seniors, and the engagement is phenomenally positive."
            <span>- Mark T., Care Coordinator</span>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Start Your Focus Journey with YELO</h2>
        <button className="btn btn-primary" style={{ padding: '1.25rem 3rem', fontSize: '1.1rem' }}>Get Started</button>
      </section>

      <footer id="contact" className="footer">
        <div className="logo" style={{ fontSize: '1.25rem' }}>YELO</div>
        <div className="footer-nav">
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="newsletter">
          <input type="email" placeholder="Subscribe to updates" />
          <button>Subscribe</button>
        </div>
      </footer>
    </div>
  );
}
