import React, { useState } from 'react';

export default function LandingPage({ onValidateClick, onViewDemoClick }) {
  const [quickIdea, setQuickIdea] = useState('');
  const [quickResult, setQuickResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleQuickScan = (e) => {
    e.preventDefault();
    if (!quickIdea.trim()) return;

    setIsScanning(true);
    setQuickResult(null);

    setTimeout(() => {
      setIsScanning(false);
      const verdicts = [
        { status: 'Highly Viable', color: 'var(--success)', desc: 'Large addressable market with clear differentiation signals.', score: 88 },
        { status: 'High Growth Potential', color: 'var(--accent)', desc: 'Strong sector tailwinds. Recommended to focus on a micro-niche MVP.', score: 82 },
        { status: 'Niche Appeal', color: 'var(--warning)', desc: 'Specific target audience. Focus on high pricing and direct distribution.', score: 71 },
        { status: 'Saturated Sector', color: 'var(--danger)', desc: 'Intense competition detected. Crucial to refine unique value proposition.', score: 58 }
      ];
      // Deterministic choice based on input text length
      const index = quickIdea.length % verdicts.length;
      setQuickResult(verdicts[index]);
    }, 1500);
  };

  return (
    <div style={{ padding: '60px 0 100px 0' }} className="animate-fade-in">
      {/* Hero Section */}
      <section style={{ textAlign: 'center', marginBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div 
            className="badge badge-primary animate-fade-in-up" 
            style={{ marginBottom: '24px', letterSpacing: '0.1em' }}
          >
            🚀 AI-Powered Startup Intelligence
          </div>
          
          <h1 
            className="animate-fade-in-up delay-1" 
            style={{ 
              fontSize: 'clamp(2.5rem, 6vw, 4rem)', 
              lineHeight: 1.15, 
              marginBottom: '24px',
              fontFamily: 'var(--font-display)',
              fontWeight: 800
            }}
          >
            Validate Your Startup Idea <span className="text-gradient">Using AI</span>
          </h1>
          
          <p 
            className="animate-fade-in-up delay-2" 
            style={{ 
              fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', 
              color: 'var(--text-secondary)', 
              marginBottom: '40px',
              lineHeight: 1.6,
              fontWeight: 400
            }}
          >
            Get instant AI-powered feedback on your startup idea including market analysis, competition, SWOT, revenue model, MVP suggestions and investor readiness.
          </p>

          <div 
            className="animate-fade-in-up delay-3" 
            style={{ 
              display: 'flex', 
              gap: '16px', 
              justifyContent: 'center', 
              flexWrap: 'wrap', 
              marginBottom: '60px' 
            }}
          >
            <button onClick={onValidateClick} className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '14px 32px' }}>
              Validate Now
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
            <button onClick={onViewDemoClick} className="btn btn-secondary" style={{ fontSize: '1.05rem', padding: '14px 32px' }}>
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Quick Scan Interactive Widget */}
      <section className="container" style={{ maxWidth: '750px', marginBottom: '100px' }}>
        <div className="glass-card animate-fade-in-up delay-3" style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '4px', 
            background: 'linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%)' 
          }} />
          
          <h3 style={{ fontSize: '1.25rem', marginBottom: '10px', textAlign: 'center' }}>💡 Instant Idea Pulse Check</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '24px' }}>
            Curious? Type a one-sentence elevator pitch to run a quick surface analysis.
          </p>

          <form onSubmit={handleQuickScan} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input 
              type="text" 
              value={quickIdea}
              onChange={(e) => setQuickIdea(e.target.value)}
              placeholder="e.g. An Uber for private dog trainers using geolocated matching..."
              className="form-input"
              style={{ flex: 1, minWidth: '250px' }}
              disabled={isScanning}
            />
            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ minWidth: '130px' }}
              disabled={isScanning || !quickIdea.trim()}
            >
              {isScanning ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="spinner"></span> Analyzing...
                </span>
              ) : 'Quick Scan'}
            </button>
          </form>

          {/* Scanning Animation */}
          {isScanning && (
            <div style={{ marginTop: '24px', textAlign: 'center' }}>
              <div style={{ 
                height: '4px', 
                background: 'var(--border-color)', 
                borderRadius: '2px', 
                overflow: 'hidden', 
                position: 'relative' 
              }}>
                <div style={{ 
                  position: 'absolute',
                  height: '100%',
                  width: '50%',
                  background: 'var(--primary)',
                  borderRadius: '2px',
                  animation: 'shimmer 1.5s infinite linear'
                }} />
              </div>
            </div>
          )}

          {/* Scan Result */}
          {quickResult && (
            <div 
              className="animate-fade-in" 
              style={{ 
                marginTop: '24px', 
                padding: '20px', 
                background: 'rgba(var(--primary-rgb), 0.03)', 
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '10px' }}>
                <span style={{ fontWeight: 700, color: quickResult.color, fontSize: '1.1rem' }}>
                  Verdict: {quickResult.status}
                </span>
                <span className="badge badge-primary">
                  Score Indicator: {quickResult.score}/100
                </span>
              </div>
              <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)' }}>
                {quickResult.desc}
              </p>
              <div style={{ marginTop: '14px', fontSize: '0.85rem', display: 'flex', gap: '6px', alignItems: 'center', color: 'var(--primary)' }}>
                <span style={{ cursor: 'pointer', fontWeight: 600 }} onClick={onValidateClick}>
                  Get a complete multi-page PDF SWOT & MVP roadmap &rarr;
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="container" style={{ marginBottom: '100px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '16px' }}>Core Validation Verticals</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '50px', maxWidth: '600px', margin: '0 auto 50px auto' }}>
          Our AI performs exhaustive validation across five distinct startup pillars so you can build with empirical confidence.
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '24px' 
        }}>
          {/* Card 1: Market Analysis */}
          <div className="glass-card glass-card-hover" style={{ padding: '30px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0, 102, 255, 0.1)', display: 'flex', alignItems: 'center', justifyAlignment: 'center', justifyContent: 'center', marginBottom: '20px', color: 'var(--primary)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10"></line>
                <line x1="12" y1="20" x2="12" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="14"></line>
              </svg>
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Market Metrics</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Evaluate TAM, SAM, and SOM indicators. Determine regional market growth and compound annual growth rates (CAGR).
            </p>
          </div>

          {/* Card 2: Competitor Gaps */}
          <div className="glass-card glass-card-hover" style={{ padding: '30px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(14, 165, 233, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', color: 'var(--accent)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Competitor Analysis</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Map out indirect and direct competitor strengths and weaknesses. Formulate customized strategic differentiation plans.
            </p>
          </div>

          {/* Card 3: SWOT Grid */}
          <div className="glass-card glass-card-hover" style={{ padding: '30px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', color: 'var(--success)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="12" y1="3" x2="12" y2="21"></line>
              </svg>
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>SWOT Profiling</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Examine core Strengths, Weaknesses, Opportunities, and Threats to preemptively safeguard your startup's viability.
            </p>
          </div>

          {/* Card 4: MVP Blueprint */}
          <div className="glass-card glass-card-hover" style={{ padding: '30px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', color: 'var(--warning)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>12-Week MVP Steps</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Skip over-engineering. Receive a chronological phased launch program designed to get real market feedback rapidly.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ background: 'var(--glass-bg)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', padding: '60px 0', marginBottom: '40px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>12,400+</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Ideas Assessed</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>89.4%</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Investor Funding Match</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--success)', fontFamily: 'var(--font-display)' }}>14 Days</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Average Time Saved</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>24/7</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Advisor AI Support</div>
          </div>
        </div>
      </section>

      {/* Inline styles for spinner */}
      <style>{`
        .spinner {
          display: inline-block;
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: #fff;
          animation: spin 1s ease-in-out infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  );
}
