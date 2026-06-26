import Navbar from "@/components/layout/Navbar";
import Hero from "@/sections/Hero";
import TrustedCompanies from "@/sections/TrustedCompanies";
import Features from "@/sections/Features";
import Pricing from "@/sections/Pricing";
import Testimonials from "@/sections/Testimonials";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="bg-[#172B36]">
      <Navbar />
      <Hero />
      <TrustedCompanies />
      <Features />
      <Pricing />
      <Testimonials />
      <Footer />
    </main>
  );
}