'use client';

import {
    createContext,
    ReactNode,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
    useEffect,
} from 'react';
import { useUI } from './UIContext';

interface AuthProviderProps {
    children: ReactNode;
}

interface AuthContextType {
    isLoggedIn: boolean;
    setIsLoggedIn: Dispatch<SetStateAction<boolean>>;
    userToken: string | null;
    setUserToken: Dispatch<SetStateAction<string | null>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within a AuthProvider');
    }
    return context;
}

export default function AuthProvider({ children }: AuthProviderProps) {
    const { setPage } = useUI();
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [userToken, setUserToken] = useState<string | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('buginTendersUserToken');
        console.log(token);
        if (token) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUserToken(token);
            // ...
            setPage('home');
        } else {
            if (window.location.pathname === '/auth') {
                setPage('auth');
            } else {
                setTimeout(() => {
                    window.location.href = 'auth';
                }, 600);
            }
        }
    });

    return (
        <AuthContext.Provider
            value={{
                isLoggedIn,
                setIsLoggedIn,
                userToken,
                setUserToken,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
