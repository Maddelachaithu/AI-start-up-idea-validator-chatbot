import React, { useState, useEffect, useRef } from 'react';
import { getChatbotResponse, SUGGESTED_QUESTIONS } from '../utils/aiSimulator';

export default function ChatInterface({ activeReport }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Initialize welcome messages
  useEffect(() => {
    const startupName = activeReport ? activeReport.startupName : null;
    
    const initialMsgs = [
      {
        id: 'welcome-1',
        sender: 'ai',
        text: startupName 
          ? `Hello! I have loaded the validation diagnostics for your startup project: **${startupName}** (${activeReport.industry}).` 
          : "Hello! I am your AI Startup Advisor. Let's discuss your startup idea, business model, or go-to-market strategy.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      },
      {
        id: 'welcome-2',
        sender: 'ai',
        text: startupName
          ? `How can I help you refine **${startupName}** today? Ask me about marketing, SWOT risks, funding readiness, or MVP metrics.`
          : "You can type an idea below or ask questions about startup strategy, SWOT analysis, and raising investor capital.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
    setMessages(initialMsgs);
  }, [activeReport]);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking and reply
    setTimeout(() => {
      setIsTyping(false);
      const aiReplyText = getChatbotResponse(textToSend, activeReport);
      const aiMsg = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: aiReplyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1200);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 100px 24px', maxWidth: '900px' }}>
      
      {/* Banner */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.25rem', marginBottom: '8px' }}>AI Advisor Chatbot</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          {activeReport 
            ? `Consulting on: ${activeReport.startupName} (${activeReport.industry} sector)` 
            : 'Get instant feedback and business strategic guidance'}
        </p>
      </div>

      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '600px', overflow: 'hidden' }}>
        
        {/* Chat Title bar */}
        <div style={{ 
          padding: '16px 24px', 
          borderBottom: '1px solid var(--border-color)', 
          background: 'rgba(var(--primary-rgb), 0.03)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--success)', position: 'absolute', bottom: 0, right: 0, border: '2px solid var(--bg-secondary)' }} />
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                background: 'var(--primary)', 
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700
              }}>
                🤖
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Advisor AI</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Online &middot; Startup Strategist</div>
            </div>
          </div>

          {activeReport && (
            <div className="badge badge-primary" style={{ textTransform: 'none', fontWeight: 600 }}>
              Readiness: {activeReport.investorReadinessScore}/100
            </div>
          )}
        </div>

        {/* Message Logs Area */}
        <div style={{ 
          flex: 1, 
          padding: '24px', 
          overflowY: 'auto', 
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          background: 'rgba(255,255,255, 0.02)'
        }}>
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              style={{ 
                display: 'flex', 
                flexDirection: 'column',
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '75%'
              }}
              className="animate-fade-in"
            >
              {/* Message Bubble */}
              <div style={{ 
                padding: '12px 18px', 
                borderRadius: '16px',
                borderTopRightRadius: msg.sender === 'user' ? '4px' : '16px',
                borderTopLeftRadius: msg.sender === 'ai' ? '4px' : '16px',
                background: msg.sender === 'user' ? 'var(--primary)' : 'var(--bg-secondary)',
                color: msg.sender === 'user' ? 'var(--text-light)' : 'var(--text-primary)',
                border: msg.sender === 'ai' ? '1px solid var(--border-color)' : 'none',
                boxShadow: '0 2px 5px rgba(0,0,0,0.02)',
                fontSize: '0.925rem',
                whiteSpace: 'pre-line'
              }}>
                {msg.text}
              </div>
              
              {/* Time indicator */}
              <span style={{ 
                fontSize: '0.7rem', 
                color: 'var(--text-muted)', 
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                marginTop: '4px',
                marginRight: msg.sender === 'user' ? '4px' : '0',
                marginLeft: msg.sender === 'ai' ? '4px' : '0'
              }}>
                {msg.time}
              </span>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div style={{ display: 'flex', flexDirection: 'column', alignSelf: 'flex-start' }} className="animate-fade-in">
              <div style={{ 
                padding: '12px 18px', 
                borderRadius: '16px',
                borderTopLeftRadius: '4px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                gap: '4px',
                alignItems: 'center',
                height: '18px'
              }}>
                <div className="dot" style={{ animationDelay: '0s' }} />
                <div className="dot" style={{ animationDelay: '0.2s' }} />
                <div className="dot" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggestion Chips */}
        <div style={{ 
          padding: '12px 20px', 
          borderTop: '1px solid var(--border-color)',
          background: 'rgba(var(--primary-rgb), 0.01)',
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          whiteSpace: 'nowrap',
          scrollbarWidth: 'none'
        }} className="chips-container">
          {SUGGESTED_QUESTIONS.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(q)}
              className="btn btn-secondary"
              style={{ 
                fontSize: '0.8rem', 
                padding: '6px 14px', 
                borderRadius: '9999px',
                flexShrink: 0,
                border: '1px solid var(--border-color)',
                boxShadow: 'none'
              }}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Chat input form */}
        <form onSubmit={handleFormSubmit} style={{ 
          padding: '16px 24px', 
          borderTop: '1px solid var(--border-color)', 
          background: 'var(--bg-secondary)',
          display: 'flex',
          gap: '12px'
        }}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={activeReport ? `Ask me about ${activeReport.startupName}...` : "Ask a general business strategy question..."}
            className="form-input"
            style={{ flex: 1, height: '46px' }}
            disabled={isTyping}
          />
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '46px', height: '46px', padding: 0, borderRadius: '8px' }}
            disabled={!inputValue.trim() || isTyping}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(45deg)', marginLeft: '-2px' }}>
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>

      <style>{`
        .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--text-muted);
          animation: dotBounce 1.4s infinite ease-in-out both;
        }
        @keyframes dotBounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1.0); }
        }
        .chips-container::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
