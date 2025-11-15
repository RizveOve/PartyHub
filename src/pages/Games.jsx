import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, RotateCcw, Shuffle, Zap } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useParty } from "../context/PartyContext";

const truthQuestions = [
  "What's the most embarrassing thing you've done at a party?",
  "Who was your first crush?",
  "What's your biggest fear?",
  "Have you ever lied to get out of a party?",
  "What's the weirdest thing you've eaten?",
  "Who in this room would you want to be stranded with?",
  "What's your most used emoji?",
  "Have you ever stalked someone on social media?",
  "What's the longest you've gone without showering?",
  "What's your guilty pleasure song?",
];

const dareActions = [
  "Do your best impression of someone in the room",
  "Sing the chorus of your favorite song",
  "Do 10 push-ups",
  "Call a random contact and say 'I love you'",
  "Dance with no music for 30 seconds",
  "Let someone else post on your social media",
  "Eat a spoonful of a condiment",
  "Do your best runway walk",
  "Speak in an accent for the next 3 rounds",
  "Let the group give you a new hairstyle",
];

const mostLikelyQuestions = [
  "Who's most likely to become famous?",
  "Who's most likely to get lost in their own neighborhood?",
  "Who's most likely to eat pizza for breakfast?",
  "Who's most likely to become a millionaire?",
  "Who's most likely to forget their own birthday?",
  "Who's most likely to survive a zombie apocalypse?",
  "Who's most likely to become a reality TV star?",
  "Who's most likely to cry during a Disney movie?",
  "Who's most likely to have 10 cats?",
  "Who's most likely to win a dance battle?",
];

const partyStories = [
  "Once upon a time, at the wildest party ever, someone accidentally...",
  "The party was going great until suddenly...",
  "Everyone was having fun when the DJ decided to...",
  "The host had planned everything perfectly, but then...",
  "It was supposed to be a small gathering, but when...",
  "The party games were getting intense when...",
  "Nobody expected what happened when the pizza arrived...",
  "The music was pumping and everyone was dancing until...",
  "The party was winding down when someone suggested...",
  "Everything changed when the mysterious guest arrived...",
];

