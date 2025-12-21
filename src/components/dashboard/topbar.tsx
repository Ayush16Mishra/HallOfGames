// Topbar.tsx or Topbar.jsx
"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  width?: string;
};

function Modal({ isOpen, onClose, children, width = "w-[640px]" }: ModalProps) {
  // lock scroll + close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = original;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] grid place-items-center">
      {/* Backdrop (click to close) */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-backdropFade"
        onClick={onClose}
        aria-hidden
      />
      {/* Modal card */}
      <div className={`relative z-10 ${width} max-w-[95%] mx-4`}>
        <div className="bg-gray-900/95 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/10 overflow-hidden animate-scaleFade max-h-[90vh]">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function Topbar() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    completed: false,
    wishlisted: false,
    favorite: false,
    ongoing: false,
    paused: false,
  });

  const toggleSingle = (key: keyof typeof filters) =>
    setFilters((s) => ({ ...s, [key]: !s[key] }));

  // ensure only one modal is open at a time
  const openAdd = () => {
    setShowFilterModal(false);
    setShowAddModal(true);
  };
  const openFilter = () => {
    setShowAddModal(false);
    setShowFilterModal(true);
  };

  return (
    <div className="h-16 flex items-center justify-between px-6 bg-black/40 border-b border-white/10 rounded-t-xl backdrop-blur-md">
      <div className="flex gap-3">
        <button
          onClick={openFilter}
          className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 transition text-white text-sm font-medium shadow-sm hover:shadow-md"
        >
          Filter
        </button>

        <button
          onClick={openAdd}
          className="px-4 py-2 rounded-lg bg-green-500/70 hover:bg-green-600/80 transition text-white text-sm font-medium shadow-sm hover:shadow-md"
        >
          Add Game
        </button>
      </div>

      {/* Add Game modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} width="w-[720px]">
        <h2 className="text-2xl font-semibold mb-5 text-center">Add a Game 🎮</h2>

        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Search for a game..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 pl-10 rounded-lg bg-gray-800/70 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-400 text-sm"
          />
          <span className="absolute left-3 top-3.5 text-gray-400">🔍</span>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {["completed", "wishlisted", "favorite", "ongoing", "paused"].map((k) => (
            <button
              key={k}
              onClick={() => toggleSingle(k as keyof typeof filters)}
              className={`py-3 rounded-lg border text-sm font-medium transition ${
                filters[k as keyof typeof filters]
                  ? "bg-green-600 border-green-500"
                  : "bg-gray-800/70 border-gray-700 hover:border-green-400/60"
              }`}
            >
              {k.charAt(0).toUpperCase() + k.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={() => setShowAddModal(false)}
            className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition text-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              console.log("Add Game:", { searchTerm, filters });
              setShowAddModal(false);
            }}
            className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-sm font-medium shadow-sm hover:shadow-md"
          >
            Add Game
          </button>
        </div>
      </Modal>

      {/* Filter modal */}
      <Modal isOpen={showFilterModal} onClose={() => setShowFilterModal(false)} width="w-[420px]">
        <h2 className="text-xl font-semibold mb-5 text-center">Filter Games 🧩</h2>

        <div className="flex flex-col gap-3 mb-5">
          {["completed", "wishlisted", "favorite", "ongoing", "paused"].map((k) => (
            <label
              key={k}
              className="flex items-center justify-between bg-gray-800/70 px-4 py-2 rounded-lg border border-gray-700 cursor-pointer hover:border-blue-400/60 transition"
            >
              <span className="capitalize text-sm">{k}</span>
              <input
                type="checkbox"
                checked={filters[k as keyof typeof filters]}
                onChange={() => toggleSingle(k as keyof typeof filters)}
                className="accent-blue-500"
              />
            </label>
          ))}
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={() => setShowFilterModal(false)}
            className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition text-sm"
          >
            Close
          </button>
          <button
            onClick={() => {
              console.log("Applied filters:", filters);
              setShowFilterModal(false);
            }}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium shadow-sm hover:shadow-md"
          >
            Apply
          </button>
        </div>
      </Modal>

      {/* Keyframe animations */}
      <style jsx global>{`
        @keyframes backdropFade {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleFade {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-backdropFade {
          animation: backdropFade 260ms ease-out;
        }
        .animate-scaleFade {
          animation: scaleFade 260ms cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
}
