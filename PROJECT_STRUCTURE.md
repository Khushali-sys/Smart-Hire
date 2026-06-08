# SmartHire AI - Complete Project Structure

## Directory Layout

```
smarthire-ai/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── dependencies.py
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── interview.py
│   │   │   └── feedback.py
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── interview.py
│   │   │   └── feedback.py
│   │   ├── routers/
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   ├── resume.py
│   │   │   ├── interview.py
│   │   │   └── feedback.py
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── auth_service.py
│   │   │   ├── resume_service.py
│   │   │   ├── interview_service.py
│   │   │   ├── ai_service.py
│   │   │   ├── speech_service.py
│   │   │   └── email_service.py
│   │   ├── tasks/
│   │   │   ├── __init__.py
│   │   │   ├── celery_app.py
│   │   │   ├── resume_tasks.py
│   │   │   ├── interview_tasks.py
│   │   │   └── feedback_tasks.py
│   │   ├── utils/
│   │   │   ├── __init__.py
│   │   │   ├── security.py
│   │   │   ├── validators.py
│   │   │   └── constants.py
│   │   └── db/
│   │       ├── __init__.py
│   │       ├── database.py
│   │       └── migrations/
│   ├── tests/
│   │   ├── __init__.py
│   │   ├── conftest.py
│   │   ├── test_auth.py
│   │   ├── test_resume.py
│   │   ├── test_interview.py
│   │   └── test_feedback.py
│   ├── .env.example
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── requirements.txt
│   ├── alembic.ini
│   ├── pytest.ini
│   └── README.md
│
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── manifest.json
│   ├── src/
│   │   ├── index.tsx
│   │   ├── index.css
│   │   ├── App.tsx
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── LoadingSpinner.tsx
│   │   │   │   └── Modal.tsx
│   │   │   ├── auth/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── RegisterForm.tsx
│   │   │   │   └── ProtectedRoute.tsx
│   │   │   ├── resume/
│   │   │   │   ├── ResumeUpload.tsx
│   │   │   │   ├── ResumePreview.tsx
│   │   │   │   └── RoleSelector.tsx
│   │   │   ├── interview/
│   │   │   │   ├── InterviewStart.tsx
│   │   │   │   ├── QuestionDisplay.tsx
│   │   │   │   ├── TextResponse.tsx
│   │   │   │   ├── VoiceResponse.tsx
│   │   │   │   ├── AudioRecorder.tsx
│   │   │   │   └── InterviewProgress.tsx
│   │   │   └── feedback/
│   │   │       ├── FeedbackSummary.tsx
│   │   │       ├── DetailedAnalysis.tsx
│   │   │       ├── PerformanceChart.tsx
│   │   │       └── ReportDownload.tsx
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── ResumeUpload.tsx
│   │   │   ├── InterviewPrep.tsx
│   │   │   ├── Interview.tsx
│   │   │   ├── Feedback.tsx
│   │   │   ├── History.tsx
│   │   │   └── Profile.tsx
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── useApi.ts
│   │   │   ├── useAudio.ts
│   │   │   └── useInterview.ts
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   ├── auth.ts
│   │   │   ├── resume.ts
│   │   │   ├── interview.ts
│   │   │   └── feedback.ts
│   │   ├── store/
│   │   │   ├── authSlice.ts
│   │   │   ├── interviewSlice.ts
│   │   │   ├── feedbackSlice.ts
│   │   │   └── store.ts
│   │   ├── types/
│   │   │   ├── index.ts
│   │   │   ├── auth.ts
│   │   │   ├── interview.ts
│   │   │   └── feedback.ts
│   │   ├── utils/
│   │   │   ├── api.ts
│   │   │   ├── validators.ts
│   │   │   ├── formatters.ts
│   │   │   └── constants.ts
│   │   └── styles/
│   │       ├── variables.css
│   │       ├── globals.css
│   │       └── animations.css
│   ├── .env.example
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── README.md
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

## Tech Stack Summary

- **Backend**: FastAPI (Python)
- **Frontend**: React + TypeScript
- **Database**: PostgreSQL
- **Cache/Queue**: Redis + Celery
- **AI**: OpenAI GPT API
- **Speech**: Whisper API
- **Auth**: JWT
- **Deployment**: Docker + Render/Railway

## Key Features

1. **User Authentication**: JWT-based auth with registration and login
2. **Resume Upload & Parsing**: Extracts skills, experience, and projects
3. **Role Selection**: Choose target job role for personalized questions
4. **Question Generation**: AI-powered personalized interview questions
5. **Mock Interview**: Text and voice-based interview modes
6. **Speech Recognition**: Whisper ASR for voice transcription
7. **Response Evaluation**: LLM-based feedback and scoring
8. **Performance Reports**: Detailed analysis with recommendations
9. **Interview History**: View past interviews and progress
10. **Async Processing**: Celery tasks for heavy operations

---

Next sections will contain all the individual file implementations.