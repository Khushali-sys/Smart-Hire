# SmartHire AI - Complete Setup Guide

## Project Overview

SmartHire AI is an AI-powered interview preparation platform that helps job seekers practice mock interviews with personalized questions based on their resumes and target roles. The platform supports both text and voice-based interviews with real-time feedback powered by GPT-4 and Whisper ASR.

## Technology Stack

### Backend
- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL
- **Cache/Queue**: Redis + Celery
- **AI/ML**: OpenAI GPT-4, Whisper ASR
- **Authentication**: JWT
- **ORM**: SQLAlchemy

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Styling**: CSS3 + Custom Components

### DevOps
- **Containerization**: Docker + Docker Compose
- **Deployment**: Render/Railway (recommended)

## Prerequisites

- Docker and Docker Compose
- Python 3.11+ (for local development)
- Node.js 18+ (for frontend development)
- PostgreSQL 16+ (if not using Docker)
- Redis 7+ (if not using Docker)
- OpenAI API Key

## Quick Start with Docker

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/smarthire-ai.git
cd smarthire-ai
```

### 2. Setup Environment Variables

Create `.env` file in project root:
```bash
# Database
DB_USER=postgres
DB_PASSWORD=your_secure_password
DB_NAME=smarthire

# OpenAI
OPENAI_API_KEY=sk-your-api-key

# JWT Secret
SECRET_KEY=your-super-secret-key-change-this

# Frontend
VITE_API_URL=http://localhost:8000/api/v1
```

### 3. Run with Docker Compose

```bash
# Build and start all services
docker-compose up -d

# Run migrations (if needed)
docker-compose exec backend alembic upgrade head

# Check logs
docker-compose logs -f
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Database**: localhost:5432
- **Redis**: localhost:6379

## Local Development Setup

### Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Setup environment
cp .env.example .env
# Edit .env with your configuration

# Run migrations
alembic upgrade head

# Start development server
uvicorn app.main:app --reload

# In another terminal, start Celery worker
celery -A app.tasks.celery_app worker -l info
```

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Setup environment
cp .env.example .env.local
# Edit .env.local with your configuration

# Start development server
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh` - Refresh access token
- `GET /api/v1/auth/me` - Get current user

### Resume
- `POST /api/v1/resume/upload` - Upload resume
- `GET /api/v1/resume/list` - List user's resumes
- `GET /api/v1/resume/{id}` - Get specific resume
- `DELETE /api/v1/resume/{id}` - Delete resume

### Interview
- `POST /api/v1/interview/start` - Start new interview
- `GET /api/v1/interview/{id}` - Get interview details
- `GET /api/v1/interview/{id}/current-question` - Get current question
- `POST /api/v1/interview/{id}/submit-answer` - Submit answer
- `GET /api/v1/interview/user/history` - Get interview history

### Feedback
- `POST /api/v1/feedback/{interview_id}/generate` - Generate feedback
- `GET /api/v1/feedback/{interview_id}` - Get interview feedback
- `GET /api/v1/feedback/{feedback_id}/detailed` - Get detailed analysis
- `GET /api/v1/feedback/history` - Get feedback history

## Project Structure

```
smarthire-ai/
├── backend/
│   ├── app/
│   │   ├── models/          # Database models
│   │   ├── schemas/         # Pydantic schemas
│   │   ├── routers/         # API endpoints
│   │   ├── services/        # Business logic
│   │   ├── tasks/           # Celery tasks
│   │   ├── utils/           # Utilities
│   │   ├── db/              # Database config
│   │   └── main.py          # FastAPI app
│   ├── tests/               # Unit tests
│   ├── requirements.txt     # Python dependencies
│   └── Dockerfile           # Backend container
│
├── frontend/
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API services
│   │   ├── store/           # Redux store
│   │   ├── types/           # TypeScript types
│   │   ├── styles/          # CSS files
│   │   ├── App.tsx          # Main app
│   │   └── index.tsx        # Entry point
│   ├── package.json         # NPM dependencies
│   ├── tsconfig.json        # TypeScript config
│   ├── vite.config.ts       # Vite config
│   └── Dockerfile           # Frontend container
│
├── docker-compose.yml       # Docker services
└── README.md                # This file
```

