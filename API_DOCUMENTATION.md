# API Documentation

## SmartHire AI - Complete API Reference

Base URL: `http://localhost:8000/api/v1` (local) or `https://api.yourdomain.com/api/v1` (production)

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "username",
  "password": "SecurePassword123",
  "full_name": "Full Name"
}
```

**Response (200):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "username",
  "full_name": "Full Name",
  "is_active": true,
  "is_verified": false,
  "created_at": "2024-01-15T10:30:00Z"
}
```

**Error Responses:**
- 400: Email or username already registered
- 422: Invalid input data

---

### Login
**POST** `/auth/login`

Authenticate user and get access tokens.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123"
}
```

**Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username",
    "full_name": "Full Name",
    "is_active": true,
    "is_verified": false,
    "created_at": "2024-01-15T10:30:00Z"
  },
  "token_type": "bearer"
}
```

**Error Responses:**
- 401: Invalid credentials
- 403: User account inactive

---

### Refresh Token
**POST** `/auth/refresh`

Get a new access token using refresh token.

**Request Body:**
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

**Error Responses:**
- 401: Invalid or expired refresh token

---

### Get Current User
**GET** `/auth/me`

Retrieve current authenticated user information.

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "username",
  "full_name": "Full Name",
  "is_active": true,
  "is_verified": false,
  "created_at": "2024-01-15T10:30:00Z"
}
```

**Error Responses:**
- 401: Unauthorized or invalid token

---

## Resume Endpoints

### Upload Resume
**POST** `/resume/upload`

Upload and parse a resume file.

**Headers:**
```
Authorization: Bearer {access_token}
Content-Type: multipart/form-data
```

**Form Data:**
```
file: <PDF or DOCX file>
```

**Response (200):**
```json
{
  "id": 1,
  "file_name": "resume.pdf",
  "skills": ["Python", "FastAPI", "PostgreSQL", "React"],
  "experience_years": 5,
  "target_roles": ["Python Developer", "Backend Engineer"],
  "is_parsed": true,
  "created_at": "2024-01-15T10:30:00Z"
}
```

**Error Responses:**
- 400: Invalid file type or file too large
- 401: Unauthorized
- 422: File processing error

---

### List Resumes
**GET** `/resume/list`

Get all resumes for the authenticated user.

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
[
  {
    "id": 1,
    "file_name": "resume.pdf",
    "skills": ["Python", "FastAPI", "PostgreSQL", "React"],
    "experience_years": 5,
    "target_roles": ["Python Developer", "Backend Engineer"],
    "is_parsed": true,
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

---

### Get Resume
**GET** `/resume/{id}`

Get a specific resume by ID.

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "id": 1,
  "file_name": "resume.pdf",
  "skills": ["Python", "FastAPI", "PostgreSQL", "React"],
  "experience_years": 5,
  "target_roles": ["Python Developer", "Backend Engineer"],
  "is_parsed": true,
  "created_at": "2024-01-15T10:30:00Z"
}
```

**Error Responses:**
- 404: Resume not found

---

### Delete Resume
**DELETE** `/resume/{id}`

Delete a resume.

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "message": "Resume deleted successfully"
}
```

---

## Interview Endpoints

### Start Interview
**POST** `/interview/start`

Create and start a new interview session.

**Headers:**
```
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "resume_id": 1,
  "job_role": "Python Developer",
  "mode": "text",
  "total_questions": 5
}
```

**Response (200):**
```json
{
  "id": 1,
  "job_role": "Python Developer",
  "mode": "text",
  "status": "in_progress",
  "total_questions": 5,
  "current_question_index": 0,
  "start_time": "2024-01-15T10:30:00Z",
  "message": "Interview started successfully"
}
```

**Error Responses:**
- 404: Resume not found
- 422: Invalid parameters

---

### Get Current Question
**GET** `/interview/{interview_id}/current-question`

Get the current question in the interview.

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "interview_id": 1,
  "question_number": 1,
  "total_questions": 5,
  "question": {
    "id": 1,
    "question_number": 1,
    "question_text": "Tell us about your experience with Python",
    "category": "technical",
    "difficulty_level": "easy"
  },
  "progress_percentage": 20.0
}
```

---

### Submit Answer
**POST** `/interview/{interview_id}/submit-answer`

Submit an answer to a question.

**Headers:**
```
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Request Body (Text Mode):**
```json
{
  "question_id": 1,
  "answer_text": "I have 5 years of experience with Python..."
}
```

**Request Body (Voice Mode):**
```json
{
  "question_id": 1,
  "audio_file": "base64_encoded_audio_data"
}
```

**Response (200):**
```json
{
  "question_number": 1,
  "evaluation": {
    "overall_score": 78.5,
    "communication_quality_score": 80,
    "technical_correctness_score": 75,
    "confidence_level": "medium",
    "strengths": ["Clear communication", "Good technical knowledge"],
    "improvements_needed": ["More specific examples", "Confidence in delivery"],
    "detailed_feedback": "Good answer with room for improvement...",
    "is_satisfactory": true
  },
  "next_question_available": true,
  "interview_completed": false
}
```

---

### Get Interview Details
**GET** `/interview/{interview_id}`

Get complete interview details.

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "id": 1,
  "user_id": 1,
  "resume_id": 1,
  "job_role": "Python Developer",
  "mode": "text",
  "status": "completed",
  "total_questions": 5,
  "current_question_index": 5,
  "questions": [...],
  "answers": [...],
  "start_time": "2024-01-15T10:30:00Z",
  "end_time": "2024-01-15T11:00:00Z",
  "created_at": "2024-01-15T10:30:00Z"
}
```

