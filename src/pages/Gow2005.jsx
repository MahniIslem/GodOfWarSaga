import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import gow2005 from "../assets/GoW2005.jpg";
import gow2005video from "../assets/videos/GOW2005.mp4";
import screenshot1 from "../assets/screenshots/sc2005(1).jpeg";
import screenshot2 from "../assets/screenshots/sc2005(2).jpeg";
import screenshot3 from "../assets/screenshots/sc2005(3).jpeg";

export default function Gow2005() {
  return (
    <div className="bg-[#0c0c0c] text-gray-100 font-sans">
      {/* HERO SECTION */}
      <section
        className="relative flex flex-col justify-center items-center h-[90vh] bg-cover bg-center"
        style={{
          backgroundImage:
            `url(${gow2005})`,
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
            God of War (2005)
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            The beginning of Kratos’s brutal journey for vengeance against Ares,
            the original God of War.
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
                src={gow2005video}
                controls
                autoPlay={false}
                muted={false}
                poster={gow2005}
            />
        </div>
      </section>

      {/* STORY SYNOPSIS */}
      <section className="py-16 px-8">
        <h2 className="text-4xl font-bold text-red-600 mb-6 text-center">
          Story Synopsis
        </h2>
        <p className="max-w-4xl mx-auto text-gray-300 leading-relaxed text-lg">
          Once a fierce Spartan warrior, Kratos was tricked by Ares, the God of
          War, into killing his own family. Haunted by nightmares and driven by
          guilt, Kratos swears vengeance. Guided by the gods of Olympus, he
          embarks on a perilous quest to find Pandora’s Box — the only way to
          defeat a god. His journey through ancient Greece is one of blood,
          betrayal, and redemption.
        </p>
      </section>

      {/* KEY FEATURES */}
      <section className="py-16 px-8 bg-[#111]">
        <h2 className="text-4xl font-bold text-red-600 mb-8 text-center">
          Key Features
        </h2>
        <ul className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 text-gray-300 text-lg list-disc">
          <li>Epic mythological combat with brutal finishers</li>
          <li>Complex puzzles and environmental challenges</li>
          <li>Rich world inspired by ancient Greek mythology</li>
          <li>Cinematic storytelling and voice acting</li>
          <li>Iconic weapons like the Blades of Chaos</li>
          <li>Smooth gameplay at 60 FPS on modern consoles</li>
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
              “A groundbreaking action experience. Brutal, beautiful, and
              unforgettable.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">IGN</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “One of the best PlayStation 2 games ever made.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">GameSpot</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “Kratos set the gold standard for action heroes.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">Game Informer</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “Epic battles and god-tier storytelling.”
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