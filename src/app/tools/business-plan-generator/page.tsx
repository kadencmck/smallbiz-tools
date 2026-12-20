"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

// ── Types ────────────────────────────────────────────────────────────────

type BusinessModel = "product" | "service" | "marketplace" | "subscription" | "franchise";
type BusinessStage = "idea" | "startup" | "existing";
type GeoFocus = "local" | "regional" | "national" | "online";
type MarketSize = "<$1M" | "$1-10M" | "$10-100M" | "$100M+";
type BudgetRange =
  | "$0 (bootstrapped)"
  | "$1K-$10K"
  | "$10K-$50K"
  | "$50K-$100K"
  | "$100K-$500K"
  | "$500K+";

interface FormData {
  // Step 1
  businessName: string;
  industry: string;
  businessModel: BusinessModel;
  stage: BusinessStage;
  // Step 2
  targetCustomer: string;
  geoFocus: GeoFocus;
  marketSize: MarketSize;
  // Step 3
  budgetRange: BudgetRange;
  monthlyRevenueTarget: number;
  revenueStreams: string[];
  employeesPlanned: number;
  // Step 4
  differentiator: string;
  competitor1: string;
  competitor2: string;
  competitor3: string;
  biggestChallenge: string;
}

const INDUSTRIES = [
  "Technology / SaaS",
  "E-commerce / Retail",
  "Food & Beverage",
  "Health & Wellness",
  "Professional Services",
  "Construction / Trades",
  "Real Estate",
  "Education / Tutoring",
  "Marketing / Advertising",
  "Financial Services",
  "Healthcare / Medical",
  "Beauty / Personal Care",
  "Fitness / Sports",
  "Automotive",
  "Travel / Hospitality",
  "Manufacturing",
  "Agriculture / Farming",
  "Entertainment / Media",
  "Cleaning / Janitorial",
  "Pet Services",
  "Home Services",
  "Legal Services",
  "Nonprofit / Social Enterprise",
  "Other",
];

const REVENUE_STREAM_OPTIONS = [
  "Product sales",
  "Service fees",
  "Subscriptions",
  "Advertising",
  "Commissions",
  "Licensing / royalties",
];

const DEFAULT_FORM: FormData = {
  businessName: "",
  industry: "Technology / SaaS",
  businessModel: "service",
  stage: "idea",
  targetCustomer: "",
  geoFocus: "online",
  marketSize: "$1-10M",
  budgetRange: "$1K-$10K",
  monthlyRevenueTarget: 10000,
  revenueStreams: ["Service fees"],
  employeesPlanned: 1,
  differentiator: "",
  competitor1: "",
  competitor2: "",
  competitor3: "",
  biggestChallenge: "",
};

// ── Industry data for realistic generation ───────────────────────────────

interface IndustryData {
  cogsPercent: number;
  marketingPercent: number;
  rentMonthly: number;
  avgPayroll: number;
  trends: string[];
  challenges: string[];
  opportunities: string[];
}

