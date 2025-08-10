"use client";
import Link from "next/link";
import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

const Contact = () => {
  const contactRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);

    
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  useGSAP(() => {
    gsap.from(".contact-heading", {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.1,
    });

    gsap.from(".box", {
      y: 70,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.3,
      clearProps: "all"
    });
  }, [contactRef]);

  return (
    <div ref={contactRef}>
      <div className="h-1 w-full sm:w-8xl bg-amber-100"></div>
      <div className="bg-black h-32 p-9 w-full sm:w-8xl flex justify-center items-center">
        <h1 className="contact-heading text-2xl sm:text-5xl text-amber-100">
          Contact
        </h1>
      </div>

      <section className="flex flex-col justify-center items-center min-h-screen sm:h-190 w-full sm:w-8xl bg-amber-100 p-5">
        <form
          onSubmit={handleSubmit}
          className="card box w-full sm:w-2xl bg-black rounded-2xl flex justify-center items-center flex-col p-5 min-h-[30rem] sm:min-h-[38rem]"
        >
          <h3 className="text-amber-100 text-base sm:text-xl m-2 w-full sm:w-xl">
            Enter Your Name
          </h3>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="h-12 sm:h-15 w-full sm:w-xl bg-amber-100 rounded-xl p-3 sm:p-5"
            required
          />

          <h3 className="text-amber-100 text-base sm:text-xl m-2 w-full sm:w-xl">
            Enter E-mail
          </h3>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="h-12 sm:h-15 w-full sm:w-xl bg-amber-100 rounded-xl p-3 sm:p-5"
            required
          />

          <h3 className="text-amber-100 text-base sm:text-xl m-2 w-full sm:w-xl">
            Message me
          </h3>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="h-32 w-full sm:w-xl bg-amber-100 rounded-xl p-3 sm:p-5 resize-none"
            required
          />

          <button
            type="submit"
            className="h-10 w-40 m-4 bg-amber-100 rounded-xl cursor-pointer"
          >
            Submit
          </button>
        </form>

        <Link href="/">
          <button className="h-10 w-60 m-5 bg-black rounded-xl cursor-pointer text-amber-100">
            Home Page <FontAwesomeIcon icon={faArrowLeft} />
          </button>
        </Link>
      </section>
    </div>
  );
};

export default Contact;
