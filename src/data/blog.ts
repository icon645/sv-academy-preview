export type BlogSection = { heading: string; paragraphs: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  author: string;
  featured?: boolean;
  sections: BlogSection[];
};

export const blogCategories = [
  "Stock Market Basics",
  "Technical Analysis",
  "Futures & Options",
  "Risk Management",
  "Forex Education",
  "Commodity Markets",
  "Cryptocurrency Fundamentals",
  "Trading Psychology",
  "Financial Market Terminology",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "understanding-stock-market-basics",
    title: "Understanding Stock Market Basics: A Beginner's Educational Guide",
    excerpt:
      "Learn what the stock market represents, who participates in it, and the core terminology every new learner should understand before studying advanced concepts.",
    category: "Stock Market Basics",
    date: "2026-02-12",
    readingTime: "7 min read",
    author: "S.V. Academy Education Desk",
    featured: true,
    sections: [
      {
        heading: "What the stock market represents",
        paragraphs: [
          "A stock market is a structured marketplace where shares of publicly listed companies are bought and sold. At its core, it connects companies seeking capital with investors willing to provide it in exchange for ownership units called shares.",
          "For learners, the first step is not predicting prices but understanding the system: exchanges provide the venue, regulators define the rules, brokers facilitate access, and clearing corporations help settle trades. Each participant has a defined role.",
        ],
      },
      {
        heading: "Primary and secondary markets",
        paragraphs: [
          "The primary market is where new securities are issued, such as during an initial public offering. The secondary market is where previously issued securities change hands between participants.",
          "Most day-to-day market activity discussed in financial news relates to the secondary market. Understanding this distinction helps learners interpret headlines about listings, liquidity and price discovery.",
        ],
      },
      {
        heading: "Terminology worth learning early",
        paragraphs: [
          "Terms such as market capitalisation, volume, bid, ask, spread, volatility and liquidity describe the condition of a market. They are more useful than shortcuts because they describe what is actually happening.",
          "For example, liquidity refers to how easily an asset can be bought or sold without significantly affecting its price. A liquid market usually has tighter bid-ask spreads than an illiquid one.",
        ],
      },
      {
        heading: "Education before participation",
        paragraphs: [
          "Market prices move for many reasons, including earnings, economic data, global events and participant sentiment. No single indicator explains every move, and no outcome is guaranteed.",
          "A responsible learning path starts with structure, moves to analysis, and places risk awareness before strategy. This educational article is for learning purposes only and is not investment advice.",
        ],
      },
    ],
  },
  {
    slug: "how-to-read-candlestick-charts",
    title: "How to Read Candlestick Charts Without Chasing Patterns",
    excerpt:
      "Candlesticks summarise price behaviour. Learn what each candle shows, why context matters more than memorised patterns, and how to study charts responsibly.",
    category: "Technical Analysis",
    date: "2026-02-20",
    readingTime: "6 min read",
    author: "S.V. Academy Education Desk",
    featured: true,
    sections: [
      {
        heading: "Anatomy of a candlestick",
        paragraphs: [
          "A candlestick displays four prices for a chosen period: open, high, low and close. The body shows the distance between open and close, while the wicks show the extremes reached during that period.",
          "A green or white candle commonly indicates a close above the open, while a red or black candle indicates a close below it. Colour conventions vary across platforms, so learners should always check the chart settings.",
        ],
      },
      {
        heading: "Timeframes change the story",
        paragraphs: [
          "The same market can look different on a five-minute chart and a daily chart. A timeframe is a lens, not a truth. Short timeframes contain more noise; longer timeframes smooth some of that noise but respond more slowly.",
          "Learners benefit from defining the timeframe they are studying and avoiding conclusions drawn from a single candle in isolation.",
        ],
      },
      {
        heading: "Context before patterns",
        paragraphs: [
          "Memorising pattern names is less useful than understanding where a pattern appears. Trend, support and resistance, volume and broader market structure all influence how a formation may be interpreted.",
          "Patterns can fail. They are study tools, not certainties, and should never be treated as guaranteed signals.",
        ],
      },
      {
        heading: "A practice routine",
        paragraphs: [
          "A useful educational routine is to mark structure first, note key levels second, and only then observe candle behaviour. Recording observations in a journal builds reviewable evidence.",
          "Technical analysis is a method of organising information, not a promise of future returns. All examples are illustrative and not recommendations.",
        ],
      },
    ],
  },
  {
    slug: "futures-and-options-key-terms",
    title: "Futures & Options: Key Terms Every Learner Should Know",
    excerpt:
      "Derivatives can feel complex because of their vocabulary. This guide explains underlying assets, contracts, margin, premium, strike and expiry in plain language.",
    category: "Futures & Options",
    date: "2026-02-27",
    readingTime: "8 min read",
    author: "S.V. Academy Education Desk",
    sections: [
      {
        heading: "What a derivative is",
        paragraphs: [
          "A derivative is a contract whose value is derived from an underlying asset, index, commodity or rate. Futures and options are two common derivative formats traded on exchanges.",
          "Derivatives can be used for hedging or speculation. Understanding their purpose is more important than memorising payoff diagrams.",
        ],
      },
      {
        heading: "Futures fundamentals",
        paragraphs: [
          "A futures contract is an agreement to buy or sell the underlying at a specified future date under standardised terms. Because futures use margin, a relatively small price movement can have an outsized effect on the capital committed.",
          "Mark-to-market means gains and losses are settled periodically. Learners should understand this mechanism before studying strategies.",
        ],
      },
      {
        heading: "Options fundamentals",
        paragraphs: [
          "An option gives the buyer a right, not an obligation, while the seller takes on an obligation if the buyer exercises. A call relates to the right to buy; a put relates to the right to sell, under the contract terms.",
          "The strike price is the reference price in the contract, and the premium is the price paid for the option. Expiry is the date on which the contract ceases to exist.",
        ],
      },
      {
        heading: "Risk comes first",
        paragraphs: [
          "Leverage can magnify losses as well as gains. Options buyers can lose the premium paid, while certain option selling and futures positions can carry substantially larger risk.",
          "Derivatives are not suitable for everyone. This material is educational only; learners should understand current regulations and consult qualified professionals before participation.",
        ],
      },
    ],
  },
  {
    slug: "risk-management-before-strategy",
    title: "Risk Management Before Strategy: A Learning-First Perspective",
    excerpt:
      "Strategies are easy to discuss and hard to execute. A risk-first framework helps learners think about exposure, position sizing and survival before returns.",
    category: "Risk Management",
    date: "2026-03-05",
    readingTime: "6 min read",
    author: "S.V. Academy Education Desk",
    featured: true,
    sections: [
      {
        heading: "Why risk comes first",
        paragraphs: [
          "Every market participant faces uncertainty. Risk management is the discipline of deciding in advance how much uncertainty to accept and what to do when conditions change.",
          "A learning-first approach studies exposure before entries. It asks: what can go wrong, how large could the impact be, and is that impact acceptable?",
        ],
      },
      {
        heading: "Position sizing principles",
        paragraphs: [
          "Position sizing connects the size of a position with the risk a learner is prepared to accept. It is different from simply dividing capital equally across ideas.",
          "Concepts such as stop-loss distance, volatility and correlation are often discussed in sizing frameworks. None of them guarantees protection, especially in fast markets or gaps.",
        ],
      },
      {
        heading: "Capital preservation",
        paragraphs: [
          "Capital preservation means avoiding risks that could permanently impair the ability to keep learning and participating. Large drawdowns require disproportionately larger recoveries.",
          "This is why responsible education emphasises survival and process quality rather than short-term profit screenshots.",
        ],
      },
      {
        heading: "Process over outcome",
        paragraphs: [
          "A good decision can have a poor outcome, and a poor decision can be rewarded by luck. Reviewing decisions rather than only outcomes builds better long-term judgement.",
          "Nothing in this article is personalised financial advice. It is a conceptual introduction to risk awareness.",
        ],
      },
    ],
  },
  {
    slug: "currency-pairs-and-exchange-rates",
    title: "Currency Pairs and Exchange Rates: Forex Education Essentials",
    excerpt:
      "Forex quotes are relative by design. Learn how base and quote currencies work, what pips represent, and why leverage demands respect.",
    category: "Forex Education",
    date: "2026-03-11",
    readingTime: "6 min read",
    author: "S.V. Academy Education Desk",
    sections: [
      {
        heading: "A currency pair is a relative quote",
        paragraphs: [
          "A forex quote expresses the value of one currency against another. The first currency is the base and the second is the quote. A rising pair means the base currency is strengthening relative to the quote currency.",
          "This relative structure is why currency analysis always considers both sides of a pair rather than a single currency in isolation.",
        ],
      },
      {
        heading: "Pips, lots and quotation",
        paragraphs: [
          "A pip is a conventional unit used to describe small price changes in many currency pairs, although conventions differ for some pairs. Lot size describes the quantity of currency in a transaction.",
          "Learners should read the contract specifications of any platform or instrument they study, because conventions are not universal.",
        ],
      },
      {
        heading: "What moves exchange rates",
        paragraphs: [
          "Interest rate expectations, inflation, economic growth, trade balances, capital flows and geopolitical events can all influence currencies. Markets often move on expectations rather than the news itself.",
          "No single factor explains every move, and forecasts can be wrong even when the reasoning sounds convincing.",
        ],
      },
      {
        heading: "Leverage and risk in forex",
        paragraphs: [
          "Currency markets are often accessed through leveraged products, which magnify both gains and losses relative to the margin committed. Small exchange-rate movements can therefore have a large financial impact.",
          "Regulations around forex participation differ by jurisdiction and can change. Learners should review current rules and consult qualified professionals before considering any participation. This article is educational only.",
        ],
      },
    ],
  },
  {
    slug: "commodity-markets-precious-metals-energy",
    title: "Commodity Markets: How Precious Metals and Energy Are Studied",
    excerpt:
      "Commodity prices connect physical supply, demand and financial participation. Learn how educators approach precious metals and energy markets.",
    category: "Commodity Markets",
    date: "2026-03-18",
    readingTime: "6 min read",
    author: "S.V. Academy Education Desk",
    sections: [
      {
        heading: "What makes commodities different",
        paragraphs: [
          "Commodities are physical goods such as gold, silver, crude oil and agricultural products. Their markets connect producers, consumers, hedgers and financial participants.",
          "Because commodities are physical, factors such as weather, geopolitics, storage, transport and production cycles can matter alongside financial conditions.",
        ],
      },
      {
        heading: "Precious metals",
        paragraphs: [
          "Gold and silver are studied for their roles in investment, industry and jewellery demand. Learners often examine real interest rate expectations, currency movements and risk sentiment when studying precious metals.",
          "No single relationship holds all the time. Educational analysis focuses on frameworks rather than permanent rules.",
        ],
      },
      {
        heading: "Energy markets",
        paragraphs: [
          "Crude oil and natural gas are influenced by production decisions, inventories, economic activity and geopolitical developments. Energy markets can be volatile when supply expectations shift quickly.",
          "Understanding contract specifications, expiry and rollover concepts is essential before interpreting any commodity chart.",
        ],
      },
      {
        heading: "Risk-aware study",
        paragraphs: [
          "Commodity derivatives can involve leverage and gap risk. Educational examples should never be read as trading instructions or price forecasts.",
          "The objective is to understand how these markets function and how global influences interact, not to promise returns.",
        ],
      },
    ],
  },
  {
    slug: "blockchain-and-digital-asset-risk",
    title: "Blockchain and Digital Assets: A Risk-First Introduction",
    excerpt:
      "Separate the technology from the hype. Learn what blockchains do, how digital asset markets differ, and which risks deserve attention.",
    category: "Cryptocurrency Fundamentals",
    date: "2026-03-24",
    readingTime: "7 min read",
    author: "S.V. Academy Education Desk",
    sections: [
      {
        heading: "What a blockchain does",
        paragraphs: [
          "A blockchain is a shared database maintained by a network rather than a single central operator. Transactions are grouped into blocks and linked cryptographically, making past records difficult to alter.",
          "This design can support digital assets without a central issuer, but it also introduces new questions around governance, scalability and security.",
        ],
      },
      {
        heading: "Coins, tokens and market structure",
        paragraphs: [
          "A coin typically operates on its own network, while a token is usually issued on top of an existing network. Market structure includes exchanges, custodians, wallets and liquidity providers.",
          "Not all digital assets serve the same purpose, and many have limited utility. Learners should evaluate claims carefully rather than relying on popularity.",
        ],
      },
      {
        heading: "Volatility and custody",
        paragraphs: [
          "Digital asset prices can move sharply within short periods. Custody adds another layer of risk: losing private keys can mean losing access permanently, while third-party custody introduces platform risk.",
          "Security concepts such as backups, phishing awareness and verification are part of responsible education in this area.",
        ],
      },
      {
        heading: "Education without promotion",
        paragraphs: [
          "S.V. Academy does not promote any coin, token, exchange or scheme. The purpose of cryptocurrency education is to explain technology, market structure and risk.",
          "Digital assets may not be suitable for everyone, and their regulatory treatment continues to evolve. This article is not investment advice.",
        ],
      },
    ],
  },
  {
    slug: "trading-psychology-and-emotional-discipline",
    title: "Trading Psychology: Building Emotional Discipline as a Learner",
    excerpt:
      "Fear, greed and overconfidence influence decisions. Learn practical ways to recognise bias and build a calmer, review-based learning routine.",
    category: "Trading Psychology",
    date: "2026-03-30",
    readingTime: "6 min read",
    author: "S.V. Academy Education Desk",
    sections: [
      {
        heading: "Why psychology matters",
        paragraphs: [
          "Market decisions are made under uncertainty, which makes them vulnerable to emotion. Fear can lead to hesitation, while overconfidence can lead to oversized risk.",
          "The goal of trading psychology education is not to remove emotion but to recognise its influence before it becomes an impulsive action.",
        ],
      },
      {
        heading: "Common behavioural biases",
        paragraphs: [
          "Confirmation bias pushes learners to seek only information that supports an existing view. Recency bias gives too much weight to the latest outcome. Loss aversion can make losses feel more painful than equivalent gains feel rewarding.",
          "Naming a bias is the first step toward managing it. Structured checklists and written plans can reduce impulsive decisions.",
        ],
      },
      {
        heading: "Journaling as a learning tool",
        paragraphs: [
          "A learning journal records the reason for a decision, the risk accepted and the emotional state at the time. Reviewing entries reveals patterns that memory alone often hides.",
          "Journals are most useful when they are honest. The aim is better self-awareness, not perfect predictions.",
        ],
      },
      {
        heading: "Discipline is a process",
        paragraphs: [
          "Discipline is built through repeatable routines: preparation, defined risk, review and rest. No routine guarantees profits, but a process improves the quality of learning.",
          "If market participation creates distress or financial pressure, stepping back and seeking appropriate professional guidance is the responsible choice.",
        ],
      },
    ],
  },
  {
    slug: "financial-market-terminology-glossary",
    title: "Financial Market Terminology: A Practical Beginner Glossary",
    excerpt:
      "From liquidity and volatility to margin and settlement, this glossary explains common market terms in clear, educational language.",
    category: "Financial Market Terminology",
    date: "2026-04-02",
    readingTime: "8 min read",
    author: "S.V. Academy Education Desk",
    sections: [
      {
        heading: "Market condition terms",
        paragraphs: [
          "Liquidity describes how easily an asset can be traded without a large price impact. Volatility describes the degree of price variation over time. A trend describes directional structure, while a range describes movement between relatively stable boundaries.",
          "These terms describe conditions, not instructions. High volatility, for example, can create both opportunity and elevated risk.",
        ],
      },
      {
        heading: "Trading mechanics",
        paragraphs: [
          "The bid is the price buyers are willing to pay, and the ask is the price sellers are willing to accept. The spread is the difference between them. Volume counts the amount traded during a period.",
          "Order types such as market and limit orders define how a participant wants a trade executed. Understanding execution is part of market literacy.",
        ],
      },
      {
        heading: "Margin and settlement",
        paragraphs: [
          "Margin is capital committed to support a leveraged position. Settlement is the process of completing the exchange of funds and assets after a trade.",
          "Settlement cycles and margin rules can change, so learners should rely on current exchange and broker documentation.",
        ],
      },
      {
        heading: "Keep learning structured",
        paragraphs: [
          "Terminology becomes useful when connected to real market structure. A glossary is a starting point, not a substitute for guided education and practice.",
          "S.V. Academy teaches these concepts for educational purposes only and does not provide investment recommendations.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: BlogPost, count = 3) {
  const sameCategory = blogPosts.filter(
    (candidate) => candidate.slug !== post.slug && candidate.category === post.category
  );
  const others = blogPosts.filter(
    (candidate) => candidate.slug !== post.slug && candidate.category !== post.category
  );
  return [...sameCategory, ...others].slice(0, count);
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}