# MemTime Assessment

React TypeScript application implementing memtime's take-home task requirements.

## Features

- Client-project-task hierarchy view
- Time entries list with pagination
- Create/update time entries with validation
- Error handling & rate limit awareness
- TanStack Query for API integration
- Tailwind CSS for styling

## Setup

1. Clone repo: `git clone https://github.com/Akinnawo3/memtime-assessment.git`
2. Install: `npm install`
3. Add API key to `.env`: `VITE_API_KEY=your_key_here`
4. Run: `npm run dev`

## Notes

- Uses environment variables for API key security
- Includes comprehensive error handling
- One testing note: Time entry ID 0 with task ID 405 returns 404 on updates
