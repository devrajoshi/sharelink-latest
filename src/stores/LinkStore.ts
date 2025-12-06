import { makeAutoObservable, runInAction } from 'mobx';
import { linkService } from '../services/linkService';

export interface Link {
    id: string;
    userId: string;
    url: string;
    title: string;
    description?: string;
    thumbnail?: string;
    tags: string[];
    folderId: string;
    createdAt: Date;
    updatedAt: Date;
}

export class LinkStore {
    links: Link[] = [];
    isLoading = false;
    error: string | null = null;
    searchQuery = '';

    constructor() {
        makeAutoObservable(this);
    }

    async fetchLinksByFolder(folderId: string) {
        this.isLoading = true;
        this.error = null;
        try {
            const data = await linkService.getLinksByFolder(folderId);
            runInAction(() => {
                this.links = data;
            });
        } catch (error) {
            this.error = error instanceof Error ? error.message : 'Failed to load links';
        } finally {
            this.isLoading = false;
        }
    }

    async addLink(url: string, folderId: string, description?: string, tags?: string[]) {
        try {
            const newLink = await linkService.createLink({ url, folderId, description, tags });
            runInAction(() => {
                this.links.push(newLink);
            });
            return newLink;
        } catch (error) {
            this.error = error instanceof Error ? error.message : 'Failed to add link';
        }
    }

    async deleteLink(linkId: string) {
        try {
            await linkService.deleteLink(linkId);
            runInAction(() => {
                this.links = this.links.filter(l => l.id !== linkId);
            });
        } catch (error) {
            this.error = error instanceof Error ? error.message : 'Failed to delete link';
        }
    }

    async searchLinks(query: string) {
        this.searchQuery = query;
        try {
            const data = await linkService.searchLinks(query);
            runInAction(() => {
                this.links = data;
            });
        } catch (error) {
            this.error = error instanceof Error ? error.message : 'Search failed';
        }
    }

    get filteredLinks() {
        if (!this.searchQuery) return this.links;
        return this.links.filter(link =>
            link.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            link.description?.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            link.tags.some(tag => tag.toLowerCase().includes(this.searchQuery.toLowerCase()))
        );
    }
}