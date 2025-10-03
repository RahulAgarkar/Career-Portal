module.exports = {
    staticSites: [
      {
        name: "Indeed",
        url: (keyword) => `https://www.indeed.com/jobs?q=${encodeURIComponent(keyword)}&l=`,
        selectors: {
          jobTitle: ".jobTitle > span",
          company: ".companyName",
          location: ".companyLocation",
          datePosted: ".date"
        }
      }
      // Additional static job portals can be added here
    ],
    dynamicSites: [
      {
        name: "LinkedIn",
        url: (keyword) => `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(keyword)}`,
        selectors: {
          jobTitle: ".result-card__title",
          company: ".result-card__subtitle",
          location: ".job-result-card__location",
          datePosted: ".job-result-card__listdate"
        }
      }
      // Additional dynamic job portals can be added here
    ]
  };
  