import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroBg from "../assets/8636.jpg";
import GoWRag from "../assets/GoWRag.jpg";
import GoW2018 from "../assets/GoW2018.jpg";
import GoW2010 from "../assets/GoW2010.jpg";
import GoW2008 from "../assets/GoW2008.jpg";
import GoW2005 from "../assets/GoW2005.jpg";
import Footer from "../components/Footer";



const games = [
  {
    title: "God of War: Ragnarök",
    year: 2022,
    cover:
      GoWRag,
    desc: "Join Kratos and Atreus on an epic journey through the Nine Realms as Ragnarök approaches.",
    buy: "https://store.playstation.com/",
    learn: "/info/GoW2022",
  },
  {
    title: "God of War (2018)",
    year: 2018,
    cover:
      GoW2018,
    desc: "A new beginning for Kratos, now a father, in the Norse realm of Midgard.",
    buy: "https://store.playstation.com/",
    learn: "/info/GoW2018",
  },
  {
    title: "God of War III",
    year: 2010,
    cover:
      GoW2010,
    desc: "The epic conclusion to Kratos’s vengeance against the gods of Olympus.",
    buy: "https://store.playstation.com/",
    learn: "/info/GoW2010",
  },
  {
    title: "God of War II",
    year: 2008,
    cover:
      GoW2008,
    desc: "Betrayed by Zeus, Kratos begins his brutal war against Olympus.",
    buy: "https://store.playstation.com/",
    learn: "/info/GoW2008",
  },
  {
    title: "God of War (2005)",
    year: 2005,
    cover:
      GoW2005,
    desc: "The original tale of Kratos, a Spartan warrior seeking vengeance on Ares, the God of War.",
    buy: "https://store.playstation.com/",
    learn: "/info/GoW2005",
  },
];

export default function MainPage() {
  return (
    <div className="bg-[#0c0c0c] text-gray-100 min-h-screen">
      {/* HERO SECTION */}
      <section
        className="relative flex flex-col justify-center items-center h-[90vh] bg-cover bg-center"
        style={{
          backgroundImage:
            `url(${heroBg})`,
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative text-center px-6"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-red-600 drop-shadow-lg">
            God of War: Ragnarök
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Witness the end of the Norse saga as Kratos and Atreus face the gods
            of Asgard.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <a
              href="https://store.playstation.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-700 hover:bg-red-800 px-6 py-3 rounded-lg font-semibold"
            >
              Buy Now
            </a>
            <a
              href="/info/GoW2022"
              rel="noopener noreferrer"
              className="border border-red-600 hover:bg-red-700/20 px-6 py-3 rounded-lg font-semibold"
            >
              Learn More
            </a>
          </div>
        </motion.div>
      </section>

        {/* GAMES LIST */}
      <section className="px-8 py-16">
        <h2 className="text-4xl font-bold text-center text-red-600 mb-12">
          Explore the Saga
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {games.map((game, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#1a1a1a] rounded-2xl shadow-lg overflow-hidden hover:scale-[1.03] transition-transform duration-300"
            >
              <img
                src={game.cover}
                alt={game.title}
                className="w-full h-64 object-contain bg-black"
              />
              <div className="p-5">
                <h3 className="text-2xl font-bold text-red-500">{game.title}</h3>
                <p className="text-sm text-gray-400 mb-3">{game.year}</p>
                <p className="text-gray-300 mb-4">{game.desc}</p>
                <div className="flex gap-3">
                  <a
                    href={game.buy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-red-700 hover:bg-red-800 px-4 py-2 rounded-lg text-sm font-semibold"
                  >
                    Buy
                  </a>
                  <Link
                    to={game.learn}
                    className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg text-sm"
                  >
                    Learn
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      
          <Footer />
      </div>
  )}