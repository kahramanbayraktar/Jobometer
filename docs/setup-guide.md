
# Job Posting Analyzer - Setup Guide

Follow the steps below to set up and run the project once your internet connection is available.

## 1. Installing Packages
Open your terminal and run the following command in the project directory (`JobPostAnalyzer`):

```cmd
npm install
```

This will install Next.js, AI SDK, Tailwind, and other necessary libraries.

## 2. Configuring the API Key
You need to configure your Google Gemini API key.

1. Rename the `.env.local.example` file in the project root to `.env.local`.
2. Open the file and replace `YOUR_API_KEY_HERE` with your own Google API key.

Example `.env.local` content:
```
GOOGLE_GENERATIVE_AI_API_KEY=AIzaSy...
```

## 3. Starting the Application
Once everything is ready, start the development server:

```cmd
npm run dev
```

Navigate to `http://localhost:3000` in your browser.

## Project Structure

- `src/app/page.tsx`: Home page, CV and Job Posting input form, and results screen.
- `src/app/api/analyze/route.ts`: Backend service communicating with Google Gemini.
- `src/app/globals.css`: Minimalist design styles.
