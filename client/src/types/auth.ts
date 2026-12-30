export type UserRole = "influencer" | "brand" | "admin";

export interface AuthUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    isEmailVerified: boolean;
}

export interface AuthContextType {
    user: AuthUser | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (user: AuthUser, token: string) => void;
    logout: () => void;
}