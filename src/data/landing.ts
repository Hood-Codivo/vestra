import bondsImage from "../assets/image/bonds.png";
import tbillsImage from "../assets/image/tbils.png";

export const tickerItems = [
  { name: "Eurobond 2031", rate: "9.40%", change: "-0.03%", up: false },
  { name: "Commercial Paper", rate: "21.00%", change: "+0.60%", up: true },
  { name: "91-Day T-Bill", rate: "18.20%", change: "+0.45%", up: true },
  { name: "FGN Bond 2030", rate: "14.85%", change: "+0.12%", up: true },
  { name: "FGN Bond 2033", rate: "15.40%", change: "+0.08%", up: true },
];

export const trustedLogos = [
  "VeriFi",
  "celo",
  "Chainlink",
  "Fireblocks",
  "ZERCURITY",
];

export const heroStats = [
  { value: "₦5B+", label: "Assets managed" },
  { value: "18.2%", label: "Avg. yield p.a." },
  { value: "10K+", label: "Investors" },
];

export const howItWorks = [
  {
    step: "01",
    title: "Create Account",
    body: "Complete your identity verification in minutes.",
  },
  {
    step: "02",
    title: "Choose Assets",
    body: "Browse Treasury Bills and Government Bonds.",
  },
  {
    step: "03",
    title: "Invest",
    body: "Select your investment amount and confirm securely.",
  },
  {
    step: "04",
    title: "Earn Returns",
    body: "Track your portfolio and receive returns at maturity.",
  },
];

export const portfolioFeatures = [
  { title: "Real-time portfolio overview", active: true },
  { title: "Maturity and yield tracking", active: false },
  { title: "Secure wallet access", active: false },
  { title: "Full transaction history", active: false },
];

export const assetTypes = [
  {
    label: "Treasury Bills",
    rate: "18.2%",
    tenor: "91 – 364 days",
    body: "Short-term securities designed for stability and predictable returns.",
    image: tbillsImage,
  },
  {
    label: "Government Bonds",
    rate: "14.8%",
    tenor: "2 – 30 years",
    body: "Long-term investments backed by the Federal Government with competitive yields.",
    image: bondsImage,
  },
];

export const trustFeatures = [
  {
    title: "Government-backed",
    body: "Every instrument is backed by the Federal Government of Nigeria — not a private counterparty.",
  },
  {
    title: "Regulated Custody",
    body: "Assets held with SEC-licensed custodians. Your principal is always protected.",
  },
  {
    title: "Transparent Records",
    body: "Digital ownership proofs give you clear, verifiable access to your positions.",
  },
  {
    title: "Identity Verified",
    body: "Every user is fully KYC-verified, keeping the platform safe for everyone.",
  },
];

export const faqs = [
  {
    q: "What types of investments does Vestra offer?",
    a: "Vestra currently offers Treasury Bills, Federal Government Bonds, and Commercial Paper — all government-backed, fixed-income instruments with predictable returns.",
  },
  {
    q: "How do I get started?",
    a: "Create a free account, complete identity verification in under 10 minutes, then fund your wallet and choose an asset to invest in.",
  },
  {
    q: "Is my money safe with Vestra?",
    a: "Yes. Every asset is government-backed and held with SEC-licensed custodians, with digital ownership proofs for full transparency.",
  },
  {
    q: "What is the minimum investment amount?",
    a: "You can start investing with as little as ₦50,000.",
  },
  {
    q: "How and when do I receive my returns?",
    a: "Returns are paid directly to your Vestra wallet at maturity, and you can track accrual in real time from your dashboard.",
  },
];

export interface FooterLink {
  label: string;
  href: string;
}

// "#" means the page or section for that link doesn't exist yet.
export const footerLinks: Record<string, FooterLink[]> = {
  Products: [
    { label: "Treasury Bills", href: "#assets" },
    { label: "Government Bonds", href: "#assets" },
    { label: "Stocks", href: "#assets" },
    { label: "Commercial Paper", href: "#assets" },
  ],
  Company: [
    { label: "About", href: "#about" },
    { label: "Security", href: "#security" },
  ],
  Support: [
    {
      label: "AML",
      href: "https://vestra-2.gitbook.io/vestra-docs/anti-money-laundering-policy/vestra-digital-technology-limited-anti-money-laundering-aml-and-countering-the-financing-of-terror",
    },
    { label: "Contact Us", href: "" },
    { label: "Terms", href: "https://vestra-2.gitbook.io/vestra-docs" },
    {
      label: "Privacy",
      href: "https://vestra-2.gitbook.io/vestra-docs/data-privacy-policy/data-privay-policy",
    },
  ],
};
