
import clientPromise from "@/lib/mongodb.js";

export async function POST(request) {
    const body = await request.json();
    const client = await clientPromise;
    const db = client.db("bitlinks");
    const collection = db.collection("urls");

    const doc = await collection.findOne({ shortUrl: body.shortUrl });

    if (doc) {
        return Response.json({
            success: false,
            message: "Short URL already exists"
        });
    }

    const result = await collection.insertOne({
        url: body.url,
        shortUrl: body.shortUrl
    });

    return Response.json({ success: true, error: false, message: 'URL shortened successfully' })
}