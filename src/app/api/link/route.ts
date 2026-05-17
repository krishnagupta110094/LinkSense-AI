import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import connectDB from "@/lib/db";
import LinkModel from "@/models/LinkSchema";



export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const source = searchParams.get("source"); // E.g., "TWITTER", "YOUTUBE"
    
    const skip = (page - 1) * limit;

    await connectDB();

    // Base query built dynamically
    const query:{ userId: string; source?: string}  = { userId: session.user.id };
    
    // Agar frontend se source filter aaya (jaise TWITTER), toh query mein add kar do
    if (source && source !== "ALL") {
      query.source = source.toUpperCase();
    }

    const links = await LinkModel.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalLinks = await LinkModel.countDocuments(query);
    const hasMore = skip + links.length < totalLinks;

    return NextResponse.json({ links, hasMore });
  } catch (error) {
    console.error("Error fetching vaults:", error);
    return NextResponse.json({ error: "Failed to fetch vaults" }, { status: 500 });
  }
}