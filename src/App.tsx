import { BrowserRouter, Route, Routes } from "react-router-dom";
import { BackedBy } from "./components/BackedBy";
import { FlowSection } from "./components/FlowSection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Info } from "./components/Info";
import { Infrastructure } from "./components/Infrastructure";
import { Navbar } from "./components/Navbar";
import { SecurityRules } from "./components/SecurityRules";
import { UseCases } from "./components/UseCases";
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
    <div className="flex flex-col bg-[#F5F5F5] antialiased">
      <div className="container relative mx-auto flex h-screen w-full flex-col overflow-hidden">
        <Navbar />
        <Hero />
      </div>
      <Info />
      <FlowSection />
      <Infrastructure />
      <SecurityRules />
      <BackedBy />
      <UseCases />
      <Footer />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes backers-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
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
