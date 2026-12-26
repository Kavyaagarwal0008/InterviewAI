# InterviewAI

An AI-powered interview preparation platform built with a microservices architecture.

**Live demo:** https://interviewai-frontend-a198.onrender.com

> The demo runs on Render's free plan, so the first request may take a minute while services wake up.

## Features

- Google sign-in with Firebase
- Resume upload and AI analysis
- AI mock interviews
- Personalised preparation roadmaps
- Coin-based usage with Razorpay payments

## Architecture

```
React frontend ──> API Gateway ──┬──> Auth
                                 ├──> Resume
                                 ├──> Interview
                                 ├──> Roadmap
                                 └──> Billing
```

The gateway checks the user's session and forwards each request to the matching service. Sessions are stored in Redis.

## Tech stack

- **Frontend:** React, Vite, Redux
- **Backend:** Node.js, Express
- **Data:** MongoDB, Redis
- **AI:** LangChain with Groq
- **Auth and payments:** Firebase, Razorpay
- **Deployment:** Docker, Render

## Project structure

```
InterviewAI/
├── backend/
│   ├── gateway/
│   ├── services/     # auth, resume, interview, roadmap, billing
│   ├── shared/redis/
│   └── docker-compose.yml
├── frontend/
└── render.yaml
```

## Run locally

You need Node.js 24, Docker, a MongoDB database, a Firebase project, a Groq API key and Razorpay test keys.

```bash
git clone https://github.com/Kavyaagarwal0008/InterviewAI.git
cd InterviewAI/backend

docker compose up -d      # starts Redis
npm install
```

In `gateway` and in each folder under `services`, add a `.env` file, then run:

```bash
npm install
npm start
```

For the frontend:

```bash
cd frontend
npm install
npm run dev
```

## Environment variables

| Where | Variables |
|---|---|
| All services | `PORT`, `REDIS_URL`, `MONGODB_URL` (services with a database) |
| Gateway | `FRONTEND_URL`, `AUTH_SERVICE_URL`, `RESUME_SERVICE_URL`, `INTERVIEW_SERVICE_URL`, `ROADMAP_SERVICE_URL`, `BILLING_SERVICE_URL` |
| AI services | `GROQ_API_KEY` |
| Billing | Razorpay key ID and secret |
| Frontend | Gateway URL and Firebase web config |

The auth service also needs `serviceAccountKey.json` from Firebase in `backend/services/auth/`. Never commit this file or any `.env` file.

## Deployment

`render.yaml` defines the gateway, the five services and the frontend. In Render, choose **New → Blueprint**, select the repository and enter the requested values. Create a Key Value (Redis) instance in the same region, and add `serviceAccountKey.json` as a secret file on the auth service.

## Author

[Kavya Agarwal](https://github.com/Kavyaagarwal0008) || GL Bajaj Institute of Technology and Management 
