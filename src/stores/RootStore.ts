// src/stores/RootStore.ts
import { makeAutoObservable } from "mobx";
import { AuthStore } from "./AuthStore";
import { UIStore } from "./UIStore";
import { FolderStore } from "./FolderStore";
import { LinkStore } from "./LinkStore";

export class RootStore {
    authStore: AuthStore;
    uiStore: UIStore;
    folderStore: FolderStore;
    linkStore: LinkStore;

    constructor() {
        console.log("🏪 RootStore initializing");
        this.authStore = new AuthStore();
        this.uiStore = new UIStore();
        this.folderStore = new FolderStore();
        this.linkStore = new LinkStore();
        makeAutoObservable(this);
        console.log("✅ RootStore initialized");
    }
}

export const rootStore = new RootStore();