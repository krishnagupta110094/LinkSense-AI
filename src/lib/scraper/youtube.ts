import { getLinkPreview } from "link-preview-js";
import { YoutubeTranscript } from "youtube-transcript";

interface YoutubePreviewResponse {
  url: string;
  title?: string;
  siteName?: string;
  description?: string;
  images?: string[];
  mediaType?: string;
  contentType?: string;
  favicons?: string[];
}

export interface ScrapedYoutubeData {
  title: string;
  description: string;
  image: string;
  source: "YOUTUBE";
  rawContent: string;
}

const extractVideoId = (url: string): string | null => {
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

export const scrapYoutube = async (
  url: string,
): Promise<ScrapedYoutubeData> => {
  try {
    // 1. Core Meta Fetch (Hamesha light aur resilient chalta h)
    const data = (await getLinkPreview(url, {
      followRedirects: "follow",
      timeout: 12000, // Safe timeout setup
      headers: {
        "user-agent":
          "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
        "accept-language": "en-US,en;q=0.9",
      },
    })) as YoutubePreviewResponse;

    const title = data.title || "YouTube Video Asset";
    const description =
      data.description || "No text description context provided.";
    const image = data.images?.[0] || data.favicons?.[0] || "";

    let cleanedTitle = title;
    if (title.endsWith(" - YouTube")) {
      cleanedTitle = title.replace(" - YouTube", "").trim();
    }

    // 2. 🔥 UPGRADED RESILIENT TRANSCRIPT MANAGEMENT PIPELINE
    let videoTranscript = "";
    let transcriptStatus = "SUCCESS";
    const videoId = extractVideoId(url);

    if (videoId) {
      try {
        console.log(
          `⏳ LinkSense Engine: Fetching transcript logs for Video ID: ${videoId}`,
        );

        // Timeout safeguard lagane ke liye Promise.race use kar rahe hain
        // Agar 8 seconds me transcript nahi aayi, toh download automatic fail-safe par chala jayega
        const transcriptPieces = await Promise.race([
          YoutubeTranscript.fetchTranscript(videoId),
          new Promise<never>((_, reject) =>
            setTimeout(
              () => reject(new Error("Transcript Network Timeout")),
              8000,
            ),
          ),
        ]);

        const fullText = transcriptPieces.map((piece) => piece.text).join(" ");

        // 🛡️ CHUNKING BUFFER SAFEGUARD (Token limit backup for long videos)
        const MAX_CHARACTER_LIMIT = 45000; // Roughly ~10,000 words (Safe context size for Gemini)
        if (fullText.length > MAX_CHARACTER_LIMIT) {
          videoTranscript =
            fullText.substring(0, MAX_CHARACTER_LIMIT) +
            "... [Transcript truncated due to extreme video length footprint]";
          transcriptStatus = "TRUNCATED_LONG_VIDEO";
          console.log(
            "⚠️ Notice: Long video transcript detected. Truncated safely to protect AI context boundary.",
          );
        } else {
          videoTranscript = fullText;
        }
      } catch (transcriptError) {
        // Core Isolated Catch Block: Download breakdown completely handled here
        console.error(
          `❌ Non-blocking Error: Transcript failed or timed out. Reason: ${transcriptError || "Disabled or Private"}`,
        );
        transcriptStatus = "FAILED_OR_DISABLED";
        videoTranscript =
          "Video transcript data stream is completely unavailable/disabled for this content node.";
      }
    }

    // 3. COGNITIVE DATA FUSION (AI Instruction Mapping Layer)
    const comprehensivePayload = `
      [SYSTEM_NOTE: INGESTION_SOURCE_METADATA_STREAM]
      PLATFORM: YOUTUBE
      TRANSCRIPT_EXTRACTION_STATUS: ${transcriptStatus}
      
      VIDEO_TITLE: ${cleanedTitle}
      
      META_DESCRIPTION:
      ${description}
      
      VIDEO_TRANSCRIPT_DUMP_START:
      ${videoTranscript}
      [VIDEO_TRANSCRIPT_DUMP_END]
    `;

    return {
      title: cleanedTitle,
      description: description,
      image: image,
      source: "YOUTUBE",
      rawContent: comprehensivePayload, // Gemini AI context pipeline fully secure
    };
  } catch (error: unknown) {
    console.error("YouTube Ingestion Engine Critical Fallback:", error);
    return {
      title: "YouTube Video Resource",
      description:
        "YouTube stream metadata secured, video reference reference logged in flow.",
      image: "",
      source: "YOUTUBE",
      rawContent: `YouTube stream target archived: ${url}`,
    };
  }
};
