import { StackCards } from "../components/StackCards";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const TechStacks = () => {
  const items = [
    { label: "Select", value: null },
    { label: "Framework", value: "Framework" },
    { label: "Design/UI", value: "Design/UI" },
    { label: "Language", value: "Language" },
  ];
  return (
    <section className="w-full h-auto py-18 px-10 bg-background-light flex flex-col ">
      <h1 className="header text-text-onlight text-4xl font-bold mb-10">
        My Tech Stacks.
      </h1>
      <div className="w-80vw flex items-center justify-center mb-10">
        <Select items={items}>
          <SelectTrigger className="w-full max-w-70 border text-text-onlight border-black self-center">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Tech Stacks</SelectLabel>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-wrap gap-4 items-center justify-center">
        <StackCards cardName="HTML" cardImage="vercel.svg" />
        <StackCards cardName="JavaScript" cardImage="vercel.svg" />
        <StackCards cardName="React" cardImage="vercel.svg" />
        <StackCards cardName="Next.Js" cardImage="vercel.svg" />
      </div>
    </section>
  );
};

