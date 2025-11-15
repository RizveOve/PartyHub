import { motion } from "framer-motion";
import { Bot, Camera, DollarSign, Gamepad2, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/games", icon: Gamepad2, label: "Games" },
  { path: "/expenses", icon: DollarSign, label: "Expenses" },
  { path: "/assistant", icon: Bot, label: "Assistant" },
  { path: "/memory", icon: Camera, label: "Memory" },
];

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="party-card m-4 rounded-2xl p-4">
        <h1 className="text-3xl font-bold text-center gradient-text">
          🎉 PartyHub
        </h1>
      </header>

      <main className="flex-1 px-4 pb-20">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 party-card m-4 rounded-2xl p-2">
        <div className="flex justify-around items-center">
          {navItems.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <Link key={path} to={path} className="flex-1">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center p-2 rounded-xl transition-all ${
                    isActive
                      ? "bg-party-pink text-white neon-glow"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-xs mt-1">{label}</span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
