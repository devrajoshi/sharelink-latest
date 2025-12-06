// Link operations

import { useStore } from './useStore';

export const useLinks = () => {
    const { linkStore, folderStore, uiStore } = useStore();

    const addLink = async (url: string, description?: string, tags?: string[]) => {
        if (!folderStore.currentFolderId) {
            uiStore.showSnackbar('Please select a folder first', 'warning');
            return;
        }
        await linkStore.addLink(url, folderStore.currentFolderId, description, tags);
    };

    const removeLink = (linkId: string) => {
        linkStore.deleteLink(linkId);
    };

    const openAddLinkModal = () => {
        if (!folderStore.currentFolderId) {
            uiStore.showSnackbar('Please select a folder first', 'warning');
            return;
        }
        uiStore.openAddLinkModal();
    };

    return {
        addLink,
        removeLink,
        openAddLinkModal,
        links: linkStore.filteredLinks,
        isLoading: linkStore.isLoading,
    };
};