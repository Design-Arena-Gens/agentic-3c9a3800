# AI Team Task Scheduler

An intelligent team task scheduling system with AI-powered rescheduling and multi-channel notifications.

## Features

✅ **Employee Management** - Add team members with email and phone  
✅ **Smart Task Scheduling** - Schedule tasks with priorities and deadlines  
✅ **Urgent Meeting Handler** - Auto-reschedule tasks when urgent meetings arise  
✅ **Kanban Task Board** - Visual task management (Pending/In Progress/Completed)  
✅ **Daily Reports** - Automated team performance reports  
✅ **Multi-Channel Notifications** - Email, SMS, and WhatsApp reminders  
✅ **AI Schedule Optimization** - Workload balancing and recommendations  

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Production Deployment

Deploy to Vercel:
```bash
vercel deploy --prod
```

## Environment Variables (Optional)

For production notifications, set up:

- `TWILIO_ACCOUNT_SID` - Twilio account SID
- `TWILIO_AUTH_TOKEN` - Twilio auth token
- `TWILIO_PHONE_NUMBER` - Your Twilio phone number
- `TWILIO_WHATSAPP_NUMBER` - Your Twilio WhatsApp number
- `EMAIL_USER` - Email account for notifications
- `EMAIL_PASSWORD` - Email password
- `OPENAI_API_KEY` - OpenAI API key for advanced AI features

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Local Storage (client-side persistence)
- Vercel deployment ready
