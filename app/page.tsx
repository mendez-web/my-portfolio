import { Navigation } from "./components/Navigation";
import { About } from "./sections/About";
import { HomeSection } from "./sections/HomeSection";
import { TechStacks } from "./sections/TechStacks";

export default function Home() {
  return (
    <div>
      <Navigation />
      <HomeSection />
      <About/>
      <TechStacks/>
    </div>
  );
}
