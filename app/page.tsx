import { Cta, Footer, Header, Hero, Solution } from "@/components/Sections";
import { Faq, Reviews } from "@/components/Extra";
import { Goals } from "@/components/Goals";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Steps } from "@/components/Steps";
import { steps } from "@/content/landing";
import { getFaq, getGoals, getReviews } from "@/lib/data";

export const revalidate = 60; // данные перегенерируются раз в минуту

export default async function Page() {
  const [goals, reviews, faq] = await Promise.all([getGoals(), getReviews(), getFaq()]);
  return (
    <>
      <div className="hero-wrap">
        <Header />
        <Hero />
      </div>
      <main>
        <Solution />
        <Goals initial={goals} />
        <Steps steps={steps} />
        <Reviews items={reviews} />
        <Faq items={faq} />
        <Cta />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
