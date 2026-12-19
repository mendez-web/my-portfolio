import { Navigation } from "./components/Navigation";
import { About } from "./sections/About";
import { HomeSection } from "./sections/HomeSection";

export default function Home() {
  return (
    <div>
      <Navigation />
      <HomeSection />
      <About/>
    </div>
  );
}
