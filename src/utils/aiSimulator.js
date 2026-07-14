// AI Startup Validator Simulator
// Generates rich, industry-specific startup evaluations based on user inputs.

const INDUSTRY_DATA = {
  saas: {
    tam: "$270B", sam: "$45B", som: "$3.5B", cagr: "18.5%",
    strengths: [
      "Highly scalable business model with high gross margins (80%+).",
      "Predictable recurring revenue (ARR/MRR) streams.",
      "Low distribution cost via digital channels."
    ],
    weaknesses: [
      "High initial customer acquisition cost (CAC).",
      "Risk of churn if user adoption and onboarding are poor.",
      "Dependence on high-quality customer support."
    ],
    opportunities: [
      "Integration with emerging AI APIs to automate workflow elements.",
      "Expansion into vertical software niches (micro-SaaS).",
      "Upselling additional seats or advanced enterprise features."
    ],
    threats: [
      "Low barriers to entry leading to high market saturation.",
      "Rapidly changing technology landscape requires constant product iterations.",
      "Data privacy regulations (GDPR, CCPA) increasing compliance costs."
    ],
    competitors: [
      { name: "Enterprise Giants", strength: "Huge budgets, existing customer bases", weakness: "Slow to innovate, clunky user interfaces", differentiation: "Provide hyper-focused niche experience with lightning-fast UI." },
      { name: "Point Solutions", strength: "Low pricing, simple features", weakness: "Lack of deep workflows or security", differentiation: "End-to-end integration and enterprise-grade data security." }
    ],
    mvpSteps: [
      { phase: "Phase 1: Validation", task: "Build interactive Figma prototype & landing page with waitlist signup.", duration: "Weeks 1-4" },
      { phase: "Phase 2: Core Feature", task: "Develop single core utility (no-code or light backend) that solves the primary bottleneck.", duration: "Weeks 5-8" },
      { phase: "Phase 3: Beta Loop", task: "Launch private beta to 50 active users, track usage analytics (mixpanel), and squash bugs.", duration: "Weeks 9-12" }
    ],
    revenueModels: [
      "Tiered Subscription ($29/mo Starter, $79/mo Pro, Enterprise custom pricing)",
      "Usage-based Pricing (Pay-as-you-grow based on active actions/database items)",
      "Premium Add-ons (Special integrations, advanced reports)"
    ]
  },
  fintech: {
    tam: "$310B", sam: "$58B", som: "$4.8B", cagr: "21.2%",
    strengths: [
      "Strong demand for modern financial products and lower fees.",
      "Direct alignment with monetary value for consumers/businesses.",
      "Opportunities to leverage Open Banking APIs."
    ],
    weaknesses: [
      "Heavy regulatory burden (SEC, FCA, KYC/AML compliance).",
      "Extreme security and fraud prevention requirements.",
      "High trust barrier for new, unproven brands."
    ],
    opportunities: [
      "Embedded finance modules for non-financial apps.",
      "Decentralized ledger technology for cross-border transaction optimization.",
      "AI-driven fraud detection and credit risk scoring."
    ],
    threats: [
      "Strict compliance enforcement and licensing delays.",
      "Cyberattacks and security breaches targeting user funds.",
      "Interest rate fluctuations affecting margins."
    ],
    competitors: [
      { name: "Traditional Banks", strength: "Established trust, massive balance sheets", weakness: "Ancient legacy systems, poor user experience", differentiation: "Instant account creation, zero fees, and beautiful dashboard UI." },
      { name: "Challenger Neo-banks", strength: "Agile, great brand popularity", weakness: "Struggling to achieve profitability", differentiation: "Specialized niche focus (e.g. creators, freelancers, or green-conscious businesses)." }
    ],
    mvpSteps: [
      { phase: "Phase 1: Compliance & APIs", task: "Secure sandbox access to banking APIs (e.g. Plaid, Stripe Treasury) & draft compliance checklist.", duration: "Weeks 1-6" },
      { phase: "Phase 2: Closed Beta", task: "Build simple transaction/ledger dashboard. Onboard 10 friendly users under mock deposits.", duration: "Weeks 7-12" },
      { phase: "Phase 3: Security Audit", task: "Perform professional penetration testing and security review prior to public launch.", duration: "Weeks 13-16" }
    ],
    revenueModels: [
      "Transaction Fees (Interchange fees of 1.5% - 2.9% on volume)",
      "Subscription premium accounts (e.g. metal card, higher limits)",
      "Lending interest & Spread margins"
    ]
  },
  healthtech: {
    tam: "$420B", sam: "$75B", som: "$6.2B", cagr: "15.8%",
    strengths: [
      "Critical market demand with inelastic need for quality healthcare.",
      "Substantial efficiency improvements over legacy paper workflows.",
      "Supportive policy trends encouraging telehealth and digital records."
    ],
    weaknesses: [
      "Extremely long B2B sales cycles (hospitals, insurers).",
      "Strict data privacy regulations (HIPAA, HITECH, GDPR).",
      "Liability and clinical validation requirements."
    ],
    opportunities: [
      "AI-assisted diagnostic and workflow screening tools.",
      "Remote patient monitoring via wearable sensors.",
      "Personalized medicine models leveraging genomic data."
    ],
    threats: [
      "Clinical negligence claims and lawsuit liabilities.",
      "System integration issues with legacy EHRs (Epic, Cerner).",
      "Physician/medical staff fatigue and pushback against new tech."
    ],
    competitors: [
      { name: "Legacy EHR Providers", strength: "Deep integration in all hospital networks", weakness: "Terrible UX, expensive, hard to customize", differentiation: "Lightweight browser-native companion app that integrates silently." },
      { name: "Specialized Clinical Tools", strength: "FDA cleared, clinically validated", weakness: "Poor product design, lack of scalability", differentiation: "Consumer-grade intuitive design with automated reporting features." }
    ],
    mvpSteps: [
      { phase: "Phase 1: HIPAA Sandbox", task: "Choose HIPAA-compliant hosting (AWS, Aptible) and secure basic data encryption policies.", duration: "Weeks 1-5" },
      { phase: "Phase 2: Clinic Trial", task: "Deploy prototype to single partner clinic or doctor to run a 4-week pilot validation study.", duration: "Weeks 6-10" },
      { phase: "Phase 3: Version 1.0", task: "Refine dashboard workflows based on pilot doctor feedback and launch in local region.", duration: "Weeks 11-14" }
    ],
    revenueModels: [
      "B2B SaaS licensing per clinician or hospital seat ($150 - $500/mo)",
      "Patient subscription fees for direct-to-consumer models",
      "Insurance reimbursement codes (CPT codes)"
    ]
  },
  ecommerce: {
    tam: "$5.8T", sam: "$180B", som: "$12B", cagr: "11.1%",
    strengths: [
      "Global reach from day one.",
      "Direct-to-consumer (D2C) feedback loop on product iterations.",
      "Rapid transactional feedback loop to test demand."
    ],
    weaknesses: [
      "Intense price competition and thin operating margins.",
      "Logistical complexities and supply chain dependency.",
      "Increasingly expensive digital advertising costs (Meta, Google Ads)."
    ],
    opportunities: [
      "Personalized shopping experiences powered by recommendation AI.",
      "Micro-influencer social commerce partnerships.",
      "Eco-friendly or sustainable product line positioning."
    ],
    threats: [
      "Amazon marketplace cannibalization and copycats.",
      "Supply chain blockages or raw material price inflation.",
      "Rising return rates eroding profitability."
    ],
    competitors: [
      { name: "Amazon & Shopify Stores", strength: "Unbeatable price, massive logistic network", weakness: "Impersonal brand identity, cookie-cutter stores", differentiation: "Unique custom products, premium community, and storytelling brand." },
      { name: "Local Physical Stores", strength: "Instant customer touchpoints", weakness: "Limited geographic scope and inventory", differentiation: "Same-day regional dispatch and interactive virtual sizing tool." }
    ],
    mvpSteps: [
      { phase: "Phase 1: Landing Launch", task: "Create Shopify or custom landing page with high-quality renderings. Run $100 ad test.", duration: "Weeks 1-2" },
      { phase: "Phase 2: Batch Zero", task: "Order minor inventory (50-100 units) to ship manually, validating logistics and returns.", duration: "Weeks 3-6" },
      { phase: "Phase 3: Fulfilment Setup", task: "Integrate third-party logistics (3PL) warehouse to automate shipping as sales scale.", duration: "Weeks 7-10" }
    ],
    revenueModels: [
      "Direct Product Sales (Retail markup of 50-70%)",
      "Subscription box delivery (Recurring consumable refills)",
      "Wholesale supply partnerships to physical retailers"
    ]
  },
  aiml: {
    tam: "$500B", sam: "$95B", som: "$8.5B", cagr: "36.8%",
    strengths: [
      "Unparalleled automation potential leading to high ROI for buyers.",
      "Massive hype and investor appetite for generative tech.",
      "Opportunities for proprietary fine-tuning and data flywheels."
    ],
    weaknesses: [
      "High compute costs (GPU resources, API token billing).",
      "Risk of hallucination or output inaccuracies.",
      "Lack of moat if wrapper on top of OpenAI/Anthropic."
    ],
    opportunities: [
      "Niche vertical applications (AI lawyer, AI accountant, AI designer).",
      "Local offline model compilation to lower server costs.",
      "Proprietary training data partnerships."
    ],
    threats: [
      "Rapid commoditization of foundational LLMs.",
      "Copyright infringement lawsuits and intellectual property claims.",
      "Server/hardware shortages (Nvidia GPU backlogs)."
    ],
    competitors: [
      { name: "Big Tech Labs (Google/OpenAI)", strength: "Unlimited compute, state of the art models", weakness: "Generic APIs, lack of user-facing workflow tooling", differentiation: "Highly optimized workflows tailored to specific business roles." },
      { name: "Open Source Wrappers", strength: "Cheap, fast releases", weakness: "No fine-tuning, high error rates", differentiation: "Proprietary custom-trained models with human-in-the-loop validation." }
    ],
    mvpSteps: [
      { phase: "Phase 1: Prompt Engineering", task: "Build app prototype using commercial API (Claude/GPT) and test output reliability.", duration: "Weeks 1-3" },
      { phase: "Phase 2: Fine-Tuning Setup", task: "Collect 1,000 high-quality target inputs & responses to fine-tune a smaller model (Llama/Mistral).", duration: "Weeks 4-8" },
      { phase: "Phase 3: API Integration", task: "Embed AI agent directly into user's daily software tools (Chrome extension, Slack bot).", duration: "Weeks 9-12" }
    ],
    revenueModels: [
      "SaaS Subscription with usage-based credit quotas",
      "Enterprise licensing of custom models hosted on-premise",
      "Per-successful-outcome billing (e.g. pay only per lead/ad generated)"
    ]
  },
  cleantech: {
    tam: "$360B", sam: "$42B", som: "$3.1B", cagr: "14.5%",
    strengths: [
      "Strong legislative support, tax credits, and government grants.",
      "ESG incentives attracting private capital and corporate buyers.",
      "Direct environmental benefits creating high brand loyalty."
    ],
    weaknesses: [
      "High upfront capital expenditure (CapEx) for physical hardware.",
      "Long payback periods and ROI cycles.",
      "Dependence on grid infrastructure or localized physical installations."
    ],
    opportunities: [
      "Carbon offset tracking systems via automated supply-chain data.",
      "Smart micro-grid battery optimization software.",
      "Decentralized energy distribution networks."
    ],
    threats: [
      "Sudden policy shifts or reduction in carbon subsidies.",
      "Raw material shortages (lithium, cobalt, copper).",
      "Utility company pushback and grid interconnection delay."
    ],
    competitors: [
      { name: "Fossil Fuel Utilities", strength: "Massive scale, lobbyists, existing grid monopoly", weakness: "Highly carbon-intensive, slow to change", differentiation: "Distributed green energy solutions that operate off-grid." },
      { name: "Legacy Sustainability Consulting", strength: "Deep corporate relationships", weakness: "Manual, slow, spreadsheet-based reports", differentiation: "Automated real-time emissions monitoring dashboard." }
    ],
    mvpSteps: [
      { phase: "Phase 1: Pilot Proposal", task: "Design CAD simulation & secure letter of intent (LOI) from 2 mid-sized warehouses.", duration: "Weeks 1-6" },
      { phase: "Phase 2: Scale Prototype", task: "Construct minor working prototype (or software dashboard for carbon tracking) using off-shelf items.", duration: "Weeks 7-14" },
      { phase: "Phase 3: Certifications", task: "Apply for carbon registry or hardware electrical certs (UL/CE) to enable commercial selling.", duration: "Weeks 15-20" }
    ],
    revenueModels: [
      "Hardware-as-a-Service (HaaS) with monthly servicing fee",
      "Emissions reduction sharing (Taking 20% of customer energy savings)",
      "Carbon offset marketplace transaction fees"
    ]
  },
  default: {
    tam: "$85B", sam: "$12B", som: "$950M", cagr: "12.4%",
    strengths: [
      "Addresses a clear, painful bottleneck for the target demographic.",
      "Agile and responsive team compared to bulky legacy companies.",
      "Modern product design and quick integration capabilities."
    ],
    weaknesses: [
      "Need to build initial brand trust in a competitive ecosystem.",
      "Limited marketing resources and initial capital constraints.",
      "Low initial customer data size limits machine learning optimizations."
    ],
    opportunities: [
      "Leveraging social proof and user feedback loops for rapid updates.",
      "Expanding into secondary adjacent markets once core product fits.",
      "Partnering with platform integration marketplaces."
    ],
    threats: [
      "Potential copycat solutions emerging from well-funded competitors.",
      "Changing user behavior post-market validation.",
      "Security or scaling bottlenecks under sudden high user demand."
    ],
    competitors: [
      { name: "Traditional Alternatives", strength: "Familiar brand, low friction because users are used to it", weakness: "Slow, manual workflows, outdated look", differentiation: "Beautiful automated user journeys with instantaneous reports." },
      { name: "General Competitors", strength: "Wider feature set", weakness: "Overly complex, lacks focus on this specific customer pain point", differentiation: "Hyper-simple user interface built strictly for this task." }
    ],
    mvpSteps: [
      { phase: "Phase 1: Landing Validation", task: "Create landing page detailing value prop and collect email signups.", duration: "Weeks 1-3" },
      { phase: "Phase 2: Minimal Prototype", task: "Assemble core workflow in simple app and release to waitlist users.", duration: "Weeks 4-8" },
      { phase: "Phase 3: Feedback Loop", task: "Gather user feedback, address bugs, optimize layout, and open public signups.", duration: "Weeks 9-12" }
    ],
    revenueModels: [
      "Tiered subscription model (Free, Pro, Enterprise)",
      "Transactional fee per successful process completed",
      "White-labeled enterprise software deployment license"
    ]
  }
};

