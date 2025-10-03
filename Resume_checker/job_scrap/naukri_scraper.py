# naukri_scraper.py

# Import necessary libraries
from selenium import webdriver
from selenium.webdriver.firefox.service import Service
from selenium.webdriver.common.by import By
import pandas as pd
import time

# Set up the Firefox WebDriver using Service
service = Service('./script_webdriver/geckodriver.exe')
browser = webdriver.Firefox(service=service)

# Load Naukri's Data Science job listings page
url = 'https://www.naukri.com/data-science-jobs'
browser.get(url)

# Pause to ensure the page loads completely
time.sleep(5)  # Adjust this if necessary depending on internet speed

# Collect job titles, company names, and locations
job_titles = []
company_names = []
locations = []
experiences = []
skills = []

# Identify job card elements
job_cards = browser.find_elements(By.XPATH, "//article[@class='jobTuple bgWhite br4 mb-8']")

# Loop through each job card and extract data
for job in job_cards:
    # Extract job title
    title = job.find_element(By.XPATH, ".//a[@class='title fw500 ellipsis']").text
    job_titles.append(title)
    
    # Extract company name
    company = job.find_element(By.XPATH, ".//a[@class='subTitle ellipsis fleft']").text
    company_names.append(company)
    
    # Extract location
    location = job.find_element(By.XPATH, ".//li[@class='fleft grey-text br2 placeHolderLi location']").text
    locations.append(location)
    
    # Extract experience required
    experience = job.find_element(By.XPATH, ".//li[@class='fleft grey-text br2 placeHolderLi experience']").text
    experiences.append(experience)
    
    # Extract skills
    skill_list = job.find_element(By.XPATH, ".//ul[@class='tags has-description']").text
    skills.append(skill_list)

# Close the browser
browser.quit()

# Create a DataFrame to store the extracted data
df = pd.DataFrame({
    'Job Title': job_titles,
    'Company Name': company_names,
    'Location': locations,
    'Experience': experiences,
    'Skills': skills
})

# Save to a CSV file
df.to_csv('naukri_data_science_jobs.csv', index=False)

print("Scraping completed and data saved to 'naukri_data_science_jobs.csv'")
