"use client";

import { MenuIcon, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export const Navigation = () => {
  const [navOpen, setNavOpen] = useState(false);
  const pathName = usePathname();
  return (
    <>
      <nav className="flex justify-between items-center p-4 text-[28px] border-b border-line">
        <Link
          href={"/"}
          aria-current={pathName === "/" ? "page" : undefined}
          className={pathName === "/" ? "text-accent" : "text-none"}
        >
          <h1 className="header text-text-ondark ml-4 cursor-pointer">
            EUGENE M.
          </h1>
        </Link>
        <div className="z-100">
          <ul className="hidden p-4 md:flex gap-6 px-5 h-full text-[18px] items-center justify-center ">
            <li>
              <Link
                href={"/about"}
                aria-current={pathName === "/about" ? "page" : undefined}
                className={pathName === "/about" ? "text-accent" : "text-none"}
              >
                <button className="hover:text-accent/50 cursor-pointer">
                  About
                </button>
              </Link>
            </li>
            <li>
              <Link
                href={"/stacks"}
                aria-current={pathName === "/stacks" ? "page" : undefined}
                className={pathName === "/stacks" ? "text-accent" : "text-none"}
              >
                <button className="hover:text-accent/50 cursor-pointer">
                  Stacks
                </button>
              </Link>
            </li>
            <li>
              <Link
                href={"/projects"}
                aria-current={pathName === "/projects" ? "page" : undefined}
                className={
                  pathName === "/projects" ? "text-accent" : "text-none"
                }
              >
                <button className="hover:text-accent/50 cursor-pointer">
                  Projects
                </button>
              </Link>
            </li>
            <li>
              <Link
                href={"/contact"}
                aria-current={pathName === "/contact" ? "page" : undefined}
                className={
                  pathName === "/contact" ? "text-accent" : "text-none"
                }
              >
                <button className="border p-2 w-full rounded-lg bg-accent text-center text-[.9rem] text-text-onlight font-bold cursor-pointer hover:scale-105 transition-transform">
                  Contact Me
                </button>
              </Link>
            </li>
          </ul>
          <button
            type="button"
            className="z-100 cursor-pointer px-5 md:hidden"
            aria-label={
              navOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={navOpen}
            onClick={() => setNavOpen((prev) => !prev)}
          >
            {navOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
        {navOpen === true && (
          <div className="fixed top-0 right-0 w-[70vw] h-full bg-black/70 z-50 overflow-hidden">
            <Image
              src="/Tribal.png"
              alt="Tribal logo"
              width={96}
              height={96}
              className="h-full w-[180vw] z-49 scale-140 opacity-30 rotate-30 absolute -bottom-80 -right-10"
            />
            <ul className="sticky top-0 right-0 p-4 flex flex-col gap-4 pt-25 px-5 h-full text-[18px] z-50 ">
              <li>
                <Link
                  href={"/about"}
                  aria-current={pathName === "/about" ? "page" : undefined}
                  className={
                    pathName === "/about" ? "text-accent" : "text-none"
                  }
                >
                  <button
                    onClick={() => setNavOpen(false)}
                    className="border p-4 w-full text-start rounded-lg hover:bg-accent/50 cursor-pointer"
                  >
                    About
                  </button>
                </Link>
              </li>
              <li>
                <Link
                  href={"/stacks"}
                  aria-current={pathName === "/stacks" ? "page" : undefined}
                  className={
                    pathName === "/stacks" ? "text-accent" : "text-none"
                  }
                >
                  <button
                    onClick={() => setNavOpen(false)}
                    className="border p-4 w-full text-start rounded-lg hover:bg-accent/50 cursor-pointer"
                  >
                    Stacks
                  </button>
                </Link>
              </li>
              <li>
                <Link
                  href={"/projects"}
                  aria-current={pathName === "/projects" ? "page" : undefined}
                  className={
                    pathName === "/projects" ? "text-accent" : "text-none"
                  }
                >
                  <button
                    onClick={() => setNavOpen(false)}
                    className="border p-4 w-full text-start rounded-lg hover:bg-accent/50 cursor-pointer"
                  >
                    Projects
                  </button>
                </Link>
              </li>
              <li>
                <Link
                  href={"/contact"}
                  aria-current={pathName === "/contact" ? "page" : undefined}
                  className={
                    pathName === "/contact" ? "text-accent" : "text-none"
                  }
                >
                  <button
                    onClick={() => setNavOpen(false)}
                    className="border p-4 w-full rounded-lg bg-accent text-center text-text-onlight font-bold cursor-pointer hover:scale-105 transition-transform"
                  >
                    Contact Me
                  </button>
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
};
