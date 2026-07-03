Markdown
# AI-Powered Interview Strategy Platform 🚀

[![Tech Stack: MERN](https://img.shields.io/badge/Tech%20Stack-MERN-blue)](#)
[![AI: Google Gemini](https://img.shields.io/badge/AI-Google%20Gemini-orange)](#)
[![PDF: Puppeteer](https://img.shields.io/badge/PDF-Puppeteer-green)](#)

A full-stack application that acts as your personal interview coach. By analyzing a user's resume and a target job description using the Google Gemini API, this platform generates highly personalized, day-by-day interview preparation roadmaps, technical questions, and behavioral strategies. 

## ✨ Features

- **AI-Driven Strategy Generation:** Upload a resume (or provide a self-description) and a job description to receive a custom match score, skill gap analysis, and a structured preparation roadmap.
- **Custom Question Bank:** Generates targeted technical and behavioral questions based strictly on the intersection of the user's experience and the job requirements, complete with "interviewer intentions" and model answers.
- **Dynamic Resume Builder:** Utilizes a Node.js Puppeteer microservice to dynamically generate, format, and download ATS-friendly PDF resumes tailored specifically to the target role.
- **Secure Authentication:** JWT-based user authentication featuring an in-memory Redis data store (or MongoDB blacklist) for efficient token invalidation and secure session management/logouts.
- **Structured AI Outputs:** Leverages `Zod` schema validation to ensure the Google Gemini LLM consistently returns strictly typed, structured JSON data for reliable frontend rendering.
- **Modern UI/UX:** A fully responsive React frontend built with Vite and styled with SCSS, utilizing Context API for seamless state management.

## 🛠️ Tech Stack

**Frontend:**
* React (Vite)
* Context API (State Management)
* SCSS (Styling)
* Axios

**Backend:**
* Node.js & Express.js
* MongoDB (Mongoose)
* Redis (Session/Token Blacklisting)
* Google Gemini API (`@google/genai`)
* Puppeteer (Headless Browser for PDF generation)
* Zod (AI Output Schema Validation)
* JSON Web Tokens (JWT) & bcryptjs

## ⚙️ Prerequisites

Before you begin, ensure you have the following installed on your local machine:
* [Node.js](https://nodejs.org/en/) (v18+ recommended)
* [MongoDB](https://www.mongodb.com/) (Local or Atlas URI)
* [Redis](https://redis.io/) (Local or Cloud instance)
* A [Google Gemini API Key](https://aistudio.google.com/app/apikey)

## 🚀 Installation & Setup

**1. Clone the repository:**
```bash
git clone [https://github.com/ankurdotio/interview-ai-yt.git](https://github.com/ankurdotio/interview-ai-yt.git)
cd interview-ai-yt
2. Setup the Backend:

Bash
cd Backend
npm install
Create a .env file in the Backend directory and add your environment variables:

Code snippet
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
GOOGLE_GENAI_API_KEY=your_gemini_api_key
# REDIS_URL=your_redis_url (if implemented externally)
Start the backend development server:

Bash
npm run dev
3. Setup the Frontend:
Open a new terminal window/tab:

Bash
cd Frontend
npm install
Start the Vite development server:

Bash
npm run dev
4. Open the App:
Navigate to http://localhost:5173 in your browser. The backend runs on http://localhost:3000.

📁 Folder Structure
Plaintext
interview-ai-yt/
├── Backend/
│   ├── src/
│   │   ├── config/        # Database configurations
│   │   ├── controllers/   # Route logic (Auth, Interview)
│   │   ├── middlewares/   # JWT verification, Multer file uploads
│   │   ├── models/        # Mongoose schemas (User, Report, Blacklist)
│   │   ├── routes/        # Express routers
│   │   └── services/      # Gemini AI logic & Puppeteer PDF generation
│   └── server.js          # Entry point
│
└── Frontend/
    ├── public/
    └── src/
        ├── features/      # Feature-based modular architecture (Auth, Interview)
        │   ├── components/
        │   ├── hooks/     # Custom React Hooks
        │   ├── pages/
        │   ├── services/  # API call logic (Axios)
        │   └── style/     # SCSS styling
        ├── App.jsx
        └── main.jsx
🤝 Contributing
Contributions, issues, and feature requests are welcome!
Feel free to check the issues page if you want to contribute.
