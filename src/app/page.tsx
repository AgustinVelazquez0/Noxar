import { SiteNav } from "@/components/landing/site-nav";
import { Hero } from "@/components/landing/hero";
import { Stats } from "@/components/landing/stats";
import { Features } from "@/components/landing/features";
import { Workflow } from "@/components/landing/workflow";
import { Pricing } from "@/components/landing/pricing";
import { Testimonials } from "@/components/landing/testimonials";
import { Waitlist } from "@/components/landing/waitlist";
import { SiteFooter } from "@/components/landing/site-footer";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-night text-ink">
      <SiteNav />
      <main>
        <Hero />
        <Stats />
        <Features />
        <Workflow />
        <Pricing />
        <Testimonials />
        <Waitlist />
      </main>
      <SiteFooter />
    </div>
  );
}
