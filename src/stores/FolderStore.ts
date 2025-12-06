// src/stores/FolderStore.ts
import { makeAutoObservable, runInAction } from 'mobx';
import { folderService } from '../services/folderService';

export interface Folder {
    id: string;
    userId: string;
    name: string;
    description?: string;
    parentFolderId: string | null;
    color?: string;
    createdAt: Date;
    updatedAt: Date;
    children?: Folder[];
}

export class FolderStore {
    folders: Folder[] = [];
    currentFolderId: string | null = null;
    isLoading = false;
    error: string | null = null;

    constructor() {
        makeAutoObservable(this);
    }

    async fetchFolders() {
        this.isLoading = true;
        this.error = null;
        try {
            const data = await folderService.getAllFolders();
            runInAction(() => {
                this.folders = data;
            });
        } catch (error) {
            runInAction(() => {
                this.error = error instanceof Error ? error.message : 'Failed to fetch folders';
            });
        } finally {
            runInAction(() => {
                this.isLoading = false;
            });
        }
    }

    async createFolder(name: string, parentFolderId?: string) {
        try {
            const newFolder = await folderService.createFolder(name, parentFolderId);
            runInAction(() => {
                this.folders.push(newFolder);
            });
            return newFolder;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to create folder';
            runInAction(() => {
                this.error = errorMessage;
            });
            throw new Error(errorMessage); // ✅ Throw error so modal can catch it
        }
    }

    async deleteFolder(folderId: string) {
        try {
            await folderService.deleteFolder(folderId);
            runInAction(() => {
                this.folders = this.folders.filter(f => f.id !== folderId);
            });
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to delete folder';
            runInAction(() => {
                this.error = errorMessage;
            });
            throw new Error(errorMessage);
        }
    }

    async updateFolder(folderId: string, data: Partial<Folder>) {
        try {
            const updatedFolder = await folderService.updateFolder(folderId, data);
            runInAction(() => {
                const index = this.folders.findIndex(f => f.id === folderId);
                if (index !== -1) {
                    this.folders[index] = updatedFolder;
                }
            });
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to update folder';
            runInAction(() => {
                this.error = errorMessage;
            });
            throw new Error(errorMessage);
        }
    }

    setCurrentFolder(folderId: string | null) {
        this.currentFolderId = folderId;
    }

    get currentFolder() {
        return this.folders.find(f => f.id === this.currentFolderId);
    }

    // ✅ Get all folders sorted by latest update
    get sortedFolders(): Folder[] {
        return [...this.folders].sort((a, b) => {
            const dateA = new Date(a.updatedAt).getTime();
            const dateB = new Date(b.updatedAt).getTime();
            return dateB - dateA; // Newest first
        });
    }

    // ✅ Get root folders sorted by latest update
    get sortedRootFolders(): Folder[] {
        return this.sortedFolders.filter(f => f.parentFolderId === null);
    }

    get folderTree() {
        return this.buildFolderTree(this.folders);
    }

    private buildFolderTree(folders: Folder[]): Folder[] {
        const tree: Folder[] = [];
        const map: { [key: string]: Folder } = {};

        folders.forEach(folder => {
            map[folder.id] = { ...folder, children: [] };
        });

        folders.forEach(folder => {
            if (folder.parentFolderId === null) {
                tree.push(map[folder.id]);
            } else {
                map[folder.parentFolderId]?.children?.push(map[folder.id]);
            }
        });

        return tree;
    }

    getFolderById(id: string): Folder | undefined {
        return this.folders.find(f => f.id === id);
    }
}