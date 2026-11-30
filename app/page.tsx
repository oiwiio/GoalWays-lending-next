import { Cta } from "@/components/sections/Cta";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Goals } from "@/components/sections/Goals";
import { Hero } from "@/components/sections/Hero";
import { Reviews } from "@/components/sections/Reviews";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Solution } from "@/components/sections/Solution";
import { Steps } from "@/components/sections/Steps";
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
