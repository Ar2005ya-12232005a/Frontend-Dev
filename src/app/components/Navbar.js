"use client";
import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

const Navbar = () => {
  const navRef = useRef();

  useGSAP(
    () => {
      gsap.from(".list", {
        y: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".image", {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    },
    { scope: navRef }
  );

  return (
    <nav
      ref={navRef}
      className="flex flex-col sm:flex-row justify-around items-center sm:h-[100px] w-full sm:w-8xl bg-black px-4 py-4 gap-4 sm:gap-0"
    >
      <div className="image w-[120px] h-[80px] relative">
        <Image
          src="/foodie.jpg"
          alt="Foodie Logo"
          fill
          priority
          sizes="(max-width: 768px) 120px, 120px"
          className="object-contain"
        />
      </div>

      <ul className="flex flex-col sm:flex-row items-center text-base sm:text-xl gap-4 sm:gap-10 text-amber-100">
        <li className="list">
          <Link href="/">Home</Link>
        </li>
        <li className="list">
          <Link href="/menu">Menu</Link>
        </li>
        <li className="list">
          <Link href="/about">About</Link>
        </li>
        <li className="list">
          <Link href="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
