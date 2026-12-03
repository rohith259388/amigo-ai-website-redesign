import { MotionConfig } from "framer-motion";
import { useLayoutEffect, useRef } from "react";
import { AutoApplySection } from "./components/AutoApplySection";
import { BuddySection } from "./components/BuddySection";
import { Ecosystem } from "./components/Ecosystem";
import { FAQ } from "./components/FAQ";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { InterviewPartnerSection } from "./components/InterviewPartnerSection";
import { InterviewSection } from "./components/InterviewSection";
import { Journey } from "./components/Journey";
import { LinkedInSection } from "./components/LinkedInSection";
import { Navbar } from "./components/Navbar";
import { OfferBanner } from "./components/OfferBanner";
import { Pricing } from "./components/Pricing";
import { PrivacySection } from "./components/PrivacySection";
import { QuestionsSection } from "./components/QuestionsSection";
import { ReferralSection } from "./components/ReferralSection";
import { ResumeSection } from "./components/ResumeSection";
import { BoltDivider } from "./components/ui/BoltDivider";
import { WhyAmigo } from "./components/WhyAmigo";
import { useRoute } from "./hooks/useRoute";
import { PAGES } from "./pages";
import { useSeo } from "./seo/useSeo";

export default function App({ path }: { path?: string }) {
  const route = useRoute(path);
  const routeKey =
    route.name === "question" ? `question/${route.slug}` : route.name === "content" ? `content${route.path}` : route.name;
  useSeo(route, routeKey);
  // Loaded before the route is set: see src/pages.ts.
  const { ContactPage, ContentPage, CreatorsPage, LinkedInPage, QuestionPage, QuestionsPage, ReferralPage } = PAGES;

  const activeHref =
    route.name === "questions" || route.name === "question"
      ? "/questions/"
      : route.name === "creators"
        ? "/creators/"
        : route.name === "referral"
          ? "/referral/"
          : route.name === "linkedin"
            ? "/linkedin/"
            : null;

  // The browser can't scroll to a section anchor that belongs to a page that isn't rendered yet.
  const shownKey = useRef(routeKey);
  useLayoutEffect(() => {
    // The first page is readable before this runs, so leave a visitor who has scrolled where they are.
    const first = shownKey.current === routeKey;
    shownKey.current = routeKey;
    if (first && window.scrollY > 0) return;
    const anchored = routeKey === "home" || routeKey.startsWith("content");
    const section = anchored ? document.getElementById(window.location.hash.slice(1)) : null;
    if (section) section.scrollIntoView({ behavior: "instant" });
    else if (!first) window.scrollTo({ top: 0, behavior: "instant" });
  }, [routeKey]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-amigo-surface text-amigo-dark antialiased" style={{ overflowX: "clip" }}>
        <Navbar activeHref={activeHref} />
        <main>
          {route.name === "home" && <Home />}
          {route.name === "questions" && QuestionsPage && <QuestionsPage />}
          {route.name === "question" && QuestionPage && <QuestionPage key={route.slug} slug={route.slug} />}
          {route.name === "creators" && CreatorsPage && <CreatorsPage />}
          {route.name === "referral" && ReferralPage && <ReferralPage />}
          {route.name === "linkedin" && LinkedInPage && <LinkedInPage />}
          {route.name === "contact" && ContactPage && <ContactPage />}
          {route.name === "content" && ContentPage && <ContentPage path={route.path} />}
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

function Home() {
  return (
    <>
      <OfferBanner />
      <Hero />
      <Journey />
      <ResumeSection />
      <div className="bg-[linear-gradient(180deg,var(--color-amigo-surface),var(--color-amigo-pale))]">
        <BoltDivider />
      </div>
      <AutoApplySection />
      <InterviewSection />
      <LinkedInSection />
      <InterviewPartnerSection />
      <PrivacySection />
      <BuddySection />
      <HowItWorks />
      <div className="bg-[linear-gradient(180deg,var(--color-amigo-surface),var(--c-card))]">
        <BoltDivider />
      </div>
      <WhyAmigo />
      <Ecosystem />
      <QuestionsSection />
      <Pricing />
      <FAQ />
      <ReferralSection />
      <FinalCTA />
    </>
  );
}
