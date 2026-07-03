import React from "react";
import { useNavigate } from "react-router-dom";
export default function Contact() {
  const navigate = useNavigate("");
  const isMobile = window.innerWidth < 768;

  function openWhatsApp() {
    const phone = "918755152141"; // apna number, country code ke saath, bina + ya space
    const message =
      "Hi Mahesh, I came across your portfolio and would like to connect!";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  }

  return (
    <div className="w-full mt-15 lg:h-[33vw] lg:w-full lg:mt-23 ">
      <div className="flex gap-3 lg:gap-6">
        <div className="w-28 h-1 mt-7 lg:w-38 lg:h-1 bg-[#fb715e] lg:mt-7"></div>
        <p className="text-3xl font-semibold lg:text-3xl text-[#fcffff] ">
          Contacts
        </p>
      </div>
      <div className="lg:flex ">
        <div className="w-full mt-7 ml-5 text-2xl lg:mt-10 lg:ml-30">
          <h1 className="leading-10 lg:text-6xl text-[#fcffff] lg:leading-20">
            Have a project?
          </h1>
          <h1 className="leading-10 lg:text-6xl text-[#fcffff] lg:leading-20 lg:mt-3">
            Let's talk!
          </h1>
          <button
            onClick={openWhatsApp}
            className="lg:text-lg p-1.5 lg:p-2 cursor-pointer rounded-md mt-5 bg-[#ff715b]"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  );
}
