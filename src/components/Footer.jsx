import React from 'react';

export default function Footer({ setCurrentPage }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="no-print"
      style={{
        borderTop: '1px solid var(--border-color)',
        background: 'var(--bg-secondary)',
        padding: '40px 0',
        marginTop: 'auto',
        transition: 'background var(--transition-normal), border var(--transition-normal)'
      }}
    >
      <div className="container" style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '24px'
      }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="8" fill="url(#footer-logo-grad)" />
            <path d="M16 7L23 21H9L16 7Z" fill="white" />
            <defs>
              <linearGradient id="footer-logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0066ff" />
                <stop offset="1" stopColor="#0ea5e9" />
              </linearGradient>
            </defs>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
            StartupValidator.AI
          </span>
        </div>

        {/* Copyright */}
        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          &copy; {currentYear} AI Startup Validator. All rights reserved.
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '20px', fontSize: '0.875rem' }}>
          <a 
            href="#privacy" 
            onClick={(e) => { e.preventDefault(); alert("Privacy Policy: We do not store or sell your startup ideas. All data is processed client-side."); }}
            style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color var(--transition-fast)' }}
            onMouseOver={(e) => e.target.style.color = 'var(--primary)'}
            onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
          >
            Privacy Policy
          </a>
          <a 
            href="#terms" 
            onClick={(e) => { e.preventDefault(); alert("Terms of Service: This AI Validator is for educational and simulation purposes. Startup success depends on user execution and market variables."); }}
            style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color var(--transition-fast)' }}
            onMouseOver={(e) => e.target.style.color = 'var(--primary)'}
            onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
          >
            Terms of Service
          </a>
          <a 
            href="#about"
            onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}
            style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color var(--transition-fast)' }}
            onMouseOver={(e) => e.target.style.color = 'var(--primary)'}
            onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
          >
            About Us
          </a>
        </div>
      </div>
    </footer>
  );
}