export default function Games() {
  const { dispatch } = useParty();
  const [activeGame, setActiveGame] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [wheelSpinning, setWheelSpinning] = useState(false);
  const [wheelResult, setWheelResult] = useState("");
  const [friends, setFriends] = useState(["Alex", "Sam", "Jordan", "Casey"]);
  const [newFriend, setNewFriend] = useState("");

  const addGameResult = (type, result) => {
    dispatch({
      type: "ADD_GAME_RESULT",
      payload: {
        type,
        result,
        timestamp: new Date().toISOString(),
      },
    });
  };

  const generateTruthOrDare = (type) => {
    const questions = type === "truth" ? truthQuestions : dareActions;
    const question = questions[Math.floor(Math.random() * questions.length)];
    setCurrentQuestion(question);
    setActiveGame("truthOrDare");
    addGameResult(
      `${type.charAt(0).toUpperCase() + type.slice(1)} or Dare`,
      question
    );
    toast.success(
      `${type === "truth" ? "🤔" : "🎭"} ${
        type.charAt(0).toUpperCase() + type.slice(1)
      }!`
    );
  };

  const spinWheel = () => {
    if (friends.length === 0) {
      toast.error("Add some friends first!");
      return;
    }

    setWheelSpinning(true);
    setActiveGame("wheel");

    setTimeout(() => {
      const winner = friends[Math.floor(Math.random() * friends.length)];
      setWheelResult(winner);
      setWheelSpinning(false);
      addGameResult("Spin the Wheel", `${winner} was chosen!`);
      toast.success(`🎯 ${winner} is chosen!`);
    }, 2000);
  };

  const generateMostLikely = () => {
    const question =
      mostLikelyQuestions[
        Math.floor(Math.random() * mostLikelyQuestions.length)
      ];
    setCurrentQuestion(question);
    setActiveGame("mostLikely");
    addGameResult("Most Likely To", question);
    toast.success("🤷‍♀️ Vote time!");
  };

  const generateStory = () => {
    const starter =
      partyStories[Math.floor(Math.random() * partyStories.length)];
    const endings = [
      "...and everyone burst into laughter!",
      "...creating the most epic party moment ever!",
      "...and that's how the legend was born!",
      "...making it a night to remember forever!",
      "...and the party became absolutely legendary!",
    ];
    const ending = endings[Math.floor(Math.random() * endings.length)];
    const story = starter + " " + ending;
    setCurrentQuestion(story);
    setActiveGame("story");
    addGameResult("AI Party Story", story);
    toast.success("📚 Story generated!");
  };

  const addFriend = () => {
    if (newFriend.trim() && !friends.includes(newFriend.trim())) {
      setFriends([...friends, newFriend.trim()]);
      setNewFriend("");
      toast.success(`${newFriend} joined the party! 🎉`);
    }
  };

  const removeFriend = (friendToRemove) => {
    setFriends(friends.filter((friend) => friend !== friendToRemove));
    toast.success(`${friendToRemove} left the party`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="party-card rounded-2xl p-6 text-center"
      >
        <h2 className="text-2xl font-bold text-white mb-2">🎮 Party Games</h2>
        <p className="text-white/70">Let the fun begin!</p>
      </motion.div>

      {/* Friends Management */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="party-card rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Party People</h3>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newFriend}
            onChange={(e) => setNewFriend(e.target.value)}
            placeholder="Add friend..."
            className="flex-1 px-3 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20"
            onKeyPress={(e) => e.key === "Enter" && addFriend()}
          />
          <button
            onClick={addFriend}
            className="px-4 py-2 bg-party-pink rounded-lg text-white font-semibold hover:bg-party-purple transition-colors"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {friends.map((friend, index) => (
            <motion.span
              key={friend}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-3 py-1 bg-party-blue rounded-full text-white text-sm cursor-pointer hover:bg-party-red transition-colors"
              onClick={() => removeFriend(friend)}
            >
              {friend} ×
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Game Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => generateTruthOrDare("truth")}
          className="party-card rounded-2xl p-6 bg-gradient-to-br from-party-blue to-party-purple hover:neon-glow transition-all"
        >
          <BookOpen className="text-white mb-2" size={32} />
          <div className="text-white font-semibold">Truth</div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => generateTruthOrDare("dare")}
          className="party-card rounded-2xl p-6 bg-gradient-to-br from-party-red to-party-orange hover:neon-glow transition-all"
        >
          <Zap className="text-white mb-2" size={32} />
          <div className="text-white font-semibold">Dare</div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={spinWheel}
          disabled={wheelSpinning}
          className="party-card rounded-2xl p-6 bg-gradient-to-br from-party-green to-party-blue hover:neon-glow transition-all disabled:opacity-50"
        >
          <RotateCcw
            className={`text-white mb-2 ${wheelSpinning ? "animate-spin" : ""}`}
            size={32}
          />
          <div className="text-white font-semibold">Spin Wheel</div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={generateMostLikely}
          className="party-card rounded-2xl p-6 bg-gradient-to-br from-party-purple to-party-pink hover:neon-glow transition-all"
        >
          <Shuffle className="text-white mb-2" size={32} />
          <div className="text-white font-semibold">Most Likely</div>
        </motion.button>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={generateStory}
        className="w-full party-card rounded-2xl p-6 bg-gradient-to-br from-party-orange to-party-red hover:neon-glow transition-all"
      >
        <BookOpen className="text-white mb-2 mx-auto" size={32} />
        <div className="text-white font-semibold">Generate Party Story</div>
      </motion.button>

      {/* Game Result */}
      <AnimatePresence>
        {activeGame && currentQuestion && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="party-card rounded-2xl p-6 neon-glow"
          >
            <div className="text-center">
              {activeGame === "wheel" && wheelSpinning ? (
                <div>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="text-6xl mb-4"
                  >
                    🎯
                  </motion.div>
                  <div className="text-white font-semibold">Spinning...</div>
                </div>
              ) : activeGame === "wheel" && wheelResult ? (
                <div>
                  <div className="text-6xl mb-4">🎉</div>
                  <div className="text-2xl font-bold text-party-pink mb-2">
                    {wheelResult}
                  </div>
                  <div className="text-white/70">You're up!</div>
                </div>
              ) : (
                <div>
                  <div className="text-4xl mb-4">
                    {activeGame === "truthOrDare"
                      ? "🎭"
                      : activeGame === "mostLikely"
                      ? "🤷‍♀️"
                      : "📚"}
                  </div>
                  <div className="text-white font-semibold text-lg leading-relaxed">
                    {currentQuestion}
                  </div>
                </div>
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveGame(null)}
              className="w-full mt-4 px-4 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-colors"
            >
              Close
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
