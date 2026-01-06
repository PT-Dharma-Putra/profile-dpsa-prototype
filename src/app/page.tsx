import { Navbar } from "@/components/ui/navbar";
import { Hero } from "@/components/ui/hero";
import { ClientTicker } from "@/components/ui/client-ticker";
import { Timeline } from "@/components/ui/timeline";
import { HowItWorks } from "@/components/ui/how-it-works";
import { PortfolioGrid } from "@/components/ui/portfolio-grid";
import { Footer } from "@/components/ui/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <ClientTicker />
      <Timeline />
      <HowItWorks />
      <PortfolioGrid />
      <Footer />
    </main>
  );
}
