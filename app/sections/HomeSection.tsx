import { ArrowRight } from "lucide-react";

export const HomeSection = () => {
  return (
    <section className="w-full min-h-[70dvh] px-6 pt-20">
      <div className="flex flex-col align-start justify-start">
        <h1 className="header text-[clamp(2.25rem,10vw,3.5rem)] leading-tight font-bold self-start">
          Delivering Websites
          <span className="text-[1.5rem] body pl-1.5">with Quality</span>
        </h1>
      </div>
      <div className="py-3">
        <p className="body text-muted-text">
          I build responsive and user-friendly websites that deliver exceptional
          experiences.
        </p>
      </div>
      <div className="labels font-semibold w-full text-center flex flex-col gap-4 mt-6">
        <button className="w-full border rounded-full py-4 px-6 flex gap-4 items-center justify-center bg-accent text-black hover:scale-102 hover:border hover:border-white transition-all">
          View Projects <ArrowRight />
        </button>
        <button className="labels w-full  border rounded-full py-4 px-6 hover:bg-accent/30 transition-all">
          Explore More
        </button>
      </div>
    </section>
  );
};

