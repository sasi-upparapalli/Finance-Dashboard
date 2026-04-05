import React, { createContext, useContext, useReducer, useEffect } from "react";
import { INITIAL_TRANSACTIONS } from "../data/mockData";

const AppContext = createContext();

const initialState = {
  transactions: JSON.parse(localStorage.getItem("fin_transactions")) || INITIAL_TRANSACTIONS,
  role: localStorage.getItem("fin_role") || "viewer",
  theme: localStorage.getItem("fin_theme") || "dark",
  filters: { type: "all", category: "all", search: "" },
  sortBy: "date_desc",
  activeTab: "dashboard",
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      localStorage.setItem("fin_role", action.payload);
      return { ...state, role: action.payload };
    case "TOGGLE_THEME":
      const newTheme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("fin_theme", newTheme);
      return { ...state, theme: newTheme };
    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "SET_SORT":
      return { ...state, sortBy: action.payload };
    case "SET_TAB":
      return { ...state, activeTab: action.payload };
    case "ADD_TRANSACTION":
      const newTxns = [action.payload, ...state.transactions];
      localStorage.setItem("fin_transactions", JSON.stringify(newTxns));
      return { ...state, transactions: newTxns };
    case "EDIT_TRANSACTION":
      const edited = state.transactions.map((t) =>
        t.id === action.payload.id ? action.payload : t
      );
      localStorage.setItem("fin_transactions", JSON.stringify(edited));
      return { ...state, transactions: edited };
    case "DELETE_TRANSACTION":
      const filtered = state.transactions.filter((t) => t.id !== action.payload);
      localStorage.setItem("fin_transactions", JSON.stringify(filtered));
      return { ...state, transactions: filtered };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
