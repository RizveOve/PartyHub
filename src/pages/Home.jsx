import { motion } from "framer-motion";
import { Bot, Camera, DollarSign, Gamepad2, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useParty } from "../context/PartyContext";

const quickActions = [
  {
    to: "/games",
    icon: Gamepad2,
    title: "Party Games",
    desc: "Truth or dare, spin wheel & more",
    color: "from-party-pink to-party-purple",
  },
  {
    to: "/expenses",
    icon: DollarSign,
    title: "Split Bills",
    desc: "Track expenses & split costs",
    color: "from-party-green to-party-blue",
  },
  {
    to: "/assistant",
    icon: Bot,
    title: "AI Assistant",
    desc: "Cocktails, snacks & decisions",
    color: "from-party-orange to-party-red",
  },
  {
    to: "/memory",
    icon: Camera,
    title: "Memory Zone",
    desc: "Photos, captions & memories",
    color: "from-party-blue to-party-purple",
  },
];

export default function Home() {
  const { state } = useParty();

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="party-card rounded-2xl p-6 text-center"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl mb-4"
        >
          🎊
        </motion.div>
        <h2 className="text-2xl font-bold text-white mb-2">Ready to Party?</h2>
        <p className="text-white/70">Your ultimate party companion is here!</p>
      </motion.div>

      {/* Quick Stats */}
      {(state.expenses.length > 0 || state.friends.length > 0) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="party-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <TrendingUp className="mr-2" size={20} />
            Party Stats
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-party-pink">
                ${state.partyStats.totalSpent.toFixed(2)}
              </div>
              <div className="text-white/70 text-sm">Total Spent</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-party-green">
                {state.friends.length}
              </div>
              <div className="text-white/70 text-sm">Party People</div>
            </div>
          </div>
          {state.partyStats.biggestSpender && (
            <div className="mt-4 text-center">
              <div className="text-party-orange font-semibold">
                🏆 MVP: {state.partyStats.biggestSpender}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        {quickActions.map((action, index) => (
          <motion.div
            key={action.to}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <Link to={action.to}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`party-card rounded-2xl p-6 bg-gradient-to-br ${action.color} hover:neon-glow transition-all`}
              >
                <action.icon className="text-white mb-3" size={32} />
                <h3 className="text-white font-semibold text-lg mb-1">
                  {action.title}
                </h3>
                <p className="text-white/80 text-sm">{action.desc}</p>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      {state.gameHistory.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="party-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">
            Recent Fun 🎮
          </h3>
          <div className="space-y-2">
            {state.gameHistory.slice(-3).map((game, index) => (
              <div key={index} className="text-white/70 text-sm">
                {game.type} - {new Date(game.timestamp).toLocaleTimeString()}
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
