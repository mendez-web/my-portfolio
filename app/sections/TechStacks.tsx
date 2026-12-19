import { StackCards } from "../components/StackCards";

export const TechStacks = () => {
  return (
    <section className="w-screen h-auto py-18 px-10 bg-background-light flex flex-col ">
      <h1 className="header text-text-onlight text-4xl font-bold mb-10">
        My Tech Stacks.
      </h1>
      <select className="border self-center border-black text-text-onlight rounded-xl w-70 p-2 mb-4">
        <option value="core">
          <p className="labels text-label mb-4">Language/Frameworks</p>
        </option>
        <option value="styling">
          <p className="labels text-label mb-4 mt-">Styling/UI</p>
        </option>
      </select>

      <div className="flex flex-wrap gap-4 items-center justify-center">
        <StackCards cardName="HTML" cardImage="vercel.svg" />
        <StackCards cardName="JavaScript" cardImage="vercel.svg" />
        <StackCards cardName="React" cardImage="vercel.svg" />
        <StackCards cardName="Next.Js" cardImage="vercel.svg" />
      </div>
    </section>
  );
};
