import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import gowRagnarok from "../assets/GoWRag.jpg";
import gowRagnarokvideo from "../assets/videos/GowRagnarok.mp4";
import screenshot1 from "../assets/screenshots/rag1.jpeg";
import screenshot2 from "../assets/screenshots/rag2.jpeg";
import screenshot3 from "../assets/screenshots/rag3.jpeg";

export default function Gow2022() {
  return (
    <div className="bg-[#0c0c0c] text-gray-100 font-sans">
      {/* HERO SECTION */}
      <section
        className="relative flex flex-col justify-center items-center h-[90vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${gowRagnarok})`,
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
            God of War: Ragnarök (2022)
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Kratos and Atreus face the fated end of the world "Ragnarök" as
            they journey through all Nine Realms in an epic conclusion to their
            Norse saga.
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
            src={gowRagnarokvideo}
            controls
            autoPlay={false}
            muted={false}
            poster={gowRagnarok}
          />
        </div>
      </section>

      {/* STORY SYNOPSIS */}
      <section className="py-16 px-8">
        <h2 className="text-4xl font-bold text-red-600 mb-6 text-center">
          Story Synopsis
        </h2>
        <p className="max-w-4xl mx-auto text-gray-300 leading-relaxed text-lg">
          Fimbulwinter grips the realms. Kratos and Atreus embark on a journey
          to seek answers as the prophesied Ragnarök draws near. Along the way,
          they’ll face gods and monsters of Norse myth "Odin, Thor, and Freya"
          while struggling to understand fate, sacrifice, and the legacy they
          will leave behind. This is the culmination of their epic Norse saga.
        </p>
      </section>

      {/* KEY FEATURES / WHAT’S NEW */}
      <section className="py-16 px-8 bg-[#111]">
        <h2 className="text-4xl font-bold text-red-600 mb-8 text-center">
          Key Features / What’s New
        </h2>
        <ul className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 text-gray-300 text-lg list-disc">
          <li>Explore all Nine Realms, each filled with new threats and allies</li>
          <li>Dual combat styles, switch between Kratos and Atreus</li>
          <li>New weapons and abilities including the Draupnir Spear</li>
          <li>Expanded enemy variety and cinematic boss battles</li>
          <li>Deeper, emotional storytelling with world-class performances</li>
          <li>Enhanced visuals, performance, and immersion on PS5</li>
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
              “A breathtaking finale, Ragnarök delivers heart and spectacle in equal measure.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">IGN</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “A monumental achievement in storytelling and gameplay.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">GameSpot</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “A visually stunning and emotionally powerful experience.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">The Guardian</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <p className="italic text-gray-300">
              “Kratos’ journey ends in triumph, a true masterpiece.”
            </p>
            <p className="mt-2 text-red-500 font-semibold">Polygon</p>
          </div>
        </div>
      </section>

      {/* BUTTONS */}
      <section className="py-20 text-center">
        <a
          href="https://store.playstation.com/en-us/product/UP9000-PPSA08329_00-GOWRAGNAROK00000"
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