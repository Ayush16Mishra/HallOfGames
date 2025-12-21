"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const games = [
  {
    id: 1,
    title: "Elden Ring",
    img: "/games/elden-ring.jpg",
    description: "An expansive open-world action RPG with rich lore.",
  },
  {
    id: 2,
    title: "Cyberpunk 2077",
    img: "/games/cyberpunk.jpg",
    description: "A futuristic RPG set in Night City, full of choices and chaos.",
  },
  {
    id: 3,
    title: "God of War",
    img: "/games/god-of-war.jpg",
    description: "Epic Norse mythology action adventure with Kratos & Atreus.",
  },
  {
    id: 4,
    title: "Zelda: BOTW",
    img: "/games/zelda.jpg",
    description: "A vast open world adventure full of puzzles and exploration.",
  },
  {
    id: 5,
    title: "Cyberpunk 2077",
    img: "/games/cyberpunk.jpg",
    description: "A futuristic RPG set in Night City, full of choices and chaos.",
  },
  {
    id: 6,
    title: "God of War",
    img: "/games/god-of-war.jpg",
    description: "Epic Norse mythology action adventure with Kratos & Atreus.",
  },
  {
    id: 7,
    title: "Zelda: BOTW",
    img: "/games/zelda.jpg",
    description: "A vast open world adventure full of puzzles and exploration.",
  },
];

export default function DataViewSales() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-2 md:p-6">
      {games.map((game) => {
        const isExpanded = expanded === game.id;
        return (
          <div
            key={game.id}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-lg cursor-pointer hover:bg-white/10 transition flex flex-col min-h-[280px]"
            onClick={() => setExpanded(isExpanded ? null : game.id)}
          >
            <Image
              src={game.img}
              alt={game.title}
              width={400}
              height={400}
              className="rounded-t-lg object-cover w-full h-32 sm:h-36 md:h-40"
            />
            <p className="mt-2 text-center text-sm font-medium">{game.title}</p>

            <div className="flex-1 overflow-hidden">
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-y-auto p-3 text-sm text-gray-300"
                  >
                    <p>{game.description}</p>
                    <div className="mt-3 flex flex-col sm:flex-row justify-center gap-2">
                      <button className="px-3 py-1 rounded-lg bg-blue-500 hover:bg-blue-600 text-xs transition">
                        Add to Wishlist
                      </button>
                      <button className="px-3 py-1 rounded-lg bg-green-500 hover:bg-green-600 text-xs transition">
                        Play Now
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
