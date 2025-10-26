from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
import time
import sqlite3

options = Options()
options.add_argument("--headless")  
options.add_argument("--no-sandbox")
options.add_argument("--disable-dev-shm-usage")

service = Service()  
driver = webdriver.Chrome(service=service, options=options)

url = "https://www.rozee.pk/job/jsearch/q/all/fc/200"
print(f"Opening: {url}")
driver.get(url)
time.sleep(5)  

for _ in range(3):
    driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
    time.sleep(3)

jobs = []
cards = driver.find_elements(By.CSS_SELECTOR, ".jobitem")

print(f"Found {len(cards)} job cards.")

for card in cards:
    try:
        title = card.find_element(By.CSS_SELECTOR, ".jobtitle").text.strip()
        company = card.find_element(By.CSS_SELECTOR, ".company-name").text.strip()
        location = card.find_element(By.CSS_SELECTOR, ".location-name").text.strip()
        job_type = "Full Time" 
        tags = "N/A"

        jobs.append((title, company, location, job_type, tags))
    except Exception as e:
        continue

driver.quit()

print(f"Total jobs scraped: {len(jobs)}")


if jobs:
    conn = sqlite3.connect("jobs.db")
    cursor = conn.cursor()
    cursor.executemany("""
        INSERT INTO jobs (title, company, location, job_type, tags)
        VALUES (?, ?, ?, ?, ?)
    """, jobs)
    conn.commit()
    conn.close()
    print(f" {len(jobs)} jobs added to database successfully!")
else:
    print(" No jobs scraped.")
