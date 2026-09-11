import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AssetTypes } from "./components/landing/AssetTypes";
import { CTASection } from "./components/landing/CTASection";
import { FAQSection } from "./components/landing/FAQSection";
import { HowItWorks } from "./components/landing/HowItWorks";
import { LandingFooter } from "./components/landing/LandingFooter";
import { LandingHero } from "./components/landing/LandingHero";
import { LandingNavbar } from "./components/landing/LandingNavbar";
import { PortfolioPreview } from "./components/landing/PortfolioPreview";
import { StatsSection } from "./components/landing/StatsSection";
import { TrustedInfrastructure } from "./components/landing/TrustedInfrastructure";
import { TrustFeatures } from "./components/landing/TrustFeatures";
import { WhyVestra } from "./components/landing/WhyVestra";
import { AssetDetails } from "./pages/AssetDetails";
import { Assets } from "./pages/Assets";
import { Dashboard } from "./pages/Dashboard";
import { EurobondHolding } from "./pages/EurobondHolding";
import { InvestFlow } from "./pages/InvestFlow";
import { Login } from "./pages/Login";
import { Onboarding } from "./pages/Onboarding";
import { Portfolio } from "./pages/Portfolio";
import { Settings } from "./pages/Settings";
import { Transactions } from "./pages/Transactions";
import { VaultDetails } from "./pages/VaultDetails";
import { Withdraw } from "./pages/Withdraw";

// LandingPage component that includes all the sections of the landing page

function LandingPage() {
  return (
    <div className="flex flex-col bg-white antialiased">
      <LandingNavbar />
      <LandingHero />
      <TrustedInfrastructure />
      <StatsSection />
      <WhyVestra />
      <HowItWorks />
      <PortfolioPreview />
      <AssetTypes />
      <TrustFeatures />
      <FAQSection />
      <CTASection />
      <LandingFooter />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/assets" element={<Assets />} />
        <Route path="/assets/:id" element={<AssetDetails />} />
        <Route path="/invest/:id" element={<InvestFlow />} />
        <Route path="/portfolio/:id" element={<VaultDetails />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/eurobond-holding" element={<EurobondHolding />} />
        <Route path="/withdraw/:id" element={<Withdraw />} />
      </Routes>
    </BrowserRouter>
  );
}
