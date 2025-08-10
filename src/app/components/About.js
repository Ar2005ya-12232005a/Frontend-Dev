"use client";
import Link from "next/link";
import React, { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const About = () => {
  const aboutRef = useRef();
  const image1WrapperRef = useRef();
  const image2WrapperRef = useRef();
  const paraRef = useRef();
  const mainRef = useRef();
  const titleRef = useRef();

  useGSAP(() => {
    gsap.from(titleRef.current, {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.5,
    });

    gsap.from(mainRef.current, {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.9,
      clearProps: "all",
    });

    gsap.from(image1WrapperRef.current, {
      x: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 1,
      clearProps: "all",
    });

    gsap.from(image2WrapperRef.current, {
      x: -40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 1.2,
      clearProps: "all",
    });

    gsap.from(paraRef.current, {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 1.5,
      clearProps: "all",
    });
  }, { scope: aboutRef });

  return (
    <div ref={aboutRef}>
      <div className="h-1 w-full sm:w-8xl bg-amber-100"></div>
      <div className="bg-black h-32 p-9 w-full sm:w-8xl flex justify-center items-center">
        <h1 ref={titleRef} className="text-2xl sm:text-5xl text-amber-100">About</h1>
      </div>

      <section className="flex flex-wrap justify-center items-center bg-amber-100 min-h-screen sm:h-auto w-full sm:w-8xl">
        <div className="flex justify-center items-center flex-col">
          <div
            ref={mainRef}
            className="m-5 w-11/12 sm:w-6xl flex flex-col sm:flex-row justify-center items-center bg-black rounded-2xl"
          >
            <div className="w-full sm:w-70 bg-black m-5 flex flex-col justify-center items-center">
              <div
                ref={image1WrapperRef}
                className="w-full sm:w-70 bg-black m-5 flex justify-center items-center"
              >
                <Image
                  src="/momos.png"
                  alt="Momos"
                  width={500}
                  height={200}
                  style={{ height: "auto", width: "100%", objectFit: "contain" }}
                />
              </div>

              <div
                ref={image2WrapperRef}
                className="w-full sm:w-70 bg-black m-7 flex justify-center items-center"
              >
                <Image
                  src="/soup.png"
                  alt="Soup"
                  width={300}
                  height={100}
                  style={{ height: "auto", width: "100%", objectFit: "contain" }}
                />
              </div>
            </div>

            <div className="card flex justify-center items-center w-11/12 sm:w-2xl bg-amber-100 m-5 rounded-2xl">
              <p
                ref={paraRef}
                className="m-5 text-sm sm:text-xl font-medium"
              >
                Welcome to The Foodie, where tradition meets taste. Our
                restaurant is built on the belief that food should be soulful,
                comforting, and unforgettable. Every dish we serve is inspired
                by age-old family recipes, crafted with locally sourced
                ingredients and a dash of creativity. Whether you're stopping by
                for a quick lunch or planning a dinner with loved ones, our warm
                atmosphere and rich flavors make every visit special. From our
                slow-cooked stews to our signature artisan breads and desserts,
                each item on our menu is made with love and intention. Our team
                of passionate chefs and friendly staff are dedicated to
                delivering a memorable dining experience that feels both
                familiar and fresh. Come for the food — stay for the comfort,
                community, and heartwarming hospitality.
              </p>
            </div>
          </div>

          <Link href="/contact">
            <button className="h-10 sm:h-5 w-60 m-5 bg-amber-100 rounded-2xl border-black cursor-pointer">
              Next <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
