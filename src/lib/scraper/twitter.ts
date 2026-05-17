import { getLinkPreview } from "link-preview-js";

interface TwitterPreviewResponse {
  url: string;
  title?: string;
  siteName?: string;
  description?: string;
  images?: string[];
  mediaType?: string;
  contentType?: string;
  favicons?: string[];
}

// Twitter scraper ka return type bhi define kar dete hain consistency ke liye
export interface ScrapedTwitterData {
  title: string;
  description: string;
  image: string;
  source: "TWITTER";
  rawContent: string;
}


export const scrapTwitter = async (
  url: string,
): Promise<ScrapedTwitterData> => {
  try {
    // Response ko 'TwitterPreviewResponse' mein cast kiya
    const data = (await getLinkPreview(url, {
      followRedirects: "follow",
      timeout: 15000,
      headers: {
        "user-agent":
          "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      },
    })) as TwitterPreviewResponse;

    // Optional Chaining aur Nullish Coalescing se safe handling
    const title = data.title || "Twitter Post";
    const description = data.description || "";
    const image = data.images?.[0] || data.favicons?.[0] || "";

    return {
      // "User on X: Content" format ko handle kar rahe hain
      title: title.includes("on X:") ? title.split("on X:")[0].trim() : title,
      description: description,
      image: image,
      source: "TWITTER",
      rawContent: title+" "+description,
    };
  } catch (error: unknown) {
    console.error("Free Twitter Scraping Error:", error);

    // Fallback: TypeScript yahan bhi khush rahega
    return {
      title: "Twitter Post",
      description: "Content unavailable, but link saved.",
      image: "",
      source: "TWITTER",
      rawContent: `Twitter link saved: ${url}`,
    };
  }
};
