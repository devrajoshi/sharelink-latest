// MobX context provider
import React, { createContext, useContext } from "react";
import { rootStore, RootStore } from "../stores/RootStore";

export const StoreContext = createContext<RootStore | null>(null);

interface StoreProviderProps {
  children: React.ReactNode;
}

export const StoreProvider: React.FC<StoreProviderProps> = ({ children }) => {
  return (
    <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>
  );
};
