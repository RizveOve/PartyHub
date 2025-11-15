import { createContext, useContext, useEffect, useReducer } from "react";

const PartyContext = createContext();

const initialState = {
  expenses: [],
  friends: [],
  photos: [],
  gameHistory: [],
  partyStats: {
    totalSpent: 0,
    biggestSpender: null,
    freeloader: null,
    mvp: null,
  },
};

function partyReducer(state, action) {
  switch (action.type) {
    case "ADD_EXPENSE":
      const newExpenses = [...state.expenses, action.payload];
      return {
        ...state,
        expenses: newExpenses,
        partyStats: calculateStats(newExpenses, state.friends),
      };

    case "ADD_FRIEND":
      const updatedFriends = [...state.friends, action.payload];
      return {
        ...state,
        friends: updatedFriends,
        partyStats: calculateStats(state.expenses, updatedFriends),
      };

    case "ADD_PHOTO":
      return {
        ...state,
        photos: [...state.photos, action.payload],
      };

    case "ADD_GAME_RESULT":
      return {
        ...state,
        gameHistory: [...state.gameHistory, action.payload],
      };

    case "LOAD_DATA":
      return action.payload;

    default:
      return state;
  }
}

function calculateStats(expenses, friends) {
  if (!expenses.length || !friends.length) {
    return { totalSpent: 0, biggestSpender: null, freeloader: null, mvp: null };
  }

  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const spendingByFriend = friends.reduce((acc, friend) => {
    acc[friend.name] = expenses
      .filter((expense) => expense.paidBy === friend.name)
      .reduce((sum, expense) => sum + expense.amount, 0);
    return acc;
  }, {});

  const biggestSpender = Object.entries(spendingByFriend).sort(
    ([, a], [, b]) => b - a
  )[0]?.[0];

  const freeloader = Object.entries(spendingByFriend).sort(
    ([, a], [, b]) => a - b
  )[0]?.[0];

  return {
    totalSpent,
    biggestSpender,
    freeloader,
    mvp: biggestSpender, // Simple MVP logic
  };
}

export function PartyProvider({ children }) {
  const [state, dispatch] = useReducer(partyReducer, initialState);

  useEffect(() => {
    const savedData = localStorage.getItem("partyHub");
    if (savedData) {
      dispatch({ type: "LOAD_DATA", payload: JSON.parse(savedData) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("partyHub", JSON.stringify(state));
  }, [state]);

  return (
    <PartyContext.Provider value={{ state, dispatch }}>
      {children}
    </PartyContext.Provider>
  );
}

export function useParty() {
  const context = useContext(PartyContext);
  if (!context) {
    throw new Error("useParty must be used within a PartyProvider");
  }
  return context;
}
