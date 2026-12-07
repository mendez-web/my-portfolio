"use client";

import { MenuIcon, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export const Navigation = () => {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <>
      <nav className="flex justify-between items-center p-4 text-[28px] border-b border-line">
        <h1 className="header text-text-ondark">EUGENE M.</h1>
        <button
          type="button"
          className="z-100 cursor-pointer px-5"
          aria-label={
            navOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={navOpen}
          onClick={() => setNavOpen((prev) => !prev)}
        >
          {navOpen ? <X /> : <MenuIcon />}
        </button>
        {navOpen === true && (
          <div className="fixed top-0 right-0 w-[70vw] h-full bg-black/70 z-50 overflow-hidden">
            <Image
              src="/Tribal.png"
              alt="Tribal logo"
              width={96}
              height={96}
              className="h-full w-[180vw] scale-140 opacity-30 rotate-30 absolute -bottom-80 -right-10"
            />
            <ul className="sticky top-0 right-0 p-4 flex flex-col gap-4 pt-25 px-5 h-full text-[18px] ">
              <li>
                <button className="border p-4 w-full text-start rounded-lg hover:bg-accent/50">
                  About
                </button>
              </li>
              <li>
                <button className="border p-4 w-full text-start rounded-lg hover:bg-accent/50">
                  Stacks
                </button>
              </li>
              <li>
                <button className="border p-4 w-full text-start rounded-lg hover:bg-accent/50">
                  Projects
                </button>
              </li>
              <li>
                <button className="border p-4 w-full rounded-lg bg-accent text-center text-text-onlight font-bold">
                  Contact Me
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
};
