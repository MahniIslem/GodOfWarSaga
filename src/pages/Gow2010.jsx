import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import gow2010 from "../assets/GoW2010.jpg";
import gow2010video from "../assets/videos/Gow2010vid.mp4";
import screenshot1 from "../assets/screenshots/sc2010(1).jpeg";
import screenshot2 from "../assets/screenshots/sc2010(2).jpeg";
import screenshot3 from "../assets/screenshots/sc2010(3).jpeg";

export default function Gow2010() {
  return (
    <div className="bg-[#0c0c0c] text-gray-100 font-sans">
      {/* HERO SECTION */}
      <section
        className="relative flex flex-col justify-center items-center h-[90vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${gow2010})`,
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
            God of War III (2010)
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            The final chapter of Kratos’ original saga — ascend Mount Olympus in a
            brutal war against the gods themselves.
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
            src={gow2010video}
            controls
            autoPlay={false}
            muted={false}
            poster={gow2010}
          />
        </div>
      </section>

      {/* STORY SYNOPSIS */}
      <section className="py-16 px-8">
        <h2 className="text-4xl font-bold text-red-600 mb-6 text-center">
          Story Synopsis
        </h2>
        <p className="max-w-4xl mx-auto text-gray-300 leading-relaxed text-lg">
          After being betrayed once again by Zeus, Kratos ascends Mount Olympus
          with the Titans to exact his ultimate revenge. As chaos unfolds,
          Kratos faces gods, monsters, and his own inner torment in a
          world-ending battle that will determine the fate of Olympus and mankind.
        </p>
      </section>

      {/* KEY FEATURES / WHAT’S NEW */}
      <section className="py-16 px-8 bg-[#111]">
        <h2 className="text-4xl font-bold text-red-600 mb-8 text-center">
          Key Features / What’s New
        </h2>
        <ul className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 text-gray-300 text-lg list-disc">
          <li>Next-gen graphics powered by the PlayStation 3 engine</li>
          <li>Seamless transitions between gameplay and cinematic sequences</li>
          <li>Epic large-scale boss fights against the Olympian gods</li>
          <li>New weapons such as the Claws of Hades and Nemesis Whip</li>
          <li>Advanced combat system with refined combos and parries</li>
          <li>Immersive storytelling with stunning visuals and sound design</li>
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
              “A monumental conclusion to an iconic trilogy — pure perfection.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">IGN</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “Epic, emotional, and visually jaw-dropping. God of War III is a
              must-play.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">GameSpot</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “Kratos’ rage has never looked or felt this good.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">Game Informer</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “A blood-soaked masterpiece of myth and revenge.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">PlayStation Magazine</p>
          </div>
        </div>
      </section>

      {/* BUTTONS */}
      <section className="py-20 text-center">
        <a
          href="https://store.playstation.com/"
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