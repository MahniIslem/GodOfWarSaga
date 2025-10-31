import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import gow2008 from "../assets/GoW2008.jpg"
import screenshot1 from "../assets/screenshots/sc2008(1).jpeg";
import screenshot2 from "../assets/screenshots/sc2008(2).jpeg";
import screenshot3 from "../assets/screenshots/sc2008(3).jpeg";
import trailer from "../assets/videos/GOW2008vid.mp4";
import Footer from "../components/Footer";

export default function GoW2008() {
  return (
    <div className="bg-[#0c0c0c] text-gray-100 font-sans">
      {/* Hero Section */}
      <section
        className="relative flex flex-col justify-center items-center h-[90vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${gow2008})`,
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <motion.div
          className="relative text-center px-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold text-red-600 drop-shadow-lg">
            God of War II (2008)
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            The epic saga continues — Kratos returns, fueled by vengeance against the Gods who betrayed him. 
            Battle colossal beasts, wield new powers, and unleash chaos across Olympus.
          </p>
        </motion.div>
      </section>

      {/* Trailer / Screenshots Section */}
      <section className="py-16 px-8 bg-[#111]">
        <h2 className="text-4xl font-bold text-red-600 mb-8 text-center">
          In-Game Screenshots & Trailer
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
            <img
              src={screenshot1}
              alt="GOW II Screenshot 1"
              className="rounded-lg object-contain w-64 h-40 bg-black"
            />
            <img
              src={screenshot2}
              alt="GOW II Screenshot 2"
              className="rounded-lg object-contain w-64 h-40 bg-black"
            />
            <img
              src={screenshot3}
              alt="GOW II Screenshot 3"
              className="rounded-lg object-contain w-64 h-40 bg-black"
            />
        </div>
        <div className="flex justify-center">
          <video
            className="w-full md:w-[720px] h-[400px] rounded-xl shadow-lg"
            src={trailer}
            autoPlay={false}
            muted={false}
            controls
            poster={gow2008}
          />
          
        </div>
      </section>

      {/* Story Synopsis */}
      <section className="py-16 px-8">
        <h2 className="text-4xl font-bold text-red-600 mb-6 text-center">Story Synopsis</h2>
        <p className="max-w-4xl mx-auto text-gray-300 leading-relaxed text-lg">
          After becoming the new God of War, Kratos faces betrayal at the hands of Zeus. 
          Stripped of his powers, he embarks on a journey through time itself, guided by the Titans, 
          to rewrite fate and seek revenge against Olympus.
        </p>
      </section>

      {/* Key Features / What's New */}
      <section className="py-16 px-8 bg-[#111]">
        <h2 className="text-4xl font-bold text-red-600 mb-8 text-center">
          Key Features / What’s New
        </h2>
        <ul className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 text-gray-300 text-lg list-disc">
          <li>Massive boss battles with smooth cinematic transitions.</li>
          <li>Improved combat mechanics and new magic abilities.</li>
          <li>Enhanced visuals and dynamic camera angles.</li>
          <li>Time manipulation powers for unique puzzle-solving.</li>
          <li>Expanded mythological world with new realms and enemies.</li>
        </ul>
      </section>

      {/*  Accolades */}
      <section className="py-16 px-8">
        <h2 className="text-4xl font-bold text-red-600 mb-8 text-center">Accolades</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
          <p className="italic text-gray-300">
            “A masterpiece of brutal combat and mythological storytelling.”
          </p>
          <p className="mt-2 text-red-500 font-semibold">IGN</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
          <p className="italic text-gray-300">
            “God of War II sets a new standard for action games.”
          </p>
          <p className="mt-2 text-red-500 font-semibold">GameSpot</p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
          <p className="italic text-gray-300">
            “Visually stunning, emotionally powerful — Kratos’ rage has never been more epic.”
          </p>
          <p className="mt-2 text-red-500 font-semibold">Game Informer</p>
          </div>
        </div>
      </section>

      {/*  Buttons */}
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
};