const INDUSTRY_DATA: Record<string, IndustryData> = {
  "Technology / SaaS": { cogsPercent: 0.15, marketingPercent: 0.25, rentMonthly: 500, avgPayroll: 6500, trends: ["AI-powered automation is reshaping buyer expectations", "Product-led growth is replacing traditional sales funnels", "Vertical SaaS platforms are outperforming horizontal solutions"], challenges: ["Customer acquisition costs have risen 60% over the past five years", "Churn reduction remains the top growth lever", "Competition from well-funded startups and big tech incumbents"], opportunities: ["SMBs are rapidly adopting cloud-based tools post-pandemic", "API-first architectures enable new integration marketplaces", "Usage-based pricing is unlocking previously underserved segments"] },
  "E-commerce / Retail": { cogsPercent: 0.45, marketingPercent: 0.20, rentMonthly: 1200, avgPayroll: 3500, trends: ["Social commerce is growing at 30% annually", "Same-day and next-day delivery is becoming the standard", "Sustainability and ethical sourcing drive purchasing decisions"], challenges: ["Amazon dominates search-driven product discovery", "Return rates average 20-30% for online apparel", "Paid ad costs continue to climb on Meta and Google"], opportunities: ["Niche DTC brands are thriving through community building", "Subscription boxes create predictable recurring revenue", "Livestream shopping is gaining traction in Western markets"] },
  "Food & Beverage": { cogsPercent: 0.35, marketingPercent: 0.10, rentMonthly: 3000, avgPayroll: 3200, trends: ["Plant-based and functional foods continue double-digit growth", "Ghost kitchens are lowering barriers to entry", "Local sourcing and farm-to-table storytelling resonate with consumers"], challenges: ["Food cost inflation is squeezing margins across the industry", "Labor shortages affect staffing reliability", "Health and safety compliance adds operational overhead"], opportunities: ["Meal kit and prepared food delivery markets are expanding", "Alcohol-free and low-sugar beverages are surging", "Catering and corporate meal programs are rebounding post-pandemic"] },
  "Health & Wellness": { cogsPercent: 0.30, marketingPercent: 0.20, rentMonthly: 2000, avgPayroll: 4000, trends: ["Telehealth and virtual wellness programs are now mainstream", "Consumers are spending more on preventive health", "Wearable health technology creates new data-driven service models"], challenges: ["Regulatory compliance varies significantly by state", "Consumer trust requires credentialing and social proof", "Market saturation in supplements and generic fitness programs"], opportunities: ["Mental health services have massive unmet demand", "Corporate wellness programs represent a large B2B channel", "Personalized nutrition and genomics-based health are emerging"] },
  "Professional Services": { cogsPercent: 0.10, marketingPercent: 0.15, rentMonthly: 800, avgPayroll: 5500, trends: ["Remote and hybrid delivery is now expected by clients", "Productized services are replacing hourly billing", "Specialization beats generalization for client acquisition"], challenges: ["Scope creep erodes margins on project-based work", "Finding and retaining skilled talent is expensive", "Clients increasingly compare service providers on price alone"], opportunities: ["Fractional executive services are in high demand", "AI tools let small firms deliver enterprise-level output", "Niche consulting in compliance and sustainability is growing"] },
  "Construction / Trades": { cogsPercent: 0.50, marketingPercent: 0.08, rentMonthly: 1500, avgPayroll: 4200, trends: ["Green building and energy efficiency retrofits are booming", "Skilled labor shortages are driving wages up", "Construction technology adoption is accelerating"], challenges: ["Material cost volatility makes bidding difficult", "Permitting and regulatory timelines add project delays", "Insurance and liability costs continue to increase"], opportunities: ["Infrastructure spending bills are creating new project pipelines", "Smart home installation is a fast-growing add-on service", "Aging housing stock drives steady renovation demand"] },
  "Real Estate": { cogsPercent: 0.08, marketingPercent: 0.20, rentMonthly: 1000, avgPayroll: 4500, trends: ["PropTech platforms are streamlining transactions", "Remote work is redistributing housing demand geographically", "Short-term rental regulations are reshaping investor strategies"], challenges: ["Interest rate fluctuations directly impact deal volume", "Inventory shortages limit transaction opportunities", "Commission compression from discount brokerages"], opportunities: ["Property management for remote investors is a growing niche", "Commercial-to-residential conversions are gaining momentum", "Real estate data analytics services are in demand"] },
  "Education / Tutoring": { cogsPercent: 0.12, marketingPercent: 0.18, rentMonthly: 800, avgPayroll: 3800, trends: ["Online and hybrid learning is now permanent", "Micro-credentialing is challenging traditional degrees", "AI-powered adaptive learning is personalizing education at scale"], challenges: ["Free content on YouTube and Khan Academy sets price expectations", "Student and parent acquisition costs are significant", "Credibility requires demonstrated outcomes and testimonials"], opportunities: ["Test prep and college admissions consulting command premium pricing", "Corporate upskilling budgets are increasing annually", "STEM and coding education for children is a high-growth niche"] },
  "Marketing / Advertising": { cogsPercent: 0.15, marketingPercent: 0.15, rentMonthly: 600, avgPayroll: 5000, trends: ["AI content generation is transforming production workflows", "First-party data strategies are replacing third-party cookies", "Short-form video dominates engagement metrics"], challenges: ["Clients expect measurable ROI from every dollar spent", "Platform algorithm changes can disrupt campaign performance overnight", "Talent competition with big agencies and in-house teams"], opportunities: ["SMBs need affordable marketing management services", "Influencer marketing for B2B is an underserved segment", "Marketing analytics and attribution consulting is in high demand"] },
  "Financial Services": { cogsPercent: 0.10, marketingPercent: 0.18, rentMonthly: 1200, avgPayroll: 6000, trends: ["Embedded finance is integrating payments into non-financial platforms", "Regulatory technology is becoming essential for compliance", "Cryptocurrency and digital asset services are maturing"], challenges: ["Regulatory requirements vary by state and change frequently", "Consumer trust takes years to build and moments to lose", "Competing against incumbents with massive technology budgets"], opportunities: ["Underbanked populations represent a large untapped market", "Financial literacy platforms are gaining consumer and investor interest", "Automated bookkeeping and tax prep for freelancers is growing rapidly"] },
  "Healthcare / Medical": { cogsPercent: 0.25, marketingPercent: 0.12, rentMonthly: 3500, avgPayroll: 5500, trends: ["Telehealth adoption has permanently expanded access to care", "Value-based care models are replacing fee-for-service", "Patient experience and satisfaction drive referrals and reviews"], challenges: ["HIPAA compliance and data security are non-negotiable costs", "Insurance reimbursement complexities affect cash flow", "Staffing shortages across clinical and administrative roles"], opportunities: ["Behavioral health services have unprecedented demand", "Remote patient monitoring technology is creating new revenue streams", "Concierge and direct primary care models are growing"] },
  "Beauty / Personal Care": { cogsPercent: 0.35, marketingPercent: 0.22, rentMonthly: 2000, avgPayroll: 3200, trends: ["Clean and natural beauty products are dominating consumer preferences", "Social media is the primary discovery channel for new brands", "Personalization through quizzes and AI-driven recommendations is standard"], challenges: ["Market is highly saturated with new brands launching daily", "Influencer marketing costs have increased significantly", "Ingredient sourcing and supply chain transparency are expected"], opportunities: ["Men's grooming market is expanding at double-digit rates", "Inclusive beauty for all skin tones and types is a growth segment", "Subscription-based beauty services create recurring revenue"] },
  "Fitness / Sports": { cogsPercent: 0.25, marketingPercent: 0.18, rentMonthly: 2500, avgPayroll: 3500, trends: ["Hybrid fitness combining in-person and virtual classes is the new norm", "Wearable technology integration enhances member experience", "Recovery and wellness services complement traditional fitness"], challenges: ["High member churn rates require constant acquisition efforts", "Equipment and facility maintenance are significant ongoing costs", "Free fitness content on YouTube competes with paid memberships"], opportunities: ["Corporate wellness partnerships provide stable B2B revenue", "Youth sports training and camps have strong seasonal demand", "Boutique fitness concepts command premium pricing"] },
  "Automotive": { cogsPercent: 0.50, marketingPercent: 0.10, rentMonthly: 2500, avgPayroll: 4000, trends: ["Electric vehicle servicing requires new specializations", "Connected car technology is creating new service categories", "Mobile mechanic services are gaining consumer adoption"], challenges: ["Specialized diagnostic equipment requires significant investment", "OEM dealer networks have competitive advantages in parts and warranty", "Environmental regulations increase compliance costs"], opportunities: ["EV maintenance and conversion services are early-stage growth markets", "Fleet management services for delivery companies are expanding", "Detailing and paint protection services have high margins"] },
  "Travel / Hospitality": { cogsPercent: 0.40, marketingPercent: 0.18, rentMonthly: 3000, avgPayroll: 3200, trends: ["Experience-based travel is outpacing traditional tourism", "Bleisure travel blending business and leisure is growing", "Sustainable and eco-tourism is a major consumer preference"], challenges: ["Seasonal demand fluctuations require careful cash flow planning", "OTA commissions cut significantly into margins", "Staff turnover rates are among the highest of any industry"], opportunities: ["Unique local experiences and tours command premium pricing", "Pet-friendly and accessibility-focused accommodations are underserved", "Workation packages targeting remote workers are a new category"] },
  "Manufacturing": { cogsPercent: 0.55, marketingPercent: 0.08, rentMonthly: 3500, avgPayroll: 4200, trends: ["Reshoring and nearshoring are accelerating due to supply chain concerns", "Additive manufacturing (3D printing) is enabling small-batch production", "IoT and smart factory technology improve quality and efficiency"], challenges: ["Raw material price volatility impacts margin predictability", "Finding skilled machinists and technicians is increasingly difficult", "Minimum order quantities and cash tied up in inventory"], opportunities: ["Custom and small-batch manufacturing serves underserved niches", "Sustainable manufacturing practices attract ESG-conscious buyers", "Contract manufacturing for DTC brands is a growing segment"] },
  "Agriculture / Farming": { cogsPercent: 0.45, marketingPercent: 0.08, rentMonthly: 1000, avgPayroll: 3200, trends: ["Precision agriculture and drone technology improve yield per acre", "Direct-to-consumer farm sales bypass traditional distribution", "Regenerative farming practices attract premium pricing"], challenges: ["Weather and climate variability create unpredictable seasons", "Water rights and land costs are significant barriers", "Commodity price fluctuations affect revenue planning"], opportunities: ["Urban and vertical farming are addressing local food demand", "Specialty and heritage crops command premium prices", "Agritourism creates secondary revenue from farm-based experiences"] },
  "Entertainment / Media": { cogsPercent: 0.20, marketingPercent: 0.22, rentMonthly: 1200, avgPayroll: 4500, trends: ["Creator economy tools are enabling solo content businesses", "Short-form vertical video continues to dominate engagement", "Live events and experiences are rebounding strongly"], challenges: ["Monetization is difficult below large audience thresholds", "Platform dependency creates algorithm risk", "Content saturation makes discoverability harder"], opportunities: ["Niche newsletters and podcasts attract high-value sponsorships", "Corporate video production budgets are increasing", "Virtual events and hybrid experiences have lower overhead"] },
  "Cleaning / Janitorial": { cogsPercent: 0.25, marketingPercent: 0.10, rentMonthly: 400, avgPayroll: 2800, trends: ["Green and eco-friendly cleaning products are increasingly requested", "Post-pandemic hygiene standards remain elevated", "Recurring commercial contracts provide predictable revenue"], challenges: ["Low barriers to entry create intense price competition", "Employee reliability and turnover are persistent issues", "Insurance and bonding costs add to overhead"], opportunities: ["Specialized cleaning for medical facilities commands higher rates", "Post-construction cleanup is a high-margin niche", "Residential subscription cleaning services are growing"] },
  "Pet Services": { cogsPercent: 0.30, marketingPercent: 0.15, rentMonthly: 1500, avgPayroll: 3000, trends: ["Pet humanization drives spending on premium services", "Pet insurance adoption is increasing vet visit frequency", "Technology-enabled pet care including GPS and cameras is growing"], challenges: ["Liability insurance costs are significant for boarding and daycare", "Seasonal demand spikes require flexible staffing", "Building trust with pet owners requires reviews and credentials"], opportunities: ["Mobile grooming and pet sitting services reduce overhead", "Pet wellness and nutrition consulting is an emerging niche", "Doggy daycare and boarding are recession-resistant services"] },
  "Home Services": { cogsPercent: 0.35, marketingPercent: 0.12, rentMonthly: 500, avgPayroll: 3500, trends: ["Smart home installation and maintenance is a growing category", "Online booking and scheduling platforms set consumer expectations", "Aging-in-place home modifications are increasing with demographics"], challenges: ["Seasonal variability affects revenue consistency", "Skilled labor shortages limit growth capacity", "Lead generation platforms compress margins"], opportunities: ["Maintenance subscription plans create recurring revenue", "Energy efficiency upgrades are driven by incentive programs", "Handyman services have low startup costs and high demand"] },
  "Legal Services": { cogsPercent: 0.08, marketingPercent: 0.15, rentMonthly: 1200, avgPayroll: 6000, trends: ["Legal technology is automating document preparation and review", "Unbundled legal services let clients pay only for what they need", "Virtual law practices reduce overhead significantly"], challenges: ["Bar requirements and ethical rules limit geographic expansion", "Client acquisition costs are high in competitive practice areas", "Collecting receivables from individuals is an ongoing challenge"], opportunities: ["Small business formation and compliance services have steady demand", "Immigration and estate planning are growing practice areas", "Legal subscription services for small businesses are emerging"] },
  "Nonprofit / Social Enterprise": { cogsPercent: 0.20, marketingPercent: 0.10, rentMonthly: 800, avgPayroll: 3800, trends: ["Impact measurement and reporting are becoming standard requirements", "Earned revenue models are supplementing traditional grant funding", "Corporate social responsibility partnerships provide stable funding"], challenges: ["Grant funding cycles create cash flow unpredictability", "Donor fatigue requires constant engagement and storytelling", "Demonstrating measurable impact is essential for continued funding"], opportunities: ["Social enterprise models generate sustainable operating revenue", "Community development financial institutions offer favorable lending", "Government contracts for social services are expanding"] },
  "Other": { cogsPercent: 0.30, marketingPercent: 0.15, rentMonthly: 1200, avgPayroll: 4000, trends: ["Digital transformation is creating opportunities across all industries", "Consumer expectations for convenience and speed continue to rise", "Sustainability practices are becoming a competitive differentiator"], challenges: ["Market competition requires clear differentiation", "Customer acquisition costs are rising across channels", "Keeping pace with technology changes demands ongoing investment"], opportunities: ["Underserved niches exist in almost every industry vertical", "AI and automation tools are leveling the playing field for small businesses", "Remote service delivery expands addressable markets beyond local geography"] },
};

function getIndustryData(industry: string): IndustryData {
  return INDUSTRY_DATA[industry] || INDUSTRY_DATA["Other"];
}

// ── Financial helpers ────────────────────────────────────────────────────

function parseBudgetMidpoint(budget: BudgetRange): number {
  const map: Record<BudgetRange, number> = {
    "$0 (bootstrapped)": 0,
    "$1K-$10K": 5000,
    "$10K-$50K": 30000,
    "$50K-$100K": 75000,
    "$100K-$500K": 250000,
    "$500K+": 750000,
  };
  return map[budget];
}

