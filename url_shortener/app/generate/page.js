"use client";

import React, { useState } from "react";
import Link from "next/link";

const Shorten = () => {
    const [url, setUrl] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [generated, setGenerated] = useState(false);

    const generate = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shortUrl": shortUrl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shortUrl}`);
                setUrl("");
                setShortUrl("");
                console.log(result);
                alert(result.message);
            })
            .catch((error) => console.error(error));

    }

    return (
        <div className="mx-auto max-w-lg bg-purple-100 my-16 p-8 rounded-lg flex flex-col gap-4">
            <h1 className="font-bold text-2xl">Generate your short URLs</h1>
            <div className="flex flex-col gap-3">
                <input
                    className="focus:outline-purple-600 bg-white px-4 py-2 rounded-md"
                    type="text"
                    value={url}
                    placeholder="Enter your URL here"
                    onChange={(e) => setUrl(e.target.value)}
                />

                <input
                    type="text"
                    value={shortUrl}
                    onChange={(e) => setShortUrl(e.target.value)}
                    placeholder="Enter your preferred short URL"
                    className="focus:outline-purple-600 bg-white px-4 py-2 rounded-md"
                />
                <button
                    onClick={generate}
                    className="bg-purple-600 text-white p-3 rounded-md hover:bg-purple-700"
                >
                    Generate
                </button>
            </div>
            {generated && <> <span className= "font-bold text-lg">Your Link </span> <code> <Link href={generated} target="_blank" >
                {generated}
            </Link>
            </code> </>}
        </div >

    );
};

export default Shorten;