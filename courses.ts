export type CourseFAQ = { question: string; answer: string };

export type Course = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Financial Markets" | "Professional Development";
  icon: string;
  tagline: string;
  overview: string[];
  objectives: string[];
  topics: string[];
  audience: string[];
  methodology: string[];
  faqs: CourseFAQ[];
  phase: string;
};

export const courses: Course[] = [
  {
    slug: "stock-market-fundamentals",
    title: "Stock Market Fundamentals",
    shortTitle: "Stock Market",
    category: "Financial Markets",
    icon: "CandlestickChart",
    tagline: "Build a clear foundation in how equity markets work.",
    overview: [
      "This educational area introduces the structure of financial markets with a focus on equity markets. Learners develop a working vocabulary for exchanges, market participants, order types and trading terminology.",
      "The emphasis is on understanding how markets function rather than on tips or shortcuts. Learners are encouraged to connect every concept with risk awareness and responsible market participation.",
    ],
    objectives: [
      "Understand the role of financial markets in the economy",
      "Identify exchanges, intermediaries and market participants",
      "Read basic market terminology with confidence",
      "Understand trading concepts such as orders, liquidity and settlement",
    ],
    topics: [
      "Introduction to Financial Markets",
      "Equity Market Basics",
      "Market Participants",
      "Exchanges and Their Role",
      "Trading Concepts and Order Types",
      "Market Terminology",
    ],
    audience: [
      "Beginners seeking a structured starting point",
      "Students exploring financial market education",
      "Working professionals building financial literacy",
      "Learners who prefer concepts before advanced strategies",
    ],
    methodology: [
      "Concept-first classroom and online sessions",
      "Chart and market-structure walkthroughs for illustration",
      "Terminology drills and guided note-making",
      "Doubt-solving discussions anchored in risk awareness",
    ],
    faqs: [
      {
        question: "Is this course suitable for absolute beginners?",
        answer:
          "Yes. The learning area is designed as a foundation and assumes no prior market knowledge. Availability of a specific beginner batch should be confirmed with the academy.",
      },
      {
        question: "Does this course provide stock recommendations?",
        answer:
          "No. S.V. Academy focuses on education. Examples are used for illustration only and are not investment advice or recommendations.",
      },
      {
        question: "How do I know the current duration and fees?",
        answer:
          "Fees, duration and batch schedules are shared directly by the academy after verification. Submit an enquiry and the team can confirm current details.",
      },
    ],
    phase: "Foundation",
  },
  {
    slug: "technical-analysis",
    title: "Technical Analysis",
    shortTitle: "Technical Analysis",
    category: "Financial Markets",
    icon: "LineChart",
    tagline: "Learn to read price behaviour with structure and discipline.",
    overview: [
      "Technical Analysis explores how price, volume and market structure can be studied using charts. The focus is on reading market behaviour methodically rather than predicting outcomes.",
      "Learners work through chart reading, candlestick concepts, trends, support and resistance, indicators and price action fundamentals while keeping risk awareness central to every discussion.",
    ],
    objectives: [
      "Read and interpret common chart types",
      "Understand candlestick concepts and trend structure",
      "Identify support, resistance and price action context",
      "Use technical indicators as study tools, not signals",
    ],
    topics: [
      "Chart Reading and Chart Types",
      "Candlestick Patterns and Concepts",
      "Trends and Market Structure",
      "Support and Resistance",
      "Technical Indicators",
      "Price Action Fundamentals",
    ],
    audience: [
      "Learners who have completed market fundamentals",
      "Beginners who want a structured charting foundation",
      "Traders seeking a more disciplined study framework",
      "Anyone interested in evidence-based chart reading",
    ],
    methodology: [
      "Live chart walkthroughs for educational illustration",
      "Pattern and structure exercises with historical examples",
      "Indicator study with limitations clearly explained",
      "Practice journaling and review-oriented learning",
    ],
    faqs: [
      {
        question: "Will I learn guaranteed trading strategies?",
        answer:
          "No strategy offers guaranteed outcomes. The academy teaches analytical concepts and emphasises that market outcomes are uncertain and risk must be managed.",
      },
      {
        question: "Do I need prior knowledge before technical analysis?",
        answer:
          "A basic understanding of stock market terminology is helpful. The academy can guide you on the right starting phase.",
      },
      {
        question: "Are charts used for live recommendations?",
        answer:
          "Charts are used only as educational illustrations. Nothing taught should be interpreted as a buy or sell recommendation.",
      },
    ],
    phase: "Phase 01",
  },
  {
    slug: "futures-and-options",
    title: "Futures & Options",
    shortTitle: "Futures & Options",
    category: "Financial Markets",
    icon: "Layers",
    tagline: "Understand derivatives, market structure and their risks.",
    overview: [
      "Futures & Options introduces derivative instruments and the vocabulary required to understand them. Learners explore futures concepts, options fundamentals and how derivatives relate to underlying markets.",
      "Because derivatives can amplify both gains and losses, risk awareness is embedded throughout the learning area. The aim is informed understanding, not aggressive trading.",
    ],
    objectives: [
      "Understand what derivatives are and why they exist",
      "Learn futures and options terminology",
      "Understand contract structure and market participants",
      "Recognise leverage, margin and derivatives risk",
    ],
    topics: [
      "Derivatives Introduction",
      "Futures Fundamentals and Contract Concepts",
      "Options Fundamentals",
      "Option Terminology",
      "Market Structure and Participants",
      "Derivatives Risk Awareness",
    ],
    audience: [
      "Learners with a foundation in equity markets",
      "Market participants seeking structured derivatives literacy",
      "Students preparing for deeper market study",
      "Anyone who wants to understand risk before complexity",
    ],
    methodology: [
      "Concept building from the underlying asset outward",
      "Payoff illustrations used strictly for education",
      "Terminology and contract-specification walkthroughs",
      "Risk-first discussions around leverage and uncertainty",
    ],
    faqs: [
      {
        question: "Is options trading suitable for everyone?",
        answer:
          "Derivatives are complex and may not be suitable for every learner or investor. The academy teaches concepts so learners can make informed decisions about further study and participation.",
      },
      {
        question: "Will the academy trade on my behalf?",
        answer:
          "No. S.V. Academy is an education institute and does not provide portfolio management, tips or assured-return schemes.",
      },
      {
        question: "What should I learn before derivatives?",
        answer:
          "Stock market fundamentals and basic technical analysis concepts are recommended before exploring futures and options.",
      },
    ],
    phase: "Phase 02",
  },
  {
    slug: "risk-management",
    title: "Risk Management",
    shortTitle: "Risk Management",
    category: "Financial Markets",
    icon: "ShieldCheck",
    tagline: "Place capital preservation and discipline at the centre.",
    overview: [
      "Risk Management addresses the concepts that help learners approach markets responsibly: risk and reward, position sizing principles, capital preservation, trading psychology and emotional discipline.",
      "The goal is to build independent thinking so that learners evaluate uncertainty instead of chasing certainty. No outcome is guaranteed; process and discipline are the focus.",
    ],
    objectives: [
      "Understand risk-reward relationships",
      "Learn position sizing and exposure concepts",
      "Build capital preservation awareness",
      "Recognise emotional biases in decision-making",
    ],
    topics: [
      "Risk and Reward Concepts",
      "Position Sizing Principles",
      "Capital Preservation",
      "Trading Psychology",
      "Emotional Discipline",
      "Decision-Making Frameworks",
    ],
    audience: [
      "Learners at any stage of market education",
      "Market participants who want stronger risk awareness",
      "Beginners building responsible habits early",
      "Anyone interested in trading psychology and discipline",
    ],
    methodology: [
      "Scenario-based discussions without profit promises",
      "Risk journaling and review exercises",
      "Psychology concepts linked to real learning situations",
      "Frameworks for evaluating decisions, not outcomes alone",
    ],
    faqs: [
      {
        question: "Does risk management remove losses?",
        answer:
          "No. Risk cannot be eliminated. The learning area focuses on understanding, measuring and respecting risk rather than claiming to remove it.",
      },
      {
        question: "Is this only for active traders?",
        answer:
          "No. Risk awareness and disciplined decision-making are valuable for learners, investors and anyone participating in financial markets.",
      },
      {
        question: "Will I receive personalised financial advice?",
        answer:
          "No. The academy provides education only. Personal financial decisions should be discussed with appropriately qualified professionals.",
      },
    ],
    phase: "Phase 03",
  },
  {
    slug: "commodities",
    title: "Commodities",
    shortTitle: "Commodities",
    category: "Financial Markets",
    icon: "Wheat",
    tagline: "Explore commodity markets, structure and global influences.",
    overview: [
      "Commodities introduces the markets for physical goods such as precious metals, energy products and agricultural commodities. Learners study how these markets are structured and what influences them.",
      "The learning area connects commodity fundamentals with global financial market concepts, participant behaviour and analytical approaches without making price predictions.",
    ],
    objectives: [
      "Understand commodity market fundamentals",
      "Learn how commodity markets are structured",
      "Study precious metal and energy market characteristics",
      "Recognise global factors that influence commodities",
    ],
    topics: [
      "Commodity Market Fundamentals",
      "Market Structure and Participants",
      "Precious Metals",
      "Energy Markets",
      "Commodity Market Analysis",
      "Global Influences on Commodities",
    ],
    audience: [
      "Learners interested in real-asset markets",
      "Market participants diversifying their knowledge",
      "Students of global macro and commodity concepts",
      "Beginners with foundational market understanding",
    ],
    methodology: [
      "Market-structure explainers with visual aids",
      "Commodity group comparisons and case illustrations",
      "Global factor mapping exercises",
      "Risk-aware analysis discussions",
    ],
    faqs: [
      {
        question: "Do I need to trade commodities to learn this?",
        answer:
          "No. The content is educational and can be studied to understand how commodity markets function.",
      },
      {
        question: "Are commodity prices predicted in the course?",
        answer:
          "No. The academy does not provide price targets, tips or guaranteed-return claims. The focus is on structure, influences and risk.",
      },
      {
        question: "Is this program currently enrolling?",
        answer:
          "Availability changes. Please enquire so the academy can confirm the current status of this learning area.",
      },
    ],
    phase: "Phase 04",
  },
  {
    slug: "forex",
    title: "Forex",
    shortTitle: "Forex Markets",
    category: "Financial Markets",
    icon: "Globe2",
    tagline: "Understand currency pairs, exchange rates and market structure.",
    overview: [
      "Forex introduces the global currency market: how currency pairs are quoted, what exchange rates represent and how the forex market is structured.",
      "Learners examine currency market analysis concepts and the role of global events while understanding that forex participation carries significant risk, including leverage-related risk.",
    ],
    objectives: [
      "Understand currency market fundamentals",
      "Read currency pairs and exchange rate quotes",
      "Learn forex market structure and participants",
      "Explore currency market analysis with risk awareness",
    ],
    topics: [
      "Currency Market Fundamentals",
      "Currency Pairs and Quotation",
      "Exchange Rates",
      "Forex Market Structure",
      "Currency Market Analysis",
      "Leverage and Risk Considerations",
    ],
    audience: [
      "Learners curious about global currency markets",
      "Market participants seeking forex literacy",
      "Students interested in international finance concepts",
      "Beginners with a foundation in market basics",
    ],
    methodology: [
      "Quote-reading and pair-structure exercises",
      "Global market concept mapping",
      "Risk-first discussions around leverage",
      "Educational chart illustrations without signals",
    ],
    faqs: [
      {
        question: "Is forex trading legal for residents in India?",
        answer:
          "Regulations around forex participation are specific and evolving. The academy provides general education only; learners should consult current regulations and qualified professionals before any participation.",
      },
      {
        question: "Does the course offer forex tips or account management?",
        answer:
          "No. S.V. Academy does not provide tips, account handling or guaranteed-return schemes.",
      },
      {
        question: "Do I need advanced mathematics?",
        answer:
          "No advanced mathematics is required for foundational forex education. Conceptual clarity and discipline matter more.",
      },
    ],
    phase: "Phase 04",
  },
  {
    slug: "cryptocurrency-education",
    title: "Cryptocurrency Education",
    shortTitle: "Cryptocurrency",
    category: "Financial Markets",
    icon: "Bitcoin",
    tagline: "Study blockchain and digital assets with a risk-first lens.",
    overview: [
      "Cryptocurrency Education introduces blockchain fundamentals, digital assets and the structure of cryptocurrency markets. Volatility, custody concepts and risk awareness are treated as core topics.",
      "This is an educational overview of a fast-evolving space, not a promotion of any coin, token, platform or investment scheme.",
    ],
    objectives: [
      "Understand blockchain and distributed ledger basics",
      "Learn what digital assets and tokens represent",
      "Understand crypto market structure and volatility",
      "Recognise custody, security and regulatory risks",
    ],
    topics: [
      "Blockchain Fundamentals",
      "Digital Assets and Tokens",
      "Cryptocurrency Market Structure",
      "Market Volatility",
      "Custody and Security Concepts",
      "Risk Awareness and Responsible Study",
    ],
    audience: [
      "Learners seeking a balanced introduction to digital assets",
      "Students exploring blockchain concepts",
      "Market participants who want risk context before hype",
      "Beginners with basic financial market literacy",
    ],
    methodology: [
      "Neutral, concept-first explanations",
      "Risk and volatility case illustrations",
      "Security and custody concept walkthroughs",
      "No token promotion or return projections",
    ],
    faqs: [
      {
        question: "Does the academy recommend cryptocurrencies to buy?",
        answer:
          "No. The academy does not recommend any coin, token, exchange or investment. The content is educational and risk-focused.",
      },
      {
        question: "Is cryptocurrency education about blockchain development?",
        answer:
          "The focus is on understanding blockchain and digital asset markets, not software development. IT training is listed separately under Learning Programs.",
      },
      {
        question: "Are crypto markets guaranteed to grow?",
        answer:
          "No. Crypto assets are highly volatile and can lose substantial value. No outcome is guaranteed.",
      },
    ],
    phase: "Extended Learning",
  },
  {
    slug: "equity-research",
    title: "Equity Research",
    shortTitle: "Equity Research",
    category: "Financial Markets",
    icon: "Search",
    tagline: "Learn to study businesses, statements and fundamentals.",
    overview: [
      "Equity Research introduces fundamental analysis and a structured research methodology. Learners explore business fundamentals, financial statements and company analysis concepts.",
      "The emphasis is on asking better questions and documenting research carefully, not on issuing buy or sell calls.",
    ],
    objectives: [
      "Understand fundamental analysis concepts",
      "Read basic financial statements",
      "Evaluate business fundamentals qualitatively",
      "Document research using a repeatable methodology",
    ],
    topics: [
      "Fundamental Analysis",
      "Company Analysis",
      "Financial Statements",
      "Business Fundamentals",
      "Research Methodology",
      "Research Documentation and Review",
    ],
    audience: [
      "Learners interested in long-term business analysis",
      "Students building research and documentation skills",
      "Market participants complementing technical study",
      "Beginners ready to move beyond market basics",
    ],
    methodology: [
      "Statement-reading exercises with illustrative examples",
      "Business model and industry mapping",
      "Research note templates and review",
      "Education-only examples without recommendations",
    ],
    faqs: [
      {
        question: "Will I receive stock picks after this course?",
        answer:
          "No. The course builds research skills. It does not provide stock picks, target prices or investment advice.",
      },
      {
        question: "Do I need an accounting background?",
        answer:
          "No formal accounting background is required for foundational learning. Financial statements are introduced step by step.",
      },
      {
        question: "Is equity research only for long-term investors?",
        answer:
          "Research skills are useful across market approaches. The academy teaches methodology rather than a single style of participation.",
      },
    ],
    phase: "Extended Learning",
  },
];

