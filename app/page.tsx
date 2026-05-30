import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import RevenueStat from "@/components/RevenueStat";
import Hero from "@/sections/Hero";
import Mandate from "@/sections/Mandate";
import Hub from "@/sections/Hub";
import MandateSection from "@/sections/MandateSection";
import Operate from "@/sections/Operate";
import Targets from "@/sections/Targets";
import Close from "@/sections/Close";
import { content } from "@/lib/content";

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Mandate />
        <Hub />
        <MandateSection id="zivon" data={content.zivon} />
        <MandateSection id="gtm" data={content.gtm} />
        <MandateSection
          id="product"
          data={content.product}
          extra={<RevenueStat />}
        />
        <Operate />
        <Targets />
        <Close />
      </main>
    </>
  );
}
