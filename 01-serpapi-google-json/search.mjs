import { getJson } from "serpapi";

const response = await getJson({
    engine: "google",
    api_key: process.env.SERPAPI_KEY,
    q: "best laptop under 50000",
    gl: "in",
    hl: "en",


});

response.organic_results.slice(0, 5).forEach((r) => {
    console.log(`${r.position}. ${r.title}`);
    console.log(`         ${r.link}`);


    
});

// --- Rank tracker ---
const target = "flipkart.com";
const hit = response.organic_results.find((r) => r.link.includes(target));

console.log(
  hit ? `${target} rank ${hit.position} pe hai` : `${target} top results mein nahi hai`
);