const SUGGESTED_QUESTIONS = [
  "What is the biggest risk for this business?",
  "How can I acquire my first 100 customers cheaply?",
  "What are some key metrics I should track (KPIs)?",
  "Can you write a 1-sentence elevator pitch for me?",
  "What type of investor should I pitch this to?"
];

export function generateReport(inputs) {
  const { startupName, industry, problem, solution, targetAudience, revenueModel } = inputs;
  
  // Select industry data block
  const normalizedIndustry = (industry || 'saas').toLowerCase();
  const base = INDUSTRY_DATA[normalizedIndustry] || INDUSTRY_DATA.default;
  
  // Dynamic Score Generation based on inputs completeness
  let score = 65; // Base score
  if (startupName && startupName.trim().length > 3) score += 3;
  if (problem && problem.trim().length > 40) score += 7;
  if (solution && solution.trim().length > 40) score += 7;
  if (targetAudience && targetAudience.trim().length > 20) score += 5;
  if (revenueModel && revenueModel !== 'select') score += 5;
  // Add minor randomness for realistic simulation feel
  const hash = (startupName || "").split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  score += (hash % 11); // Add deterministic score variance (up to 10 points)
  score = Math.min(score, 98); // Cap score at 98
  
  // SWOT analysis generator
  const swot = {
    strengths: [...base.strengths],
    weaknesses: [...base.weaknesses],
    opportunities: [...base.opportunities],
    threats: [...base.threats]
  };

  // Add custom inputs to SWOT for higher personalization
  if (solution && solution.length > 20) {
    swot.strengths.unshift(`Innovative solution directly utilizing: "${solution.substring(0, 75)}${solution.length > 75 ? '...' : ''}"`);
  }
  if (problem && problem.length > 20) {
    swot.opportunities.unshift(`Solving the critical industry pain point: "${problem.substring(0, 75)}${problem.length > 75 ? '...' : ''}"`);
  }
  
  // Competitor Mapping customization
  const competitors = base.competitors.map(comp => {
    return {
      ...comp,
      differentiation: `Your solution uses a tailored approach to address the primary bottleneck of target audience ("${targetAudience || 'mass market'}"), unlike ${comp.name}.`
    };
  });

  return {
    id: `rep_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    startupName: startupName || "Unnamed Startup Venture",
    industry: industry ? industry.toUpperCase() : "SAAS",
    problem: problem || "No problem statement provided.",
    solution: solution || "No solution statement provided.",
    targetAudience: targetAudience || "General Target Market",
    revenueModel: revenueModel || "Subscription / Premium Model",
    investorReadinessScore: score,
    marketAnalysis: {
      tam: base.tam,
      sam: base.sam,
      som: base.som,
      cagr: base.cagr,
      summary: `The market size for ${industry || 'SaaS'} products is expanding quickly. With a TAM of ${base.tam} and compound annual growth of ${base.cagr}, there is a large addressable space. Given the target demographic of "${targetAudience || 'consumers'}", capturing even a fraction of the Serviceable Obtainable Market (${base.som}) presents a viable and profitable venture.`
    },
    competitors: competitors,
    swot: swot,
    mvpSuggestions: base.mvpSteps,
    revenueSuggestions: base.revenueModels,
    createdAt: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
  };
}

export function getChatbotResponse(message, reportContext) {
  const msg = message.toLowerCase();
  const startup = reportContext?.startupName || "your startup";
  const industry = reportContext?.industry || "SaaS";
  
  if (msg.includes("risk") || msg.includes("weakness") || msg.includes("threat")) {
    return `Based on our SWOT analysis for ${startup}, your major risk is competition and rapid technology shifts in ${industry}. Specifically, focus on mitigation plans for: "${reportContext?.swot?.weaknesses[1] || 'customer acquisition costs'}". Make sure you build a sticky onboarding workflow to decrease churn.`;
  }
  
  if (msg.includes("acquire") || msg.includes("customer") || msg.includes("marketing") || msg.includes("first 100")) {
    return `To get your first 100 customers for ${startup}, focus on unscalable, high-touch sales: 
1. Direct outreach to your target audience: "${reportContext?.targetAudience || 'your market niche'}".
2. Launch a waitlist landing page offering early founder access.
3. Post in niche communities (Reddit, IndieHackers, ProductHunt) sharing your build journey.`;
  }
  
  if (msg.includes("metric") || msg.includes("kpi") || msg.includes("track")) {
    return `For a ${industry} venture like ${startup}, you should track these core metrics:
1. **LTV / CAC Ratio**: Target > 3:1.
2. **Churn Rate**: Keep monthly churn under 5%.
3. **Activation Rate**: The % of signups who complete your core action.
4. **MRR / ARR Growth**: Net additions month-over-month.`;
  }
  
  if (msg.includes("pitch") || msg.includes("elevator") || msg.includes("sentence")) {
    return `Here is a drafted elevator pitch for ${startup}:
"We help ${reportContext?.targetAudience || 'our users'} solve the problem of '${reportContext?.problem?.substring(0, 60)}...' through our automated solution: '${reportContext?.solution?.substring(0, 60)}...'."`;
  }
  
  if (msg.includes("investor") || msg.includes("funding") || msg.includes("raise")) {
    const score = reportContext?.investorReadinessScore || 70;
    let advice = "";
    if (score > 85) {
      advice = `With an Investor Readiness score of ${score}/100, you are in a prime position to approach Pre-Seed Venture Funds and top accelerator programs (like Y Combinator, Techstars). Build a clean pitch deck focusing on your TAM of ${reportContext?.marketAnalysis?.tam}.`;
    } else {
      advice = `Your Investor Readiness score is ${score}/100. We recommend bootstrapping or raising a small friends & family/angel round first. Prioritize building the MVP (especially "${reportContext?.mvpSuggestions[1]?.task || 'the core feature'}") to achieve initial proof of validation.`;
    }
    return advice;
  }
  
  // Default advice
  return `That's an interesting question about ${startup}. In the ${industry} space, the most successful startups focus intensely on proving customer value fast. We suggest checking your SWOT analysis tab or asking: "What are some key metrics I should track?"`;
}

export { SUGGESTED_QUESTIONS };
