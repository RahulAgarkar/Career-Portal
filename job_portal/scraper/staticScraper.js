
const axios = require("axios");
const cheerio = require("cheerio");
const config = require("./config");

async function scrapeStaticSites(keyword) {
  const results = [];
  for (const site of config.staticSites) {
    try {
      const response = await axios.get(site.url(keyword), {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/89.0.4389.82 Safari/537.36",
          "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.5",
          "Accept-Encoding": "gzip, deflate, br",
          "Connection": "keep-alive",
          "Referer": "https://www.indeed.com"
        }
      });
      const $ = cheerio.load(response.data);
      const jobs = [];
      $(site.selectors.jobTitle).each((index, element) => {
        jobs.push({
          title: $(element).text().trim(),
          company: $(site.selectors.company).eq(index).text().trim(),
          location: $(site.selectors.location).eq(index).text().trim(),
          datePosted: $(site.selectors.datePosted).eq(index).text().trim()
        });
      });
      results.push({ site: site.name, jobs });
    } catch (error) {
      console.error(`Error scraping ${site.name}: ${error.message}`);
    }
  }
  return results;
}

module.exports = { scrapeStaticSites };
