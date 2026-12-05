import { MotionProvider } from "@/components/motion";
import { Preloader } from "@/components/preloader";
import { Hero } from "@/components/hero";
import {
  Nav,
  Manifesto,
  Approach,
  Work,
  Materials,
  Stats,
  Close,
  Footer,
} from "@/components/sections";

export default function DemeurePage() {
  return (
    <MotionProvider>
      <Preloader />
      <Nav />
      <main className="relative overflow-x-clip">
        <Hero />
        <Manifesto />
        <Approach />
        <Work />
        <Materials />
        <Stats />
        <Close />
      </main>
      <Footer />
    </MotionProvider>
  );
}
