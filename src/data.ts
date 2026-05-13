import {
  Banknote,
  BellRing,
  Building2,
  CircleDollarSign,
  Fingerprint,
  LockKeyhole,
  ReceiptText,
  ShieldCheck,
  Wallet,
} from "lucide-react";

export const heroVideo =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_161253_c72b1869-400f-45ed-ac0c-52f68c2ed5bd.mp4";

export const practiceVideo =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_183428_ab5e672a-f608-4dcb-b319-f3e040f02e2d.mp4";

export const partners = [
  { name: "Hedera", font: "Georgia, serif" },
  { name: "Monnify", font: "Arial, sans-serif" },
  { name: "Korapay", font: "Impact, fantasy" },
  { name: "QoreID", font: "Georgia, serif" },
  { name: "SmileID", font: "Arial, sans-serif" },
  { name: "SEC Nigeria", font: "Impact, fantasy" },
];

export const backers = [
  { name: "Hedera Hashgraph", font: '"Times New Roman", serif' },
  { name: "sycamore", font: '"Arial Black", Arial, sans-serif' },
  // { name: "United Capital", font: "Verdana, sans-serif" },
  // { name: "Zest", font: '"Times New Roman", serif' },
  // { name: "QoreID", font: '"Arial Black", Arial, sans-serif' },
  // { name: "Monnify", font: "Verdana, sans-serif" },
];

export type MarqueeItem = (typeof partners)[number];

export const vaultTenors = [
  { tenor: "91D", yield: "Short sovereign access", lock: "Quarterly maturity" },
  { tenor: "182D", yield: "Balanced liquidity", lock: "Mid-cycle treasury" },
  {
    tenor: "364D",
    yield: "Full-year discipline",
    lock: "Highest tenor intent",
  },
];

export const flow = [
  {
    phase: "01",
    title: "Initiation",
    action: "Select Vault and amount.",
    response: "Verify NIN/BVN, then generate a dedicated NGN virtual account.",
    icon: Wallet,
  },
  {
    phase: "02",
    title: "Deposit",
    action: "Transfer NGN to the virtual account.",
    response: "Webhook confirms credit and triggers broker API purchase.",
    icon: Banknote,
  },
  {
    phase: "03",
    title: "Vaulting",
    action: "Receive vaulted confirmation.",
    response: "Mint vTBILL, embed maturity metadata, and apply FreezeKey.",
    icon: LockKeyhole,
  },
  {
    phase: "04",
    title: "Holding",
    action: "Monitor daily yield accrual.",
    response: "HCS logs trade proof while the token remains frozen in wallet.",
    icon: ReceiptText,
  },
  {
    phase: "05",
    title: "Maturity",
    action: "Receive unlock notification.",
    response: "Sentinel validates timestamp and executes unfreeze transaction.",
    icon: BellRing,
  },
  {
    phase: "06",
    title: "Exit",
    action: "Claim funds.",
    response: "Burn vTBILL and remit capital plus interest via payout API.",
    icon: CircleDollarSign,
  },
];

export const infrastructure = [
  {
    title: "Blockchain Rail",
    body: "Hedera HTS issues the vault receipt. HCS records tamper-proof audit logs.",
    meta: "HTS + HCS",
    icon: ShieldCheck,
  },
  {
    title: "Fiat Gateway",
    body: "Monnify, Korapay, and Zest support NGN inbound deposits and final payouts.",
    meta: "NGN rails",
    icon: Banknote,
  },
  {
    title: "Broker Partner",
    body: "SEC-licensed managers such as Afrinvest and United Capital execute T-Bill access.",
    meta: "Licensed execution",
    icon: Building2,
  },
  {
    title: "Identity Layer",
    body: "QoreID and SmileID verify NIN/BVN before any vault can be funded.",
    meta: "KYC first",
    icon: Fingerprint,
  },
];

export const rules = [
  "Tokens are non-transferable between wallets to prevent unlicensed secondary trading.",
  "Funds cannot be claimed until real-world settlement of the bond is confirmed.",
  "A 10% Withholding Tax deduction is automated on interest before final payout.",
];