---

### Get Interview History
**GET** `/interview/user/history`

Get user's past interviews.

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
```
limit=10  (optional, default: 10)
```

**Response (200):**
```json
[
  {
    "id": 1,
    "job_role": "Python Developer",
    "mode": "text",
    "status": "completed",
    "total_questions": 5,
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

---

## Feedback Endpoints

### Generate Feedback
**POST** `/feedback/{interview_id}/generate`

Generate comprehensive feedback report for completed interview.

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "id": 1,
  "interview_id": 1,
  "overall_score": 76.5,
  "communication_score": 78,
  "technical_score": 75,
  "confidence_score": 66,
  "strengths": ["Problem-solving ability", "Communication"],
  "areas_for_improvement": ["Technical depth", "Time management"],
  "recommendations": "Focus on expanding technical knowledge...",
  "report_generated_at": "2024-01-15T11:05:00Z"
}
```

**Error Responses:**
- 404: Interview not found
- 400: Interview not completed

---

### Get Feedback
**GET** `/feedback/{interview_id}`

Get feedback for a specific interview.

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "id": 1,
  "interview_id": 1,
  "overall_score": 76.5,
  "communication_score": 78,
  "technical_score": 75,
  "confidence_score": 66,
  "detailed_feedback": {...},
  "strengths": ["Problem-solving ability", "Communication"],
  "areas_for_improvement": ["Technical depth", "Time management"],
  "recommendations": "Focus on expanding technical knowledge...",
  "report_generated_at": "2024-01-15T11:05:00Z"
}
```

---

### Get Detailed Analysis
**GET** `/feedback/{feedback_id}/detailed`

Get detailed analysis and recommendations.

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "feedback_id": 1,
  "interview_id": 1,
  "scores": {
    "overall_score": 76.5,
    "communication_score": 78,
    "technical_score": 75,
    "confidence_score": 66
  },
  "question_analysis": [...],
  "strengths": ["Problem-solving ability", "Communication"],
  "weaknesses": ["Technical depth", "Time management"],
  "recommendations": "Focus on expanding technical knowledge...",
  "next_steps": ["Review fundamentals", "Practice coding problems"]
}
```

---

### Get Feedback History
**GET** `/feedback/history`

Get user's feedback history.

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
```
limit=10  (optional, default: 10)
```

**Response (200):**
```json
[
  {
    "id": 1,
    "interview_id": 1,
    "overall_score": 76.5,
    "communication_score": 78,
    "technical_score": 75,
    "confidence_score": 66,
    "report_generated_at": "2024-01-15T11:05:00Z"
  }
]
```

---

## Error Responses

All endpoints follow standard HTTP status codes and return errors in this format:

```json
{
  "detail": "Error message describing what went wrong"
}
```

### Common Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing or invalid authentication |
| 403 | Forbidden - User account inactive |
| 404 | Not Found - Resource not found |
| 422 | Unprocessable Entity - Validation error |
| 500 | Internal Server Error - Server error |

---

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer {access_token}
```

Tokens expire after 30 minutes. Use the refresh endpoint to get a new access token without re-authenticating.

---

## Rate Limiting

Currently not implemented but recommended for production:
- 100 requests per minute per user
- 1000 requests per hour per user

---

## Pagination

List endpoints support pagination:

```
GET /api/v1/interview/user/history?limit=10&offset=0
```

---

## Webhooks (Future)

Planned webhook events:
- interview.completed
- feedback.generated
- user.registered

---

## API Testing

### Using cURL

```bash
# Register
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","username":"test","password":"Test123456","full_name":"Test User"}'

# Login
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123456"}'

# Get current user (replace TOKEN with actual token)
curl -X GET http://localhost:8000/api/v1/auth/me \
  -H "Authorization: Bearer TOKEN"
```

### Using Postman

1. Import the API into Postman
2. Set up environment variable: `{{token}}`
3. Use pre-request scripts to automatically refresh tokens

### Using Python

```python
import requests

BASE_URL = "http://localhost:8000/api/v1"

# Register
response = requests.post(f"{BASE_URL}/auth/register", json={
    "email": "test@example.com",
    "username": "test",
    "password": "Test123456"
})
print(response.json())

# Login
response = requests.post(f"{BASE_URL}/auth/login", json={
    "email": "test@example.com",
    "password": "Test123456"
})
token = response.json()["access_token"]

# Make authenticated request
headers = {"Authorization": f"Bearer {token}"}
response = requests.get(f"{BASE_URL}/auth/me", headers=headers)
print(response.json())
```

---

## WebSocket Endpoints (Future)

Planned real-time features:
- Live interview progress
- Instant feedback notifications
- Collaborative interviews

---

## Changelog

### v1.0.0 (Current)
- Core authentication
- Resume upload and parsing
- Interview generation and management
- Response evaluation
- Feedback generation

### v1.1.0 (Planned)
- WebSocket support
- Email notifications
- Advanced analytics
- Team features

---

For more information, visit the interactive API docs at `/docs`