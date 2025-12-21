"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Users, FileText, Settings } from "lucide-react";

const links = [
  { label: "All", tab: "All", icon: <BarChart3 size={20} /> },
  { label: "Wishlist", tab: "Wishlist", icon: <Users size={20} /> },
  { label: "Active", tab: "Active", icon: <FileText size={20} /> },
  { label: "Paused", tab: "Paused", icon: <FileText size={20} /> },
  { label: "Settings", tab: "Settings", icon: <Settings size={20} /> },
];

type SidebarProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.div
      animate={{ width: collapsed ? 80 : 256 }}
      className="h-screen bg-white/5 backdrop-blur-md border-r border-white/10 p-4 shadow-lg flex flex-col"
      transition={{ duration: 0.3 }}
    >
      {/* Header + Collapse Button */}
      <div className="flex items-center justify-between mb-8">
        {!collapsed && (
          <h2 className="text-xl font-bold text-blue-400">Dashboard</h2>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
        >
          {collapsed ? "➡️" : "⬅️"}
        </button>
      </div>

      {/* Links */}
      <ul className="space-y-4 flex-1">
        {links.map((link, i) => (
          <motion.li
            key={link.tab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition
              ${
                activeTab === link.tab
                  ? "bg-blue-500/80 text-white"
                  : "hover:bg-white/10"
              }
            `}
            onClick={() => setActiveTab(link.tab)}
          >
            <span className="text-blue-400">{link.icon}</span>
            {!collapsed && <span>{link.label}</span>}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
