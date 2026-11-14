import { Cta, Footer, Header, Hero, Solution } from "@/components/Sections";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Steps } from "@/components/Steps";
import { steps } from "@/content/landing";

export default function Page() {
  return (
    <>
      <div className="hero-wrap">
        <Header />
        <Hero />
      </div>
      <main>
        <Solution />
        <Steps steps={steps} />
        <Cta />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
