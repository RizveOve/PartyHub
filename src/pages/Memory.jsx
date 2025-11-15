import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Camera,
  Heart,
  Share2,
  Sparkles,
  Upload,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useParty } from "../context/PartyContext";

const aiCaptions = [
  "When the squad is looking absolutely iconic! ✨",
  "This is what peak party energy looks like! 🔥",
  "Main character energy activated! 💫",
  "The vibes are immaculate in this one! 🎉",
  "Friendship goals achieved! 👑",
  "This photo said 'I'm the moment' and we believed it! ⭐",
  "Pure chaos and we're here for it! 🎪",
  "The definition of living your best life! 🌟",
  "This is going straight to the highlight reel! 📸",
  "When everyone understood the assignment! 💯",
];

const memeTemplates = [
  "When someone says the party is over but you're just getting started",
  "Me: I'll just have one drink. Also me:",
  "That friend who always has the best party stories",
  "When the DJ plays your song",
  "Trying to look sober in group photos",
  "When someone brings out the karaoke machine",
  "The moment you realize you're having the best night ever",
  "When the pizza arrives at 2 AM",
  "That one friend who documents everything",
];

const partyMemories = [
  "The Great Pizza Incident of 2024",
  "When [Name] tried to DJ with their phone",
  "The legendary dance-off that lasted 3 hours",
  "That time we all sang karaoke until sunrise",
  "The night we invented a new cocktail",
  "When [Name] became the unofficial party photographer",
  "The epic game night that got way too competitive",
  "That spontaneous midnight food run",
  "When we turned the living room into a dance floor",
];

