import { makeAutoObservable } from 'mobx';

export class UIStore {
    sidebarOpen = true;
    theme = 'light';
    loading = false;
    snackbar: { open: boolean; message: string; severity: 'success' | 'info' | 'warning' | 'error' } = {
        open: false,
        message: '',
        severity: 'info',
    };
    addLinkModalOpen = false;

    constructor() {
        makeAutoObservable(this);
    }

    toggleSidebar() {
        this.sidebarOpen = !this.sidebarOpen;
    }

    setSidebarOpen(open: boolean) {
        this.sidebarOpen = open;
    }

    setLoading(loading: boolean) {
        this.loading = loading;
    }

    setTheme(theme: 'light' | 'dark') {
        this.theme = theme;
    }

    showSnackbar(message: string, severity: 'success' | 'info' | 'warning' | 'error' = 'info') {
        this.snackbar = { open: true, message, severity };
    }

    hideSnackbar() {
        this.snackbar.open = false;
    }

    openAddLinkModal() {
        this.addLinkModalOpen = true;
    }

    closeAddLinkModal() {
        this.addLinkModalOpen = false;
    }
}