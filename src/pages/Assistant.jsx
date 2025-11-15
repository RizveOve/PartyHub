import { motion } from "framer-motion";
import {
  Bot,
  Coffee,
  HelpCircle,
  Lightbulb,
  Send,
  ShoppingCart,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

const cocktailDatabase = {
  vodka: ["Moscow Mule", "Bloody Mary", "Cosmopolitan", "White Russian"],
  rum: ["Mojito", "Piña Colada", "Daiquiri", "Cuba Libre"],
  whiskey: ["Old Fashioned", "Whiskey Sour", "Manhattan", "Mint Julep"],
  gin: ["Gin & Tonic", "Martini", "Negroni", "Tom Collins"],
  tequila: ["Margarita", "Tequila Sunrise", "Paloma", "Mexican Mule"],
  beer: ["Beer Cocktail", "Michelada", "Shandy", "Black & Tan"],
};

const snackSuggestions = [
  "Pizza (always a crowd pleaser!)",
  "Nachos with all the fixings",
  "Wings - buffalo, BBQ, or honey garlic",
  "Sliders - mini burgers hit different",
  "Tacos - build your own taco bar",
  "Popcorn - fancy flavored ones",
  "Cheese and charcuterie board",
  "Loaded fries or potato skins",
  "Sushi platter for the fancy vibes",
  "Ice cream - because why not?",
];

const partyDecisions = [
  {
    question: "Should we order more food?",
    serious: "Check if people are still hungry and budget allows",
    funny: "When in doubt, order pizza. Pizza solves everything! 🍕",
  },
  {
    question: "Should we buy more drinks?",
    serious: "Consider how long the party will last and current supply",
    funny:
      "The party gods demand more beverages! Your wallet may disagree though 🍻",
  },
  {
    question: "Should we play more games?",
    serious: "Games keep energy up and people engaged",
    funny: "Games = fun. Fun = good party. Math checks out! 🎮",
  },
  {
    question: "Should we turn up the music?",
    serious: "Check with neighbors and party vibe",
    funny: "If the neighbors aren't complaining, it's not loud enough! 🎵",
  },
  {
    question: "Should we take more photos?",
    serious: "Capture memories but don't live through the camera",
    funny:
      "Pics or it didn't happen! But also, put the phone down sometimes 📸",
  },
];

export default function Assistant() {
  const [messages, setMessages] = useState([
    {
      type: "bot",
      content:
        "Hey party people! 🎉 I'm your AI party assistant. Ask me about cocktails, snacks, or any party decisions!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [availableDrinks, setAvailableDrinks] = useState([
    "vodka",
    "rum",
    "beer",
  ]);

  const generateCocktailSuggestion = (drinks = availableDrinks) => {
    const suggestions = [];
    drinks.forEach((drink) => {
      if (cocktailDatabase[drink.toLowerCase()]) {
        suggestions.push(...cocktailDatabase[drink.toLowerCase()]);
      }
    });

    if (suggestions.length === 0) {
      return "Hmm, with those ingredients, maybe try mixing them with some juice or soda? Get creative! 🍹";
    }

    const randomCocktail =
      suggestions[Math.floor(Math.random() * suggestions.length)];
    const funnyResponses = [
      `How about a ${randomCocktail}? It's like a party in a glass! 🍸`,
      `${randomCocktail} is calling your name! Time to get mixing! 🍹`,
      `I'm sensing ${randomCocktail} vibes. Trust the AI, I know cocktails! 🤖🍸`,
      `${randomCocktail} would be *chef's kiss* right now! 👨‍🍳💋`,
    ];

    return funnyResponses[Math.floor(Math.random() * funnyResponses.length)];
  };

  const generateSnackSuggestion = () => {
    const snack =
      snackSuggestions[Math.floor(Math.random() * snackSuggestions.length)];
    const responses = [
      `Time for ${snack.toLowerCase()}! Your taste buds will thank you 😋`,
      `I vote for ${snack.toLowerCase()}! Can't go wrong with that choice 🤤`,
      `${snack} is the move right now! Trust me, I'm an AI 🤖`,
      `Craving detector activated: ${snack.toLowerCase()} needed ASAP! 🚨`,
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  };

  const makeDecision = (question) => {
    const decision = partyDecisions.find(
      (d) =>
        d.question.toLowerCase().includes(question.toLowerCase()) ||
        question
          .toLowerCase()
          .includes(d.question.toLowerCase().split(" ").slice(2, -1).join(" "))
    );

    if (decision) {
      const useSerious = Math.random() > 0.5;
      return useSerious
        ? `🤔 Serious take: ${decision.serious}`
        : `😄 Fun take: ${decision.funny}`;
    }

    const genericResponses = [
      "🎯 Go for it! Life's too short for boring parties!",
      "🤷‍♀️ When in doubt, do what makes the party more fun!",
      "✨ Trust your party instincts! You've got this!",
      "🎉 If it adds to the fun, it's probably a yes from me!",
      "🎪 YOLO! Make it memorable!",
    ];

    return genericResponses[
      Math.floor(Math.random() * genericResponses.length)
    ];
  };

  const processMessage = (message) => {
    const lowerMessage = message.toLowerCase();

    if (
      lowerMessage.includes("cocktail") ||
      lowerMessage.includes("drink") ||
      lowerMessage.includes("mix")
    ) {
      return generateCocktailSuggestion();
    }

    if (
      lowerMessage.includes("snack") ||
      lowerMessage.includes("food") ||
      lowerMessage.includes("eat") ||
      lowerMessage.includes("hungry")
    ) {
      return generateSnackSuggestion();
    }

    if (
      lowerMessage.includes("should") ||
      lowerMessage.includes("decision") ||
      lowerMessage.includes("?")
    ) {
      return makeDecision(message);
    }

    const defaultResponses = [
      "🎉 That sounds like a great party idea!",
      "🤖 I'm here to help make your party awesome! Ask me about drinks, snacks, or decisions!",
      "✨ Party mode activated! What can I help you with?",
      "🎊 Let's make this party legendary! How can I assist?",
      "🎈 I'm your party planning sidekick! What's on your mind?",
    ];

    return defaultResponses[
      Math.floor(Math.random() * defaultResponses.length)
    ];
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      const botResponse = {
        type: "bot",
        content: processMessage(input),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);

    setInput("");
    toast.success("Message sent! 🤖");
  };

  const quickActions = [
    {
      icon: Coffee,
      text: "Suggest cocktails",
      action: () => setInput("What cocktails can I make?"),
    },
    {
      icon: ShoppingCart,
      text: "Recommend snacks",
      action: () => setInput("What snacks should we get?"),
    },
    {
      icon: HelpCircle,
      text: "Make a decision",
      action: () => setInput("Should we order more food?"),
    },
    {
      icon: Lightbulb,
      text: "Party ideas",
      action: () => setInput("Give me party ideas"),
    },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-200px)]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="party-card rounded-2xl p-6 text-center mb-6"
      >
        <h2 className="text-2xl font-bold text-white mb-2">
          🤖 AI Party Assistant
        </h2>
        <p className="text-white/70">Your smart party companion</p>
      </motion.div>

      {/* Available Drinks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="party-card rounded-2xl p-4 mb-4"
      >
        <h3 className="text-white font-semibold mb-2">Available Drinks:</h3>
        <div className="flex flex-wrap gap-2">
          {Object.keys(cocktailDatabase).map((drink) => (
            <button
              key={drink}
              onClick={() => {
                if (availableDrinks.includes(drink)) {
                  setAvailableDrinks(
                    availableDrinks.filter((d) => d !== drink)
                  );
                } else {
                  setAvailableDrinks([...availableDrinks, drink]);
                }
              }}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                availableDrinks.includes(drink)
                  ? "bg-party-green text-white"
                  : "bg-white/20 text-white/70"
              }`}
            >
              {drink}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 party-card rounded-2xl p-4 mb-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${
                message.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl ${
                  message.type === "user"
                    ? "bg-party-pink text-white"
                    : "bg-white/10 text-white"
                }`}
              >
                {message.type === "bot" && (
                  <div className="flex items-center mb-1">
                    <Bot size={16} className="mr-2" />
                    <span className="text-xs text-white/70">AI Assistant</span>
                  </div>
                )}
                <div>{message.content}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {quickActions.map((action, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={action.action}
            className="party-card rounded-xl p-3 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <action.icon size={16} className="mr-2" />
            <span className="text-sm">{action.text}</span>
          </motion.button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask me anything about your party..."
          className="flex-1 px-4 py-3 rounded-2xl bg-white/10 text-white placeholder-white/50 border border-white/20"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={sendMessage}
          className="px-4 py-3 bg-party-pink rounded-2xl text-white hover:bg-party-purple transition-colors"
        >
          <Send size={20} />
        </motion.button>
      </div>
    </div>
  );
}
