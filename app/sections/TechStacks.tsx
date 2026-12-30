"use client";

import { useState } from "react";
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
import { techStack } from "../temp database/techStack";

export const TechStacks = () => {
  const [selectedStack, setSelectedStack] = useState("all");
  const items = [
    { label: "All stacks", value: "all" },
    { label: "Framework", value: "framework" },
    { label: "Design/UI", value: "design" },
    { label: "Language", value: "language" },
  ];
  const filteredStack =
    selectedStack === "all"
      ? techStack
      : techStack.filter((item) => item.type === selectedStack);

  return (
    <section className="w-full h-auto py-18 px-10 bg-background-light flex flex-col ">
      <h1 className="header text-text-onlight text-4xl font-bold mb-10">
        My Tech Stacks.
      </h1>
      <div className="w-80vw flex items-center justify-center mb-10">
        <Select
          value={selectedStack}
          onValueChange={(val) => setSelectedStack(val ?? "all")}
        >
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
        {filteredStack.map((tech) => (
          <StackCards
            key={tech.label}
            cardName={tech.label}
            cardImage={`/${tech.image}`}
          />
        ))}
      </div>
    </section>
  );
};
