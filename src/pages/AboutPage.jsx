import React, { useState } from 'react';

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: "How is the Investor Readiness Score calculated?",
      a: "Our algorithm calculates readiness based on model completeness: checking details of problem validation, matching solution structure, target segment size, and monetization strategy. It grades ideas against typical venture capital qualification scorecards."
    },
    {
      q: "Is my proprietary startup idea stored on a server?",
      a: "No. Security and trust are paramount. All validations and report processing occur locally inside your browser cache. We do not store or transmit your raw idea texts to external servers, making it 100% confidential."
    },
    {
      q: "Can I download or share my generated analysis report?",
      a: "Yes! Click the 'Print PDF' button inside the Report page to render a print-optimized document. You can save it directly as a clean multi-page PDF using your system print driver."
    },
    {
      q: "What sectors or startup industries are currently supported?",
      a: "We support customized evaluations for SaaS, FinTech, HealthTech, E-commerce, Generative AI & ML, CleanTech/Sustainability, and General/Traditional business setups. Choosing a sector tailors the SWOT indicators and timeline steps specifically to that domain."
    }
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '60px 24px 100px 24px', maxWidth: '800px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '12px' }}>About AI Startup Validator</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '550px', margin: '0 auto' }}>
          Empowering early-stage entrepreneurs to stress-test their ideas, model market opportunities, and map competitor gaps in seconds.
        </p>
      </div>

      {/* Grid: Vision & Tech Stack */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '60px' }} className="grid-responsive">
        
        {/* Mission Card */}
        <div className="glass-card" style={{ padding: '32px' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--primary)' }}>🎯 Our Mission</h2>
          <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
            Starting a business is notoriously risky. Up to 90% of new startups fail, primarily due to lack of market need or poor positioning. 
          </p>
          <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)' }}>
            We created this tool to give founders instant access to strategic startup intelligence. By automating initial SWOT profiling, market segmentation, and timeline roadmaps, we enable entrepreneurs to iterate faster and build with confidence.
          </p>
        </div>

        {/* Technical Stack Card */}
        <div className="glass-card" style={{ padding: '32px' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--accent)' }}>💻 The Technology</h2>
          <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
            This application is constructed using a modern, high-performance web architecture:
          </p>
          <ul style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong>Core Framework:</strong> React &amp; Vite for sub-millisecond hot reloading and state transitions.</li>
            <li><strong>Design System:</strong> CSS Variables, Glassmorphism backdrop-filters, and custom flex/grid systems.</li>
            <li><strong>AI Simulation Engine:</strong> Client-side heuristic logic mapping industry-specific CAGR and SWOT indicators.</li>
          </ul>
        </div>

      </div>

      {/* FAQ Accordion Section */}
      <div>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '24px', textAlign: 'center' }}>Frequently Asked Questions</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className="glass-card" 
              style={{ 
                padding: '20px 24px', 
                cursor: 'pointer',
                border: openFaq === i ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                transition: 'all 0.2s ease'
              }}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              {/* Question line */}
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                fontWeight: 600,
                fontSize: '0.975rem',
                color: openFaq === i ? 'var(--primary)' : 'var(--text-primary)'
              }}>
                <span>{faq.q}</span>
                <span style={{ fontSize: '1.2rem', transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}>
                  &oplus;
                </span>
              </div>

              {/* Answer line */}
              {openFaq === i && (
                <p className="animate-fade-in" style={{ 
                  marginTop: '12px', 
                  fontSize: '0.9rem', 
                  color: 'var(--text-secondary)', 
                  lineHeight: 1.6,
                  borderTop: '1px solid var(--border-color)',
                  paddingTop: '12px'
                }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 650px) {
          .grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
