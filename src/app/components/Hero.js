"use client";
import Link from "next/link";
import React, { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const Hero = () => {
  const heroRef = useRef();

  useGSAP(
    () => {
      gsap.from(".hero", {
        y: 50,
        opacity: 0,
        duration: 2,
        delay: 1.5,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".hero2", {
        x: 70,
        opacity: 0,
        duration: 3,
        delay: 1.5,
        ease: "power3.out",
        clearProps: "all",
      });
    },
    { scope: heroRef }
  );

  return (
    <section ref={heroRef} className="bg-amber-100 h-auto sm:h-140">
      <div className="flex flex-col sm:flex-row justify-center items-center bg-black mx-4 sm:mx-20 my-8 sm:my-20 p-4 sm:p-0">
        <div className="hero bg-black flex flex-col justify-center items-center text-center sm:text-left m-4 sm:m-10 w-full sm:w-4xl">
          <h1 className="text-4xl sm:text-8xl text-amber-100 mb-4 sm:my-9 p-2 sm:p-5">
            All Delicious
          </h1>
          <h1 className="text-3xl sm:text-7xl text-amber-100 italic mb-6">
            <em>Asian</em>
          </h1>
          <Link href="/menu">
            <button className="w-36 sm:w-40 h-10 m-4 sm:m-10 bg-amber-100 rounded-2xl hover:bg-black hover:text-amber-100 transition-all cursor-pointer">
              Get Started <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </Link>
        </div>

        <div className="hero2 relative flex justify-center items-center w-full sm:w-4xl h-96 m-4 sm:m-5">
          <Image
            src="/hero-img.png"
            alt="Hero"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
