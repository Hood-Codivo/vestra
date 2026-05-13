import { BackedBy } from "./components/BackedBy";
import { FlowSection } from "./components/FlowSection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Info } from "./components/Info";
import { Infrastructure } from "./components/Infrastructure";
import { Navbar } from "./components/Navbar";
import { SecurityRules } from "./components/SecurityRules";
import { UseCases } from "./components/UseCases";

export default function App() {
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
