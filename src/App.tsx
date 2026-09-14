import { BrowserRouter, Route, Routes } from "react-router-dom";
import { RequireAuth } from "./components/auth/RequireAuth";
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
import { ForgotPassword } from "./pages/ForgotPassword";
import { InvestFlow } from "./pages/InvestFlow";
import { Kyc } from "./pages/Kyc";
import { Login } from "./pages/Login";
import { Onboarding } from "./pages/Onboarding";
import { Portfolio } from "./pages/Portfolio";
import { Profile } from "./pages/Profile";
import { Transactions } from "./pages/Transactions";
import { VaultDetails } from "./pages/VaultDetails";
import { Wallet } from "./pages/Wallet";
import { Withdraw } from "./pages/Withdraw";

// LandingPage component that includes all the sections of the landing page

function LandingPage() {
  return (
    <div className="flex flex-col bg-white antialiased">
      <LandingNavbar />
      <LandingHero />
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
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/onboarding" element={<Onboarding />} />

        <Route element={<RequireAuth />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/assets/:id" element={<AssetDetails />} />
          <Route path="/invest/:id" element={<InvestFlow />} />
          <Route path="/portfolio/:id" element={<VaultDetails />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/kyc" element={<Kyc />} />
          <Route path="/eurobond-holding" element={<EurobondHolding />} />
          <Route path="/withdraw/:id" element={<Withdraw />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
