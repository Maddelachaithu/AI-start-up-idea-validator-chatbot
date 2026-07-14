import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import ValidationDashboard from './pages/ValidationDashboard';
import AnalysisReport from './pages/AnalysisReport';
import ChatInterface from './pages/ChatInterface';
import AboutPage from './pages/AboutPage';
import { generateReport } from './utils/aiSimulator';

// Default demo startup setup
const DEMO_INPUTS = {
  startupName: 'EcoBite AI',
  industry: 'saas',
  targetAudience: 'Eco-conscious busy urban professionals aged 25-45',
  problem: 'Household food waste is at an all-time high. Busy professionals buy groceries with good intentions but forget to cook them, leading to wasted money and environmental damage.',
  solution: 'An AI-powered pantry assistant that tracks expiration dates from receipt scans, plans weekly meals based on available items, and suggests simple 15-minute recipes to prevent waste.',
  revenueModel: 'Subscription Pricing'
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check system color scheme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [reports, setReports] = useState(() => {
    const savedReports = localStorage.getItem('validator_reports');
    if (savedReports) {
      try {
        return JSON.parse(savedReports);
      } catch (e) {
        console.error("Error reading saved reports", e);
      }
    }
    // Generate initial demo report as default seed
    const demoRep = generateReport(DEMO_INPUTS);
    demoRep.id = 'demo_ecobite';
    demoRep.createdAt = 'Pre-Loaded Demo';
    return [demoRep];
  });

  const [activeReportId, setActiveReportId] = useState(() => {
    const savedActiveId = localStorage.getItem('validator_active_report_id');
    if (savedActiveId) return savedActiveId;
    return 'demo_ecobite'; // Default to demo
  });

  // Sync dark mode style in document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Sync reports list in local storage
  useEffect(() => {
    localStorage.setItem('validator_reports', JSON.stringify(reports));
  }, [reports]);

  // Sync active report in local storage
  useEffect(() => {
    localStorage.setItem('validator_active_report_id', activeReportId);
  }, [activeReportId]);

  const activeReport = reports.find(r => r.id === activeReportId) || reports[0] || null;

  const handleValidationComplete = (newReport) => {
    setReports(prev => [newReport, ...prev]);
    setActiveReportId(newReport.id);
    setCurrentPage('reports'); // Switch to reports page to show results
  };

  const handleGoToChat = (report) => {
    setActiveReportId(report.id);
    setCurrentPage('chat');
  };

  const handleDeleteReport = (id, e) => {
    e.stopPropagation();
    if (id === 'demo_ecobite') {
      alert("Cannot delete the core pre-loaded system demo.");
      return;
    }
    if (confirm("Are you sure you want to delete this validation report?")) {
      const remaining = reports.filter(r => r.id !== id);
      setReports(remaining);
      if (activeReportId === id) {
        setActiveReportId('demo_ecobite');
      }
    }
  };

  const handleSelectReport = (id) => {
    setActiveReportId(id);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* Navigation Header */}
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        isDarkMode={isDarkMode} 
        setIsDarkMode={setIsDarkMode} 
      />

      {/* Main Content Area */}
      <main style={{ flex: 1, paddingTop: 'var(--header-height)' }}>
        
        {currentPage === 'home' && (
          <LandingPage 
            onValidateClick={() => setCurrentPage('validate')} 
            onViewDemoClick={() => {
              setActiveReportId('demo_ecobite');
              setCurrentPage('reports');
            }} 
          />
        )}

        {currentPage === 'validate' && (
          <ValidationDashboard onValidationComplete={handleValidationComplete} />
        )}

        {currentPage === 'reports' && (
          <div>
            {/* Simple Sub-menu selector if user has multiple reports */}
            {reports.length > 0 && (
              <div className="no-print" style={{ 
                background: 'var(--glass-bg)', 
                borderBottom: '1px solid var(--border-color)', 
                padding: '12px 24px'
              }}>
                <div className="container" style={{ display: 'flex', gap: '8px', alignItems: 'center', overflowX: 'auto', whiteSpace: 'nowrap' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', marginRight: '8px' }}>
                    Select Idea:
                  </span>
                  {reports.map((r) => (
                    <div 
                      key={r.id} 
                      onClick={() => handleSelectReport(r.id)}
                      className={`btn btn-secondary ${activeReportId === r.id ? 'active' : ''}`}
                      style={{ 
                        fontSize: '0.8rem', 
                        padding: '6px 14px', 
                        borderRadius: '20px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: 'pointer',
                        boxShadow: 'none'
                      }}
                    >
                      <span>📈 {r.startupName}</span>
                      {r.id !== 'demo_ecobite' && (
                        <button 
                          onClick={(e) => handleDeleteReport(r.id, e)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                            fontSize: '0.95rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '0 2px'
                          }}
                          title="Delete report"
                        >
                          &times;
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <AnalysisReport 
              report={activeReport} 
              onValidateNewClick={() => setCurrentPage('validate')}
              onGoToChatClick={handleGoToChat}
            />
          </div>
        )}

        {currentPage === 'chat' && (
          <ChatInterface activeReport={activeReport} />
        )}

        {currentPage === 'about' && (
          <AboutPage />
        )}

      </main>

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
