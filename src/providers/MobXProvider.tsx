import React, { createContext, useContext } from "react";
import { rootStore, RootStore } from "../stores/RootStore";

export const StoresContext = createContext<RootStore | null>(null);

export const MobXProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <StoresContext.Provider value={rootStore}>
      {children}
    </StoresContext.Provider>
  );
};
