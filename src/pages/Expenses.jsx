import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  Crown,
  Frown,
  Plus,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useParty } from "../context/PartyContext";

export default function Expenses() {
  const { state, dispatch } = useParty();
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [newExpense, setNewExpense] = useState({
    description: "",
    amount: "",
    paidBy: "",
    splitBetween: [],
  });

  const addFriend = (name) => {
    if (name && !state.friends.find((f) => f.name === name)) {
      dispatch({
        type: "ADD_FRIEND",
        payload: { name, id: Date.now() },
      });
    }
  };

  const addExpense = () => {
    if (!newExpense.description || !newExpense.amount || !newExpense.paidBy) {
      toast.error("Please fill all fields!");
      return;
    }

    const expense = {
      id: Date.now(),
      description: newExpense.description,
      amount: parseFloat(newExpense.amount),
      paidBy: newExpense.paidBy,
      splitBetween:
        newExpense.splitBetween.length > 0
          ? newExpense.splitBetween
          : [newExpense.paidBy],
      timestamp: new Date().toISOString(),
    };

    dispatch({ type: "ADD_EXPENSE", payload: expense });
    setNewExpense({
      description: "",
      amount: "",
      paidBy: "",
      splitBetween: [],
    });
    setShowAddExpense(false);
    toast.success("💰 Expense added!");
  };

  const simulateReceiptScan = () => {
    const mockReceipts = [
      { description: "Pizza Party Pack", amount: 45.99 },
      { description: "Drinks & Snacks", amount: 32.5 },
      { description: "Party Decorations", amount: 18.75 },
      { description: "Ice Cream", amount: 12.99 },
    ];

    const receipt =
      mockReceipts[Math.floor(Math.random() * mockReceipts.length)];
    setNewExpense({
      ...newExpense,
      description: receipt.description,
      amount: receipt.amount.toString(),
    });
    toast.success("📸 Receipt scanned!");
  };

  const calculateOwed = () => {
    const balances = {};

    // Initialize balances
    state.friends.forEach((friend) => {
      balances[friend.name] = 0;
    });

    // Calculate what each person owes
    state.expenses.forEach((expense) => {
      const splitAmount = expense.amount / expense.splitBetween.length;

      expense.splitBetween.forEach((person) => {
        if (person !== expense.paidBy) {
          balances[person] -= splitAmount;
          balances[expense.paidBy] += splitAmount;
        }
      });
    });

    return balances;
  };

  const balances = calculateOwed();

  const getAIRoast = (person, amount) => {
    const roasts = {
      bigSpender: [
        `${person} is living their best life! 💸`,
        `${person} said "money is no object" and meant it! 🤑`,
        `${person} is the party's financial MVP! 👑`,
      ],
      freeloader: [
        `${person} has mastered the art of "forgetting" their wallet 😏`,
        `${person} is saving money for... next party? 🤔`,
        `${person} believes in the "others will pay" philosophy 😅`,
      ],
      balanced: [
        `${person} is keeping it balanced! 👌`,
        `${person} knows how to party responsibly! ✨`,
        `${person} is the perfect party guest! 🎉`,
      ],
    };

    if (amount > 50)
      return roasts.bigSpender[
        Math.floor(Math.random() * roasts.bigSpender.length)
      ];
    if (amount < -20)
      return roasts.freeloader[
        Math.floor(Math.random() * roasts.freeloader.length)
      ];
    return roasts.balanced[Math.floor(Math.random() * roasts.balanced.length)];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="party-card rounded-2xl p-6 text-center"
      >
        <h2 className="text-2xl font-bold text-white mb-2">
          💰 Expense Manager
        </h2>
        <p className="text-white/70">Track spending & split the bills</p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="party-card rounded-2xl p-6"
      >
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-party-green">
              ${state.partyStats.totalSpent.toFixed(2)}
            </div>
            <div className="text-white/70 text-sm">Total Spent</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-party-blue">
              {state.expenses.length}
            </div>
            <div className="text-white/70 text-sm">Expenses</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-party-pink">
              {state.friends.length}
            </div>
            <div className="text-white/70 text-sm">Friends</div>
          </div>
        </div>
      </motion.div>

      {/* Party Analytics */}
      {state.expenses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="party-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <TrendingUp className="mr-2" size={20} />
            Party Analytics
          </h3>

          <div className="space-y-4">
            {state.partyStats.biggestSpender && (
              <div className="flex items-center justify-between p-3 bg-party-orange/20 rounded-lg">
                <div className="flex items-center">
                  <Crown className="text-party-orange mr-2" size={20} />
                  <span className="text-white font-semibold">
                    Biggest Spender
                  </span>
                </div>
                <span className="text-party-orange font-bold">
                  {state.partyStats.biggestSpender}
                </span>
              </div>
            )}

            {state.partyStats.freeloader &&
              state.partyStats.freeloader !==
                state.partyStats.biggestSpender && (
                <div className="flex items-center justify-between p-3 bg-party-blue/20 rounded-lg">
                  <div className="flex items-center">
                    <Frown className="text-party-blue mr-2" size={20} />
                    <span className="text-white font-semibold">
                      Needs to Contribute More
                    </span>
                  </div>
                  <span className="text-party-blue font-bold">
                    {state.partyStats.freeloader}
                  </span>
                </div>
              )}

            {state.partyStats.mvp && (
              <div className="flex items-center justify-between p-3 bg-party-pink/20 rounded-lg">
                <div className="flex items-center">
                  <Trophy className="text-party-pink mr-2" size={20} />
                  <span className="text-white font-semibold">Party MVP</span>
                </div>
                <span className="text-party-pink font-bold">
                  {state.partyStats.mvp}
                </span>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Add Expense Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowAddExpense(true)}
        className="w-full party-card rounded-2xl p-4 bg-gradient-to-r from-party-pink to-party-purple hover:neon-glow transition-all flex items-center justify-center"
      >
        <Plus className="mr-2" size={20} />
        <span className="text-white font-semibold">Add Expense</span>
      </motion.button>

      {/* Add Expense Modal */}
      <AnimatePresence>
        {showAddExpense && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowAddExpense(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="party-card rounded-2xl p-6 w-full max-w-md"
            >
              <h3 className="text-xl font-bold text-white mb-4">Add Expense</h3>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="What did you buy?"
                  value={newExpense.description}
                  onChange={(e) =>
                    setNewExpense({
                      ...newExpense,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20"
                />

                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Amount"
                    value={newExpense.amount}
                    onChange={(e) =>
                      setNewExpense({ ...newExpense, amount: e.target.value })
                    }
                    className="flex-1 px-3 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20"
                  />
                  <button
                    onClick={simulateReceiptScan}
                    className="px-3 py-2 bg-party-blue rounded-lg text-white hover:bg-party-purple transition-colors"
                  >
                    <Camera size={20} />
                  </button>
                </div>

                <select
                  value={newExpense.paidBy}
                  onChange={(e) =>
                    setNewExpense({ ...newExpense, paidBy: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-white/10 text-white border border-white/20"
                >
                  <option value="">Who paid?</option>
                  {state.friends.map((friend) => (
                    <option
                      key={friend.name}
                      value={friend.name}
                      className="bg-gray-800"
                    >
                      {friend.name}
                    </option>
                  ))}
                </select>

                <div className="flex gap-2">
                  <button
                    onClick={addExpense}
                    className="flex-1 px-4 py-2 bg-party-green rounded-lg text-white font-semibold hover:bg-party-blue transition-colors"
                  >
                    Add Expense
                  </button>
                  <button
                    onClick={() => setShowAddExpense(false)}
                    className="px-4 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Balances */}
      {Object.keys(balances).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="party-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Users className="mr-2" size={20} />
            Who Owes What
          </h3>
          <div className="space-y-3">
            {Object.entries(balances).map(([person, amount]) => (
              <div
                key={person}
                className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
              >
                <span className="text-white font-medium">{person}</span>
                <div className="text-right">
                  <div
                    className={`font-bold ${
                      amount > 0
                        ? "text-party-green"
                        : amount < 0
                        ? "text-party-red"
                        : "text-white"
                    }`}
                  >
                    {amount > 0
                      ? `+$${amount.toFixed(2)}`
                      : amount < 0
                      ? `-$${Math.abs(amount).toFixed(2)}`
                      : "$0.00"}
                  </div>
                  <div className="text-xs text-white/70">
                    {getAIRoast(person, amount)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Recent Expenses */}
      {state.expenses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="party-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">
            Recent Expenses
          </h3>
          <div className="space-y-2">
            {state.expenses
              .slice(-5)
              .reverse()
              .map((expense) => (
                <div
                  key={expense.id}
                  className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
                >
                  <div>
                    <div className="text-white font-medium">
                      {expense.description}
                    </div>
                    <div className="text-white/70 text-sm">
                      Paid by {expense.paidBy}
                    </div>
                  </div>
                  <div className="text-party-green font-bold">
                    ${expense.amount.toFixed(2)}
                  </div>
                </div>
              ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
