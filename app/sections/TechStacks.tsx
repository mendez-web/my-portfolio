import { StackCards } from "../components/StackCards";

export const TechStacks = () => {
  return (
    <section className="w-screen h-screen py-18 px-10 bg-background-light ">
      <h1 className="header text-text-onlight">My Tech Stacks</h1>
      <div className="flex flex-wrap gap-4 items-center justify-center">
        <StackCards cardName="nothin" cardImage="vercel.svg" />
        <StackCards cardName="nothin" cardImage="vercel.svg" />
        <StackCards cardName="nothin" cardImage="vercel.svg" />
        <StackCards cardName="" cardImage="vercel.svg" />
      </div>
    </section>
  );
};
