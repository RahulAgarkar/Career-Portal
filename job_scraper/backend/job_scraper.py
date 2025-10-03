
# # Import necessary libraries
# from selenium import webdriver
# from selenium.webdriver.firefox.service import Service
# from selenium.webdriver.common.by import By
# import pandas as pd
# import time
# import sys

# # Get command line arguments
# if len(sys.argv) < 4:
#     print("Please provide job title, location, and company name.")
#     sys.exit(1)

# job_title = sys.argv[1]
# location = sys.argv[2]
# company = sys.argv[3]

# # Set up the Firefox WebDriver using Service
# service = Service('./script_webdriver/geckodriver.exe')
# browser = webdriver.Firefox(service=service)

# # Load Naukri's Data Science job listings page with filters
# url = f'https://www.naukri.com/{job_title}-jobs-in-{location}'
# browser.get(url)

# # Pause to ensure the page loads completely
# time.sleep(5)  # Adjust this if necessary depending on internet speed

# # Collect job titles, company names, and locations
# job_titles = []
# company_names = []
# locations = []
# experiences = []
# skills = []

# # Identify job card elements
# job_cards = browser.find_elements(By.XPATH, "//article[@class='jobTuple bgWhite br4 mb-8']")

# # Loop through each job card and extract data
# for job in job_cards:
#     # Extract job title
#     title = job.find_element(By.XPATH, ".//a[@class='title fw500 ellipsis']").text
#     job_titles.append(title)
    
#     # Extract company name
#     company_name = job.find_element(By.XPATH, ".//a[@class='subTitle ellipsis fleft']").text
#     company_names.append(company_name)
    
#     # Extract location
#     location_name = job.find_element(By.XPATH, ".//li[@class='fleft grey-text br2 placeHolderLi location']").text
#     locations.append(location_name)
    
#     # Extract experience required
#     experience = job.find_element(By.XPATH, ".//li[@class='fleft grey-text br2 placeHolderLi experience']").text
#     experiences.append(experience)
    
#     # Extract skills
#     skill_list = job.find_element(By.XPATH, ".//ul[@class='tags has-description']").text
#     skills.append(skill_list)

# # Close the browser
# browser.quit()

# # Create a DataFrame to store the extracted data
# df = pd.DataFrame({
#     'Job Title': job_titles,
#     'Company Name': company_names,
#     'Location': locations,
#     'Experience': experiences,
#     'Skills': skills
# })

# # Save to a CSV file
# df.to_csv('naukri_data_science_jobs.csv', index=False)

# print("Scraping completed. Check the CSV file for results.")


# job_scraper.py - Python Script for Job Scraping
import sys
import json
import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

# Get input arguments from the Node.js server
job_title = sys.argv[1]
location = sys.argv[2]
experience = sys.argv[3]

# Absolute path to ChromeDriver (make sure the path is correct)
service = Service(executable_path=r"C:\Program Files (x86)\chromedriver.exe")
driver = webdriver.Chrome(service=service)

# Open the Naukri website
driver.get("https://www.naukri.com/")

# Wait for the page to load and the search input to be available
WebDriverWait(driver, 10).until(
    EC.presence_of_element_located((By.CLASS_NAME, "suggestor-input"))
)

# Enter the job title in the search box
search_box = driver.find_element(By.CLASS_NAME, "suggestor-input")
search_box.clear()
search_box.send_keys(job_title)

# Submit the search query (usually pressing Enter or clicking the search button)
search_box.submit()

# Wait for results to load
WebDriverWait(driver, 10).until(
    EC.presence_of_element_located((By.XPATH, "//article[contains(@class, 'jobTuple')]"))
)

# Pause for additional loading time if necessary
time.sleep(5)

# Scrape job details from the first 10 listings
jobs = []
job_listings = driver.find_elements(By.XPATH, "//article[contains(@class, 'jobTuple')]")

for job in job_listings[:10]:  # Limit to the top 10 results
    title = job.find_element(By.CLASS_NAME, "title").text
    company = job.find_element(By.CLASS_NAME, "subTitle").text
    location = job.find_element(By.CLASS_NAME, "location").text
    job_url = job.find_element(By.TAG_NAME, "a").get_attribute("href")
    
    # Append job details to the jobs list
    jobs.append({
        "title": title,
        "company": company,
        "location": location,
        "url": job_url
    })

# Output the job list in JSON format for the Node.js server
print(json.dumps(jobs, indent=2))

# Close the driver
driver.quit()
