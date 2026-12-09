import { SiteNav } from "./navbar";
import { ChatWidget } from "./chat-widget";
import { Hero } from "./hero";
import { BrandMarquee } from "./brand-marquee";
import { SelectedWork } from "./selected-work";
import { Services } from "./services";
import { Process } from "./process";
import { Founder } from "./founder";
import { Recognition } from "./testimonials";
import { PostLaunch } from "./post-launch";
import { Faq } from "./faq";
import { CtaCarousel } from "./cta-carousel";
import { Footer } from "./footer";

export function SitePage() {
  return (
    <div className="site">
      <SiteNav active="/" />
      <main>
        <Hero />
        <BrandMarquee />
        <SelectedWork />
        <Services />
        <Process />
        <Founder />
        <Recognition />
        <PostLaunch />
        <Faq />
        <CtaCarousel />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
