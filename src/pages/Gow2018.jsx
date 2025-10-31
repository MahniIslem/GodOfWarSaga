import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import gow2018 from "../assets/GoW2018.jpg";
import gow2018video from "../assets/videos/GOW2018.mp4";
import screenshot1 from "../assets/screenshots/sc2018(1).jpeg";
import screenshot2 from "../assets/screenshots/sc2018(2).jpeg";
import screenshot3 from "../assets/screenshots/sc2018(3).jpeg";

export default function Gow2018() {
  return (
    <div className="bg-[#0c0c0c] text-gray-100 font-sans">
      {/* HERO SECTION */}
      <section
        className="relative flex flex-col justify-center items-center h-[90vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${gow2018})`,
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative text-center px-6"
        >
          <h1 className="text-6xl md:text-7xl font-bold text-red-600 drop-shadow-lg">
            God of War (2018)
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            A new beginning for Kratos. Journey into the harsh Norse realms with
            his son, Atreus, in a deeply emotional and epic adventure.
          </p>
        </motion.div>
      </section>

      {/* SCREENSHOTS & TRAILER */}
      <section className="py-16 px-8 bg-[#111]">
        <h2 className="text-4xl font-bold text-red-600 mb-8 text-center">
          In-Game Screenshots & Trailer
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <img
            src={screenshot1}
            alt="Screenshot 1"
            className="rounded-xl w-full object-contain bg-black"
          />
          <img
            src={screenshot2}
            alt="Screenshot 2"
            className="rounded-xl w-full object-contain bg-black"
          />
          <img
            src={screenshot3}
            alt="Screenshot 3"
            className="rounded-xl w-full object-contain bg-black"
          />
        </div>

        <div className="flex justify-center">
          <video
            className="w-full md:w-[720px] h-[400px] rounded-xl shadow-lg"
            src={gow2018video}
            controls
            autoPlay={false}
            muted={false}
            poster={gow2018}
          />
        </div>
      </section>

      {/* STORY SYNOPSIS */}
      <section className="py-16 px-8">
        <h2 className="text-4xl font-bold text-red-600 mb-6 text-center">
          Story Synopsis
        </h2>
        <p className="max-w-4xl mx-auto text-gray-300 leading-relaxed text-lg">
          Many years have passed since Kratos took his vengeance on Olympus. Now
          living in the realm of Norse gods and monsters, he must fight to
          survive while teaching his son, Atreus, to do the same. Their journey
          to fulfill a deeply personal promise will test the bonds between
          father and son while forcing Kratos to confront his past and his rage.
        </p>
      </section>

      {/* KEY FEATURES / WHAT’S NEW */}
      <section className="py-16 px-8 bg-[#111]">
        <h2 className="text-4xl font-bold text-red-600 mb-8 text-center">
          Key Features / What’s New
        </h2>
        <ul className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 text-gray-300 text-lg list-disc">
          <li>Revamped over-the-shoulder free camera perspective</li>
          <li>Deep emotional narrative exploring fatherhood and redemption</li>
          <li>New Leviathan Axe weapon system with elemental abilities</li>
          <li>Rich Norse mythology setting and breathtaking landscapes</li>
          <li>Seamless, one-shot cinematic experience with no loading screens</li>
          <li>Dynamic companion gameplay with Atreus in combat and puzzles</li>
        </ul>
      </section>

      {/* ACCOLADES */}
      <section className="py-16 px-8">
        <h2 className="text-4xl font-bold text-red-600 mb-8 text-center">
          Accolades
        </h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “An unforgettable reinvention — powerful, moving, and masterfully
              designed.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">IGN</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “A true masterpiece that defines this console generation.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">GameSpot</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “A deeply emotional and brutally beautiful adventure.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">The Guardian</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “Kratos’ most human and compelling story yet.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">Polygon</p>
          </div>
        </div>
      </section>

      {/* BUTTONS */}
      <section className="py-20 text-center">
        <a
          href="https://store.playstation.com/en-us/product/UP9000-CUSA07410_00-GODOFWAR00000000"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red-700 hover:bg-red-800 px-8 py-4 rounded-lg font-semibold text-lg mx-2"
        >
          Buy Now
        </a>

        <Link
          to="/"
          className="border border-red-600 hover:bg-red-700/20 px-8 py-4 rounded-lg font-semibold text-lg mx-2"
        >
          Back to Home
        </Link>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}