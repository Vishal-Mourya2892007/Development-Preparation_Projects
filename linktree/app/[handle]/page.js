import { Suspense } from 'react';
import clientPromise from '@/lib/mongodb';
import Link from 'next/link';
import { connection } from 'next/server';

async function HandlePageContent({ params }) {

    const { handle } = await params;


    await connection();


    const client = await clientPromise;
    const db = client.db("bittree");
    const collection = db.collection("links");

    const item = await collection.findOne({ handle });

    if (!item) {
        return (
            <div className="flex min-h-screen bg-purple-400 justify-center items-center">
                <h1 className="text-white text-2xl">
                    User not found!
                </h1>
            </div>
        );
    }


    return (
        <div className="flex min-h-screen bg-purple-400 px-4 pt-10">

            <div className="flex w-full flex-col items-center gap-3">

                <img
                    src={item.pic}
                    alt={item.handle}
                    className="h-32 w-32 rounded-full object-cover border-4 shadow-lg"
                />

                <span className="text-xl font-bold">
                    @{item.handle}
                </span>

                <span className="desc w-80 text-center">
                    {item.desc}
                </span>

                <div className="links">

                    {item.links.map((link, index) => (
                        <Link
                            href={link.link}
                            key={index}
                            className="bg-purple-100 py-4 shadow-lg px-2 min-w-88 rounded-md flex justify-center my-3"
                        >
                            {link.linktext}
                        </Link>
                    ))}

                </div>

            </div>

        </div>
    );
}


export default function Page({ params }) {

    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen bg-purple-400 justify-center items-center text-white">
                    Loading...
                </div>
            }
        >
            <HandlePageContent params={params} />
        </Suspense>
    );
}