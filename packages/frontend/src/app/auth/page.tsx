'use client';

import { useEffect } from 'react';
import { useUI } from '@/src/contexts/UIContext';
import { AuthScreen } from '@/src/components/Auth/AuthScreen';

export default function Home() {
    const { setShowOverlay, setOverlayLogo, page } = useUI();
    
    useEffect(() => {
        setOverlayLogo('bugintenders+ertensabaq');
    }, []);

    useEffect(() => {
        if (page === 'auth') {
            setTimeout(() => {
                setShowOverlay(false);
            }, 3000);

            setTimeout(() => {
                setOverlayLogo('bugintenders');
            }, 4000);
        }
    }, [page]);

    return (
        <div className={`w-full h-full flex flex-col items-center`}>
            <AuthScreen />
        </div>
    );
}
