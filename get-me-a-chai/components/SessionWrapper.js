"use client";
import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import {
    getLocalProfileState,
    initializeLocalProfile,
    setLocalProfile,
    subscribeToLocalProfile,
} from "@/lib/local-storage";

const LocalProfileContext = createContext({ profile: null, error: "", setProfile: () => {} });

export function useLocalProfile() {
    return useContext(LocalProfileContext);
}

function LocalProfileProvider({ children }) {
    const state = useSyncExternalStore(
        subscribeToLocalProfile,
        getLocalProfileState,
        getLocalProfileState
    );

    useEffect(() => {
        initializeLocalProfile();
    }, []);

    return (
        <LocalProfileContext.Provider value={{ ...state, setProfile: setLocalProfile }}>
            {state.error && (
                <p role="alert" className="bg-red-900 px-4 py-2 text-center text-sm text-red-100">
                    {state.error}
                </p>
            )}
            {children}
        </LocalProfileContext.Provider>
    );
}

export default function SessionWrapper({ children }) {
    return <LocalProfileProvider>{children}</LocalProfileProvider>;
}