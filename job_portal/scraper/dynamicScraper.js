

const puppeteer = require("puppeteer");

async function scrapeDynamicSites(keyword) {
  const url = `https://www.indeed.com/jobs?q=${encodeURIComponent(keyword)}`;

  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'], // For environments where these settings are needed
    });
    const page = await browser.newPage();

    // Set custom headers
    await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/89.0.4389.82 Safari/537.36");
    await page.setExtraHTTPHeaders({
      "Accept-Language": "en-US,en;q=0.5",
      "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
      "Accept-Encoding": "gzip, deflate, br",
      "Referer": "https://www.indeed.com",
      "Connection": "keep-alive"
    });

    await page.goto(url, { waitUntil: "networkidle2" });

    // Extract job listings using page.evaluate
    const jobs = await page.evaluate(() => {
      const jobListings = [];
      const jobElements = document.querySelectorAll(".job_seen_beacon");

      jobElements.forEach((jobEl) => {
        const title = jobEl.querySelector("h2 > a")?.textContent?.trim();
        const company = jobEl.querySelector(".companyName")?.textContent?.trim();
        const location = jobEl.querySelector(".companyLocation")?.textContent?.trim();
        const summary = jobEl.querySelector(".job-snippet")?.textContent?.trim();
        const link = jobEl.querySelector("h2 > a")?.href;

        if (title && company && link) {
          jobListings.push({ title, company, location, summary, link });
        }
      });

      return jobListings;
    });

    await browser.close();
    return jobs;

  } catch (error) {
    console.error("Error scraping Indeed:", error.message);
    return [];
  }
}

module.exports = { scrapeDynamicSites };
