import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";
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
    const skip = (page - 1) * limit;

    await connectDB();

    // 10-10 karke fetch karega sorted by newest first
    const links = await LinkModel.find({ userId: session.user.id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    // console.log(links);
    const totalLinks = await LinkModel.countDocuments({
      userId: session.user.id,
    });
    // console.log(totalLinks);
    const hasMore = skip + links.length < totalLinks;

    return NextResponse.json({ links, hasMore });
  } catch (error) {
    console.error("Error fetching vaults:", error);
    return NextResponse.json(
      { error: "Failed to fetch vaults" },
      { status: 500 },
    );
  }
}