function fmt(n: number): string {
  if (n >= 1000000) return "$" + (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return "$" + Math.round(n).toLocaleString();
  return "$" + Math.round(n).toString();
}

function sCurve(month: number, target: number): number {
  // S-curve: slow start, accelerate mid-year, plateau near target
  const t = month / 12;
  const s = 1 / (1 + Math.exp(-10 * (t - 0.4)));
  return Math.round(target * s);
}

interface MonthlyProjection {
  month: number;
  revenue: number;
  cogs: number;
  marketing: number;
  payroll: number;
  rent: number;
  otherFixed: number;
  totalExpenses: number;
  netIncome: number;
}

interface FinancialSummary {
  monthly: MonthlyProjection[];
  year1Revenue: number;
  year1Expenses: number;
  year1Net: number;
  year2Revenue: number;
  year2Net: number;
  year3Revenue: number;
  year3Net: number;
  breakEvenMonth: number | null;
  startupCost: number;
}

function computeFinancials(data: FormData): FinancialSummary {
  const ind = getIndustryData(data.industry);
  const startupCost = parseBudgetMidpoint(data.budgetRange);
  const target = data.monthlyRevenueTarget || 10000;
  const employees = Math.max(data.employeesPlanned, 1);
  const payroll = ind.avgPayroll * employees;
  const rent = ind.rentMonthly;
  const otherFixed = 500; // software, insurance, misc

  const monthly: MonthlyProjection[] = [];
  let totalRevenue = 0;
  let totalExpenses = 0;
  let breakEvenMonth: number | null = null;

  for (let m = 1; m <= 12; m++) {
    const revenue = sCurve(m, target);
    const cogs = Math.round(revenue * ind.cogsPercent);
    const marketing = Math.round(revenue * ind.marketingPercent + 300);
    const te = cogs + marketing + payroll + rent + otherFixed;
    const net = revenue - te;
    totalRevenue += revenue;
    totalExpenses += te;

    if (breakEvenMonth === null && net >= 0 && m > 1) {
      breakEvenMonth = m;
    }

    monthly.push({ month: m, revenue, cogs, marketing, payroll, rent, otherFixed, totalExpenses: te, netIncome: net });
  }

  const year1Net = totalRevenue - totalExpenses;
  const year2Revenue = Math.round(totalRevenue * 1.5);
  const year2Expenses = Math.round(totalExpenses * 1.3);
  const year3Revenue = Math.round(totalRevenue * 2);
  const year3Expenses = Math.round(totalExpenses * 1.5);

  return {
    monthly,
    year1Revenue: totalRevenue,
    year1Expenses: totalExpenses,
    year1Net,
    year2Revenue,
    year2Net: year2Revenue - year2Expenses,
    year3Revenue,
    year3Net: year3Revenue - year3Expenses,
    breakEvenMonth,
    startupCost,
  };
}

// ── Plan generation ──────────────────────────────────────────────────────

function generatePlan(data: FormData, currentDate: string): { title: string; content: string }[] {
  const name = data.businessName || "Your Business";
  const ind = data.industry;
  const indData = getIndustryData(ind);
  const model = data.businessModel;
  const target = data.targetCustomer || "your target customers";
  const geo = data.geoFocus;
  const competitors = [data.competitor1, data.competitor2, data.competitor3].filter(Boolean);
  const diff = data.differentiator || "a unique value proposition tailored to customer needs";
  const challenge = data.biggestChallenge || "scaling efficiently while maintaining quality";
  const fin = computeFinancials(data);
  const streams = data.revenueStreams.length > 0 ? data.revenueStreams : ["Service fees"];

  const modelLabel: Record<BusinessModel, string> = {
    product: "product-based",
    service: "service-based",
    marketplace: "marketplace",
    subscription: "subscription-based",
    franchise: "franchise",
  };

  const geoLabel: Record<GeoFocus, string> = {
    local: "local",
    regional: "regional",
    national: "national",
    online: "online and digital",
  };

  const stageLabel: Record<BusinessStage, string> = {
    idea: "concept stage",
    startup: "early-stage startup",
    existing: "established business",
  };

  // ── Executive Summary ──
  const execSummary = `${name} is a ${stageLabel[data.stage]} ${modelLabel[model]} company operating in the ${ind} industry. The business serves ${target} with a ${geoLabel[geo]} focus${competitors.length > 0 ? `, competing against established players like ${competitors.join(", ")}` : ""}.

What sets ${name} apart is ${diff}. The company aims to generate ${fmt(data.monthlyRevenueTarget)}/month in revenue by the end of Year 1, growing to ${fmt(fin.year2Revenue)} in annual revenue by Year 2 and ${fmt(fin.year3Revenue)} by Year 3.

${fin.startupCost > 0 ? `The business requires an estimated ${fmt(fin.startupCost)} in startup capital, which will fund initial operations, marketing, and infrastructure. ${fin.breakEvenMonth ? `Based on current projections, ${name} expects to reach monthly break-even by Month ${fin.breakEvenMonth}.` : `The path to break-even will depend on customer acquisition pace and cost management.`}` : `${name} is bootstrapped, keeping initial investment minimal and reinvesting revenue for growth. ${fin.breakEvenMonth ? `Break-even is projected for Month ${fin.breakEvenMonth}.` : ""}`}

The biggest challenge facing the business is ${challenge}. This plan outlines the strategy for addressing that challenge while building a sustainable, profitable company.

Prepared: ${currentDate}`;

  // ── Company Description ──
  const companyDesc = `${name} operates as a ${modelLabel[model]} business in the ${ind} sector. ${data.stage === "idea" ? `The company is currently in the concept stage, moving toward launch with a clear vision for serving ${target}.` : data.stage === "startup" ? `As an early-stage startup, ${name} is focused on validating its market fit and building an initial customer base among ${target}.` : `As an established business, ${name} has proven its model and is now focused on scaling operations and deepening its relationship with ${target}.`}

Business Model: ${model.charAt(0).toUpperCase() + model.slice(1)}
Industry: ${ind}
Geographic Focus: ${geoLabel[geo].charAt(0).toUpperCase() + geoLabel[geo].slice(1)}
Stage: ${stageLabel[data.stage].charAt(0).toUpperCase() + stageLabel[data.stage].slice(1)}
Planned Team Size: ${data.employeesPlanned} ${data.employeesPlanned === 1 ? "person" : "people"}

Mission: ${name} exists to deliver meaningful value to ${target} by providing ${model === "product" ? "high-quality products" : model === "service" ? "expert services" : model === "marketplace" ? "a trusted platform connecting buyers and sellers" : model === "subscription" ? "ongoing access to valuable tools and resources" : "a proven business system"} in the ${ind} space. The company is built on the belief that ${diff}.

Key Milestones:
- Months 1-3: Complete business setup, finalize branding, build initial ${model === "product" ? "product inventory" : model === "marketplace" ? "platform MVP" : model === "subscription" ? "subscription platform" : "service offerings"}, and begin pre-launch marketing to ${target}.
- Months 4-6: Launch to market, acquire first paying customers, gather feedback, and iterate on the core offering. Target: reach ${fmt(sCurve(6, data.monthlyRevenueTarget))}/month in revenue.
- Months 7-12: Scale marketing efforts, build operational systems, and optimize unit economics. Target: reach ${fmt(data.monthlyRevenueTarget)}/month in revenue.
- Year 2: Expand offerings, grow the team to support increased demand, and push toward ${fmt(fin.year2Revenue)} in annual revenue.`;

  // ── Market Analysis ──
  const competitorAnalysis = competitors.length > 0
    ? competitors.map((c, i) => `${i + 1}. ${c}: As a known player in the ${ind} space, ${c} likely has an established customer base and brand recognition. However, ${name} differentiates by focusing specifically on ${target} and offering ${diff}. Where ${c} may take a broad approach, ${name} is purpose-built for a specific segment.`).join("\n\n")
    : `The ${ind} market includes a mix of established incumbents and emerging startups. Without naming specific competitors, the competitive landscape is characterized by companies competing on price, quality, and customer experience. ${name} has an opportunity to carve out a defensible position by focusing exclusively on ${target}.`;

  const marketAnalysis = `Industry Overview:
The ${ind} industry presents significant opportunity for ${modelLabel[model]} businesses targeting ${target}. The addressable market is estimated at ${data.marketSize}, with the following trends shaping the landscape:

- ${indData.trends[0]}.
- ${indData.trends[1]}.
- ${indData.trends[2]}.

Target Market Profile:
${name} serves ${target} within a ${geoLabel[geo]} geography. These customers are looking for ${model === "product" ? "products" : model === "service" ? "services" : model === "marketplace" ? "a reliable platform" : model === "subscription" ? "ongoing solutions" : "a proven system"} that address their specific needs in the ${ind} space. The company's ${geoLabel[geo]} focus ${geo === "local" ? "enables deep community relationships and word-of-mouth referrals" : geo === "regional" ? "balances market size with manageable logistics and competitive density" : geo === "national" ? "provides a large addressable market, though it requires scalable marketing and fulfillment" : "eliminates geographic constraints and enables cost-effective customer acquisition through digital channels"}.

Competitive Landscape:
${competitorAnalysis}

Competitive Advantage:
${name} differentiates through: ${diff}. This is not easily replicated because it reflects a deep understanding of what ${target} actually need, rather than a one-size-fits-all approach. While competitors may offer similar surface-level solutions, ${name} is designed from the ground up to solve the specific pain points of its target segment.

Industry Challenges:
${indData.challenges.map(c => `- ${c}.`).join("\n")}

Market Opportunities:
${indData.opportunities.map(o => `- ${o}.`).join("\n")}`;

  // ── Products / Services ──
  const productsServices = model === "product"
    ? `${name} offers products tailored for ${target} in the ${ind} market. The product line is designed around the core differentiator: ${diff}.

Product Strategy:
The initial product offering will focus on solving the most pressing need for ${target}. Rather than launching with a broad catalog, ${name} will start with a focused lineup, gather customer feedback, and expand based on validated demand. This lean approach minimizes inventory risk while ensuring product-market fit.

Revenue Streams: ${streams.join(", ")}

Pricing Approach:
Pricing will be ${data.marketSize === "$100M+" || data.marketSize === "$10-100M" ? "competitive within the broader market, using value-based pricing that reflects the specific benefits delivered to " + target : "positioned to capture strong margins while remaining accessible to " + target}. Early pricing will be validated through customer interviews and competitive benchmarking against ${competitors.length > 0 ? competitors.join(", ") : "comparable offerings"}.

Fulfillment:
${geo === "online" ? "Products will be fulfilled through an e-commerce platform with third-party logistics for shipping and warehousing, keeping fixed costs low during the growth phase." : geo === "local" ? "Products will be available through direct local sales, reducing shipping costs and enabling personal customer relationships." : "Distribution will be managed through a combination of direct sales and channel partnerships across the " + geoLabel[geo] + " market."}`
    : model === "service"
    ? `${name} provides professional services to ${target} in the ${ind} sector. The service offering is built around the company's core strength: ${diff}.

Service Delivery Model:
${geo === "online" ? `Services are delivered virtually, enabling ${name} to serve clients regardless of location while keeping overhead low. This model scales efficiently because it eliminates travel time and geographic constraints.` : `Services are delivered ${geo === "local" ? "in-person within the local market" : "across the " + geoLabel[geo] + " territory"}, creating strong client relationships through direct interaction and hands-on support.`}

Revenue Streams: ${streams.join(", ")}

Service Packages:
Rather than a one-size-fits-all approach, ${name} offers tiered service packages that accommodate different budgets and needs among ${target}. This structure encourages clients to start with an entry-level engagement and upgrade as they experience value, maximizing lifetime customer value.

Capacity Planning:
With a team of ${data.employeesPlanned}, ${name} can initially handle approximately ${data.employeesPlanned * 8}-${data.employeesPlanned * 15} active client engagements simultaneously, depending on project complexity. As demand grows beyond capacity, the company will hire additional team members, targeting a sustainable utilization rate of 75-80%.`
    : model === "marketplace"
    ? `${name} operates a marketplace platform connecting participants in the ${ind} space, specifically serving ${target}. The platform's core value proposition is ${diff}.

Platform Strategy:
Marketplace businesses face the classic chicken-and-egg challenge. ${name} will address this by ${data.stage === "idea" ? "launching with a supply-first strategy, onboarding providers before opening to demand-side users" : "leveraging existing relationships to seed both sides of the marketplace simultaneously"}. The goal is reaching liquidity—the point where both sides consistently find value—as quickly as possible.

Revenue Streams: ${streams.join(", ")}

Trust and Safety:
The platform includes verification systems, review mechanisms, and dispute resolution processes designed to build confidence among ${target}. Trust is the currency of marketplace businesses, and ${name} invests in it from day one.`
    : model === "subscription"
    ? `${name} offers a subscription-based solution for ${target} in the ${ind} market. Subscribers receive ongoing access to ${diff}.

Subscription Tiers:
The company offers multiple pricing tiers to capture different segments of ${target}. The entry-level tier provides core functionality at an accessible price point, while premium tiers unlock advanced features, priority support, and additional value that justifies a higher monthly investment.

Revenue Streams: ${streams.join(", ")}

Retention Strategy:
The subscription model lives and dies by retention. ${name} will monitor churn closely and invest in onboarding optimization, regular feature releases, proactive customer success outreach, and community building. The target is monthly churn below 5% by the end of Year 1, improving to below 3% by Year 2.

Pricing Evolution:
Initial pricing will be validated through early adopter feedback and willingness-to-pay research. ${name} will resist the temptation to compete purely on price, instead focusing on delivering enough value that ${target} consider the subscription a no-brainer investment.`
    : `${name} operates a franchise model in the ${ind} space, providing ${target} with a proven business system and ongoing support. The franchise differentiates through ${diff}.

Franchise Model:
The model provides franchisees with established branding, operational playbooks, vendor relationships, and marketing support. This reduces the risk and learning curve for individual operators while enabling ${name} to scale quickly across ${geoLabel[geo]} markets.

Revenue Streams: ${streams.join(", ")}`;

  // ── Marketing Strategy ──
  const marketingStrategy = `Brand Positioning:
${name} positions itself as the go-to ${modelLabel[model]} solution for ${target} in the ${ind} space. The brand message centers on ${diff}, communicated consistently across all channels.

${geo === "online" ? `Digital Marketing Strategy:
As an online-focused business, ${name} invests heavily in digital customer acquisition:

- Content Marketing and SEO: Publishing valuable content targeting keywords that ${target} search for. This builds organic traffic that compounds over time and reduces dependency on paid advertising.
- Social Media: Maintaining an active presence on platforms where ${target} spend time, sharing insights, customer stories, and industry analysis.
- Email Marketing: Building a subscriber list from day one and nurturing leads with automated sequences that demonstrate value before asking for the sale.
- Paid Advertising: Running targeted campaigns on Google and social platforms, carefully tracking cost per acquisition and return on ad spend.` : geo === "local" ? `Local Marketing Strategy:
As a locally-focused business, ${name} prioritizes high-trust, community-based marketing:

- Local SEO and Google Business Profile: Ensuring ${name} appears prominently when ${target} search for ${ind} solutions nearby.
- Community Networking: Building relationships through local business groups, chambers of commerce, and industry events.
- Referral Programs: Incentivizing satisfied customers to refer others in the community.
- Direct Outreach: Personally connecting with potential customers in the service area.` : `Regional/National Marketing Strategy:
${name} uses a blend of digital and traditional marketing to reach ${target} across a ${geoLabel[geo]} footprint:

- Digital Advertising: Geo-targeted campaigns on Google and social platforms reaching ${target} in priority markets.
- Content Marketing: Publishing industry insights and thought leadership that positions ${name} as an authority in the ${ind} space.
- Partnerships: Collaborating with complementary businesses and industry organizations to access established audiences.
- PR and Media: Earning coverage in industry publications and local media outlets in priority markets.`}

${competitors.length > 0 ? `Competitive Differentiation:
While ${competitors.join(", ")} ${competitors.length === 1 ? "competes" : "compete"} in the same space, ${name} wins customers by focusing on ${diff}. Marketing messaging explicitly addresses the gaps left by existing competitors and positions ${name} as the purpose-built alternative for ${target}.` : ""}

Customer Acquisition Budget:
Based on industry benchmarks for ${ind}, approximately ${Math.round(indData.marketingPercent * 100)}% of revenue will be allocated to marketing and customer acquisition. In the early months, marketing spend will be front-loaded relative to revenue to build initial momentum.`;

  // ── Operations Plan ──
  const operationsPlan = `Day-to-Day Operations:
${name} operates with a lean team of ${data.employeesPlanned} ${data.employeesPlanned === 1 ? "person" : "people"}, ${geo === "online" ? "working remotely with cloud-based tools for collaboration, project management, and customer communication" : "based in " + geoLabel[geo] + " facilities with systems for scheduling, service delivery, and customer management"}.

Key Operational Processes:
${model === "product" ? `- Sourcing and inventory management with ${geo === "online" ? "third-party fulfillment" : "local warehousing"}
- Order processing and quality control before shipment
- Customer service with response-time targets under 24 hours
- Returns and exchanges handled within 48 hours` : model === "service" ? `- Client intake and needs assessment process
- Project scoping and proposal generation
- Service delivery with milestone check-ins
- Quality review and client feedback collection
- Ongoing account management for repeat engagements` : model === "marketplace" ? `- Provider onboarding and verification
- Platform maintenance and feature development
- Dispute resolution and customer support for both sides
- Trust and safety monitoring
- Performance analytics and marketplace health metrics` : model === "subscription" ? `- New subscriber onboarding and activation
- Feature development and release cycles
- Customer success monitoring and churn prevention
- Billing and account management
- Technical infrastructure and uptime management` : `- Franchisee recruitment and onboarding
- Operations manual maintenance and updates
- Quality assurance and brand standards enforcement
- Franchisee support and training programs`}

Technology Stack:
The business uses standard industry tools to maximize efficiency: ${model === "product" ? "e-commerce platform (Shopify or WooCommerce), inventory management, shipping integration, and CRM" : model === "service" ? "project management (Asana or Monday), CRM (HubSpot or Salesforce), invoicing (QuickBooks), and scheduling tools" : model === "marketplace" ? "custom or white-label marketplace platform, payment processing (Stripe), analytics, and communication tools" : model === "subscription" ? "subscription management (Stripe Billing), customer success platform, analytics, and development tools" : "franchise management software, training LMS, communication platform, and reporting dashboard"}.

Biggest Operational Challenge:
${challenge}. ${name} addresses this by building systems and processes from day one that anticipate growth, rather than improvising as complexity increases. Regular operational reviews ensure the business adapts before bottlenecks become crises.`;

  // ── Financial Projections ──
  const q1Rev = fin.monthly.slice(0, 3).reduce((s, m) => s + m.revenue, 0);
  const q2Rev = fin.monthly.slice(3, 6).reduce((s, m) => s + m.revenue, 0);
  const q3Rev = fin.monthly.slice(6, 9).reduce((s, m) => s + m.revenue, 0);
  const q4Rev = fin.monthly.slice(9, 12).reduce((s, m) => s + m.revenue, 0);

  let monthlyTable = "Month     Revenue      COGS        Marketing   Payroll     Rent        Other    Total Exp   Net Income\n";
  monthlyTable += "-".repeat(105) + "\n";
  for (const m of fin.monthly) {
    monthlyTable += `Month ${String(m.month).padStart(2)}   ${fmt(m.revenue).padStart(10)}   ${fmt(m.cogs).padStart(10)}   ${fmt(m.marketing).padStart(10)}   ${fmt(m.payroll).padStart(10)}   ${fmt(m.rent).padStart(8)}   ${fmt(m.otherFixed).padStart(6)}   ${fmt(m.totalExpenses).padStart(10)}   ${fmt(m.netIncome).padStart(10)}\n`;
  }

  let yearlyTable = "Year   Revenue          Expenses         Net Income       Growth\n";
  yearlyTable += "-".repeat(70) + "\n";
  yearlyTable += `  1    ${fmt(fin.year1Revenue).padStart(14)}   ${fmt(fin.year1Expenses).padStart(14)}   ${fmt(fin.year1Net).padStart(14)}        --\n`;
  yearlyTable += `  2    ${fmt(fin.year2Revenue).padStart(14)}   ${fmt(Math.round(fin.year1Expenses * 1.3)).padStart(14)}   ${fmt(fin.year2Net).padStart(14)}      1.5x\n`;
  yearlyTable += `  3    ${fmt(fin.year3Revenue).padStart(14)}   ${fmt(Math.round(fin.year1Expenses * 1.5)).padStart(14)}   ${fmt(fin.year3Net).padStart(14)}      2.0x\n`;

  const financialProjections = `Financial Overview:
These projections are based on ${name} ramping to ${fmt(data.monthlyRevenueTarget)}/month in revenue by the end of Year 1, using industry-standard cost ratios for ${ind} businesses. All numbers are estimates and should be validated with actual market data.

Revenue Ramp (Year 1 by Quarter):
- Q1 (Months 1-3): ${fmt(q1Rev)} — Launch phase, building initial customer base
- Q2 (Months 4-6): ${fmt(q2Rev)} — Growth accelerates as marketing gains traction
- Q3 (Months 7-9): ${fmt(q3Rev)} — Scaling phase with repeat customers and referrals
- Q4 (Months 10-12): ${fmt(q4Rev)} — Approaching target run rate

Year 1 Total Revenue: ${fmt(fin.year1Revenue)}
Year 1 Total Expenses: ${fmt(fin.year1Expenses)}
Year 1 Net: ${fmt(fin.year1Net)}

Monthly Projections (Year 1):

${monthlyTable}
Key Cost Assumptions:
- Cost of Goods Sold: ${Math.round(indData.cogsPercent * 100)}% of revenue (${ind} industry average)
- Marketing: ${Math.round(indData.marketingPercent * 100)}% of revenue + $300/month base
- Payroll: ${fmt(indData.avgPayroll)}/month per employee (${data.employeesPlanned} ${data.employeesPlanned === 1 ? "employee" : "employees"})
- Rent/Workspace: ${fmt(indData.rentMonthly)}/month (typical for ${ind})
- Other Fixed: $500/month (software, insurance, miscellaneous)

${fin.breakEvenMonth ? `Break-Even Analysis:
${name} is projected to reach monthly break-even in Month ${fin.breakEvenMonth}, when revenue surpasses total monthly expenses. Before break-even, the business requires sufficient working capital to cover ${fin.breakEvenMonth - 1} months of operating losses totaling approximately ${fmt(fin.monthly.slice(0, fin.breakEvenMonth - 1).reduce((s, m) => s + Math.abs(Math.min(0, m.netIncome)), 0))}.` : `Break-Even Analysis:
Based on current projections, the business does not reach monthly break-even within Year 1. This is common for businesses targeting ${fmt(data.monthlyRevenueTarget)}/month with the current cost structure. Consider reducing expenses, increasing pricing, or adjusting the revenue target to reach break-even sooner.`}

Three-Year Projection:

${yearlyTable}
Year 2 assumes 1.5x Year 1 revenue with expenses growing at 1.3x (operating leverage improves as fixed costs are spread over more revenue). Year 3 assumes 2x Year 1 revenue with expenses at 1.5x.`;

  const sections: { title: string; content: string }[] = [
    { title: "1. Executive Summary", content: execSummary },
    { title: "2. Company Description", content: companyDesc },
    { title: "3. Market Analysis", content: marketAnalysis },
    { title: `4. Products & Services`, content: productsServices },
    { title: "5. Marketing Strategy", content: marketingStrategy },
    { title: "6. Operations Plan", content: operationsPlan },
    { title: "7. Financial Projections", content: financialProjections },
  ];

  // ── Funding Requirements ──
  if (fin.startupCost > 0) {
    const devPercent = model === "product" ? 35 : model === "marketplace" || model === "subscription" ? 40 : 25;
    const mktPercent = 25;
    const opsPercent = 15;
    const wcPercent = 25;
    const hirePercent = data.employeesPlanned > 1 ? 10 : 0;
    const adjustedWc = wcPercent + (data.employeesPlanned > 1 ? 0 : 10);

    sections.push({
      title: "8. Funding Requirements",
      content: `Total Funding Needed: ${fmt(fin.startupCost)}

Use of Funds:
- ${model === "product" ? "Product Development & Inventory" : model === "marketplace" || model === "subscription" ? "Platform Development" : "Service Setup & Equipment"}: ${fmt(Math.round(fin.startupCost * devPercent / 100))} (${devPercent}%)
- Marketing & Customer Acquisition: ${fmt(Math.round(fin.startupCost * mktPercent / 100))} (${mktPercent}%)
- Operations & Infrastructure: ${fmt(Math.round(fin.startupCost * opsPercent / 100))} (${opsPercent}%)
- Working Capital Reserve: ${fmt(Math.round(fin.startupCost * adjustedWc / 100))} (${adjustedWc}%)${data.employeesPlanned > 1 ? `\n- Initial Hiring: ${fmt(Math.round(fin.startupCost * hirePercent / 100))} (${hirePercent}%)` : ""}

Funding Timeline:
- Months 1-3: ${fmt(Math.round(fin.startupCost * 0.5))} for setup, initial marketing push, and ${model === "product" ? "first inventory purchase" : model === "marketplace" || model === "subscription" ? "MVP development" : "equipment and initial operations"}
- Months 4-6: ${fmt(Math.round(fin.startupCost * 0.3))} for scaling marketing, expanding operations, and iterating based on early customer feedback
- Months 7-12: ${fmt(Math.round(fin.startupCost * 0.2))} held in reserve for working capital and growth opportunities

${fin.breakEvenMonth ? `The business is projected to reach monthly break-even by Month ${fin.breakEvenMonth}. After that point, operations should be self-sustaining from revenue, and any remaining capital serves as a buffer against unexpected costs or growth opportunities.` : "Given the projected timeline to profitability, adequate working capital reserves are essential to sustain operations through the growth phase."}

Recommended Funding Sources:
${fin.startupCost <= 10000 ? "- Personal savings or bootstrapping is realistic at this budget level\n- Consider a small business credit card with 0% introductory APR\n- Friends and family round for additional buffer" : fin.startupCost <= 100000 ? "- SBA microloan (up to $50K) through community lenders\n- Small business line of credit from a local bank\n- Personal investment plus a friends and family round\n- Revenue-based financing once initial sales are established" : "- SBA 7(a) loan for established businesses with collateral\n- Angel investors, especially those with " + ind + " expertise\n- Revenue-based financing as the business scales\n- Consider phased funding to reduce dilution and risk"}`,
    });
  }

  // ── Appendix ──
  const appendixNum = fin.startupCost > 0 ? 9 : 8;
  sections.push({
    title: `${appendixNum}. Next Steps`,
    content: `This business plan is a first draft. To turn it into a fundable, actionable document:

1. Validate revenue assumptions by speaking with 10-20 potential customers in your target market (${target}). Their feedback will either confirm or reshape your projections.

2. Research your competitors thoroughly.${competitors.length > 0 ? ` Start by analyzing ${competitors.join(", ")} — study their pricing, reviews, marketing, and customer complaints. The gaps they leave are your opportunities.` : " Identify 3-5 direct competitors and analyze their pricing, strengths, and weaknesses."}

3. Build detailed financial models in a spreadsheet with monthly cash flow projections. The numbers in this plan are based on industry averages for ${ind} — your actual costs may differ.

4. ${fin.startupCost > 0 ? "Prepare a pitch deck or loan application based on this plan. Lenders and investors want to see that you've thought through the risks and have a realistic path to profitability." : "Track actual revenue and expenses from day one. Compare monthly results against this plan and adjust your strategy based on what the data tells you."}

5. Revisit this plan quarterly. A business plan is a living document, not a one-time exercise. Update your projections, refine your strategy, and document lessons learned.`,
  });

  return sections;
}

// ── Component ────────────────────────────────────────────────────────────

type PlanMode = "full" | "lean-canvas" | "quick-pitch";

const PLAN_MODES: { id: PlanMode; label: string; description: string }[] = [
  { id: "full", label: "Full Business Plan", description: "Complete 7-9 section plan with financial projections" },
  { id: "lean-canvas", label: "Lean Canvas", description: "One-page business model canvas for rapid validation" },
  { id: "quick-pitch", label: "Quick Pitch", description: "Concise investor pitch summary in 60 seconds" },
];

function generateLeanCanvas(data: FormData): { title: string; content: string }[] {
  const name = data.businessName || "Your Business";
  const indData = getIndustryData(data.industry);
  const target = data.targetCustomer || "your target customers";
  const diff = data.differentiator || "a unique value proposition";
  const challenge = data.biggestChallenge || "scaling efficiently";
  const streams = data.revenueStreams.length > 0 ? data.revenueStreams : ["Service fees"];
  const competitors = [data.competitor1, data.competitor2, data.competitor3].filter(Boolean);

  return [
    { title: "Problem", content: `Top 3 problems ${name} solves for ${target}:\n\n1. ${challenge}\n2. ${indData.challenges[0]}\n3. ${indData.challenges[1]}\n\nExisting alternatives: ${competitors.length > 0 ? competitors.join(", ") : "Generic solutions that don't specifically address the needs of " + target}` },
    { title: "Customer Segments", content: `Primary: ${target}\n\nGeographic focus: ${data.geoFocus}\nBusiness model: ${data.businessModel}\nStage: ${data.stage === "idea" ? "Concept validation" : data.stage === "startup" ? "Early traction" : "Growth scaling"}\n\nEarly adopters: The subset of ${target} who are most frustrated with current solutions and willing to try something new.` },
    { title: "Unique Value Proposition", content: `${diff}\n\nHigh-level concept: ${name} is the ${data.businessModel}-based solution purpose-built for ${target} in the ${data.industry} space.` },
    { title: "Solution", content: `Core offering that addresses each problem:\n\n1. ${data.businessModel === "product" ? "A product designed specifically for " + target : data.businessModel === "service" ? "Expert services tailored to " + target : data.businessModel === "subscription" ? "Ongoing access to tools and resources for " + target : data.businessModel === "marketplace" ? "A platform connecting " + target + " with providers" : "A proven franchise system for " + target}\n2. Leveraging industry trends: ${indData.trends[0]}\n3. Built to overcome: ${challenge}` },
    { title: "Channels", content: `How ${name} reaches ${target}:\n\n${data.geoFocus === "online" ? "- Content marketing & SEO\n- Social media advertising\n- Email marketing\n- Partnerships & integrations" : data.geoFocus === "local" ? "- Local SEO & Google Business Profile\n- Community networking & referrals\n- Direct outreach\n- Local events & partnerships" : "- Digital advertising (geo-targeted)\n- Industry partnerships\n- Content marketing\n- PR & media outreach"}` },
    { title: "Revenue Streams", content: `${streams.map(s => "- " + s).join("\n")}\n\nTarget: ${fmt(data.monthlyRevenueTarget)}/month by end of Year 1\nMarket size: ${data.marketSize}` },
    { title: "Cost Structure", content: `Key costs:\n- Cost of goods/delivery: ~${Math.round(indData.cogsPercent * 100)}% of revenue\n- Marketing & acquisition: ~${Math.round(indData.marketingPercent * 100)}% of revenue\n- Payroll: ${fmt(indData.avgPayroll)}/month per employee (${data.employeesPlanned} planned)\n- Rent/workspace: ${fmt(indData.rentMonthly)}/month\n- Software & tools: ~$500/month\n\nStartup budget: ${data.budgetRange}` },
    { title: "Key Metrics", content: `Metrics to track:\n- Monthly recurring revenue (target: ${fmt(data.monthlyRevenueTarget)})\n- Customer acquisition cost\n- Customer lifetime value\n- Monthly churn rate (target: <5%)\n- Break-even timeline\n- Gross margin (target: ${Math.round((1 - indData.cogsPercent) * 100)}%)` },
    { title: "Unfair Advantage", content: `What cannot be easily copied or bought:\n\n${diff}\n\nThis advantage is rooted in deep understanding of ${target} and the specific dynamics of the ${data.industry} market. While competitors may replicate features, the combination of ${name}'s focus, expertise, and customer relationships creates a defensible position.` },
  ];
}

function generateQuickPitch(data: FormData): { title: string; content: string }[] {
  const name = data.businessName || "Your Business";
  const indData = getIndustryData(data.industry);
  const target = data.targetCustomer || "your target customers";
  const diff = data.differentiator || "a unique value proposition";
  const challenge = data.biggestChallenge || "scaling efficiently";
  const fin = computeFinancials(data);
  const streams = data.revenueStreams.length > 0 ? data.revenueStreams : ["Service fees"];
  const competitors = [data.competitor1, data.competitor2, data.competitor3].filter(Boolean);

  const modelLabel: Record<BusinessModel, string> = {
    product: "product-based", service: "service-based", marketplace: "marketplace",
    subscription: "subscription-based", franchise: "franchise",
  };

  return [
    { title: "The Elevator Pitch", content: `${name} is a ${modelLabel[data.businessModel]} company in the ${data.industry} space that helps ${target} by offering ${diff}.\n\nWe're targeting ${fmt(data.monthlyRevenueTarget)}/month in revenue within 12 months, growing to ${fmt(fin.year3Revenue)} annually by Year 3.\n\nOur startup budget is ${data.budgetRange}${fin.breakEvenMonth ? `, and we project break-even by Month ${fin.breakEvenMonth}` : ""}.` },
    { title: "The Problem", content: `${target} face a critical challenge: ${challenge}.\n\nThis problem is compounded by industry-wide pressures:\n- ${indData.challenges[0]}\n- ${indData.challenges[1]}${competitors.length > 0 ? `\n\nCurrent solutions from ${competitors.join(", ")} don't adequately address these pain points for our specific segment.` : ""}` },
    { title: "Our Solution", content: `${name} solves this with ${diff}.\n\nRevenue model: ${streams.join(", ")}\nTarget market size: ${data.marketSize}\nGeographic focus: ${data.geoFocus}` },
    { title: "Why Now", content: `Market timing is favorable:\n- ${indData.trends[0]}\n- ${indData.trends[1]}\n- ${indData.opportunities[0]}` },
    { title: "The Ask", content: `${fin.startupCost > 0 ? `We're seeking ${fmt(fin.startupCost)} to fund initial operations, marketing, and ${data.businessModel === "product" ? "inventory" : data.businessModel === "marketplace" || data.businessModel === "subscription" ? "platform development" : "service setup"}.\n\nProjected Year 1 revenue: ${fmt(fin.year1Revenue)}\nProjected Year 3 revenue: ${fmt(fin.year3Revenue)}\nTeam size: ${data.employeesPlanned}` : `We're bootstrapping this business and reinvesting revenue for growth.\n\nProjected Year 1 revenue: ${fmt(fin.year1Revenue)}\nProjected Year 3 revenue: ${fmt(fin.year3Revenue)}`}` },
  ];
}

export default function BusinessPlanGenerator() {
  const [formData, setFormData] = useState<FormData>(DEFAULT_FORM);
  const [step, setStep] = useState(1);
  const [activeTab, setActiveTab] = useState<PlanMode>("full");
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [currentDate, setCurrentDate] = useState("");
  const planRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }));
  }, []);

  const plan = generated
    ? activeTab === "lean-canvas"
      ? generateLeanCanvas(formData)
      : activeTab === "quick-pitch"
      ? generateQuickPitch(formData)
      : generatePlan(formData, currentDate)
    : [];

  const handleChange = useCallback(<K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const toggleRevenueStream = useCallback((stream: string) => {
    setFormData((prev) => ({
      ...prev,
      revenueStreams: prev.revenueStreams.includes(stream)
        ? prev.revenueStreams.filter((s) => s !== stream)
        : [...prev.revenueStreams, stream],
    }));
  }, []);

  const handleGenerate = () => {
    setGenerated(true);
    setCopied(false);
    setTimeout(() => {
      planRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleCopyAll = useCallback(() => {
    const text = plan
      .map((s) => `${s.title}\n${"=".repeat(s.title.length)}\n\n${s.content}`)
      .join("\n\n---\n\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [plan]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const totalSteps = 4;

  const canProceed = (): boolean => {
    if (step === 1) return formData.businessName.trim().length > 0;
    if (step === 2) return formData.targetCustomer.trim().length > 0;
    if (step === 3) return formData.monthlyRevenueTarget > 0;
    return true;
  };

  // ── Shared input styles ──
  const inputCls = "w-full border border-[var(--border)] rounded-md px-3 py-2 bg-[var(--surface)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]";
  const selectCls = inputCls + " appearance-none";
  const labelCls = "block text-sm font-medium mb-1";

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Free Business Plan Generator</h1>
        <p className="text-[var(--muted)]">
          Answer a few questions about your business and get a real first draft of a
          professional business plan — with actual financial projections, market analysis,
          and strategic recommendations tailored to your inputs.
        </p>
      </div>

      {/* Plan Mode Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {PLAN_MODES.map((mode) => (
          <button
            key={mode.id}
            onClick={() => { setActiveTab(mode.id); if (generated) { setGenerated(false); setTimeout(() => setGenerated(true), 0); } }}
            className={`flex-1 min-w-[140px] border rounded-lg px-4 py-3 text-left transition-colors ${
              activeTab === mode.id
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
            }`}
          >
            <div className="text-sm font-semibold">{mode.label}</div>
            <div className={`text-xs mt-0.5 ${activeTab === mode.id ? "text-white/80" : "text-[var(--muted)]"}`}>{mode.description}</div>
          </button>
        ))}
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-6">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <button
              onClick={() => s < step && setStep(s)}
              className={`w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center transition-colors ${
                s === step
                  ? "bg-[var(--accent)] text-white"
                  : s < step
                  ? "bg-[var(--accent)] text-white opacity-70 cursor-pointer hover:opacity-100"
                  : "bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]"
              }`}
            >
              {s}
            </button>
            {s < 4 && (
              <div
                className={`hidden sm:block w-12 md:w-20 h-0.5 ${
                  s < step ? "bg-[var(--accent)]" : "bg-[var(--border)]"
                }`}
              />
            )}
          </div>
        ))}
        <span className="ml-3 text-sm text-[var(--muted)] hidden sm:inline">
          {step === 1 ? "Business Basics" : step === 2 ? "Market" : step === 3 ? "Financials" : "Differentiators"}
        </span>
      </div>

      {/* Multi-step form */}
      <div className="border border-[var(--border)] rounded-lg p-6 mb-8">
        {/* Step 1: Business Basics */}
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold">Step 1: Business Basics</h2>
            <div>
              <label className={labelCls}>Business Name *</label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) => handleChange("businessName", e.target.value)}
                placeholder="e.g., Acme Solutions"
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Industry *</label>
              <select
                value={formData.industry}
                onChange={(e) => handleChange("industry", e.target.value)}
                className={selectCls}
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelCls}>Business Model</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {(["product", "service", "marketplace", "subscription", "franchise"] as BusinessModel[]).map(
                  (model) => (
                    <button
                      key={model}
                      onClick={() => handleChange("businessModel", model)}
                      className={`border rounded-md px-3 py-2 text-sm capitalize transition-colors ${
                        formData.businessModel === model
                          ? "border-[var(--accent)] bg-[var(--accent)] text-white font-medium"
                          : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                      }`}
                    >
                      {model}
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <label className={labelCls}>Business Stage</label>
              <div className="grid grid-cols-3 gap-2">
                {(["idea", "startup", "existing"] as BusinessStage[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => handleChange("stage", s)}
                    className={`border rounded-md px-3 py-2 text-sm capitalize transition-colors ${
                      formData.stage === s
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white font-medium"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                    }`}
                  >
                    {s === "idea" ? "Idea / Concept" : s === "startup" ? "Early Startup" : "Existing Business"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Market */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold">Step 2: Market</h2>
            <div>
              <label className={labelCls}>Target Customer Description *</label>
              <textarea
                value={formData.targetCustomer}
                onChange={(e) => handleChange("targetCustomer", e.target.value)}
                placeholder="Describe your ideal customer. E.g., 'Small business owners with 5-20 employees who struggle with payroll management and don't have an HR department'"
                rows={3}
                className={inputCls}
              />
              <p className="text-xs text-[var(--muted)] mt-1">Be specific — the more detail you give, the better your plan will be.</p>
            </div>

            <div>
              <label className={labelCls}>Geographic Focus</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(["local", "regional", "national", "online"] as GeoFocus[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => handleChange("geoFocus", g)}
                    className={`border rounded-md px-3 py-2 text-sm capitalize transition-colors ${
                      formData.geoFocus === g
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white font-medium"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelCls}>Estimated Market Size</label>
              <select
                value={formData.marketSize}
                onChange={(e) => handleChange("marketSize", e.target.value as MarketSize)}
                className={selectCls}
              >
                <option value="<$1M">Less than $1M</option>
                <option value="$1-10M">$1M - $10M</option>
                <option value="$10-100M">$10M - $100M</option>
                <option value="$100M+">$100M+</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 3: Financials */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold">Step 3: Financials</h2>
            <div>
              <label className={labelCls}>Startup Budget Range</label>
              <select
                value={formData.budgetRange}
                onChange={(e) => handleChange("budgetRange", e.target.value as BudgetRange)}
                className={selectCls}
              >
                {(["$0 (bootstrapped)", "$1K-$10K", "$10K-$50K", "$50K-$100K", "$100K-$500K", "$500K+"] as BudgetRange[]).map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelCls}>Target Monthly Revenue (End of Year 1) *</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={formData.monthlyRevenueTarget || ""}
                  onChange={(e) => handleChange("monthlyRevenueTarget", parseInt(e.target.value) || 0)}
                  placeholder="10000"
                  min={0}
                  className={inputCls + " pl-7"}
                />
              </div>
              <p className="text-xs text-[var(--muted)] mt-1">How much monthly revenue do you expect by Month 12?</p>
            </div>

            <div>
              <label className={labelCls}>Revenue Streams</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {REVENUE_STREAM_OPTIONS.map((stream) => (
                  <button
                    key={stream}
                    onClick={() => toggleRevenueStream(stream)}
                    className={`border rounded-md px-3 py-2 text-sm transition-colors text-left ${
                      formData.revenueStreams.includes(stream)
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white font-medium"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                    }`}
                  >
                    {formData.revenueStreams.includes(stream) ? "\u2713 " : ""}{stream}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelCls}>Number of Employees Planned (Including Yourself)</label>
              <input
                type="number"
                value={formData.employeesPlanned || ""}
                onChange={(e) => handleChange("employeesPlanned", parseInt(e.target.value) || 1)}
                placeholder="1"
                min={1}
                max={500}
                className={inputCls + " max-w-32"}
              />
            </div>
          </div>
        )}

        {/* Step 4: Differentiators */}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold">Step 4: Differentiators</h2>
            <div>
              <label className={labelCls}>What Makes You Different?</label>
              <textarea
                value={formData.differentiator}
                onChange={(e) => handleChange("differentiator", e.target.value)}
                placeholder="E.g., 'We use AI to automate 80% of the onboarding process, cutting setup time from 2 weeks to 2 hours. No competitor offers this level of automation for businesses under 50 employees.'"
                rows={3}
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Top Competitors (up to 3)</label>
              <div className="space-y-2">
                <input
                  type="text"
                  value={formData.competitor1}
                  onChange={(e) => handleChange("competitor1", e.target.value)}
                  placeholder="Competitor 1"
                  className={inputCls}
                />
                <input
                  type="text"
                  value={formData.competitor2}
                  onChange={(e) => handleChange("competitor2", e.target.value)}
                  placeholder="Competitor 2"
                  className={inputCls}
                />
                <input
                  type="text"
                  value={formData.competitor3}
                  onChange={(e) => handleChange("competitor3", e.target.value)}
                  placeholder="Competitor 3"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Biggest Challenge</label>
              <textarea
                value={formData.biggestChallenge}
                onChange={(e) => handleChange("biggestChallenge", e.target.value)}
                placeholder="What's the biggest obstacle you face? E.g., 'Acquiring customers in a market where incumbents have strong brand loyalty and big advertising budgets'"
                rows={3}
                className={inputCls}
              />
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex justify-between items-center mt-6 pt-4 border-t border-[var(--border)]">
          <button
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            disabled={step === 1}
            className={`px-5 py-2 rounded-md text-sm font-medium transition-colors ${
              step === 1
                ? "opacity-40 cursor-not-allowed bg-[var(--surface)] border border-[var(--border)]"
                : "bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]"
            }`}
          >
            Previous
          </button>

          <span className="text-sm text-[var(--muted)]">Step {step} of {totalSteps}</span>

          {step < totalSteps ? (
            <button
              onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
              disabled={!canProceed()}
              className={`px-5 py-2 rounded-md text-sm font-medium transition-colors ${
                !canProceed()
                  ? "opacity-40 cursor-not-allowed bg-[var(--accent)] text-white"
                  : "bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white"
              }`}
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleGenerate}
              className="px-6 py-2.5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium transition-colors"
            >
              Generate Business Plan
            </button>
          )}
        </div>
      </div>

      {/* Generated Plan */}
      {generated && plan.length > 0 && (
        <div ref={planRef} className="print-section">
          <div className="flex flex-wrap gap-3 mb-6 no-print">
            <button
              onClick={handleCopyAll}
              className="px-4 py-2 border border-[var(--border)] rounded-md text-sm hover:border-[var(--accent)] transition-colors"
            >
              {copied ? "Copied to Clipboard!" : "Copy Entire Plan"}
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 border border-[var(--border)] rounded-md text-sm hover:border-[var(--accent)] transition-colors"
            >
              Print / Save as PDF
            </button>
          </div>

          <div className="border border-[var(--border)] rounded-lg overflow-hidden">
            <div className="bg-[var(--surface)] px-6 py-4 border-b border-[var(--border)]">
              <h2 className="text-xl font-bold">
                {formData.businessName || "Your Business"} — {activeTab === "lean-canvas" ? "Lean Canvas" : activeTab === "quick-pitch" ? "Quick Pitch" : "Business Plan"}
              </h2>
              <p className="text-sm text-[var(--muted)] mt-1">
                {formData.industry} | {formData.businessModel.charAt(0).toUpperCase() + formData.businessModel.slice(1)} Model | {formData.geoFocus.charAt(0).toUpperCase() + formData.geoFocus.slice(1)} Focus | Target: {formData.targetCustomer || "TBD"}
              </p>
            </div>

            {plan.map((section, i) => (
              <div
                key={i}
                className={`px-6 py-5 ${
                  i < plan.length - 1 ? "border-b border-[var(--border)]" : ""
                }`}
              >
                <h3 className="text-lg font-semibold mb-3">{section.title}</h3>
                <div className="whitespace-pre-wrap text-sm text-[var(--foreground)] leading-relaxed font-[monospace_for_tables]">
                  {section.content.split("\n").map((line, li) => {
                    // Render table lines in monospace
                    if (line.startsWith("Month ") && line.includes("Revenue") || line.startsWith("Year ") && line.includes("Revenue") || line.startsWith("-".repeat(10)) || /^(Month\s+\d|  \d)/.test(line)) {
                      return <div key={li} className="font-mono text-xs md:text-sm overflow-x-auto">{line}</div>;
                    }
                    return <div key={li} className="font-sans">{line || "\u00A0"}</div>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <AdPlaceholder size="rectangle" />

      <AffiliateLink
        href="https://www.liveplan.com"
        label="Need a More Detailed Plan? Try LivePlan"
        description="LivePlan offers step-by-step business plan software with financial forecasting, industry benchmarks, and investor-ready formatting. Great for SBA loans and pitch decks."
        sponsored
      />

      {/* SEO Content */}
      <section className="mt-12 space-y-6 text-sm leading-relaxed text-[var(--muted)]">
        <h2 className="text-2xl font-bold text-[var(--foreground)]">
          How to Write a Business Plan for Your Small Business
        </h2>
        <p>
          A well-crafted business plan is one of the most important documents any entrepreneur
          can create. Whether you are seeking funding from investors, applying for a small
          business loan, or simply organizing your thoughts before launch, a business plan
          provides the roadmap for your company&apos;s success. This tool generates a real first
          draft based on your specific inputs — not a generic template full of blank brackets.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Why This Tool Generates Real Content, Not Templates
        </h3>
        <p>
          Most free business plan generators give you a fill-in-the-blank template with
          placeholders like &quot;[insert your revenue here].&quot; That is not useful. This tool
          takes your actual business details — industry, target market, budget, revenue
          targets, and competitors — and weaves them into real paragraphs with calculated
          financial projections. You get a genuine first draft that reads like a business
          plan, not a worksheet.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          What Makes a Strong Business Plan
        </h3>
        <p>
          The best business plans are specific, honest, and grounded in real numbers. They
          clearly articulate who the customer is, why they will buy, and how the business
          makes money. Financial projections should be conservative and based on bottom-up
          assumptions rather than optimistic guesses about market share. The executive
          summary should be compelling enough to stand alone, because it is often the only
          section investors read in full.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Comparing Plan Formats
        </h3>
        <p>
          This tool offers three distinct output modes, each suited to a different stage and audience.
          Use the table below to decide which format is right for your situation.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-2 border-b border-[var(--border)] font-semibold">Feature</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)] font-semibold">Full Business Plan</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)] font-semibold">Lean Canvas</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)] font-semibold">Quick Pitch</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-4 py-2 border-b border-[var(--border)]">Sections</td><td className="px-4 py-2 border-b border-[var(--border)]">7-9 detailed sections</td><td className="px-4 py-2 border-b border-[var(--border)]">9 canvas blocks</td><td className="px-4 py-2 border-b border-[var(--border)]">5 concise sections</td></tr>
              <tr><td className="px-4 py-2 border-b border-[var(--border)]">Financial Detail</td><td className="px-4 py-2 border-b border-[var(--border)]">Monthly projections, 3-year forecast</td><td className="px-4 py-2 border-b border-[var(--border)]">Cost structure overview</td><td className="px-4 py-2 border-b border-[var(--border)]">Key revenue targets</td></tr>
              <tr><td className="px-4 py-2 border-b border-[var(--border)]">Best For</td><td className="px-4 py-2 border-b border-[var(--border)]">Bank loans, SBA applications</td><td className="px-4 py-2 border-b border-[var(--border)]">Early-stage validation</td><td className="px-4 py-2 border-b border-[var(--border)]">Investor introductions</td></tr>
              <tr><td className="px-4 py-2 border-b border-[var(--border)]">Time to Read</td><td className="px-4 py-2 border-b border-[var(--border)]">15-20 minutes</td><td className="px-4 py-2 border-b border-[var(--border)]">5 minutes</td><td className="px-4 py-2 border-b border-[var(--border)]">60 seconds</td></tr>
              <tr><td className="px-4 py-2">Audience</td><td className="px-4 py-2">Lenders, partners, internal teams</td><td className="px-4 py-2">Founders, co-founders, advisors</td><td className="px-4 py-2">Angel investors, pitch events</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          How the Financial Projections Work
        </h3>
        <p>
          This tool generates financial projections using industry-specific cost ratios for
          cost of goods sold, marketing spend, payroll, and rent. Revenue ramps along an
          S-curve from zero to your stated target over 12 months, reflecting the realistic
          pattern of slow early growth followed by acceleration as marketing gains traction.
          Year 2 and Year 3 projections assume 1.5x and 2x growth respectively, with
          expenses growing more slowly than revenue due to operating leverage.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips for Improving Your Generated Plan</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Validate with Real Conversations", text: "The generated plan is based on your inputs and industry averages. Talk to 10-20 potential customers to validate your assumptions about what they need, what they would pay, and how they currently solve the problem." },
            { title: "Replace Estimates with Real Quotes", text: "The financial projections use industry-average cost ratios. Replace them with actual quotes for rent, insurance, supplies, and tools specific to your location and situation." },
            { title: "Add Supporting Data to Market Analysis", text: "The market analysis uses hardcoded industry trends. Strengthen it by citing specific research reports, government data (Census Bureau, BLS), and industry association statistics." },
            { title: "Be Brutally Honest About Competition", text: "If you listed competitors, the plan addresses them, but you should go deeper. Study their reviews, pricing pages, and customer complaints. The best opportunities hide in competitor weaknesses." },
            { title: "Build a Detailed Spreadsheet", text: "Use the financial projections as a starting framework, then build a month-by-month spreadsheet with your actual expected costs. The break-even analysis becomes much more reliable with real numbers." },
            { title: "Update Quarterly", text: "This plan is a snapshot. Revisit it every three months. Compare actual results to projections, adjust your strategy based on what you learn, and keep the document current for future funding conversations." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How-To Guide */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">How to Use This Tool</h2>
        <ol className="space-y-3">
          {[
            { step: "Enter your business basics (Step 1)", desc: "Provide your business name, select your industry from 20+ options, choose your business model, and indicate whether you are at the idea stage, early startup, or already operating." },
            { step: "Define your target market (Step 2)", desc: "Describe your ideal customer in detail — the more specific you are, the more tailored your plan becomes. Select your geographic focus and estimated market size." },
            { step: "Set your financial targets (Step 3)", desc: "Choose your startup budget range, set a monthly revenue target for Year 1, select your revenue streams, and indicate team size. The tool uses these to calculate realistic projections." },
            { step: "Add your differentiators (Step 4)", desc: "Explain what makes you different, name your top competitors, and describe your biggest challenge. These are woven throughout the generated plan, not just listed in one section." },
            { step: "Generate and refine", desc: "Click Generate to produce a complete business plan with real sentences, calculated financials, and industry-specific insights. Copy or print it, then refine with your own research and real-world data." },
          ].map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--accent)] text-white text-sm flex items-center justify-center font-bold">{i + 1}</span>
              <div>
                <p className="font-semibold">{item.step}</p>
                <p className="text-sm text-[var(--muted)]">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <AdPlaceholder size="banner" className="no-print" />

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: "How is this different from a business plan template?",
              a: "Templates give you blank brackets like [insert revenue here] and leave you to figure out the rest. This tool takes your specific inputs — industry, target market, budget, revenue target, competitors — and generates actual paragraphs and calculated financial projections. You get a real first draft, not a fill-in-the-blank worksheet."
            },
            {
              q: "How accurate are the financial projections?",
              a: "The projections use industry-average cost ratios for COGS, marketing, payroll, and rent. They give you a realistic starting framework, but they are estimates based on typical businesses in your industry. You should validate every number with real quotes and market research specific to your location and situation."
            },
            {
              q: "Can I use this plan for a bank loan or investor pitch?",
              a: "This plan is a strong first draft. For a bank loan (especially SBA), you will need to add personal financial statements, collateral details, and more granular monthly cash flow projections. For investors, you will want to add a pitch deck and deeper competitive analysis. The generated plan gives you the foundation to build on."
            },
            {
              q: "What is the S-curve revenue model?",
              a: "Instead of assuming linear revenue growth (which is unrealistic), this tool models an S-curve. Revenue starts slowly in Months 1-3 as you launch and build awareness, accelerates in Months 4-9 as marketing gains traction and word-of-mouth builds, then approaches your target in Months 10-12. This matches how most businesses actually grow."
            },
            {
              q: "Do I need a business plan if I am bootstrapping?",
              a: "Yes. Even without investors or lenders to impress, a business plan forces you to think through your market, competition, pricing, and finances before you spend money. Studies show that entrepreneurs who plan are significantly more likely to succeed. The plan is for you, not just for external audiences."
            },
            {
              q: "How often should I update my business plan?",
              a: "Review it quarterly. Compare actual revenue and expenses against projections. Update your competitive analysis when new players enter or leave the market. Adjust your marketing strategy based on what channels are actually working. A business plan is a living document that should evolve with your business."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="ml-4 text-[var(--muted)] flex-shrink-0">{openFaq === i ? "\u2212" : "+"}</span>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4 text-sm text-[var(--muted)] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
