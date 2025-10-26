# Job Listing App (Flask + React + Selenium)

A full-stack **Job Listing Application** built using **Flask (Python)** for the backend, **React.js** for the frontend, and **Selenium** for web scraping.  
It collects live job data from **Rozee.pk**, stores it in a local **SQLite database**, and displays it in a beautiful user interface with full CRUD functionality.

---

## Features

 Web Scraping from [Rozee.pk](https://www.rozee.pk) using Selenium  
 Flask API for backend and data handling  
 SQLite Database (auto-created and integrated)  
 CRUD operations (Add, Update, Delete jobs)  
 React Frontend with real-time updates  
 CORS enabled for backend communication  
 Toast messages for user-friendly notifications  

---

## Tech Stack

| Layer | Technology Used |
|--------|----------------|
| Frontend | React.js, CSS |
| Backend | Flask, Flask-CORS |
| Database | SQLite |
| Web Scraper | Selenium (Chrome WebDriver) |

---

## Folder Structure

job-listing-app/
│
├── backend/
│ ├── app.py # Flask backend server
│ ├── scraper.py # Selenium web scraper
│ ├── db_config.py # Database setup and initialization
│ ├── models.py # ORM model for Jobs
│ ├── app.db # SQLite database
│ ├── requirements.txt # Dependencies
│ └── venv/ # Virtual environment (optional)
│
└── frontend/
├── src/
│ ├── App.js
│ ├── index.js
│ ├── App.css
│ └── index.css
├── package.json
└── node_modules/

---

## Setup Guide

### Backend Setup

1. Open the terminal inside the `backend` folder:
   ```bash
   cd backend
   python -m venv venv
   venv\Scripts\activate

Install dependencies:

pip install -r requirements.txt

Run the scraper to fetch job data:

python scraper.py

Start the Flask backend:

python app.py

The backend will start running at:
 http://127.0.0.1:5000

Frontend Setup

Open a new terminal and go to the frontend folder:


cd frontend
npm install
npm start
Your React app will open at:
 http://localhost:3000

 API Endpoints
Method	Endpoint	Description
GET	/jobs	Fetch all jobs
POST	/add-job	Add new job
PUT	/update-job/<id>	Update job
DELETE	/delete-job/<id>	Delete job

Web Scraping Details
The scraper.py uses Selenium to open Rozee.pk job search page.

It scrolls through the page and extracts job details:

Job Title

Company Name

Location

Then it stores those jobs into your app.db (SQLite database).

You can run the scraper anytime to refresh job listings.

 requirements.txt (Dependencies)
Create a file named requirements.txt inside the backend/ folder and paste this:

nginx
flask
flask-cors
selenium
beautifulsoup4
lxml

Then install everything using:

pip install -r requirements.txt

 How It All Works Together
scraper.py fetches job data and inserts it into app.db.

app.py (Flask) serves as an API to send jobs to the frontend.

React frontend fetches the jobs using API calls and displays them.

You can Add, Update, or Delete jobs directly from the React UI.

 Future Improvements
Add search & filters

Add authentication

Deploy backend (Render) + frontend (Netlify)

Use PostgreSQL for production

Schedule automatic scrapes (e.g., daily)

 Run the Full Application

Start the backend

cd backend
python app.py

Start the frontend

cd frontend
npm start
Open in browser:
 http://localhost:3000

Author
Ahmad Hassan
ahmaddhariwal023@gmail.com
Full Stack Developer | Flask + React + Selenium
Built for the Bitbash Internship Project