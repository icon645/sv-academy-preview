export type CurriculumPhase = {
  phase: string;
  title: string;
  summary: string;
  objectives: string[];
  modules: { name: string; topics: string[] }[];
};

export const curriculum: CurriculumPhase[] = [
  {
    phase: "Phase 01",
    title: "Technical Analysis",
    summary:
      "Develop a structured approach to reading charts, price behaviour and market structure before moving into complex instruments.",
    objectives: [
      "Read common chart types with confidence",
      "Recognise trends, ranges and market structure",
      "Understand candlestick and price action concepts",
      "Use indicators as study aids rather than shortcuts",
    ],
    modules: [
      { name: "Chart Reading", topics: ["Chart types", "Timeframes", "Price and volume context"] },
      { name: "Candlestick Concepts", topics: ["Candlestick anatomy", "Pattern context", "Limitations of patterns"] },
      { name: "Trends", topics: ["Trend structure", "Trendlines and channels", "Range behaviour"] },
      { name: "Technical Indicators", topics: ["Indicator families", "Confirmation and divergence concepts", "Avoiding indicator overload"] },
      { name: "Price Action Fundamentals", topics: ["Support and resistance", "Breakout and pullback concepts", "Market structure reading"] },
    ],
  },
  {
    phase: "Phase 02",
    title: "Futures & Options",
    summary:
      "Understand derivatives from first principles, including contract structure, terminology, participants and the risks created by leverage.",
    objectives: [
      "Explain what derivatives are and why they exist",
      "Understand futures and options contract basics",
      "Read derivative terminology with clarity",
      "Recognise margin, leverage and risk considerations",
    ],
    modules: [
      { name: "Derivatives Introduction", topics: ["Underlying assets", "Purpose of derivatives", "Exchange-traded concepts"] },
      { name: "Futures Concepts", topics: ["Contract specifications", "Margin concepts", "Mark-to-market awareness"] },
      { name: "Options Fundamentals", topics: ["Calls and puts", "Strike and premium", "Expiry concepts"] },
      { name: "Market Structure", topics: ["Participants", "Hedging and speculation concepts", "Liquidity and open interest"] },
      { name: "Derivatives Risk Awareness", topics: ["Leverage risk", "Gap and volatility risk", "Responsible participation"] },
    ],
  },
  {
    phase: "Phase 03",
    title: "Risk & Life Management",
    summary:
      "Build the psychological and practical discipline required to approach uncertainty with a process-driven mindset.",
    objectives: [
      "Understand risk-reward and exposure concepts",
      "Learn capital preservation principles",
      "Recognise emotional biases and behavioural traps",
      "Build independent, review-oriented decision-making",
    ],
    modules: [
      { name: "Risk Awareness", topics: ["Types of market risk", "Risk-reward concepts", "Uncertainty and probability"] },
      { name: "Capital Preservation Concepts", topics: ["Position sizing principles", "Exposure awareness", "Drawdown concepts"] },
      { name: "Trading Psychology", topics: ["Fear and greed cycles", "Confirmation bias", "Loss aversion"] },
      { name: "Emotional Discipline", topics: ["Routine and journaling", "Patience and consistency", "Avoiding impulsive decisions"] },
      { name: "Decision-Making", topics: ["Process over outcome", "Review frameworks", "Independent thinking"] },
    ],
  },
  {
    phase: "Phase 04",
    title: "Commodities & Forex",
    summary:
      "Extend market understanding to commodities and currencies while connecting domestic markets with global financial concepts.",
    objectives: [
      "Understand commodity and currency market structure",
      "Read currency pairs and exchange rate concepts",
      "Identify global market participants and influences",
      "Approach cross-market analysis with risk awareness",
    ],
    modules: [
      { name: "Commodity Market Fundamentals", topics: ["Commodity groups", "Precious metals", "Energy markets"] },
      { name: "Currency Markets", topics: ["Currency pairs", "Exchange rates", "Quotation conventions"] },
      { name: "Global Financial Market Concepts", topics: ["Intermarket influences", "Global sessions and liquidity", "Macro awareness"] },
      { name: "Market Participants", topics: ["Hedgers and institutions", "Producers and consumers", "Intermediaries"] },
      { name: "Market Analysis", topics: ["Commodity analysis concepts", "Currency analysis concepts", "Risk-first interpretation"] },
    ],
  },
];

export const homeFaqs = [
  {
    question: "What is S.V. Academy?",
    answer:
      "S.V. Academy is a financial market education and professional learning institute based in Nagpur. It focuses on structured education, practical understanding, analytical thinking and disciplined learning across financial markets and professional skill areas.",
  },
  {
    question: "Who is the founder?",
    answer:
      "S.V. Academy was founded by CA Dheeraj Rawlani. His stated vision is to make financial market education more structured, practical and accessible while encouraging responsible market participation.",
  },
  {
    question: "Where is the academy located?",
    answer:
      "The supplied address is Plot No. 577/U1, Block 1, NIT Building, Above Kutz Salon, East High Court Road, Ramdas Peth, Nagpur – 440010. This address is subject to verification; please confirm with the academy before visiting.",
  },
  {
    question: "What financial market subjects can I learn?",
    answer:
      "Educational areas include stock market fundamentals, technical analysis, equity research, futures & options, risk management, commodities, forex and cryptocurrency education. Listing a subject describes an educational area; current enrolment availability should be confirmed with the academy.",
  },
  {
    question: "Is the learning suitable for beginners?",
    answer:
      "Yes, the learning approach is designed to help beginners build a strong foundation while also supporting learners who want to deepen their understanding. The academy can guide you to an appropriate starting point.",
  },
  {
    question: "Are online and offline programs available?",
    answer:
      "Online and offline learning formats are planned subject to confirmation of current availability. Submit an enquiry with your preferred learning mode and the academy can confirm what is currently offered.",
  },
  {
    question: "How do I enquire about courses?",
    answer:
      "Use the enquiry form on the Contact page, select the course or program you are interested in, and share your preferred learning mode. Your enquiry is recorded for the academy team.",
  },
  {
    question: "How can I contact the academy?",
    answer:
      "You can submit the enquiry form, request directions to the Nagpur address, or use WhatsApp once the academy's verified WhatsApp number is published. Phone and email details will be displayed only after verification.",
  },
];

export const generalFaqs = [
  ...homeFaqs,
  {
    question: "Does S.V. Academy provide investment advice or stock tips?",
    answer:
      "No. S.V. Academy provides financial market education for learning and informational purposes only. It does not provide investment advice, stock tips, portfolio management or recommendations to buy or sell any financial instrument.",
  },
  {
    question: "Are profits or returns guaranteed?",
    answer:
      "No. Financial markets involve risk and market outcomes are not guaranteed. No educational program can assure profits, accuracy of predictions or financial success.",
  },
  {
    question: "How are fees, duration and batch timings shared?",
    answer:
      "Fees, duration, batch schedules and certification details are intentionally not published until verified by the academy. Please submit an enquiry to receive current, accurate information.",
  },
  {
    question: "Is certification provided?",
    answer:
      "Certification details, where applicable, must be confirmed directly with the academy. The website does not claim accreditation or certification that has not been verified.",
  },
];