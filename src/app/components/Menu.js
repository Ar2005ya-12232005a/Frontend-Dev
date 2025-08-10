"use client";
import Link from "next/link";
import React, { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const dishes = [
  { name: "Peri Peri Rice", price: "₹299", tagline: "Spicy & Smoky" },
  { name: "Chilly Chicken", price: "₹249", tagline: "Spicy Delight" },
  { name: "Red Pasta", price: "₹229", tagline: "Tangy Treat" },
  { name: "Green Noodles", price: "₹249", tagline: "Savory Swirl" },
  { name: "Classic Noodles", price: "₹190", tagline: "Hot Toss" },
  { name: "Butter Chicken", price: "₹280", tagline: "Creamy Heat" },
  { name: "Italian Noodle", price: "₹240", tagline: "Fiery Mix" },
  { name: "Classic Pizza", price: "₹320", tagline: "Cheesy Crunch" },
  { name: "Chicken Pasta", price: "₹239", tagline: "Creamy Spice" },
  { name: "Chicken Momos", price: "₹160", tagline: "Steamy Bites" },
  { name: "Masala Chicken", price: "₹259", tagline: "Bold Flavour" },
  { name: "Chilly Paneer", price: "₹199", tagline: "Tangy Punch" },
];

const Menu = () => {
  const menuRef = useRef();

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".menu", {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.1,
    });

    const topCards = document.querySelectorAll(".card");
    topCards.forEach((card) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.5,
        clearProps: "all",
      });
    });

    const bottomCards = document.querySelectorAll(".card2");
    bottomCards.forEach((card) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        clearProps: "all",
      });
    });
  }, { scope: menuRef });

  return (
    <>
      <div ref={menuRef}>
        <div className="h-1 w-full sm:w-8xl bg-amber-100"></div>
        <div className="bg-black h-32 p-9 w-full sm:w-8xl flex justify-center items-center">
          <h1 className="menu text-2xl sm:text-5xl text-amber-100">Menu</h1>
        </div>

        <section className="bg-amber-100 min-h-screen sm:h-[1600px] w-full sm:w-8xl flex flex-wrap justify-center items-center gap-6 sm:gap-20">
          {dishes.map((dish, i) => {
            const cardClass = i < 6 ? "card" : "card2";
            return (
              <div
                key={i}
                className={`${cardClass} w-[90%] sm:w-90 h-auto sm:h-70 bg-black flex flex-col sm:flex-row justify-center items-center rounded-2xl`}
              >
                <div className="h-auto sm:h-65 w-full sm:w-90 bg-amber-100 flex justify-center items-center rounded-2xl">
                  <div className="h-auto sm:h-50 w-[80%] sm:w-40 bg-amber-100 flex justify-center items-center">
                    <Image
                      src={`/div${i + 1}.png`}
                      alt={dish.name}
                      width={200}
                      height={150}
                      className="max-w-full h-auto"
                    />
                  </div>
                  <div className="h-auto sm:h-60 w-full sm:w-60 m-2 bg-black flex flex-col justify-center items-center rounded-2xl">
                    <h1 className="text-lg sm:text-2xl bg-black text-amber-100 flex justify-center items-center">
                      {dish.name}
                    </h1>
                    <p className="text-base sm:text-xl bg-black text-white flex justify-center items-center">
                      {dish.price}
                    </p>
                    <p className="text-base sm:text-xl bg-black text-white flex justify-center items-center">
                      {dish.tagline}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          <Link href="/about">
            <button className="h-10 sm:h-3 w-60 m-5 bg-amber-100 rounded-2xl border-black cursor-pointer">
              Next <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </Link>
        </section>
      </div>
    </>
  );
};

export default Menu;
