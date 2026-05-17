export interface ScrapedInstagramData {
  title: string;
  description: string;
  image: string;
  source: "INSTAGRAM";
  rawContent: string;
}

export const scrapInstagram = async (
  url: string,
): Promise<ScrapedInstagramData> => {
  // TODO
  // 1. DYNAMIC METADATA SCRAPING PIPELINE




  return Promise.resolve({
    title: "Instagram Post Title",
    description: "Instagram Post Description",
    image: "Instagram Post Image URL",
    source: "INSTAGRAM",
    url,
    rawContent: "Instagram Post Raw Content",
  });
};