export const additionalPrograms = [
  {
    slug: "information-technology",
    title: "Information Technology",
    icon: "Monitor",
    description:
      "Foundational and applied IT learning designed around practical digital skills. Specific modules are published only after current availability is confirmed by the academy.",
    areas: ["Computer Fundamentals", "Office Productivity", "Digital Literacy", "Applied IT Skills"],
  },
  {
    slug: "management",
    title: "Management",
    icon: "BriefcaseBusiness",
    description:
      "Management learning focused on organisation, communication, planning and workplace problem-solving. Program structure is confirmed directly with the academy.",
    areas: ["Management Fundamentals", "Planning & Organisation", "Workplace Communication", "Problem Solving"],
  },
  {
    slug: "soft-skills",
    title: "Soft Skills",
    icon: "MessagesSquare",
    description:
      "Communication, confidence, presentation and professional etiquette for learners and working professionals. Availability is subject to confirmation.",
    areas: ["Communication Skills", "Presentation Skills", "Professional Etiquette", "Confidence Building"],
  },
  {
    slug: "vocational-training",
    title: "Vocational Training",
    icon: "Wrench",
    description:
      "Skill-oriented vocational learning aligned with practical workplace needs. Current trades and modules are shared only after verification.",
    areas: ["Skill Orientation", "Practical Modules", "Workplace Readiness", "Applied Learning"],
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export const courseEnquiryOptions = [
  ...courses.map((course) => course.title),
  ...additionalPrograms.map((program) => program.title),
  "General Enquiry",
];