export default function Memory() {
  const { state, dispatch } = useParty();
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [newPhoto, setNewPhoto] = useState({
    caption: "",
    tags: [],
  });

  const generateAICaption = () => {
    const caption = aiCaptions[Math.floor(Math.random() * aiCaptions.length)];
    setNewPhoto({ ...newPhoto, caption });
    toast.success("✨ AI caption generated!");
  };

  const generateMeme = (photoId) => {
    const memeText =
      memeTemplates[Math.floor(Math.random() * memeTemplates.length)];
    toast.success(`🎭 Meme created: "${memeText}"`);

    // Add meme to photo
    const updatedPhotos = state.photos.map((photo) =>
      photo.id === photoId ? { ...photo, meme: memeText } : photo
    );

    // Update state (simplified for demo)
    console.log("Meme generated:", memeText);
  };

  const generatePartySummary = () => {
    const summaries = [
      `Epic night with ${
        state.friends.length
      } amazing people! Total damage: $${state.partyStats.totalSpent.toFixed(
        2
      )} but the memories? Priceless! 🎉`,
      `Another legendary party in the books! ${state.expenses.length} expenses, ${state.photos.length} photos, and infinite good vibes! ✨`,
      `What a night! From games to great food, this party had everything. Special shoutout to ${
        state.partyStats.mvp || "everyone"
      } for being awesome! 🏆`,
      `Party summary: Laughter ✅ Good food ✅ Great friends ✅ Unforgettable memories ✅ Mission accomplished! 🎊`,
    ];

    return summaries[Math.floor(Math.random() * summaries.length)];
  };

  const simulatePhotoUpload = () => {
    const mockPhotos = [
      { url: "🎉", description: "Group selfie at the start of the night" },
      { url: "🍕", description: "Pizza delivery moment" },
      { url: "🎮", description: "Intense game session" },
      { url: "🕺", description: "Dance floor madness" },
      { url: "🎂", description: "Surprise cake moment" },
    ];

    const photo = mockPhotos[Math.floor(Math.random() * mockPhotos.length)];

    const newPhotoData = {
      id: Date.now(),
      url: photo.url,
      caption: newPhoto.caption || photo.description,
      aiCaption: aiCaptions[Math.floor(Math.random() * aiCaptions.length)],
      timestamp: new Date().toISOString(),
      tags: newPhoto.tags,
      likes: Math.floor(Math.random() * 20) + 1,
    };

    dispatch({ type: "ADD_PHOTO", payload: newPhotoData });
    setNewPhoto({ caption: "", tags: [] });
    setShowUpload(false);
    toast.success("📸 Photo uploaded!");
  };

  const createPartyHistory = () => {
    const history = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      summary: generatePartySummary(),
      stats: {
        attendees: state.friends.length,
        totalSpent: state.partyStats.totalSpent,
        photos: state.photos.length,
        games: state.gameHistory.length,
      },
      highlights: partyMemories
        .slice(0, 3)
        .map((memory) =>
          memory.replace(
            "[Name]",
            state.friends[Math.floor(Math.random() * state.friends.length)]
              ?.name || "Someone"
          )
        ),
    };

    toast.success("📚 Party history saved!");
    return history;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="party-card rounded-2xl p-6 text-center"
      >
        <h2 className="text-2xl font-bold text-white mb-2">📸 Memory Zone</h2>
        <p className="text-white/70">Capture & relive the magic</p>
      </motion.div>

      {/* Upload Photo Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowUpload(true)}
        className="w-full party-card rounded-2xl p-4 bg-gradient-to-r from-party-purple to-party-pink hover:neon-glow transition-all flex items-center justify-center"
      >
        <Upload className="mr-2" size={20} />
        <span className="text-white font-semibold">Upload Party Photo</span>
      </motion.button>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUpload && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowUpload(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="party-card rounded-2xl p-6 w-full max-w-md"
            >
              <h3 className="text-xl font-bold text-white mb-4">
                Upload Photo
              </h3>

              <div className="space-y-4">
                <div className="w-full h-32 bg-white/10 rounded-lg flex items-center justify-center border-2 border-dashed border-white/30">
                  <div className="text-center text-white/70">
                    <Camera size={32} className="mx-auto mb-2" />
                    <div className="text-sm">Tap to select photo</div>
                    <div className="text-xs">(Demo: Will simulate upload)</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a caption..."
                    value={newPhoto.caption}
                    onChange={(e) =>
                      setNewPhoto({ ...newPhoto, caption: e.target.value })
                    }
                    className="flex-1 px-3 py-2 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20"
                  />
                  <button
                    onClick={generateAICaption}
                    className="px-3 py-2 bg-party-orange rounded-lg text-white hover:bg-party-red transition-colors"
                  >
                    <Sparkles size={16} />
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={simulatePhotoUpload}
                    className="flex-1 px-4 py-2 bg-party-green rounded-lg text-white font-semibold hover:bg-party-blue transition-colors"
                  >
                    Upload Photo
                  </button>
                  <button
                    onClick={() => setShowUpload(false)}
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

      {/* Photo Gallery */}
      {state.photos.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="party-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">
            Party Photos
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {state.photos.map((photo) => (
              <motion.div
                key={photo.id}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedPhoto(photo)}
                className="aspect-square bg-white/10 rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors"
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">{photo.url}</div>
                  <div className="text-white/70 text-xs px-2">
                    {photo.caption?.substring(0, 30)}...
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Photo Detail Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="party-card rounded-2xl p-6 w-full max-w-md"
            >
              <div className="text-center mb-4">
                <div className="text-8xl mb-4">{selectedPhoto.url}</div>
                <div className="text-white font-semibold mb-2">
                  {selectedPhoto.caption}
                </div>
                <div className="text-party-pink text-sm mb-4">
                  {selectedPhoto.aiCaption}
                </div>

                <div className="flex items-center justify-center gap-4 text-white/70 text-sm mb-4">
                  <div className="flex items-center">
                    <Heart size={16} className="mr-1" />
                    {selectedPhoto.likes}
                  </div>
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-1" />
                    {new Date(selectedPhoto.timestamp).toLocaleDateString()}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => generateMeme(selectedPhoto.id)}
                    className="flex-1 px-4 py-2 bg-party-orange rounded-lg text-white font-semibold hover:bg-party-red transition-colors"
                  >
                    Create Meme
                  </button>
                  <button
                    onClick={() => toast.success("📤 Photo shared!")}
                    className="px-4 py-2 bg-party-blue rounded-lg text-white hover:bg-party-purple transition-colors"
                  >
                    <Share2 size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Party History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="party-card rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Party History</h3>

        {state.expenses.length > 0 || state.photos.length > 0 ? (
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">Tonight's Party</span>
                <span className="text-white/70 text-sm">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
              <div className="text-party-pink text-sm mb-2">
                {generatePartySummary()}
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-party-green font-bold">
                    {state.friends.length}
                  </div>
                  <div className="text-white/70 text-xs">Friends</div>
                </div>
                <div>
                  <div className="text-party-blue font-bold">
                    {state.photos.length}
                  </div>
                  <div className="text-white/70 text-xs">Photos</div>
                </div>
              </div>
            </div>

            <button
              onClick={createPartyHistory}
              className="w-full px-4 py-2 bg-party-purple rounded-lg text-white font-semibold hover:bg-party-pink transition-colors"
            >
              Save This Party to History
            </button>
          </div>
        ) : (
          <div className="text-center text-white/70 py-8">
            <Calendar size={48} className="mx-auto mb-4 opacity-50" />
            <div>
              Start adding photos and expenses to build your party history!
            </div>
          </div>
        )}
      </motion.div>

      {/* Memory Highlights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="party-card rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4">
          Tonight's Highlights
        </h3>
        <div className="space-y-2">
          {partyMemories.slice(0, 4).map((memory, index) => (
            <div
              key={index}
              className="text-white/70 text-sm p-2 bg-white/5 rounded-lg"
            >
              ✨{" "}
              {memory.replace(
                "[Name]",
                state.friends[Math.floor(Math.random() * state.friends.length)]
                  ?.name || "Someone"
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
