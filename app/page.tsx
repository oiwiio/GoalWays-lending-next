import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Goals } from "@/components/Goals";
import { Hero } from "@/components/Hero";
import { Reviews } from "@/components/Reviews";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Solution } from "@/components/Solution";
import { Steps } from "@/components/Steps";
import { steps } from "@/content/landing";
import { getFaq, getGoals, getReviews } from "@/lib/data";

export const revalidate = 60; // данные перегенерируются раз в минуту

export default async function Page() {
  const [goals, reviews, faq] = await Promise.all([getGoals(), getReviews(), getFaq()]);
  return (
    <>
      <Hero />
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
