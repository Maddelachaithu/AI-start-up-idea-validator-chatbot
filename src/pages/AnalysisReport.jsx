import React, { useState } from 'react';

export default function AnalysisReport({ report, onValidateNewClick, onGoToChatClick }) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!report) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div className="glass-card" style={{ padding: '40px' }}>
          <h2>No Report Selected</h2>
          <p style={{ color: 'var(--text-secondary)', margin: '16px 0 24px 0' }}>
            Please submit a startup idea in the Validate page or review existing reports in the Reports menu.
          </p>
          <button className="btn btn-primary" onClick={onValidateNewClick}>Go to Validate Page</button>
        </div>
      </div>
    );
  }

  // Calculate SVG circular stroke parameters for score meter
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (report.investorReadinessScore / 100) * circumference;

  // Print utility function
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 100px 24px' }}>
      
      {/* Top Banner Actions */}
      <div className="no-print" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '32px',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Validation Intelligence Report
          </span>
          <h1 style={{ fontSize: '2rem', marginTop: '4px' }}>{report.startupName}</h1>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-secondary" onClick={handlePrint}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 6 2 18 2 18 9"></polyline>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
              <rect x="6" y="14" width="12" height="8"></rect>
            </svg>
            Print PDF
          </button>
          
          <button className="btn btn-primary" onClick={() => onGoToChatClick(report)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            Chat with Advisor
          </button>
        </div>
      </div>

      {/* Main Grid: Navigation Sidebar & Content */}
      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '30px' }} className="report-grid-responsive">
        
        {/* Navigation Sidebar */}
        <div className="no-print" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { id: 'overview', label: 'Overview & Score', icon: '📊' },
            { id: 'swot', label: 'SWOT Analysis', icon: '💼' },
            { id: 'market', label: 'Market & Competitors', icon: '🌎' },
            { id: 'roadmap', label: 'MVP Roadmap', icon: '🎯' },
            { id: 'revenue', label: 'Revenue Model', icon: '💰' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="btn btn-secondary"
              style={{
                justifyContent: 'flex-start',
                padding: '14px 20px',
                fontWeight: activeTab === tab.id ? '700' : '500',
                background: activeTab === tab.id ? 'rgba(var(--primary-rgb), 0.08)' : 'var(--glass-bg)',
                borderColor: activeTab === tab.id ? 'var(--primary)' : 'var(--glass-border)',
                color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-primary)',
                boxShadow: 'none'
              }}
            >
              <span style={{ marginRight: '10px' }}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '16px 0' }} />

          <button 
            className="btn btn-secondary" 
            style={{ justifyContent: 'center', borderStyle: 'dashed' }}
            onClick={onValidateNewClick}
          >
            Validate New Idea
          </button>
        </div>

        {/* Content Area */}
        <div className="glass-card" style={{ padding: '40px', minHeight: '450px' }}>
          
          {/* TAB 1: OVERVIEW & SCORE */}
          {(activeTab === 'overview' || window.matchMedia('print').matches) && (
            <div className="animate-fade-in print-visible">
              <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>📊</span> Investor Readiness & Summary
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px', alignItems: 'center', marginBottom: '32px' }} className="grid-2-responsive">
                
                {/* SVG circular progress meter */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <div style={{ position: 'relative', width: '150px', height: '150px', margin: '0 auto 16px auto' }}>
                    <svg width="150" height="150" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
                      <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border-color)" strokeWidth="10" />
                      <circle 
                        cx="60" 
                        cy="60" 
                        r="50" 
                        fill="none" 
                        stroke="var(--primary)" 
                        strokeWidth="10" 
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 1.5s ease-in-out' }}
                      />
                    </svg>
                    <div style={{ 
                      position: 'absolute',
                      top: 0, left: 0, right: 0, bottom: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <span style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text-primary)', lineHeight: 1 }}>
                        {report.investorReadinessScore}%
                      </span>
                      <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Readiness
                      </span>
                    </div>
                  </div>
                  <div className={`badge ${report.investorReadinessScore >= 80 ? 'badge-success' : 'badge-warning'}`}>
                    {report.investorReadinessScore >= 80 ? 'Funding Potential' : 'Seed Candidates'}
                  </div>
                </div>

                {/* Core Parameters Metadata */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Sector Segment</div>
                    <div style={{ fontWeight: 600 }}>{report.industry}</div>
                  </div>
                  <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Target Demographic</div>
                    <div style={{ fontWeight: 600 }}>{report.targetAudience}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Date Compiled</div>
                    <div style={{ fontWeight: 600 }}>{report.createdAt}</div>
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Problem Addressed</h3>
                <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)' }}>{report.problem}</p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Proposed Solution</h3>
                <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)' }}>{report.solution}</p>
              </div>
            </div>
          )}

          {/* TAB 2: SWOT ANALYSIS */}
          {(activeTab === 'swot' || window.matchMedia('print').matches) && (
            <div className="animate-fade-in print-visible" style={{ pageBreakBefore: 'always' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>💼</span> SWOT Matrix analysis
              </h2>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: '20px'
              }} className="grid-2-responsive">
                
                {/* Strengths */}
                <div className="glass-card" style={{ padding: '24px', background: 'rgba(16, 185, 129, 0.03)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                    <span style={{ fontSize: '1.25rem', color: 'var(--success)' }}>S</span>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--success)' }}>Strengths</h3>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {report.swot.strengths.map((item, i) => <li key={i} style={{ marginBottom: '8px' }}>{item}</li>)}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div className="glass-card" style={{ padding: '24px', background: 'rgba(239, 68, 68, 0.03)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                    <span style={{ fontSize: '1.25rem', color: 'var(--danger)' }}>W</span>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--danger)' }}>Weaknesses</h3>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {report.swot.weaknesses.map((item, i) => <li key={i} style={{ marginBottom: '8px' }}>{item}</li>)}
                  </ul>
                </div>

                {/* Opportunities */}
                <div className="glass-card" style={{ padding: '24px', background: 'rgba(14, 165, 233, 0.03)', border: '1px solid rgba(14, 165, 233, 0.2)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                    <span style={{ fontSize: '1.25rem', color: 'var(--accent)' }}>O</span>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--accent)' }}>Opportunities</h3>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {report.swot.opportunities.map((item, i) => <li key={i} style={{ marginBottom: '8px' }}>{item}</li>)}
                  </ul>
                </div>

                {/* Threats */}
                <div className="glass-card" style={{ padding: '24px', background: 'rgba(245, 158, 11, 0.03)', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                    <span style={{ fontSize: '1.25rem', color: 'var(--warning)' }}>T</span>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--warning)' }}>Threats</h3>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {report.swot.threats.map((item, i) => <li key={i} style={{ marginBottom: '8px' }}>{item}</li>)}
                  </ul>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: MARKET & COMPETITORS */}
          {(activeTab === 'market' || window.matchMedia('print').matches) && (
            <div className="animate-fade-in print-visible" style={{ pageBreakBefore: 'always' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>🌎</span> Market Size & Competitive Edge
              </h2>

              {/* Market sizes */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '16px', marginBottom: '30px' }}>
                {[
                  { label: 'TAM (Total Market)', value: report.marketAnalysis.tam, desc: 'Global demand size' },
                  { label: 'SAM (Serviceable Market)', value: report.marketAnalysis.sam, desc: 'Reachable share' },
                  { label: 'SOM (Obtainable Market)', value: report.marketAnalysis.som, desc: 'Target first-year limit' },
                  { label: 'CAGR (Growth Rate)', value: report.marketAnalysis.cagr, desc: 'Annual market expansion' }
                ].map((item, i) => (
                  <div key={i} className="glass-card" style={{ padding: '16px', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>{item.label}</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', margin: '4px 0' }}>{item.value}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: '40px' }}>
                <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {report.marketAnalysis.summary}
                </p>
              </div>

              {/* Competitors List */}
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Competitor Analysis & Differentiation</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {report.competitors.map((comp, i) => (
                    <div key={i} className="glass-card" style={{ padding: '20px', border: '1px solid var(--border-color)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <span style={{ fontWeight: 700 }}>⚔️ {comp.name}</span>
                        <span className="badge badge-warning" style={{ fontSize: '0.65rem' }}>Direct Threat</span>
                      </div>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '12px', fontSize: '0.85rem' }} className="grid-2-responsive">
                        <div>
                          <span style={{ color: 'var(--success)', fontWeight: 600 }}>Strength:</span> {comp.strength}
                        </div>
                        <div>
                          <span style={{ color: 'var(--danger)', fontWeight: 600 }}>Weakness:</span> {comp.weakness}
                        </div>
                      </div>

                      <div style={{ background: 'rgba(var(--primary-rgb), 0.03)', padding: '10px 14px', borderRadius: '8px', fontSize: '0.85rem', borderLeft: '3px solid var(--primary)' }}>
                        <span style={{ fontWeight: 700, color: 'var(--primary)' }}>Your Advantage:</span> {comp.differentiation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: MVP ROADMAP */}
          {(activeTab === 'roadmap' || window.matchMedia('print').matches) && (
            <div className="animate-fade-in print-visible" style={{ pageBreakBefore: 'always' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>🎯</span> 12-Week Phased MVP Blueprint
              </h2>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '32px' }}>
                Follow this chronological structure to build, validate, and launch your minimal viable product.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative' }}>
                {/* Timeline connector vertical line */}
                <div className="no-print" style={{ position: 'absolute', left: '19px', top: '15px', bottom: '15px', width: '2px', background: 'var(--border-color)', zIndex: 0 }} />
                
                {report.mvpSuggestions.map((step, i) => (
                  <div key={i} style={{ display: 'flex', gap: '20px', position: 'relative', zIndex: 1 }} className="timeline-item">
                    {/* Circle badge */}
                    <div style={{ 
                      width: '40px', 
                      height: '40px', 
                      borderRadius: '50%', 
                      background: 'var(--primary)', 
                      color: 'white', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      fontWeight: 700,
                      flexShrink: 0
                    }}>
                      {i + 1}
                    </div>

                    <div className="glass-card" style={{ padding: '20px', flex: 1, border: '1px solid var(--border-color)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap' }}>
                        <h4 style={{ fontSize: '1rem' }}>{step.phase}</h4>
                        <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{step.duration}</span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                        {step.task}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: REVENUE MODEL */}
          {(activeTab === 'revenue' || window.matchMedia('print').matches) && (
            <div className="animate-fade-in print-visible" style={{ pageBreakBefore: 'always' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>💰</span> Proposed Monetization Models
              </h2>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '32px' }}>
                Recommended strategic monetization channels optimized for your selected startup structure:
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {report.revenueSuggestions.map((model, i) => (
                  <div key={i} className="glass-card" style={{ padding: '24px', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(0, 102, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 'bold' }}>
                        $
                      </div>
                      <h3 style={{ fontSize: '1.05rem' }}>Channel option {i + 1}</h3>
                    </div>
                    
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600, paddingLeft: '38px' }}>
                      {model}
                    </p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', paddingLeft: '38px', marginTop: '6px' }}>
                      Allows you to capitalize on transaction frequency while ensuring high customer lifetime value (LTV).
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Styles for report rendering */}
      <style>{`
        .active {
          border-color: var(--primary) !important;
          background: rgba(var(--primary-rgb), 0.1) !important;
          color: var(--primary) !important;
        }

        @media (max-width: 800px) {
          .report-grid-responsive {
            grid-template-columns: 1fr !important;
          }
          .timeline-item {
            flex-direction: column;
            gap: 10px !important;
          }
          .timeline-item > div:first-child {
            margin: 0 auto;
          }
        }
        @media (max-width: 600px) {
          .grid-2-responsive {
            grid-template-columns: 1fr !important;
          }
        }
        @media print {
          .print-visible {
            display: block !important;
            margin-bottom: 40px;
          }
          .report-grid-responsive {
            display: block !important;
          }
          .glass-card {
            border: none !important;
            padding: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}
