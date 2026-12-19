import Image from "next/image";

interface cardProps {
  cardName: string;
  cardImage: string;
}

export const StackCards = ({ cardName = "react", cardImage }: cardProps) => {
  return (
    <div className="w-40 h-50 hover:scale-105 cursor-pointer transition-all rounded-xl border border-accent/30 flex flex-col items-center gap-7 shadow-xl overflow-x-hidden">
      <div className="rounded-full p-2 bg-accent flex items-center justify-center mt-7">
        <Image src={cardImage} alt={cardName} width={30} height={30}></Image>
      </div>

      <div className="w-full overflow-y-hidden text-center">
        <h1 className="header text-2xl font-semibold text-text-onlight [overflow-wrap:anywhere]">
          {cardName}
        </h1>
      </div>
    </div>
  );
};
