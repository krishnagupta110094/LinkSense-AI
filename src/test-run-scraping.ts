// test-scraper.ts

import { scrapLinkedIn } from "./lib/scraper/linkedin";
// import { scrapYoutube } from "./lib/scraper/youtube";


async function runTest() {
  // Koi bhi public Youtube post ka URL yahan dalo
  const testUrl = "https://www.linkedin.com/posts/residentengagement-communityliving-meaningfulconnections-share-7459004200664870912-1Jnw?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEALHuABDgaqodflXizYpV_FVbzmBFMEUmE";
  console.log("⏳ Scraping started for LinkedIn Asset...");
  
  const result = await scrapLinkedIn(testUrl);
  
  console.log("\n=================== TEST RESULT ===================");
  console.log(JSON.stringify(result, null, 2));
  console.log("===================================================\n");
}

runTest(); //npx tsx src/test-run-scraping.ts