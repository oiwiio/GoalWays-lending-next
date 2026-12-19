import { getFaq } from "@/entities/faq";
import { getGoals } from "@/entities/goal";
import { getReviews } from "@/entities/review";
import { getSteps } from "@/entities/step";
import { ScrollReveal } from "@/shared/ui/ScrollReveal";
import { Cta } from "@/widgets/cta";
import { Faq } from "@/widgets/faq";
import { Footer } from "@/widgets/footer";
import { Goals } from "@/widgets/goals";
import { Header } from "@/widgets/header";
import { Hero } from "@/widgets/hero";
import { Reviews } from "@/widgets/reviews";
import { Solution } from "@/widgets/solution";
import { Steps } from "@/widgets/steps";

/** Страница лендинга: загружает данные и собирает виджеты. */
export async function LandingPage() {
  const [goals, reviews, faq, steps] = await Promise.all([
    getGoals(),
    getReviews(),
    getFaq(),
    getSteps(),
  ]);
  return (
    <>
      <Hero header={<Header />} />
      <main>
        <Solution />
        <Goals initialGoals={goals} />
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
