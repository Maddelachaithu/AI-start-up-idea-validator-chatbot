import React, { useState, useEffect } from 'react';
import { generateReport } from '../utils/aiSimulator';

export default function ValidationDashboard({ onValidationComplete }) {
  const [formData, setFormData] = useState({
    startupName: '',
    industry: 'saas',
    targetAudience: '',
    problem: '',
    solution: '',
    revenueModel: 'subscription'
  });

  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [errors, setErrors] = useState({});

  const loadingSteps = [
    "Analyzing target market demographics & CAGR data...",
    "Querying competitor intelligence networks...",
    "Synthesizing SWOT matrix indicators...",
    "Drafting customizable 12-week MVP roadmap phases...",
    "Calibrating Investor Readiness Score models...",
    "Polishing evaluation results for visualization..."
  ];

  useEffect(() => {
    let interval;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingStep((prevStep) => {
          if (prevStep < loadingSteps.length - 1) {
            return prevStep + 1;
          } else {
            clearInterval(interval);
            // Completed validation! Trigger callback
            setTimeout(() => {
              const newReport = generateReport(formData);
              onValidationComplete(newReport);
              setIsLoading(false);
              setLoadingStep(0);
            }, 1000);
            return prevStep;
          }
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isLoading, formData, onValidationComplete]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.startupName.trim()) newErrors.startupName = 'Startup name is required.';
    if (!formData.targetAudience.trim()) newErrors.targetAudience = 'Target audience is required.';
    if (!formData.problem.trim() || formData.problem.length < 20) {
      newErrors.problem = 'Problem statement must be at least 20 characters.';
    }
    if (!formData.solution.trim() || formData.solution.length < 20) {
      newErrors.solution = 'Solution description must be at least 20 characters.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    setLoadingStep(0);
  };

  if (isLoading) {
    const percent = Math.round(((loadingStep + 1) / loadingSteps.length) * 100);
    return (
      <div className="container" style={{ maxWidth: '600px', padding: '100px 24px', textAlign: 'center' }}>
        <div className="glass-card animate-fade-in" style={{ padding: '50px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Animated Rocket */}
          <div style={{ position: 'relative', width: '100px', height: '100px', marginBottom: '40px' }}>
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              borderRadius: '50%',
              border: '2px dashed var(--primary)',
              animation: 'spin 10s infinite linear'
            }} />
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'rgba(var(--primary-rgb), 0.1)',
              margin: '10px',
              animation: 'pulseGlow 2s infinite ease-in-out'
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'bounce 1.5s infinite ease-in-out' }}>
                <path d="M4.5 16.5c-1.5 1.26-2 2.76-2 3.5 1 .5 3 0 5-1.5L16 11.5c1-1 1-2.5 0-3.5s-2.5-1-3.5 0L4.5 16.5z"></path>
                <path d="M12 5l9 9"></path>
                <path d="M9 9l4 4"></path>
              </svg>
            </div>
          </div>

          <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Scanning Idea Viability</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '30px' }}>Our AI models are processing your business structure</p>

          {/* Progress Bar Container */}
          <div style={{ width: '100%', background: 'var(--border-color)', height: '8px', borderRadius: '4px', overflow: 'hidden', marginBottom: '20px' }}>
            <div style={{
              width: `${percent}%`,
              background: 'linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%)',
              height: '100%',
              borderRadius: '4px',
              transition: 'width 0.4s ease-out'
            }} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '30px', fontWeight: 600 }}>
            <span>{percent}% Completed</span>
            <span>Step {loadingStep + 1} of {loadingSteps.length}</span>
          </div>

          {/* Current Step Text */}
          <div key={loadingStep} className="animate-fade-in" style={{ fontSize: '0.975rem', fontWeight: 600, color: 'var(--text-secondary)', minHeight: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            ✨ {loadingSteps[loadingStep]}
          </div>
        </div>

        <style>{`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '60px 24px 100px 24px', maxWidth: '800px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.25rem', marginBottom: '12px' }}>AI Startup Validator Form</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', margin: '0 auto' }}>
          Provide the core aspects of your business model below. The more details you provide, the more tailored and deep the validation scoring will be.
        </p>
      </div>

      <div className="glass-card" style={{ padding: '40px 32px' }}>
        <form onSubmit={handleSubmit}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '8px' }} className="grid-responsive">
            {/* Startup Name */}
            <div className="form-group">
              <label className="form-label">Venture / Startup Name</label>
              <input
                type="text"
                name="startupName"
                value={formData.startupName}
                onChange={handleChange}
                placeholder="e.g. EcoBite"
                className="form-input"
                style={{ borderColor: errors.startupName ? 'var(--danger)' : '' }}
              />
              {errors.startupName && <span style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>{errors.startupName}</span>}
            </div>

            {/* Industry */}
            <div className="form-group">
              <label className="form-label">Sector / Industry</label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="form-select"
              >
                <option value="saas">Software as a Service (SaaS)</option>
                <option value="fintech">Financial Technology (FinTech)</option>
                <option value="healthtech">Health & Telemedicine (HealthTech)</option>
                <option value="ecommerce">E-commerce & Consumer Goods</option>
                <option value="aiml">AI & Machine Learning Software</option>
                <option value="cleantech">CleanTech & Green Sustainability</option>
                <option value="default">General Software / Other</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '8px' }} className="grid-responsive">
            {/* Target Audience */}
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Target Audience / Core Customer Segment</label>
              <input
                type="text"
                name="targetAudience"
                value={formData.targetAudience}
                onChange={handleChange}
                placeholder="e.g. Eco-conscious busy urban professionals aged 25-45"
                className="form-input"
                style={{ borderColor: errors.targetAudience ? 'var(--danger)' : '' }}
              />
              {errors.targetAudience && <span style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>{errors.targetAudience}</span>}
            </div>
          </div>

          {/* Problem Statement */}
          <div className="form-group">
            <label className="form-label">The Problem Statement (What core pain point do you solve?)</label>
            <textarea
              name="problem"
              value={formData.problem}
              onChange={handleChange}
              rows="3"
              placeholder="e.g. Household food waste is at an all-time high. Busy professionals buy groceries with good intentions but forget to cook them, leading to wasted money and environmental damage."
              className="form-textarea"
              style={{ resize: 'vertical', borderColor: errors.problem ? 'var(--danger)' : '' }}
            />
            {errors.problem && <span style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>{errors.problem}</span>}
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Min. 20 characters</span>
          </div>

          {/* Solution Description */}
          <div className="form-group">
            <label className="form-label">Your Proposed Solution / Core Product Value</label>
            <textarea
              name="solution"
              value={formData.solution}
              onChange={handleChange}
              rows="3"
              placeholder="e.g. An AI-powered pantry assistant that tracks expiration dates from receipt scans, plans weekly meals based on available items, and suggests simple 15-minute recipes to prevent waste."
              className="form-textarea"
              style={{ resize: 'vertical', borderColor: errors.solution ? 'var(--danger)' : '' }}
            />
            {errors.solution && <span style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>{errors.solution}</span>}
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Min. 20 characters</span>
          </div>

          {/* Revenue Model */}
          <div className="form-group" style={{ marginBottom: '32px' }}>
            <label className="form-label">Primary Revenue Model</label>
            <select
              name="revenueModel"
              value={formData.revenueModel}
              onChange={handleChange}
              className="form-select"
            >
              <option value="Subscription Pricing">Subscription (Recurring Monthly/Annual)</option>
              <option value="Transaction Commissions">Transaction Fees (Take-rate per exchange)</option>
              <option value="Enterprise White-Label licensing">Enterprise Custom Licensing</option>
              <option value="Ad-supported freemium model">Advertising & Sponsored Content</option>
              <option value="Usage / Compute quotas">Usage-based Credit Quotas</option>
            </select>
          </div>

          {/* Submit Button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px 28px', fontSize: '1rem' }}>
              Run AI Evaluation Analysis
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
            </button>
          </div>
        </form>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .grid-responsive {
            grid-template-columns: 1fr !important;
          }
          .grid-responsive > div {
            grid-column: span 1 !important;
          }
        }
      `}</style>
    </div>
  );
}
