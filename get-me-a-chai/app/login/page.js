"use client";

import Link from "next/link";
import { useLocalProfile } from "@/components/SessionWrapper";

export default function LoginPage() {
    const { profile } = useLocalProfile();

    return (
        <main className="container mx-auto flex min-h-[65vh] flex-col items-center justify-center px-6 py-14 text-center">
            <h1 className="text-3xl font-bold">Welcome to Get Me A Chai</h1>
            <p className="mt-4 max-w-xl text-slate-300">
                Your creator page is ready. Set your name and username to get started.
            </p>
            <p className="mt-3 text-sm text-slate-300">
                {profile ? `Your page: @${profile.username}` : "Getting your page ready..."}
            </p>
            <Link href="/dashboard" className="mt-6 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 px-5 py-3 font-medium">
                Go to Dashboard
            </Link>
        </main>
    );
}
