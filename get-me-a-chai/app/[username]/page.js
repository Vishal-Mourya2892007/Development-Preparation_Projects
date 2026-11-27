import { Suspense } from "react";
import PaymentPage from "@/components/PaymentPage";

async function CreatorPage({ params }) {
    const { username } = await params;

    return <PaymentPage username={username} />;
}

export default function Username({ params }) {
    return (
        <Suspense fallback={<p className="p-6 text-center">Loading creator...</p>}>
            <CreatorPage params={params} />
        </Suspense>
    );
}

export async function generateMetadata({ params }) {
    const { username } = await params;

    return {
        title: `Support ${username} - Get Me A Chai`,
    };
}