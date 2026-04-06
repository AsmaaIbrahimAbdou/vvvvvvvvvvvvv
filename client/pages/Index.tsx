import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Pricing from "@/components/home/Pricing";
import CompanyStory from "@/components/home/CompanyStory";
import KuwaitMarket from "@/components/home/KuwaitMarket";
import Partners from "@/components/home/Partners";
import Metrics from "@/components/home/Metrics";
import Leadership from "@/components/home/Leadership";

export default function Index() {
  return (
    <div className="w-full">
      <Hero />
      <Services />
      <Pricing />
      <CompanyStory />
      <KuwaitMarket />
      <Partners />
      <Metrics />
      <Leadership />
    </div>
  );
}
