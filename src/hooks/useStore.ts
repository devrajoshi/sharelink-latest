import { useContext } from "react";
import { RootStore } from "../stores/RootStore";
import { StoresContext } from "../providers/MobXProvider";

export const useStore = (): RootStore => {
    const store = useContext(StoresContext);
    if (!store) {
        throw new Error("useStore must be used within MobXProvider");
    }
    return store;
};