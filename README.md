# SEwAI Final Project — KartScope

### Team: Drew Strickland, Anna Kim

## Project Overview

KartScope is a web application that evaluates Mario Kart 8 Deluxe races from gameplay videos. Users upload a race recording, and the system extracts information from the game's on-screen display, evaluates performance, compares results against world-record benchmarks, and provides personalized improvement suggestions.

Users can also track their performance over time through a personal Skill Progression dashboard.

## Main Features

- User registration, login, and logout
- Email-based password recovery
- Gameplay video upload and analysis
- Automated performance scoring
- Lap performance and coin management evaluation
- Personalized improvement suggestions
- Demo races and scoring methodology
- Automatic storage of analyzed race results
- Personal race history and performance statistics
- Interactive score and finish time progression charts
- Protected routes and user-specific data access

## Technology Stack

| Component | Technology |
| --- | --- |
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Performance Scoring | C# / .NET |
| Video Analysis | Python, OpenCV, NumPy, Tesseract OCR |
| Database | PostgreSQL |
| Database Hosting | Supabase |
| Authentication | JWT, bcrypt |
| Email Service | Resend |
| Version Control | Git and GitHub |

## Installation and Setup

### Prerequisites

- Node.js and npm
- Python 3.12
- .NET SDK compatible with the backend project
- Tesseract OCR
- Access to the shared Supabase database

### 1. Clone the Repository

```bash
git clone https://github.com/DrewS0320/SEwAI-Final-Project.git
cd SEwAI-Final-Project
```

### 2. Configure the Database

KartScope uses PostgreSQL hosted on Supabase.

The shared database has already been initialized using `database/schema.sql`.

Obtain the Supabase Session Pooler connection credentials securely from the project administrator.

The application automatically establishes a secure SSL connection using the included `frontend/supabase-ca.crt` certificate.

### 3. Install Python Dependencies

```bash
cd video-analysis
python -m pip install -r requirements.txt
cd ..
```

Make sure Python and Tesseract OCR are available in the system PATH.

### 4. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 5. Configure Environment Variables

Create a `.env.local` file inside the `frontend` directory:

```env
DATABASE_URL=postgresql://USERNAME:PASSWORD@POOLER_HOST:5432/postgres
AUTH_SECRET=your_secure_random_secret
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=onboarding@resend.dev
APP_URL=http://localhost:3000
```

Replace the database placeholders with the Supabase Session Pooler credentials. SSL verification is configured automatically by the application.

Generate a secure authentication secret using:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

If the application cannot locate the correct Python installation, specify its executable path using `KART_PYTHON`.

**Note:** Do not commit environment files or credentials to GitHub.

### 6. Run the Application

From the `frontend` directory:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing

The application was tested for:

- User registration and authentication
- Password recovery
- Supabase database connectivity and secure SSL connection
- Protected routes
- User data isolation
- Race result storage and validation
- Skill Progression statistics and charts
- End-to-end gameplay video analysis
- TypeScript compilation and production build

## Current Limitations

- Video analysis is currently calibrated for SNES Rainbow Road, 150cc Time Trials.
- Automatic race boundary detection requires visible GO and FINISH banners.
- Video quality and HUD visibility may affect analysis accuracy.
- Some recordings may fail automatic banner detection.
- Password recovery using Resend's testing sender has recipient restrictions. A verified sending domain is required for general use.
- User accounts and race results are stored in the cloud database, while uploaded videos and detailed analysis files are stored locally.
- The database is hosted on Supabase, while the application currently runs locally.

## AI Usage

See [AI_USAGE.md](AI_USAGE.md) for information about how AI tools were used during project development.
 development.