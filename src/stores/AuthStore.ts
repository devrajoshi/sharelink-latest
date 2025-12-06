// src/stores/AuthStore.ts
import { makeAutoObservable, runInAction } from "mobx";

interface User {
    id: string;
    username: string;
    email: string;
}

interface LoginCredentials {
    email: string;
    password: string;
}

interface RegisterData {
    username: string;
    email: string;
    password: string;
}

export class AuthStore {
    isAuthenticated: boolean = false;
    user: User | null = null;
    isLoading: boolean = false;
    error: string | null = null;

    constructor() {
        console.log("🔐 AuthStore initializing");
        makeAutoObservable(this);
        this.checkAuthStatus();
        console.log("✅ AuthStore initialized");
    }

    checkAuthStatus() {
        const token = localStorage.getItem("authToken");
        const userStr = localStorage.getItem("user");

        if (token && userStr) {
            try {
                this.user = JSON.parse(userStr);
                this.isAuthenticated = true;
            } catch (e) {
                this.logout();
            }
        }
    }

    async login(credentials: LoginCredentials, navigate?: (path: string) => void) {
        this.isLoading = true;
        this.error = null;

        try {
            // TODO: Replace with actual API call
            // const response = await fetch('/api/auth/login', {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(credentials)
            // });
            // const data = await response.json();

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            runInAction(() => {
                // Mock user data
                this.user = {
                    id: "1",
                    username: credentials.email.split("@")[0],
                    email: credentials.email,
                };
                this.isAuthenticated = true;
                this.isLoading = false;

                // Store in localStorage
                localStorage.setItem("authToken", "mock-token-" + Date.now());
                localStorage.setItem("user", JSON.stringify(this.user));

                if (navigate) {
                    navigate("/dashboard");
                }
            });
        } catch (error: any) {
            runInAction(() => {
                this.error = error.message || "Login failed";
                this.isLoading = false;
            });
        }
    }

    async register(data: RegisterData, navigate?: (path: string) => void) {
        this.isLoading = true;
        this.error = null;

        try {
            // TODO: Replace with actual API call
            // const response = await fetch('/api/auth/register', {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(data)
            // });
            // const result = await response.json();

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            runInAction(() => {
                this.user = {
                    id: "1",
                    username: data.username,
                    email: data.email,
                };
                this.isAuthenticated = true;
                this.isLoading = false;

                // Store in localStorage
                localStorage.setItem("authToken", "mock-token-" + Date.now());
                localStorage.setItem("user", JSON.stringify(this.user));

                if (navigate) {
                    navigate("/dashboard");
                }
            });
        } catch (error: any) {
            runInAction(() => {
                this.error = error.message || "Registration failed";
                this.isLoading = false;
            });
        }
    }

    logout() {
        this.isAuthenticated = false;
        this.user = null;
        this.error = null;
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
    }

    clearError() {
        this.error = null;
    }
}