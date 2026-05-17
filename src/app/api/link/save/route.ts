import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import connectDB from "@/lib/db";
import LinkModel from "@/models/LinkSchema";
import { scrapTwitter } from "@/lib/scraper/twitter";
import { analyzeContent } from "@/lib/ai/gemini";
import { authOptions } from "../../auth/[...nextauth]/options";
import { scrapLinkedIn } from "@/lib/scraper/linkedin";
import { scrapInstagram } from "@/lib/scraper/instagram";
import { scrapYoutube } from "@/lib/scraper/youtube";
// Dynamic platform alignment ke liye broad interface definition
interface IMetadata {
  title: string;
  description: string;
  image: string;
  source: "TWITTER" | "LINKEDIN" | "YOUTUBE" | "INSTAGRAM" | "OTHER";
  rawContent: string;
}
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        { error: "Unauthorized, Please sign in" },
        { status: 401 },
      );
    }

    const { url } = await req.json();
    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    await connectDB();
    const existingLink = await LinkModel.findOne({
      url,
      userId: session.user.id,
    });
    if (existingLink) {
      return NextResponse.json(
        { error: "Link already saved in the Vault!" },
        { status: 400 },
      );
    }

    // 1. DYNAMIC METADATA SCRAPING PIPELINE
    let metadata: IMetadata;

    // Regex or simple inclusion criteria matching router targets
    if (url.includes("twitter.com") || url.includes("x.com")) {
      metadata = await scrapTwitter(url);
    } else if (url.includes("linkedin.com")) {
      metadata = await scrapLinkedIn(url);
    } else if (url.includes("instagram.com")) {
      metadata = await scrapInstagram(url);
    } else if (url.includes("youtube.com")) {
      metadata = await scrapYoutube(url);
    } else {
      // Generic Safe Fallback Framework for other URLs (YouTube/Instagram base setup handles)
      metadata = {
        title: "Digital Brain Asset",
        description: "Curated resource link captured in vault flow.",
        image: "https://plus.unsplash.com/premium_photo-1770516079367-9ea753557292?q=80&w=1460&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        source: "OTHER",
        rawContent: `Resource dynamic link: ${url}`,
      };
    }

    // 2. AI Processing
    const aiData = await analyzeContent(metadata?.rawContent);

    // 3. Database Entry
    const newLink = await LinkModel.create({
      url,
      ...metadata,
      ...aiData,
      userId: session.user.id,
    });

    return NextResponse.json(
      {
        message: "Link saved in the Vault Successfully!",
        link: newLink,
        source: newLink.source,
      },
      { status: 201 },
    );
  } catch (error: unknown) {
    console.error("Save Link API Error:", error);

    // Check karo ki kya error Error object ka instance hai
    const errorMessage =
      error instanceof Error ? error.message : "Internal Server Error";

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