## Features Implemented

### ✅ User Authentication
- Registration with email validation
- JWT-based authentication
- Refresh token mechanism
- Secure password hashing with bcrypt

### ✅ Resume Management
- PDF/DOCX resume upload
- AI-powered resume parsing
- Skill extraction
- Experience level detection
- Target role suggestion

### ✅ Interview Generation
- AI-powered question generation based on resume
- Multiple question types (technical, behavioral, problem-solving)
- Personalized questions for specific job roles
- Difficulty level variation

### ✅ Mock Interview
- Text-based interview mode
- Voice-based interview mode (with Whisper ASR)
- Real-time question display
- Progress tracking
- Interview history

### ✅ Response Evaluation
- AI-powered answer evaluation
- Communication quality scoring
- Technical correctness assessment
- Confidence level analysis
- Detailed feedback generation

### ✅ Performance Reports
- Overall score calculation
- Category-wise scoring
- Strength identification
- Areas for improvement
- Role-specific recommendations
- PDF report generation

### ✅ User Interface
- Responsive design
- Dark/Light mode support
- Real-time feedback
- Progress visualization
- History and analytics dashboard

## Environment Variables

### Backend (.env)
```
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/smarthire
SQLALCHEMY_ECHO=False

# Redis
REDIS_URL=redis://localhost:6379/0

# JWT
SECRET_KEY=your-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7

# OpenAI
OPENAI_API_KEY=sk-your-key
OPENAI_MODEL=gpt-4-turbo

# File Upload
MAX_UPLOAD_SIZE=10485760
UPLOAD_DIR=/tmp/uploads

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:5173

# Celery
CELERY_BROKER_URL=redis://localhost:6379/1
CELERY_RESULT_BACKEND=redis://localhost:6379/2

# Email (optional)
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=app-password
```

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:8000/api/v1
VITE_ENABLE_MOCK_DATA=false
```

## Testing

### Backend Tests
```bash
cd backend
pytest tests/ -v
pytest tests/ --cov=app  # With coverage
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Deployment

### Deploy to Render

1. **Backend**:
   - Create new Web Service on Render
   - Connect GitHub repository
   - Select Python environment
   - Set build command: `pip install -r requirements.txt`
   - Set start command: `uvicorn app.main:app --host 0.0.0.0 --port 10000`
   - Add environment variables from `.env`

2. **Frontend**:
   - Create new Static Site on Render
   - Connect GitHub repository
   - Set build command: `npm install && npm run build`
   - Set publish directory: `dist`

3. **Database**:
   - Use Render's PostgreSQL service or external provider (AWS RDS, etc.)

4. **Redis**:
   - Use Render's Redis service or external provider (Redis Cloud, etc.)

### Deploy to Railway

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Create project
railway init

# Link project
railway link

# Deploy
railway up
```

## Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL is running
docker-compose ps postgres

# Check database logs
docker-compose logs postgres
```

### Redis Connection Issues
```bash
# Test Redis connection
redis-cli ping

# Check Redis logs
docker-compose logs redis
```

### API Key Issues
- Verify OPENAI_API_KEY is set correctly
- Check API key has necessary permissions
- Ensure sufficient API quota

### Frontend Can't Connect to Backend
- Check backend is running: http://localhost:8000/health
- Verify VITE_API_URL is correct
- Check CORS configuration in backend

## Performance Optimization

### Backend
- Use Redis caching for frequently accessed data
- Implement async operations with Celery
- Use database indexing
- Monitor API response times

### Frontend
- Code splitting with React.lazy
- Lazy load images
- Minify CSS/JS in production
- Use CDN for static assets

## Security Considerations

- Always use HTTPS in production
- Rotate SECRET_KEY regularly
- Use environment variables for sensitive data
- Implement rate limiting
- Add request validation
- Use CORS appropriately
- Keep dependencies updated
- Use security headers

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For issues and questions:
- GitHub Issues: [Create an issue](https://github.com/yourusername/smarthire-ai/issues)
- Email: support@smarthire.ai

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Integration with job boards
- [ ] Team/group interviews
- [ ] Video recording playback
- [ ] Interview templates library
- [ ] Slack integration
- [ ] LinkedIn integration

---

**Happy Interviewing! 🚀**